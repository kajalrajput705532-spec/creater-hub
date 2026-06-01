import React, {useState} from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {ProductStackParamList} from '../../navigation/types';
import {useAuthStore} from '../../store/authStore';
import {useImagePicker} from '../../hooks/useImagePicker';
import {productService} from '../../services/productService';
import {validatePrice, validateRequired} from '../../utils/validators';
import {colors, radius, spacing, typography} from '../../theme';
import ScreenContainer from '../../components/ScreenContainer';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/AppButton';

type Props = NativeStackScreenProps<ProductStackParamList, 'AddProduct'>;

export default function AddProductScreen({navigation}: Props) {
  const user = useAuthStore(s => s.user)!;
  const {uri, pick, clear} = useImagePicker();
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [errors, setErrors] = useState<{title?: string | null; price?: string | null}>({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const onSubmit = async () => {
    const titleErr = validateRequired(title, 'Title');
    const priceErr = validatePrice(price);
    setErrors({title: titleErr, price: priceErr});
    if (titleErr || priceErr) return;

    setSubmitting(true);
    setFormError(null);
    try {
      await productService.addProduct({
        ownerId: user.uid,
        ownerName: user.displayName,
        title,
        price: Number(price),
        localImageUri: uri,
      });
      navigation.goBack();
    } catch (err: any) {
      console.error('AddProduct Error:', err);
      setFormError(err.message || 'Could not add the product. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <ScreenContainer padded>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <AppInput
            label="Title"
            value={title}
            onChangeText={setTitle}
            error={errors.title}
            placeholder="e.g. Handmade ceramic mug"
          />
          <AppInput
            label="Price (USD)"
            value={price}
            onChangeText={setPrice}
            error={errors.price}
            keyboardType="decimal-pad"
            placeholder="e.g. 24.99"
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
              <Text style={styles.addImageText}>+ Add product image</Text>
            </TouchableOpacity>
          )}

          {formError ? <Text style={styles.error}>{formError}</Text> : null}

          <AppButton
            title="List product"
            loading={submitting}
            onPress={onSubmit}
            style={styles.submit}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: {flex: 1},
  addImage: {
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
    borderRadius: radius.md,
    padding: spacing.lg,
    alignItems: 'center',
  },
  addImageText: {...typography.caption, color: colors.primary},
  previewWrap: {},
  preview: {width: '100%', height: 200, borderRadius: radius.md, backgroundColor: colors.surfaceAlt},
  remove: {alignSelf: 'flex-end', marginTop: spacing.sm},
  removeText: {...typography.caption, color: colors.danger},
  error: {...typography.caption, color: colors.danger, marginTop: spacing.md},
  submit: {marginTop: spacing.xl},
});
