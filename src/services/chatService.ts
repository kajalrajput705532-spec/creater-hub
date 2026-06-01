// One-to-one real-time chat. A chat doc holds metadata + last message;
// messages live in a subcollection so we can paginate/stream them efficiently.
import { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';
import { firestore, COLLECTIONS } from '../config/firebase';
import { ChatMessage, ChatSummary, AppUser } from '../types';
import { chatIdFor } from '../utils/format';

type Doc = FirebaseFirestoreTypes.QueryDocumentSnapshot;

function mapMessage(doc: Doc): ChatMessage {
  const d = doc.data();
  return {
    id: doc.id,
    senderId: d.senderId,
    text: d.text,
    createdAt: d.createdAt ? d.createdAt.toMillis() : null,
  };
}

export const chatService = {
  // Ensure a chat doc exists between the two users before sending.
  async ensureChat(me: AppUser, other: AppUser): Promise<string> {
    const id = chatIdFor(me.uid, other.uid);
    const ref = firestore().collection(COLLECTIONS.chats).doc(id);
    const snap = await ref.get();
    if (!snap.exists) {
      await ref.set({
        participants: [me.uid, other.uid],
        participantInfo: {
          [me.uid]: { name: me.displayName || 'User', photo: me.photoURL ?? null },
          [other.uid]: { name: other.displayName || 'User', photo: other.photoURL ?? null },
        },
        lastMessage: '',
        lastMessageAt: firestore.FieldValue.serverTimestamp(),
      });
    }
    return id;
  },

  // Real-time stream of messages, oldest first.
  subscribeToMessages(
    chatId: string,
    onData: (messages: ChatMessage[]) => void,
    onError: (e: Error) => void,
  ) {
    return firestore()
      .collection(COLLECTIONS.chats)
      .doc(chatId)
      .collection(COLLECTIONS.messages)
      .orderBy('createdAt', 'asc')
      .onSnapshot(
        snap => onData(snap ? snap.docs.map(mapMessage) : []),
        err => onError(err),
      );
  },

  // Real-time list of the current user's conversations, most recent first.
  subscribeToChatList(
    uid: string,
    onData: (chats: ChatSummary[]) => void,
    onError: (e: Error) => void,
  ) {
    return firestore()
      .collection(COLLECTIONS.chats)
      .where('participants', 'array-contains', uid)
      .orderBy('lastMessageAt', 'desc')
      .onSnapshot(
        snap => {
          if (!snap) return onData([]);
          const chats: ChatSummary[] = snap.docs.map(doc => {
            const d = doc.data();
            return {
              id: doc.id,
              participants: d.participants,
              participantInfo: d.participantInfo ?? {},
              lastMessage: d.lastMessage ?? '',
              lastMessageAt: d.lastMessageAt ? d.lastMessageAt.toMillis() : null,
            };
          });
          onData(chats);
        },
        err => onError(err),
      );
  },

  // Write a message and update the parent chat's preview in one atomic batch.
  async sendMessage(chatId: string, senderId: string, text: string): Promise<void> {
    const chatRef = firestore().collection(COLLECTIONS.chats).doc(chatId);
    const msgRef = chatRef.collection(COLLECTIONS.messages).doc();

    const batch = firestore().batch();
    batch.set(msgRef, {
      senderId,
      text: text.trim(),
      createdAt: firestore.FieldValue.serverTimestamp(),
    });
    batch.update(chatRef, {
      lastMessage: text.trim(),
      lastMessageAt: firestore.FieldValue.serverTimestamp(),
    });
    await batch.commit();
  },
};
