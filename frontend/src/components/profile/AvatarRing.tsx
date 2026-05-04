import { cn } from '@/lib/utils';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import type { User } from '@/types';

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface AvatarRingProps {
  user: User;
  size?: AvatarSize;
  showOnline?: boolean;
  className?: string;
  glowless?: boolean;
}

const sizeMap: Record<AvatarSize, string> = {
  xs: 'h-8 w-8',
  sm: 'h-10 w-10',
  md: 'h-12 w-12',
  lg: 'h-16 w-16',
  xl: 'h-20 w-20',
};

const dotSizeMap: Record<AvatarSize, string> = {
  xs: 'h-2 w-2',
  sm: 'h-2.5 w-2.5',
  md: 'h-3 w-3',
  lg: 'h-3.5 w-3.5',
  xl: 'h-4 w-4',
};

export function AvatarRing({
  user,
  size = 'md',
  showOnline = true,
  className,
  glowless = false,
}: AvatarRingProps) {
  const initials = user.displayName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className={cn('relative shrink-0', className)}>
      <Avatar
        className={cn(
          sizeMap[size],
          'ring-2 ring-primary/50 transition-all duration-200',
          !glowless && 'glow-purple-sm'
        )}
      >
        <AvatarImage src={user.avatarUrl} alt={user.displayName} />
        <AvatarFallback className="bg-gradient-to-br from-primary/40 to-purple-800/40 text-foreground font-semibold">
          {initials}
        </AvatarFallback>
      </Avatar>

      {showOnline && user.isOnline && (
        <span
          className={cn(
            'absolute bottom-0 right-0 block rounded-full bg-mask-online ring-2 ring-background',
            dotSizeMap[size]
          )}
        />
      )}
    </div>
  );
}
