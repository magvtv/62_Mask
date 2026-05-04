import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Video, UserPlus } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { AvatarRing } from '@/components/profile/AvatarRing';
import { MessageBubble } from '@/components/chat/MessageBubble';
import { MessageInput } from '@/components/chat/MessageInput';
import { ScrollArea } from '@/components/ui/scroll-area';
import { mockMessages, mockDanielGarcia, mockCurrentUser } from '@/data/mockData';

export function ChatPage() {
  const navigate = useNavigate();
  const messages = mockMessages['daniel'] ?? [];

  const getSender = (senderId: string) => {
    if (senderId === 'current') return mockCurrentUser;
    return mockDanielGarcia;
  };

  return (
    <AppShell hideNav>
      <div className="flex flex-col flex-1 overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
          <button
            onClick={() => navigate('/inbox')}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={20} />
          </button>

          <button onClick={() => navigate('/profile/daniel')} className="flex items-center gap-2.5 flex-1 min-w-0">
            <AvatarRing user={mockDanielGarcia} size="sm" showOnline />
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-semibold text-foreground truncate">
                {mockDanielGarcia.displayName}
              </span>
              <span className="text-xs text-mask-online">Online</span>
            </div>
          </button>

          <div className="flex items-center gap-4">
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <Video size={20} />
            </button>
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <UserPlus size={20} />
            </button>
          </div>
        </div>

        <ScrollArea className="flex-1 px-4 py-4">
          {messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              isSent={message.senderId === 'current'}
              sender={getSender(message.senderId)}
            />
          ))}
        </ScrollArea>

        <MessageInput />
      </div>
    </AppShell>
  );
}

export default ChatPage;
