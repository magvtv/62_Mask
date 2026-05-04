import type { User, Conversation, Message } from '@/types';

export const mockCurrentUser: User = {
  id: 'current',
  alias: 'ZRW42',
  displayName: 'Kristin Watson',
  avatarUrl: 'https://picsum.photos/seed/kristin/100/100',
  isOnline: true,
  isVerified: true,
  bio: "I'm a generous and kind girl, hope my enthusiasm adds more color to your life...",
  email: 'kristinwatson280@mail.com',
};

export const mockUsers: User[] = [
  {
    id: 'u1',
    alias: 'OLB21',
    displayName: 'OliverB',
    avatarUrl: 'https://picsum.photos/seed/oliver/100/100',
    isOnline: true,
    isVerified: false,
  },
  {
    id: 'u2',
    alias: 'EVE33',
    displayName: 'Evelyn',
    avatarUrl: 'https://picsum.photos/seed/evelyn/100/100',
    isOnline: false,
    isVerified: false,
  },
  {
    id: 'u3',
    alias: 'AME07',
    displayName: 'Amelia',
    avatarUrl: 'https://picsum.photos/seed/amelia/100/100',
    isOnline: true,
    isVerified: true,
  },
  {
    id: 'u4',
    alias: 'SOP14',
    displayName: 'Sophia',
    avatarUrl: 'https://picsum.photos/seed/sophia/100/100',
    isOnline: true,
    isVerified: false,
  },
  {
    id: 'u5',
    alias: 'EMM88',
    displayName: 'Emma',
    avatarUrl: 'https://picsum.photos/seed/emma/100/100',
    isOnline: false,
    isVerified: false,
  },
  {
    id: 'u6',
    alias: 'NOB45',
    displayName: 'NoahB',
    avatarUrl: 'https://picsum.photos/seed/noah/100/100',
    isOnline: true,
    isVerified: false,
  },
  {
    id: 'u7',
    alias: 'ISA62',
    displayName: 'Isabella',
    avatarUrl: 'https://picsum.photos/seed/isabella/100/100',
    isOnline: false,
    isVerified: true,
  },
  {
    id: 'u8',
    alias: 'ELI29',
    displayName: 'Elijah',
    avatarUrl: 'https://picsum.photos/seed/elijah/100/100',
    isOnline: true,
    isVerified: false,
  },
  {
    id: 'u9',
    alias: 'LUC55',
    displayName: 'Lucas',
    avatarUrl: 'https://picsum.photos/seed/lucas/100/100',
    isOnline: false,
    isVerified: false,
  },
  {
    id: 'u10',
    alias: 'AVA19',
    displayName: 'Ava',
    avatarUrl: 'https://picsum.photos/seed/ava/100/100',
    isOnline: true,
    isVerified: false,
  },
  {
    id: 'u11',
    alias: 'HEN73',
    displayName: 'Henry',
    avatarUrl: 'https://picsum.photos/seed/henry/100/100',
    isOnline: false,
    isVerified: false,
  },
  {
    id: 'u12',
    alias: 'OLI44',
    displayName: 'Olivia',
    avatarUrl: 'https://picsum.photos/seed/olivia/100/100',
    isOnline: true,
    isVerified: true,
  },
];

export const mockDanielGarcia: User = {
  id: 'daniel',
  alias: 'DGA31',
  displayName: 'Daniel Garcia',
  avatarUrl: 'https://picsum.photos/seed/daniel/100/100',
  isOnline: true,
  isVerified: false,
};

export const mockConversations: Conversation[] = [
  {
    id: 'conv1',
    participant: {
      id: 'jenny',
      alias: 'JWL11',
      displayName: 'Jenny Wilson',
      avatarUrl: 'https://picsum.photos/seed/jenny/100/100',
      isOnline: true,
      isVerified: false,
    },
    lastMessage: "Sure, I'll be there in fl...",
    lastMessageTime: '2mins ago',
    unreadCount: 3,
    isMuted: false,
  },
  {
    id: 'conv2',
    participant: {
      id: 'guy',
      alias: 'GHK77',
      displayName: 'Guy Hawkins',
      avatarUrl: 'https://picsum.photos/seed/guy/100/100',
      isOnline: false,
      isVerified: false,
    },
    lastMessage: "I'll get back to you on...",
    lastMessageTime: '08:24',
    unreadCount: 0,
    isMuted: true,
  },
  {
    id: 'conv3',
    participant: mockCurrentUser,
    lastMessage: 'Keep you in the loop!',
    lastMessageTime: '09:45',
    unreadCount: 1,
    isMuted: false,
  },
  {
    id: 'conv4',
    participant: {
      id: 'arlene',
      alias: 'AMC90',
      displayName: 'Arlene McCoy',
      avatarUrl: 'https://picsum.photos/seed/arlene/100/100',
      isOnline: false,
      isVerified: false,
    },
    lastMessage: "I'll take a peek, but n...",
    lastMessageTime: 'Yesterday',
    unreadCount: 0,
    isMuted: true,
  },
];

export const mockMessages: Record<string, Message[]> = {
  daniel: [
    {
      id: 'm1',
      senderId: 'daniel',
      content: "Hi 😊 It's god. Yours",
      type: 'text',
      timestamp: '2:30 PM',
      isRead: true,
    },
    {
      id: 'm2',
      senderId: 'current',
      content: 'It seem we have a lot common and have a lot interest in each other 😊',
      type: 'text',
      timestamp: '2:31 PM',
      isRead: true,
    },
    {
      id: 'm3',
      senderId: 'daniel',
      content: '',
      type: 'image',
      imageUrl: 'https://picsum.photos/seed/portrait1/200/200',
      timestamp: '2:33 PM',
      isRead: true,
    },
    {
      id: 'm4',
      senderId: 'daniel',
      content: '',
      type: 'voice',
      duration: '2:45',
      timestamp: '2:35 PM',
      isRead: true,
    },
    {
      id: 'm5',
      senderId: 'current',
      content: 'Good Concepts!',
      type: 'text',
      timestamp: '2:40 PM',
      isRead: false,
    },
  ],
};

export const mockStoryImages = [
  'https://picsum.photos/seed/story1/300/400',
  'https://picsum.photos/seed/story2/300/400',
  'https://picsum.photos/seed/story3/300/400',
];

export const mockProfileImages = [
  'https://picsum.photos/seed/prof1/200/200',
  'https://picsum.photos/seed/prof2/200/300',
  'https://picsum.photos/seed/prof3/200/200',
  'https://picsum.photos/seed/prof4/200/200',
  'https://picsum.photos/seed/prof5/200/300',
  'https://picsum.photos/seed/prof6/200/200',
];
