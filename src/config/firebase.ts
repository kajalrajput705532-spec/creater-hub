// Single import point for Firebase. With @react-native-firebase the actual
// credentials live natively (google-services.json / GoogleService-Info.plist),
// so there is no API key to put in JS. Re-exporting here means the rest of the
// app imports Firebase from ONE module, which keeps services swappable/mockable.
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';

export {auth, firestore, storage};

// Collection name constants — avoids magic strings scattered through the code.
export const COLLECTIONS = {
  users: 'users',
  posts: 'posts',
  products: 'products',
  chats: 'chats',
  orders: 'orders',
  messages: 'messages', // subcollection under a chat
} as const;
