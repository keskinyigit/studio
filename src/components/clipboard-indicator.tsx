
"use client";

import { ClipboardPaste } from 'lucide-react';

export function ClipboardIndicator() {
  return (
    <div className="fixed bottom-10 right-10 z-50 animate-in fade-in slide-in-from-bottom-10 duration-500">
      <div className="bg-primary text-primary-foreground rounded-full p-4 shadow-lg flex items-center gap-3">
        <ClipboardPaste className="h-6 w-6 animate-pulse" />
        <span className="font-semibold text-sm">Prompt imported from clipboard!</span>
      </div>
    </div>
  );
}
