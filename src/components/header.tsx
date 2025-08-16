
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
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center">
            <div className="mr-4 hidden md:flex">
                <a className="mr-6 flex items-center space-x-2" href="/">
                    <BrainCircuit className="h-6 w-6" />
                    <span className="hidden font-bold sm:inline-block">
                        PromptCraft AI
                    </span>
                </a>
            </div>
        
            <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
                <div className="w-full flex-1 md:w-auto md:flex-none">
                    <div className="relative">
                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                        type="search"
                        placeholder="Search prompts..."
                        className="w-full bg-background pl-8 md:w-[200px] lg:w-[300px]"
                        onChange={(e) => onSearchChange(e.target.value)}
                        />
                    </div>
                </div>
                <nav className="flex items-center gap-2">
                    <ThemeToggle />
                    <Button onClick={onNewPrompt}>
                        <PlusCircle className="h-4 w-4 mr-2" />
                        New Prompt
                    </Button>
                </nav>
            </div>
      </div>
    </header>
  );
}
