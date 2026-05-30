import React from 'react';
import {StyleSheet, Text, TextInput, TextInputProps, View} from 'react-native';
import {colors, radius, spacing, typography} from '../theme';

interface Props extends TextInputProps {
  label: string;
  error?: string | null;
}

export default function AppInput({label, error, style, ...rest}: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        placeholderTextColor={colors.textMuted}
        style={[styles.input, error ? styles.inputError : null, style]}
        {...rest}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {marginBottom: spacing.lg},
  label: {...typography.caption, color: colors.textSecondary, marginBottom: spacing.xs},
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    height: 48,
    color: colors.textPrimary,
    ...typography.body,
  },
  inputError: {borderColor: colors.danger},
  error: {...typography.tiny, color: colors.danger, marginTop: spacing.xs},
});
