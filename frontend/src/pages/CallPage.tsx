import { useNavigate } from 'react-router-dom';
import { Phone, Mic, Hand } from 'lucide-react';
import { AvatarRing } from '@/components/profile/AvatarRing';
import { mockUsers } from '@/data/mockData';
import { cn } from '@/lib/utils';

const EMOJIS = ['👍', '❤️', '😂', '😮', '👏', '...'];

export function CallPage() {
  const navigate = useNavigate();
  const participants = mockUsers.slice(0, 12);

  return (
    <div className="min-h-screen bg-background flex justify-center">
      <div className="relative w-full max-w-md min-h-screen flex flex-col bg-[radial-gradient(ellipse_at_top,_hsl(215_17%_14%)_0%,_hsl(220_13%_8%)_70%)]">
        <div className="flex items-center justify-center pt-6 pb-2">
          <div className="flex items-center gap-2 px-5 py-2 rounded-full bg-secondary/80 backdrop-blur-sm border border-border">
            <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-sm font-semibold text-foreground">12:47</span>
          </div>
        </div>

        <div className="flex-1 px-5 py-4 overflow-y-auto scrollbar-hide">
          <div className="grid grid-cols-4 gap-4">
            {participants.map((user) => (
              <div key={user.id} className="flex flex-col items-center gap-1.5">
                <div className="relative">
                  <AvatarRing user={user} size="sm" showOnline={false} />
                  <div className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-secondary border border-border">
                    <Mic size={8} className="text-muted-foreground" strokeWidth={2.5} />
                  </div>
                </div>
                <span className="text-[10px] text-muted-foreground truncate max-w-full text-center">
                  {user.displayName}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="px-6 pb-safe-b pb-8 space-y-4">
          <div className="flex items-center justify-center gap-3">
            {EMOJIS.map((emoji) => (
              <button
                key={emoji}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/60 text-base hover:bg-secondary transition-colors active:scale-95"
              >
                {emoji}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-center gap-8">
            <button className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary/80 text-muted-foreground hover:bg-secondary transition-colors active:scale-95">
              <Hand size={22} />
            </button>

            <button
              onClick={() => navigate('/inbox')}
              className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive text-white shadow-lg shadow-destructive/30 hover:bg-destructive/90 transition-all active:scale-95"
            >
              <Phone size={24} className="rotate-[135deg]" />
            </button>

            <button className={cn(
              'flex h-14 w-14 items-center justify-center rounded-full bg-secondary/80 text-muted-foreground hover:bg-secondary transition-colors active:scale-95'
            )}>
              <Mic size={22} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CallPage;
