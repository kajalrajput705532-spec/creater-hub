import React, {useEffect, useState} from 'react';
import {Alert, FlatList, StyleSheet, Text, TouchableOpacity} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {ProductStackParamList} from '../../navigation/types';
import {useProductStore} from '../../store/productStore';
import {useAuthStore} from '../../store/authStore';
import {colors, radius, spacing} from '../../theme';
import ScreenContainer from '../../components/ScreenContainer';
import ProductCard from '../../components/ProductCard';
import Loading from '../../components/Loading';
import ErrorView from '../../components/ErrorView';
import EmptyState from '../../components/EmptyState';
import {Product} from '../../types';

type Props = NativeStackScreenProps<ProductStackParamList, 'ProductList'>;

export default function ProductListScreen({navigation}: Props) {
  const user = useAuthStore(s => s.user)!;
  const {products, loading, error, start, stop, buy} = useProductStore();
  const [buyingId, setBuyingId] = useState<string | null>(null);

  useEffect(() => {
    start();
    return stop;
  }, [start, stop]);

  const onBuy = async (product: Product) => {
    setBuyingId(product.id);
    try {
      await buy(product, user.uid);
      Alert.alert('Order confirmed', `You bought "${product.title}". (Mock purchase)`);
    } catch (err: any) {
      console.error('Purchase failed:', err);
      Alert.alert('Purchase failed', err.message || 'Something went wrong. Please try again.');
    } finally {
      setBuyingId(null);
    }
  };

  if (loading) return <Loading label="Loading products..." />;
  if (error) return <ErrorView message={error} onRetry={start} />;

  return (
    <ScreenContainer>
      <FlatList
        data={products}
        keyExtractor={item => item.id}
        numColumns={2}
        contentContainerStyle={styles.list}
        columnWrapperStyle={styles.column}
        renderItem={({item}) => (
          <ProductCard product={item} onBuy={onBuy} buying={buyingId === item.id} />
        )}
        ListEmptyComponent={
          <EmptyState
            emoji="🛍"
            title="No products yet"
            subtitle="Tap the button below to list your first product."
          />
        }
        showsVerticalScrollIndicator={false}
      />

      <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('AddProduct')}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  list: {padding: spacing.sm, paddingBottom: 96, flexGrow: 1},
  column: {justifyContent: 'space-between'},
  fab: {
    position: 'absolute',
    right: spacing.xl,
    bottom: spacing.xl,
    width: 56,
    height: 56,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: {width: 0, height: 4},
  },
  fabText: {color: colors.textOnPrimary, fontSize: 28, lineHeight: 30},
});
