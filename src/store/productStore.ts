// Product listing state.
import {create} from 'zustand';
import {Product} from '../types';
import {productService} from '../services/productService';

interface ProductState {
  products: Product[];
  loading: boolean;
  error: string | null;
  unsubscribe: (() => void) | null;

  start: () => void;
  stop: () => void;
  buy: (product: Product, buyerId: string) => Promise<void>;
}

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  loading: true,
  error: null,
  unsubscribe: null,

  start: () => {
    if (get().unsubscribe) return;
    set({loading: true, error: null});
    const unsub = productService.subscribeToProducts(
      products => set({products, loading: false, error: null}),
      () => set({loading: false, error: 'Could not load products.'}),
    );
    set({unsubscribe: unsub});
  },

  stop: () => {
    get().unsubscribe?.();
    set({unsubscribe: null});
  },

  buy: async (product, buyerId) => {
    await productService.mockPurchase({buyerId, product});
  },
}));
