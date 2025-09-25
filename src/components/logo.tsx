import { KeyRound } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={cn("flex items-center gap-x-2 text-primary", className)}>
      <KeyRound className="h-8 w-8" />
      <span className="text-3xl font-bold font-headline">
        Scaplet-Dashboard
      </span>
    </div>
  );
};
