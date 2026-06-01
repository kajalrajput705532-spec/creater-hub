// Feed state: holds the live post list plus loading/error flags.
import {create} from 'zustand';
import {Post} from '../types';
import {postService} from '../services/postService';
import { Alert } from 'react-native';

interface FeedState {
  posts: Post[];
  loading: boolean;
  error: string | null;
  unsubscribe: (() => void) | null;

  start: () => void;
  stop: () => void;
  toggleLike: (post: Post, uid: string) => Promise<void>;
}

export const useFeedStore = create<FeedState>((set, get) => ({
  posts: [],
  loading: true,
  error: null,
  unsubscribe: null,

  start: () => {
    if (get().unsubscribe) return; // already listening
    set({loading: true, error: null});
    const unsub = postService.subscribeToFeed(
      posts => set({posts, loading: false, error: null}),
      () => set({loading: false, error: 'Could not load the feed.'}),
    );
    set({unsubscribe: unsub});
  },

  stop: () => {
    get().unsubscribe?.();
    set({unsubscribe: null});
  },

  toggleLike: async (post, uid) => {
    const liked = post.likes.includes(uid);
    try {
      await postService.toggleLike(post.id, uid, liked);
    } catch (err: any) {
      console.error('Failed to toggle like:', err);
      Alert.alert('Like Error', err.message || 'Could not update like. Please try again.');
    }
  },
}));
