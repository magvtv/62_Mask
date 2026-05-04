import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, UserPlus, CheckCircle2, MessageCircle } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { AvatarRing } from '@/components/profile/AvatarRing';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  mockCurrentUser,
  mockUsers,
  mockStoryImages,
  mockProfileImages,
} from '@/data/mockData';

export function ProfilePage() {
  const navigate = useNavigate();

  return (
    <AppShell>
      <ScrollArea className="flex-1">
        <div className="flex flex-col">
          <div className="relative h-52">
            <div className="grid grid-cols-3 gap-0.5 h-full">
              {mockStoryImages.map((src, i) => (
                <img key={i} src={src} alt="" className="w-full h-full object-cover" />
              ))}
            </div>

            <button
              onClick={() => navigate(-1)}
              className="absolute top-4 left-4 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 backdrop-blur-sm text-white"
            >
              <ArrowLeft size={16} />
            </button>

            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2">
              <AvatarRing user={mockCurrentUser} size="xl" showOnline className="ring-4 ring-background glow-purple" />
            </div>
          </div>

          <div className="flex flex-col items-center gap-3 pt-12 px-4">
            <div className="flex items-center gap-1.5">
              <h2 className="text-xl font-bold">{mockCurrentUser.displayName}</h2>
              <CheckCircle2 size={18} className="text-primary fill-primary/20" />
            </div>

            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-mask-online" />
              <span className="text-sm text-mask-online font-medium">Online</span>
            </div>

            <p className="text-sm text-muted-foreground text-center max-w-[260px] leading-relaxed">
              {mockCurrentUser.bio}{' '}
              <button className="text-foreground font-medium">More</button>
            </p>

            <div className="flex items-center gap-3 mt-2">
              <Button variant="outline" size="icon" className="h-10 w-10 rounded-full">
                <Share2 size={16} />
              </Button>
              <Button
                size="default"
                className="px-8"
                onClick={() => navigate('/chat/daniel')}
              >
                <MessageCircle size={16} className="mr-2" />
                Message
              </Button>
              <Button variant="outline" size="icon" className="h-10 w-10 rounded-full">
                <UserPlus size={16} />
              </Button>
            </div>

            <div className="flex gap-6 w-full mt-2">
              <div className="flex flex-col gap-2 flex-1">
                <p className="text-xs text-muted-foreground">Friends Flow</p>
                <div className="flex items-center">
                  {mockUsers.slice(0, 3).map((u, i) => (
                    <img
                      key={u.id}
                      src={u.avatarUrl}
                      alt={u.displayName}
                      className="h-7 w-7 rounded-full object-cover ring-2 ring-background"
                      style={{ marginLeft: i === 0 ? 0 : -8 }}
                    />
                  ))}
                  <span className="ml-2 text-xs text-muted-foreground">+123</span>
                </div>
              </div>
              <div className="flex flex-col gap-2 flex-1">
                <p className="text-xs text-muted-foreground">Mutual Groups</p>
                <div className="flex items-center">
                  {mockUsers.slice(4, 6).map((u, i) => (
                    <img
                      key={u.id}
                      src={u.avatarUrl}
                      alt={u.displayName}
                      className="h-7 w-7 rounded-full object-cover ring-2 ring-background"
                      style={{ marginLeft: i === 0 ? 0 : -8 }}
                    />
                  ))}
                  <span className="ml-2 text-xs text-muted-foreground">+12</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 px-4">
            <div className="grid grid-cols-3 gap-0.5">
              {mockProfileImages.map((src, i) => (
                <div
                  key={i}
                  className={`overflow-hidden ${i === 1 || i === 4 ? 'row-span-1 aspect-[2/3]' : 'aspect-square'}`}
                >
                  <img src={src} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          <div className="h-6" />
        </div>
      </ScrollArea>
    </AppShell>
  );
}

export default ProfilePage;
