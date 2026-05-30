import React, {ReactNode} from 'react';
import {StyleSheet, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {colors, spacing} from '../theme';
import {useConnectivity} from '../hooks/useConnectivity';
import OfflineBanner from './OfflineBanner';

interface Props {
  children: ReactNode;
  padded?: boolean;
}

// Wraps every screen: safe area + consistent background + global offline banner.
export default function ScreenContainer({children, padded = false}: Props) {
  const online = useConnectivity();
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {!online && <OfflineBanner />}
      <View style={[styles.body, padded && styles.padded]}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {flex: 1, backgroundColor: colors.background},
  body: {flex: 1},
  padded: {padding: spacing.lg},
});
