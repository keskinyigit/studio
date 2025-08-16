
"use client";

import { Plus, Search, ClipboardPaste } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from './theme-toggle';
import { Input } from '@/components/ui/input';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

type HeaderProps = {
    onNewPrompt: () => void;
    onSearchChange: (query: string) => void;
    onBulkImport: () => void;
}

export function Header({ onNewPrompt, onSearchChange, onBulkImport }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-background/80 backdrop-blur-lg">
        <div className="container flex h-20 items-center justify-between">
             <div className="relative w-full max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                    placeholder="Search prompts, tags, or projects..."
                    className="pl-10 border-0 bg-transparent focus-visible:bg-card/80 focus-visible:ring-1 focus-visible:ring-primary/50 transition-all"
                    onChange={(e) => onSearchChange(e.target.value)}
                />
            </div>
            <div className="flex items-center justify-end space-x-2">
                <nav className="flex items-center gap-2">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                           <Button onClick={onBulkImport} variant="ghost" className="rounded-full h-10 w-10 p-0">
                              <ClipboardPaste className="h-5 w-5" />
                           </Button>
                        </TooltipTrigger>
                        <TooltipContent><p>Bulk Import</p></TooltipContent>
                      </Tooltip>
                      <ThemeToggle />
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button onClick={onNewPrompt} className="rounded-full h-10 w-10 p-0 shadow-md">
                              <Plus className="h-5 w-5" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent><p>New Prompt</p></TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                </nav>
            </div>
      </div>
    </header>
  );
}
