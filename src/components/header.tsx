
"use client";

import { BrainCircuit, PlusCircle, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ThemeToggle } from './theme-toggle';

type HeaderProps = {
    onNewPrompt: () => void;
    onSearchChange: (query: string) => void;
}

export function Header({ onNewPrompt, onSearchChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-transparent">
        <div className="container flex h-20 items-center">
             <div className="mr-auto flex items-center gap-4">
                 <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                    type="search"
                    placeholder="Search prompts..."
                    className="h-12 w-full bg-input pl-10 md:w-[250px] lg:w-[320px] border-none rounded-full shadow-sm"
                    onChange={(e) => onSearchChange(e.target.value)}
                    />
                </div>
            </div>
        
            <div className="flex items-center justify-end space-x-2">
                <nav className="flex items-center gap-2">
                    <ThemeToggle />
                    <Button onClick={onNewPrompt} className="rounded-full h-12 shadow-sm glass-effect">
                        <PlusCircle className="h-5 w-5 mr-2" />
                        New Prompt
                    </Button>
                </nav>
            </div>
      </div>
    </header>
  );
}
