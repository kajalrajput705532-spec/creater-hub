// Thin wrapper around react-native-image-picker that returns just the local uri.
import {useState} from 'react';
import {launchImageLibrary} from 'react-native-image-picker';

export function useImagePicker() {
  const [uri, setUri] = useState<string | null>(null);

  const pick = async () => {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      quality: 0.7,
      selectionLimit: 1,
    });
    if (result.didCancel || result.errorCode) return;
    const asset = result.assets?.[0];
    if (asset?.uri) setUri(asset.uri);
  };

  const clear = () => setUri(null);

  return {uri, pick, clear};
}
