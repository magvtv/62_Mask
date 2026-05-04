import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Pencil,
  ChevronRight,
  PlayCircle,
  LayoutList,
  EyeOff,
  Bell,
  HardDrive,
  LogOut,
} from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { AvatarRing } from '@/components/profile/AvatarRing';
import { Switch } from '@/components/ui/switch';
import { mockCurrentUser } from '@/data/mockData';
import { cn } from '@/lib/utils';
import type { SettingsItem } from '@/types';

const settingsItems: SettingsItem[] = [
  { id: 'autoplay', icon: PlayCircle, label: 'Autoplay', type: 'link' },
  { id: 'feed', icon: LayoutList, label: 'Feed Settings', type: 'link' },
  { id: 'sensitive', icon: EyeOff, label: 'Hide Sensitive Content', type: 'toggle', defaultValue: true },
  { id: 'push', icon: Bell, label: 'Push Notification', type: 'link' },
  { id: 'datasaver', icon: HardDrive, label: 'Data Saver', type: 'link' },
  { id: 'logout', icon: LogOut, label: 'Log Out', type: 'destructive' },
];

export function SettingsPage() {
  const navigate = useNavigate();
  const [toggleStates, setToggleStates] = useState<Record<string, boolean>>({
    sensitive: true,
  });

  return (
    <AppShell>
      <div className="flex flex-col flex-1 overflow-hidden">
        <div className="flex items-center justify-between px-4 pt-5 pb-4">
          <button
            onClick={() => navigate(-1)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={16} />
          </button>
          <h1 className="text-lg font-bold">Settings</h1>
          <button className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-muted-foreground hover:text-foreground transition-colors">
            <Pencil size={14} />
          </button>
        </div>

        <div className="flex flex-col items-center gap-2 py-6 border-b border-border">
          <AvatarRing user={mockCurrentUser} size="lg" showOnline />
          <div className="flex items-center gap-1.5 mt-1">
            <span className="font-bold text-lg">{mockCurrentUser.displayName}</span>
            <span className="text-primary text-xs">✓</span>
          </div>
          <span className="text-sm text-muted-foreground">{mockCurrentUser.email}</span>
        </div>

        <div className="flex-1 px-4 py-4 space-y-2 overflow-y-auto scrollbar-hide">
          {settingsItems.map((item, index) => {
            const Icon = item.icon;
            const isDestructive = item.type === 'destructive';

            return (
              <div key={item.id}>
                <button
                  className={cn(
                    'flex items-center gap-4 w-full px-4 py-3.5 rounded-2xl bg-secondary/40 hover:bg-secondary/70 transition-colors',
                    isDestructive && 'hover:bg-destructive/10'
                  )}
                  onClick={() => {
                    if (item.type === 'toggle') return;
                    if (isDestructive) navigate('/auth');
                  }}
                >
                  <div
                    className={cn(
                      'flex h-8 w-8 items-center justify-center rounded-xl bg-secondary',
                      isDestructive ? 'text-destructive' : 'text-muted-foreground'
                    )}
                  >
                    <Icon size={16} />
                  </div>

                  <span
                    className={cn(
                      'flex-1 text-sm font-medium text-left',
                      isDestructive ? 'text-destructive' : 'text-foreground'
                    )}
                  >
                    {item.label}
                  </span>

                  {item.type === 'toggle' ? (
                    <Switch
                      checked={toggleStates[item.id] ?? item.defaultValue ?? false}
                      onCheckedChange={(val) =>
                        setToggleStates((prev) => ({ ...prev, [item.id]: val }))
                      }
                    />
                  ) : (
                    <ChevronRight
                      size={16}
                      className={isDestructive ? 'text-destructive' : 'text-muted-foreground'}
                    />
                  )}
                </button>

                {index < settingsItems.length - 2 && index !== settingsItems.length - 1 && (
                  <div className="h-1" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}

export default SettingsPage;
