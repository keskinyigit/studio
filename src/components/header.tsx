
"use client";

import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from './theme-toggle';

type HeaderProps = {
    onNewPrompt: () => void;
    onSearchChange: (query: string) => void;
}

export function Header({ onNewPrompt, onSearchChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-transparent">
        <div className="container flex h-20 items-center justify-end">
            <div className="flex items-center justify-end space-x-4">
                <nav className="flex items-center gap-4">
                    <ThemeToggle />
                    <Button onClick={onNewPrompt} className="rounded-full h-14 w-14 p-0 neumorphism-flat">
                        <PlusCircle className="h-7 w-7" />
                    </Button>
                </nav>
            </div>
      </div>
    </header>
  );
}
