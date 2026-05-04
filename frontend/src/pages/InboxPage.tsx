import { useNavigate } from 'react-router-dom';
import { MoreVertical, Bell, BellOff } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { StoryRow } from '@/components/shared/StoryRow';
import { AvatarRing } from '@/components/profile/AvatarRing';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { MessageInput } from '@/components/chat/MessageInput';
import { mockCurrentUser, mockUsers, mockConversations } from '@/data/mockData';
import type { Conversation } from '@/types';

function ConversationRow({
  conv,
  onClick,
}: {
  conv: Conversation;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-3 w-full px-4 py-3 hover:bg-secondary/30 transition-colors active:bg-secondary/50"
    >
      <AvatarRing user={conv.participant} size="md" showOnline />

      <div className="flex-1 min-w-0 text-left">
        <p className="text-sm font-semibold text-foreground truncate">{conv.participant.displayName}</p>
        <p className="text-xs text-muted-foreground truncate mt-0.5">{conv.lastMessage}</p>
      </div>

      <div className="flex flex-col items-end gap-1.5 shrink-0">
        <span className="text-[10px] text-muted-foreground">{conv.lastMessageTime}</span>
        <div className="flex items-center gap-1.5">
          {conv.isMuted ? (
            <BellOff size={12} className="text-muted-foreground" />
          ) : (
            <Bell size={12} className="text-muted-foreground opacity-0" />
          )}
          {conv.unreadCount > 0 && (
            <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
              {conv.unreadCount}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

export function InboxPage() {
  const navigate = useNavigate();

  return (
    <AppShell>
      <div className="flex flex-col flex-1 overflow-hidden">
        <div className="flex items-center justify-between px-4 pt-5 pb-2">
          <h1 className="text-xl font-bold">Message</h1>
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            <MoreVertical size={20} />
          </button>
        </div>

        <StoryRow
          users={mockUsers.slice(0, 8)}
          currentUser={mockCurrentUser}
        />

        <div className="flex-1 flex flex-col overflow-hidden">
          <Tabs defaultValue="inbox" className="flex-1 flex flex-col">
            <div className="px-4 pt-2 pb-1">
              <TabsList className="bg-secondary/60">
                <TabsTrigger value="inbox">Inbox 26</TabsTrigger>
                <TabsTrigger value="unread">Unread</TabsTrigger>
                <TabsTrigger value="requests">Requests</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="inbox" className="flex-1 overflow-y-auto scrollbar-hide mt-0">
              <div className="flex flex-col py-1">
                {mockConversations.map((conv) => (
                  <ConversationRow
                    key={conv.id}
                    conv={conv}
                    onClick={() => navigate('/chat/daniel')}
                  />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="unread" className="flex-1 overflow-y-auto scrollbar-hide mt-0">
              <div className="flex flex-col py-1">
                {mockConversations
                  .filter((c) => c.unreadCount > 0)
                  .map((conv) => (
                    <ConversationRow
                      key={conv.id}
                      conv={conv}
                      onClick={() => navigate('/chat/daniel')}
                    />
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="requests" className="flex-1 mt-0">
              <div className="flex flex-col items-center justify-center py-16 gap-3">
                <p className="text-sm text-muted-foreground">No pending requests</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <MessageInput className="border-t border-border" />
      </div>
    </AppShell>
  );
}

export default InboxPage;
