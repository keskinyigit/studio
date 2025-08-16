
import { cn } from '@/lib/utils';
import React from 'react';

export function Logo({ className }: { className?: string }) {
  return (
     <div className={cn("flex items-center justify-center text-sidebar-foreground", className)}>
        <h1 className="text-lg font-bold tracking-tighter animate-logo-pulse">RECALL</h1>
    </div>
  );
}
