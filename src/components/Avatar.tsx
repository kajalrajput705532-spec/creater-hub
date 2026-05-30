import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {colors, typography} from '../theme';

interface Props {
  name: string;
  uri?: string | null;
  size?: number;
}

// Shows the photo if present, otherwise a colored initial — a clean fallback.
export default function Avatar({name, uri, size = 40}: Props) {
  const initial = (name?.trim()?.[0] ?? '?').toUpperCase();
  const dimension = {width: size, height: size, borderRadius: size / 2};

  if (uri) {
    return <Image source={{uri}} style={[styles.img, dimension]} />;
  }
  return (
    <View style={[styles.fallback, dimension]}>
      <Text style={[styles.initial, {fontSize: size * 0.42}]}>{initial}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  img: {backgroundColor: colors.surfaceAlt},
  fallback: {backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center'},
  initial: {...typography.bodyStrong, color: colors.textOnPrimary},
});
