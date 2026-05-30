import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {colors, radius, spacing, typography} from '../theme';
import {formatPrice} from '../utils/format';
import {Product} from '../types';
import AppButton from './AppButton';

interface Props {
  product: Product;
  onBuy: (product: Product) => void;
  buying?: boolean;
}

function ProductCard({product, onBuy, buying = false}: Props) {
  return (
    <View style={styles.card}>
      {product.imageUrl ? (
        <Image source={{uri: product.imageUrl}} style={styles.image} resizeMode="cover" />
      ) : (
        <View style={[styles.image, styles.imagePlaceholder]}>
          <Text style={styles.placeholderText}>No image</Text>
        </View>
      )}
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {product.title}
        </Text>
        <Text style={styles.price}>{formatPrice(product.price)}</Text>
        <AppButton
          title="Buy now"
          loading={buying}
          onPress={() => onBuy(product)}
          style={styles.btn}
        />
      </View>
    </View>
  );
}

export default React.memo(ProductCard);

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    margin: spacing.xs,
    overflow: 'hidden',
  },
  image: {width: '100%', height: 130, backgroundColor: colors.surfaceAlt},
  imagePlaceholder: {alignItems: 'center', justifyContent: 'center'},
  placeholderText: {...typography.caption, color: colors.textMuted},
  info: {padding: spacing.md},
  title: {...typography.bodyStrong, color: colors.textPrimary},
  price: {...typography.h3, color: colors.primary, marginTop: spacing.xs},
  btn: {height: 42, marginTop: spacing.md},
});
