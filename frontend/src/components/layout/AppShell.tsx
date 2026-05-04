import { BottomNav } from './BottomNav';
import { cn } from '@/lib/utils';

interface AppShellProps {
  children: React.ReactNode;
  hideNav?: boolean;
  className?: string;
}

export function AppShell({ children, hideNav = false, className }: AppShellProps) {
  return (
    <div className="h-screen bg-background flex justify-center overflow-hidden">
      <div className={cn('relative w-full max-w-md h-screen bg-background flex flex-col overflow-hidden', className)}>
        <main className={cn('flex-1 flex flex-col overflow-hidden', !hideNav && 'pb-16')}>
          {children}
        </main>
        {!hideNav && <BottomNav />}
      </div>
    </div>
  );
}
