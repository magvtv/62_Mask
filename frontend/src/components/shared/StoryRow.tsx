import { Plus } from 'lucide-react';
import { AvatarRing } from '@/components/profile/AvatarRing';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import type { User } from '@/types';

interface StoryRowProps {
  users: User[];
  currentUser: User;
  className?: string;
}

export function StoryRow({ users, currentUser, className }: StoryRowProps) {
  return (
    <ScrollArea orientation="horizontal" className={cn('w-full', className)}>
      <div className="flex items-end gap-3 px-4 py-3">
        <div className="relative flex flex-col items-center gap-1 shrink-0">
          <div className="relative">
            <AvatarRing user={currentUser} size="lg" showOnline={false} glowless />
            <button className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-white shadow-md">
              <Plus size={12} strokeWidth={3} />
            </button>
          </div>
          <span className="text-[10px] text-muted-foreground truncate max-w-[52px] text-center">
            Add note
          </span>
        </div>

        {users.map((user) => (
          <button
            key={user.id}
            className="flex flex-col items-center gap-1 shrink-0 transition-transform duration-200 active:scale-95"
          >
            <AvatarRing user={user} size="md" showOnline />
            <span className="text-[10px] text-muted-foreground truncate max-w-[48px] text-center">
              {user.displayName.split(' ')[0]}
            </span>
          </button>
        ))}
      </div>
    </ScrollArea>
  );
}
