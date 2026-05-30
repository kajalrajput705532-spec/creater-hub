import React from 'react';
import {Text} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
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

const Tabs = createBottomTabNavigator<AppTabsParamList>();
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

// Simple text icons keep the bundle dependency-free; swap for an icon set if desired.
function tabIcon(label: string) {
  return ({color}: {color: string}) => (
    <Text style={{fontSize: 18, color}}>{label}</Text>
  );
}

export default function AppTabs() {
  return (
    <Tabs.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {backgroundColor: colors.surface, borderTopColor: colors.border},
        tabBarLabelStyle: {...typography.tiny},
      }}>
      <Tabs.Screen
        name="FeedTab"
        component={FeedStackNav}
        options={{title: 'Feed', tabBarIcon: tabIcon('◉')}}
      />
      <Tabs.Screen
        name="ChatTab"
        component={ChatStackNav}
        options={{title: 'Chat', tabBarIcon: tabIcon('✉')}}
      />
      <Tabs.Screen
        name="ProductTab"
        component={ProductStackNav}
        options={{title: 'Shop', tabBarIcon: tabIcon('▣')}}
      />
    </Tabs.Navigator>
  );
}
