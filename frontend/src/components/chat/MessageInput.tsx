import { useState } from 'react';
import { Plus, Mic, Send } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface MessageInputProps {
  onSend?: (text: string) => void;
  placeholder?: string;
  className?: string;
}

export function MessageInput({
  onSend,
  placeholder = 'Type Message...',
  className,
}: MessageInputProps) {
  const [value, setValue] = useState('');

  const handleSend = () => {
    if (!value.trim()) return;
    onSend?.(value.trim());
    setValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div
      className={cn(
        'flex items-center gap-3 border-t border-border bg-card/80 backdrop-blur-sm px-4 py-3',
        className
      )}
    >
      <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors shrink-0">
        <Plus size={16} className="text-primary" />
        <span className="font-medium">New</span>
      </button>

      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="flex-1 h-9 bg-secondary/40 border-secondary focus-visible:ring-0 focus-visible:border-primary/50"
      />

      <div className="flex items-center gap-2 shrink-0">
        <button className="text-muted-foreground hover:text-foreground transition-colors">
          <Mic size={18} />
        </button>
        <button
          onClick={handleSend}
          className={cn(
            'text-muted-foreground hover:text-primary transition-colors',
            value.trim() && 'text-primary'
          )}
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
