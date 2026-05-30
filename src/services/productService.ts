// Product listing + mock purchase logic.
import {FirebaseFirestoreTypes} from '@react-native-firebase/firestore';
import {firestore, COLLECTIONS} from '../config/firebase';
import {storageService} from './storageService';
import {Product} from '../types';

type Doc = FirebaseFirestoreTypes.QueryDocumentSnapshot;

function mapProduct(doc: Doc): Product {
  const d = doc.data();
  return {
    id: doc.id,
    ownerId: d.ownerId,
    ownerName: d.ownerName,
    title: d.title,
    price: d.price,
    imageUrl: d.imageUrl ?? null,
    createdAt: d.createdAt ? d.createdAt.toMillis() : null,
  };
}

export const productService = {
  subscribeToProducts(onData: (items: Product[]) => void, onError: (e: Error) => void) {
    return firestore()
      .collection(COLLECTIONS.products)
      .orderBy('createdAt', 'desc')
      .onSnapshot(
        snap => onData(snap ? snap.docs.map(mapProduct) : []),
        err => onError(err),
      );
  },

  async addProduct(params: {
    ownerId: string;
    ownerName: string;
    title: string;
    price: number;
    localImageUri?: string | null;
  }): Promise<void> {
    let imageUrl: string | null = null;
    if (params.localImageUri) {
      imageUrl = await storageService.uploadImage(params.localImageUri, 'products');
    }
    await firestore().collection(COLLECTIONS.products).add({
      ownerId: params.ownerId,
      ownerName: params.ownerName,
      title: params.title.trim(),
      price: params.price,
      imageUrl,
      createdAt: firestore.FieldValue.serverTimestamp(),
    });
  },

  // Mock purchase — records an order. No real payment gateway (per the brief).
  async mockPurchase(params: {
    buyerId: string;
    product: Product;
  }): Promise<void> {
    await firestore().collection(COLLECTIONS.orders).add({
      buyerId: params.buyerId,
      productId: params.product.id,
      productTitle: params.product.title,
      price: params.product.price,
      status: 'confirmed',
      createdAt: firestore.FieldValue.serverTimestamp(),
    });
  },
};
