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
import {validateEmail, validatePassword} from '../../utils/validators';
import {colors, spacing, typography} from '../../theme';
import ScreenContainer from '../../components/ScreenContainer';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/AppButton';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export default function LoginScreen({navigation}: Props) {
  const signIn = useAuthStore(s => s.signIn);
  const submitting = useAuthStore(s => s.submitting);
  const serverError = useAuthStore(s => s.error);
  const clearError = useAuthStore(s => s.clearError);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{email?: string | null; password?: string | null}>({});

  const onSubmit = async () => {
    clearError();
    const emailErr = validateEmail(email);
    const passErr = validatePassword(password);
    setErrors({email: emailErr, password: passErr});
    if (emailErr || passErr) return;
    await signIn(email, password);
  };

  return (
    <ScreenContainer>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.brand}>Creator Hub</Text>
          <Text style={styles.subtitle}>Welcome back. Sign in to continue.</Text>

          <View style={styles.form}>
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
              placeholder="Your password"
            />

            {serverError ? <Text style={styles.serverError}>{serverError}</Text> : null}

            <AppButton title="Log in" loading={submitting} onPress={onSubmit} />

            <TouchableOpacity style={styles.link} onPress={() => navigation.navigate('Signup')}>
              <Text style={styles.linkText}>
                Don't have an account? <Text style={styles.linkAccent}>Sign up</Text>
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
  brand: {...typography.h1, color: colors.primary, textAlign: 'center'},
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
