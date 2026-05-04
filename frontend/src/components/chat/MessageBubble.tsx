import { cn } from '@/lib/utils';
import { VoiceMessage } from './VoiceMessage';
import { AvatarRing } from '@/components/profile/AvatarRing';
import type { Message, User } from '@/types';

interface MessageBubbleProps {
  message: Message;
  isSent: boolean;
  sender?: User;
}

export function MessageBubble({ message, isSent, sender }: MessageBubbleProps) {
  return (
    <div
      className={cn(
        'flex items-end gap-2 mb-4',
        isSent ? 'flex-row-reverse' : 'flex-row'
      )}
    >
      {!isSent && sender && (
        <AvatarRing user={sender} size="xs" showOnline={false} className="mb-1 shrink-0" />
      )}

      <div className={cn('max-w-[72%]', isSent ? 'items-end' : 'items-start', 'flex flex-col gap-1')}>
        {message.type === 'text' && (
          <div
            className={cn(
              'px-4 py-2.5 text-sm leading-relaxed',
              isSent
                ? 'bg-mask-bubble-out text-foreground rounded-2xl rounded-tr-sm'
                : 'bg-mask-bubble-in text-foreground rounded-2xl rounded-tl-sm'
            )}
          >
            {message.content}
          </div>
        )}

        {message.type === 'image' && message.imageUrl && (
          <div
            className={cn(
              'overflow-hidden',
              isSent ? 'rounded-2xl rounded-tr-sm' : 'rounded-2xl rounded-tl-sm'
            )}
          >
            <img
              src={message.imageUrl}
              alt="Shared image"
              className="w-48 h-48 object-cover"
            />
          </div>
        )}

        {message.type === 'voice' && message.duration && (
          <VoiceMessage duration={message.duration} isSent={isSent} />
        )}

        <span
          className={cn(
            'text-[10px] text-muted-foreground px-1',
            isSent ? 'text-right' : 'text-left'
          )}
        >
          {message.timestamp}
        </span>
      </div>

      {isSent && sender && (
        <AvatarRing user={sender} size="xs" showOnline={false} className="mb-1 shrink-0" />
      )}
    </div>
  );
}
