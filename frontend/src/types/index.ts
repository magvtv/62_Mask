import type { LucideIcon } from 'lucide-react';

export interface User {
  id: string;
  alias: string;
  displayName: string;
  avatarUrl: string;
  isOnline: boolean;
  isVerified: boolean;
  bio?: string;
  email?: string;
}

export interface Message {
  id: string;
  senderId: string;
  content: string;
  type: 'text' | 'image' | 'voice';
  duration?: string;
  imageUrl?: string;
  timestamp: string;
  isRead: boolean;
}

export interface Conversation {
  id: string;
  participant: User;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  isMuted: boolean;
}

export interface SettingsItem {
  id: string;
  icon: LucideIcon;
  label: string;
  type: 'link' | 'toggle' | 'destructive';
  defaultValue?: boolean;
}
