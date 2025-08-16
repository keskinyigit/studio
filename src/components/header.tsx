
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
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                    type="search"
                    placeholder="Search prompts..."
                    className="h-14 w-full neumorphism-inset pl-12 md:w-[250px] lg:w-[320px] border-none rounded-full"
                    onChange={(e) => onSearchChange(e.target.value)}
                    />
                </div>
            </div>
        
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
