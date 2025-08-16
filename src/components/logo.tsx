
import { cn } from '@/lib/utils';
import React from 'react';

export function Logo({ className }: { className?: string }) {
  return (
     <div className={cn("flex items-center justify-center text-sidebar-foreground", className)}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn("w-8 h-8 animate-logo-pulse", className)}
        >
          <path d="M8 12h.01" />
          <path d="M12 12h.01" />
          <path d="M16 12h.01" />
          <path d="M8.5 16.5h.01" />
          <path d="M15.5 16.5h.01" />
          <path d="M12 7.5a4.5 4.5 0 0 1 4.5 4.5" />
          <path d="M12 7.5a4.5 4.5 0 0 0-4.5 4.5" />
          <path d="M7 16.5a4.5 4.5 0 0 0 4.5-4.5" />
           <path d="M17 16.5a4.5 4.5 0 0 0-4.5-4.5" />
        </svg>
    </div>
  );
}
