import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {colors, spacing, typography} from '../theme';

// Rendered at the top of screens when connectivity drops.
export default function OfflineBanner() {
  return (
    <View style={styles.bar}>
      <Text style={styles.text}>No internet connection</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {backgroundColor: colors.warning, paddingVertical: spacing.xs, alignItems: 'center'},
  text: {...typography.tiny, color: colors.textOnPrimary},
});
