// All authentication + user-profile Firebase logic lives here.
// UI and stores call these functions; they never import Firebase directly.
import {auth, firestore, COLLECTIONS} from '../config/firebase';
import {AppUser} from '../types';

function mapUser(uid: string, email: string | null, name: string | null, photo: string | null): AppUser {
  return {
    uid,
    email: email ?? '',
    displayName: name ?? (email ? email.split('@')[0] : 'User'),
    photoURL: photo ?? null,
  };
}

export const authService = {
  // Subscribe to auth changes. @react-native-firebase persists the session
  // natively, so on app relaunch this fires with the restored user automatically.
  onAuthStateChanged(cb: (user: AppUser | null) => void) {
    return auth().onAuthStateChanged(fbUser => {
      if (!fbUser) {
        cb(null);
        return;
      }
      cb(mapUser(fbUser.uid, fbUser.email, fbUser.displayName, fbUser.photoURL));
    });
  },

  async signUp(name: string, email: string, password: string): Promise<AppUser> {
    const cred = await auth().createUserWithEmailAndPassword(email.trim(), password);
    await cred.user.updateProfile({displayName: name.trim()});

    const user = mapUser(cred.user.uid, cred.user.email, name.trim(), null);

    // Persist a user profile doc so other users are discoverable for chat.
    await firestore()
      .collection(COLLECTIONS.users)
      .doc(user.uid)
      .set({
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: null,
        createdAt: firestore.FieldValue.serverTimestamp(),
      });

    return user;
  },

  async signIn(email: string, password: string): Promise<AppUser> {
    const cred = await auth().signInWithEmailAndPassword(email.trim(), password);
    return mapUser(cred.user.uid, cred.user.email, cred.user.displayName, cred.user.photoURL);
  },

  async signOut(): Promise<void> {
    await auth().signOut();
  },

  // Everyone except the current user — used as the chat contact list.
  async fetchOtherUsers(currentUid: string): Promise<AppUser[]> {
    const snap = await firestore().collection(COLLECTIONS.users).get();
    return snap.docs
      .map(d => d.data() as AppUser)
      .filter(u => u.uid !== currentUid);
  },
};
