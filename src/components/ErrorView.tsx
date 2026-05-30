import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {colors, radius, spacing, typography} from '../theme';
import AppButton from './AppButton';

interface Props {
  message: string;
  onRetry?: () => void;
}

export default function ErrorView({message, onRetry}: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.emoji}>⚠️</Text>
      <Text style={styles.message}>{message}</Text>
      {onRetry ? (
        <AppButton title="Try again" variant="secondary" onPress={onRetry} style={styles.btn} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xxl},
  emoji: {fontSize: 34, marginBottom: spacing.sm},
  message: {...typography.body, color: colors.textSecondary, textAlign: 'center'},
  btn: {marginTop: spacing.lg, paddingHorizontal: spacing.xl, borderRadius: radius.md},
});
