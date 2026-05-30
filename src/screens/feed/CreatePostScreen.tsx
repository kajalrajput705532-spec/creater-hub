import React, {useState} from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {FeedStackParamList} from '../../navigation/types';
import {useAuthStore} from '../../store/authStore';
import {useImagePicker} from '../../hooks/useImagePicker';
import {postService} from '../../services/postService';
import {colors, radius, spacing, typography} from '../../theme';
import ScreenContainer from '../../components/ScreenContainer';
import AppButton from '../../components/AppButton';

type Props = NativeStackScreenProps<FeedStackParamList, 'CreatePost'>;

export default function CreatePostScreen({navigation}: Props) {
  const user = useAuthStore(s => s.user)!;
  const {uri, pick, clear} = useImagePicker();
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canPost = text.trim().length > 0 || !!uri;

  const onPost = async () => {
    if (!canPost) {
      setError('Write something or add an image.');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await postService.createPost({
        authorId: user.uid,
        authorName: user.displayName,
        authorPhoto: user.photoURL,
        text,
        localImageUri: uri,
      });
      navigation.goBack();
    } catch (e: any) {
      console.error('POST ERROR:', e);
      setError(`Could not publish: ${e?.message || e?.code || 'Unknown error'}`);
      setSubmitting(false);
    }
  };

  return (
    <ScreenContainer padded>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <TextInput
          style={styles.textArea}
          placeholder="What's on your mind?"
          placeholderTextColor={colors.textMuted}
          multiline
          value={text}
          onChangeText={setText}
          autoFocus
        />

        {uri ? (
          <View style={styles.previewWrap}>
            <Image source={{uri}} style={styles.preview} />
            <TouchableOpacity style={styles.remove} onPress={clear}>
              <Text style={styles.removeText}>Remove</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.addImage} onPress={pick}>
            <Text style={styles.addImageText}>+ Add image (optional)</Text>
          </TouchableOpacity>
        )}

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <View style={styles.spacer} />
        <AppButton
          title="Publish post"
          loading={submitting}
          disabled={!canPost}
          onPress={onPost}
        />
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: {flex: 1},
  textArea: {
    ...typography.body,
    color: colors.textPrimary,
    minHeight: 120,
    textAlignVertical: 'top',
    paddingTop: spacing.sm,
  },
  addImage: {
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
    borderRadius: radius.md,
    padding: spacing.lg,
    alignItems: 'center',
    marginTop: spacing.md,
  },
  addImageText: {...typography.caption, color: colors.primary},
  previewWrap: {marginTop: spacing.md},
  preview: {width: '100%', height: 220, borderRadius: radius.md, backgroundColor: colors.surfaceAlt},
  remove: {alignSelf: 'flex-end', marginTop: spacing.sm},
  removeText: {...typography.caption, color: colors.danger},
  error: {...typography.caption, color: colors.danger, marginTop: spacing.md},
  spacer: {flex: 1},
});
