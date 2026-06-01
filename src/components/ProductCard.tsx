import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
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
          <Icon name="image-outline" size={32} color={colors.textMuted} />
          <Text style={styles.placeholderText}>No preview</Text>
        </View>
      )}
      <View style={styles.info}>
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={1}>
            {product.title}
          </Text>
          <Text style={styles.price}>{formatPrice(product.price)}</Text>
        </View>
        <Text style={styles.owner} numberOfLines={1}>By {product.ownerName}</Text>
        <AppButton
          title="Buy Now"
          loading={buying}
          onPress={() => onBuy(product)}
          style={styles.btn}
          textStyle={styles.btnText}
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
    borderRadius: radius.xl,
    margin: spacing.sm,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  image: {width: '100%', height: 160, backgroundColor: colors.surfaceAlt},
  imagePlaceholder: {alignItems: 'center', justifyContent: 'center'},
  placeholderText: {...typography.tiny, color: colors.textMuted, marginTop: 4},
  info: {padding: spacing.md},
  header: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  title: {flex: 1, ...typography.bodyStrong, color: colors.textPrimary, marginRight: spacing.xs},
  price: {...typography.bodyStrong, color: colors.primary},
  owner: {...typography.tiny, color: colors.textMuted, marginTop: 2},
  btn: {height: 38, marginTop: spacing.md, borderRadius: radius.md},
  btnText: {fontSize: 14},
});
