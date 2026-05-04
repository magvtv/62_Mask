import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Eye, EyeOff } from 'lucide-react';

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-between px-6 py-12 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-10%] w-80 h-80 rounded-full bg-purple-800/10 blur-3xl" />
      </div>

      <div className="flex flex-col items-center gap-3 mt-12 z-10">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-purple-800/30 ring-2 ring-primary/50 glow-purple">
          <EyeOff size={36} className="text-primary" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-gradient-primary">Mask</h1>
        <p className="text-sm text-muted-foreground text-center max-w-xs leading-relaxed">
          "Give him a mask, and he will tell you the truth."
        </p>
        <p className="text-xs text-muted-foreground/60 text-center">~ Oscar Wilde</p>
      </div>

      <div className="flex flex-col gap-6 w-full z-10 max-w-xs">
        <div className="flex flex-col gap-2 text-center">
          <h2 className="text-xl font-semibold">Anonymous. Honest. Safe.</h2>
          <p className="text-sm text-muted-foreground">
            Receive and send anonymous feedback in a trusted environment.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <Button
            size="lg"
            className="w-full text-base font-semibold"
            onClick={() => navigate('/auth/alias')}
          >
            Get Started
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full text-base"
            onClick={() => navigate('/inbox')}
          >
            <Eye size={16} className="mr-2" />
            I have an alias
          </Button>
        </div>

        <p className="text-center text-xs text-muted-foreground">
          No email required · No identity exposed
        </p>
      </div>
    </div>
  );
}
