import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

function generateAlias(): string {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const nums = '0123456789';
  return (
    Array.from({ length: 3 }, () => letters[Math.floor(Math.random() * letters.length)]).join('') +
    Array.from({ length: 2 }, () => nums[Math.floor(Math.random() * nums.length)]).join('')
  );
}

export function AliasSetupPage() {
  const navigate = useNavigate();
  const [alias, setAlias] = useState(generateAlias());
  const [confirmed, setConfirmed] = useState(false);

  const isValid = /^[A-Z]{3}[0-9]{2}$/.test(alias.toUpperCase());

  const handleConfirm = () => {
    if (!isValid) return;
    setConfirmed(true);
    setTimeout(() => navigate('/inbox'), 1200);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col px-6 py-8">
      <button
        onClick={() => navigate('/auth')}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8 w-fit"
      >
        <ArrowLeft size={20} />
        <span className="text-sm">Back</span>
      </button>

      <div className="flex flex-col gap-2 mb-10">
        <h1 className="text-2xl font-bold">Create your alias</h1>
        <p className="text-sm text-muted-foreground">
          This is your anonymous identity. It cannot be changed later.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-foreground">Your Alias</label>
          <Input
            value={alias}
            onChange={(e) => setAlias(e.target.value.toUpperCase().slice(0, 5))}
            placeholder="e.g. ZRW42"
            className="text-center text-2xl font-bold tracking-[0.3em] h-14 text-foreground"
            maxLength={5}
          />
          <p className="text-xs text-muted-foreground text-center">
            Format: 3 letters + 2 numbers (e.g. ZRW42)
          </p>
        </div>

        <button
          onClick={() => setAlias(generateAlias())}
          className="text-sm text-primary hover:text-primary/80 transition-colors text-center"
        >
          ↻ Generate a new alias
        </button>

        <div className="flex items-start gap-3 p-4 rounded-2xl bg-secondary/60 border border-border">
          <AlertCircle size={16} className="text-amber-400 mt-0.5 shrink-0" />
          <p className="text-xs text-muted-foreground leading-relaxed">
            Your alias is your permanent identity on Mask. You have one chance to customize it. Choose wisely.
          </p>
        </div>

        {confirmed ? (
          <div className="flex items-center justify-center gap-2 text-mask-online">
            <CheckCircle2 size={20} />
            <span className="text-sm font-medium">Alias confirmed! Entering Mask...</span>
          </div>
        ) : (
          <Button
            size="lg"
            className="w-full"
            disabled={!isValid}
            onClick={handleConfirm}
          >
            Confirm Alias — {alias.toUpperCase() || '?????'}
          </Button>
        )}
      </div>
    </div>
  );
}
