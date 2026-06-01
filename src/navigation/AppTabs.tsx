import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/Ionicons';
import {colors, typography} from '../theme';
import {
  AppTabsParamList,
  ChatStackParamList,
  FeedStackParamList,
  ProductStackParamList,
} from './types';

import FeedScreen from '../screens/feed/FeedScreen';
import CreatePostScreen from '../screens/feed/CreatePostScreen';
import ChatListScreen from '../screens/chat/ChatListScreen';
import ChatRoomScreen from '../screens/chat/ChatRoomScreen';
import ProductListScreen from '../screens/products/ProductListScreen';
import AddProductScreen from '../screens/products/AddProductScreen';

const BottomTabs = createBottomTabNavigator<AppTabsParamList>();
const FeedStack = createNativeStackNavigator<FeedStackParamList>();
const ChatStack = createNativeStackNavigator<ChatStackParamList>();
const ProductStack = createNativeStackNavigator<ProductStackParamList>();

const headerStyle = {
  headerStyle: {backgroundColor: colors.surface},
  headerTitleStyle: {...typography.h3, color: colors.textPrimary},
  headerShadowVisible: false,
};

function FeedStackNav() {
  return (
    <FeedStack.Navigator screenOptions={headerStyle}>
      <FeedStack.Screen name="Feed" component={FeedScreen} options={{title: 'Creator Feed'}} />
      <FeedStack.Screen
        name="CreatePost"
        component={CreatePostScreen}
        options={{title: 'New Post', presentation: 'modal'}}
      />
    </FeedStack.Navigator>
  );
}

function ChatStackNav() {
  return (
    <ChatStack.Navigator screenOptions={headerStyle}>
      <ChatStack.Screen name="ChatList" component={ChatListScreen} options={{title: 'Messages'}} />
      <ChatStack.Screen
        name="ChatRoom"
        component={ChatRoomScreen}
        options={({route}) => ({title: route.params.other.displayName})}
      />
    </ChatStack.Navigator>
  );
}

function ProductStackNav() {
  return (
    <ProductStack.Navigator screenOptions={headerStyle}>
      <ProductStack.Screen
        name="ProductList"
        component={ProductListScreen}
        options={{title: 'Marketplace'}}
      />
      <ProductStack.Screen
        name="AddProduct"
        component={AddProductScreen}
        options={{title: 'Add Product', presentation: 'modal'}}
      />
    </ProductStack.Navigator>
  );
}

export default function AppTabs() {
  return (
    <BottomTabs.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 65,
          paddingBottom: 10,
          paddingTop: 5,
          elevation: 10,
          shadowOpacity: 0.1,
        },
        tabBarLabelStyle: {
          ...typography.tiny,
          fontWeight: '600',
          marginTop: -5,
        },
      }}>
      <BottomTabs.Screen
        name="FeedTab"
        component={FeedStackNav}
        options={{
          title: 'Feed',
          tabBarIcon: ({color, focused}) => (
            <Icon name={focused ? "newspaper" : "newspaper-outline"} color={color} size={24} />
          ),
        }}
      />
      <BottomTabs.Screen
        name="ChatTab"
        component={ChatStackNav}
        options={{
          title: 'Chat',
          tabBarIcon: ({color, focused}) => (
            <Icon name={focused ? "chatbubble-ellipses" : "chatbubble-ellipses-outline"} color={color} size={24} />
          ),
        }}
      />
      <BottomTabs.Screen
        name="ProductTab"
        component={ProductStackNav}
        options={{
          title: 'Shop',
          tabBarIcon: ({color, focused}) => (
            <Icon name={focused ? "storefront" : "storefront-outline"} color={color} size={24} />
          ),
        }}
      />
    </BottomTabs.Navigator>
  );
}
