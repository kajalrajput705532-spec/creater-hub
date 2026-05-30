import React, {useState} from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AuthStackParamList} from '../../navigation/types';
import {useAuthStore} from '../../store/authStore';
import {validateEmail, validateName, validatePassword} from '../../utils/validators';
import {colors, spacing, typography} from '../../theme';
import ScreenContainer from '../../components/ScreenContainer';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/AppButton';

type Props = NativeStackScreenProps<AuthStackParamList, 'Signup'>;

export default function SignupScreen({navigation}: Props) {
  const signUp = useAuthStore(s => s.signUp);
  const submitting = useAuthStore(s => s.submitting);
  const serverError = useAuthStore(s => s.error);
  const clearError = useAuthStore(s => s.clearError);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{
    name?: string | null;
    email?: string | null;
    password?: string | null;
  }>({});

  const onSubmit = async () => {
    clearError();
    const nameErr = validateName(name);
    const emailErr = validateEmail(email);
    const passErr = validatePassword(password);
    setErrors({name: nameErr, email: emailErr, password: passErr});
    if (nameErr || emailErr || passErr) return;
    await signUp(name, email, password);
  };

  return (
    <ScreenContainer>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.brand}>Create account</Text>
          <Text style={styles.subtitle}>Join the Creator Hub community.</Text>

          <View style={styles.form}>
            <AppInput
              label="Name"
              value={name}
              onChangeText={setName}
              error={errors.name}
              placeholder="Your name"
            />
            <AppInput
              label="Email"
              value={email}
              onChangeText={setEmail}
              error={errors.email}
              autoCapitalize="none"
              keyboardType="email-address"
              placeholder="you@example.com"
            />
            <AppInput
              label="Password"
              value={password}
              onChangeText={setPassword}
              error={errors.password}
              secureTextEntry
              placeholder="At least 6 characters"
            />

            {serverError ? <Text style={styles.serverError}>{serverError}</Text> : null}

            <AppButton title="Sign up" loading={submitting} onPress={onSubmit} />

            <TouchableOpacity style={styles.link} onPress={() => navigation.goBack()}>
              <Text style={styles.linkText}>
                Already have an account? <Text style={styles.linkAccent}>Log in</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: {flex: 1},
  content: {flexGrow: 1, justifyContent: 'center', padding: spacing.xl},
  brand: {...typography.h1, color: colors.textPrimary, textAlign: 'center'},
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
    marginBottom: spacing.xxl,
  },
  form: {},
  serverError: {...typography.caption, color: colors.danger, marginBottom: spacing.md},
  link: {marginTop: spacing.lg, alignItems: 'center'},
  linkText: {...typography.caption, color: colors.textSecondary},
  linkAccent: {color: colors.primary, fontWeight: '600'},
});
