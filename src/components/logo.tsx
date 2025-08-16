
import { cn } from '@/lib/utils';
import React from 'react';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("h-10 w-10 flex items-center justify-center bg-white rounded-lg", className)}>
      <div className="h-6 w-6 rounded-md bg-black" />
    </div>
  );
}
