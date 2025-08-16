
"use client";

import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from './theme-toggle';

type HeaderProps = {
    onNewPrompt: () => void;
    onSearchChange: (query: string) => void;
}

export function Header({ onNewPrompt, onSearchChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-lg">
        <div className="container flex h-20 items-center justify-end">
            <div className="flex items-center justify-end space-x-2">
                <nav className="flex items-center gap-2">
                    <ThemeToggle />
                    <Button onClick={onNewPrompt} variant="outline" className="rounded-full h-10 w-10 p-0">
                        <Plus className="h-5 w-5" />
                    </Button>
                </nav>
            </div>
      </div>
    </header>
  );
}
