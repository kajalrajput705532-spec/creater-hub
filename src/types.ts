// Shared domain types used across services, stores, and UI.

export interface AppUser {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string | null;
  createdAt?: number;
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorPhoto: string | null;
  text: string;
  imageUrl: string | null;
  likes: string[]; // uids who liked
  likeCount: number;
  createdAt: number | null; // epoch ms; null while serverTimestamp resolves
}

export interface Product {
  id: string;
  ownerId: string;
  ownerName: string;
  title: string;
  price: number;
  imageUrl: string | null;
  createdAt: number | null;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  createdAt: number | null;
  status?: 'sending' | 'sent' | 'read';
  // local-only flag for optimistic UI while the write is in flight
  pending?: boolean;
}

export interface ChatSummary {
  id: string;
  participants: string[];
  participantInfo: Record<string, {name: string; photo: string | null}>;
  lastMessage: string;
  lastMessageAt: number | null;
}
