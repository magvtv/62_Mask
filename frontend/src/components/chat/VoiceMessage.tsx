import { useState } from 'react';
import { Play, Pause } from 'lucide-react';
import { cn } from '@/lib/utils';

interface VoiceMessageProps {
  duration: string;
  isSent?: boolean;
  className?: string;
}

const WAVEFORM_HEIGHTS = [3, 6, 10, 8, 14, 7, 12, 9, 11, 5, 13, 7, 10, 6, 14, 8, 4, 9, 11, 6];

export function VoiceMessage({ duration, isSent = false, className }: VoiceMessageProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div
      className={cn(
        'flex items-center gap-3 px-3 py-2 rounded-2xl min-w-[180px]',
        isSent ? 'bg-mask-bubble-out' : 'bg-mask-bubble-in',
        className
      )}
    >
      <button
        onClick={() => setIsPlaying((p) => !p)}
        className={cn(
          'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white transition-all duration-200 active:scale-95',
          isSent ? 'bg-primary' : 'bg-primary/80'
        )}
      >
        {isPlaying ? (
          <Pause size={14} fill="currentColor" />
        ) : (
          <Play size={14} fill="currentColor" />
        )}
      </button>

      <div className="flex items-end gap-[2px] h-8">
        {WAVEFORM_HEIGHTS.map((h, i) => (
          <div
            key={i}
            style={{ height: `${h}px` }}
            className={cn(
              'w-[2px] rounded-full transition-colors duration-300',
              isPlaying && i < 8
                ? 'bg-primary'
                : isSent
                ? 'bg-white/50'
                : 'bg-white/30'
            )}
          />
        ))}
      </div>

      <span className="text-xs text-muted-foreground shrink-0">{duration}</span>
    </div>
  );
}
