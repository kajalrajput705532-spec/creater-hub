// Social-feed data access. Real-time reads via onSnapshot; writes go straight to Firestore.
import {FirebaseFirestoreTypes} from '@react-native-firebase/firestore';
import {firestore, COLLECTIONS} from '../config/firebase';
import {storageService} from './storageService';
import {Post} from '../types';

type Doc = FirebaseFirestoreTypes.QueryDocumentSnapshot;

function mapPost(doc: Doc): Post {
  const d = doc.data();
  return {
    id: doc.id,
    authorId: d.authorId,
    authorName: d.authorName,
    authorPhoto: d.authorPhoto ?? null,
    text: d.text ?? '',
    imageUrl: d.imageUrl ?? null,
    likes: d.likes ?? [],
    likeCount: d.likeCount ?? 0,
    createdAt: d.createdAt ? d.createdAt.toMillis() : null,
  };
}

export const postService = {
  // Live feed. Returns an unsubscribe fn the caller must call on unmount.
  subscribeToFeed(onData: (posts: Post[]) => void, onError: (e: Error) => void) {
    return firestore()
      .collection(COLLECTIONS.posts)
      .orderBy('createdAt', 'desc')
      .limit(50)
      .onSnapshot(
        snap => onData(snap ? snap.docs.map(mapPost) : []),
        err => onError(err),
      );
  },

  async createPost(params: {
    authorId: string;
    authorName: string;
    authorPhoto: string | null;
    text: string;
    localImageUri?: string | null;
  }): Promise<void> {
    let imageUrl: string | null = null;
    if (params.localImageUri) {
      imageUrl = await storageService.uploadImage(params.localImageUri, 'posts');
    }
    await firestore().collection(COLLECTIONS.posts).add({
      authorId: params.authorId,
      authorName: params.authorName,
      authorPhoto: params.authorPhoto,
      text: params.text.trim(),
      imageUrl,
      likes: [],
      likeCount: 0,
      createdAt: firestore.FieldValue.serverTimestamp(),
    });
  },

  // Toggle like atomically so concurrent likes don't clobber each other.
  async toggleLike(postId: string, uid: string, currentlyLiked: boolean): Promise<void> {
    const ref = firestore().collection(COLLECTIONS.posts).doc(postId);
    await ref.update({
      likes: currentlyLiked
        ? firestore.FieldValue.arrayRemove(uid)
        : firestore.FieldValue.arrayUnion(uid),
      likeCount: firestore.FieldValue.increment(currentlyLiked ? -1 : 1),
    });
  },
};
