// Image upload logic isolated here. putFile() takes a local file uri straight
// from the image picker — no manual blob handling needed with the native SDK.
import { storage } from '../config/firebase';

export const storageService = {
  async uploadImage(localUri: string, folder: string): Promise<string | null> {
    console.log('🔧 storageService.uploadImage called', { localUri, folder });
    const filename = `${folder}/${Date.now()}_${Math.random().toString(36).slice(2)}.jpg`;
    const ref = storage().ref(filename);
    console.log('🔧 Uploading to Firebase Storage path:', filename);
    try {
      await ref.putFile(localUri);
      const downloadUrl = await ref.getDownloadURL();
      console.log('🔧 Upload successful, download URL:', downloadUrl);
      return downloadUrl;
    } catch (err) {
      console.error('🔧 storageService.uploadImage ERROR:', err);
      return null;
    }
  },
};
