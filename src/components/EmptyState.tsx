import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {colors, spacing, typography} from '../theme';

interface Props {
  title: string;
  subtitle?: string;
  emoji?: string;
}

export default function EmptyState({title, subtitle, emoji = '✨'}: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xxl},
  emoji: {fontSize: 40, marginBottom: spacing.md},
  title: {...typography.h3, color: colors.textPrimary, textAlign: 'center'},
  subtitle: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
});
