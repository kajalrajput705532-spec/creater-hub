// Navigation param lists — typed routes so navigation.navigate is checked.
import {AppUser} from '../types';

export type AuthStackParamList = {
  Login: undefined;
  Signup: undefined;
};

export type FeedStackParamList = {
  Feed: undefined;
  CreatePost: undefined;
};

export type ChatStackParamList = {
  ChatList: undefined;
  ChatRoom: {chatId: string; other: AppUser};
};

export type ProductStackParamList = {
  ProductList: undefined;
  AddProduct: undefined;
};

export type AppTabsParamList = {
  FeedTab: undefined;
  ChatTab: undefined;
  ProductTab: undefined;
};
