
export const storageService = {
  async uploadImage(localUri: string, folder: string): Promise<string | null> {
    console.log('storageService.uploadImage called', { localUri, folder });

    try {
      const formData = new FormData();
      formData.append('file', {
        uri: localUri,
        type: 'image/jpeg',
        name: `${Date.now()}.jpg`,
      } as any);
      formData.append('upload_preset', 'creatorhub_unsigned');
      formData.append('folder', folder);

      const response = await fetch(
        'https://api.cloudinary.com/v1_1/doqvc2kov/image/upload',
        {
          method: 'POST',
          body: formData,
        }
      );

      const data = await response.json();

      if (data.secure_url) {
        console.log('Upload successful:', data.secure_url);
        return data.secure_url;
      } else {
        console.error('Upload failed:', data);
        return null;
      }
    } catch (err) {
      console.error('storageService.uploadImage ERROR:', err);
      return null;
    }
  },
};


