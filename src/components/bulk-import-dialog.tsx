
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from './ui/separator';

type BulkImportDialogProps = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onSave: (prompts: string[]) => void;
};

export function BulkImportDialog({ isOpen, setIsOpen, onSave }: BulkImportDialogProps) {
  const [text, setText] = useState('');
  const [parsedPrompts, setParsedPrompts] = useState<string[]>([]);

  const handleParse = () => {
    // Split by two or more newlines (i.e., one or more blank lines)
    const prompts = text.split(/\n{2,}/).filter(p => p.trim() !== '');
    setParsedPrompts(prompts);
  };

  const handleSave = () => {
    onSave(parsedPrompts);
    setText('');
    setParsedPrompts([]);
  };
  
  const handleClose = () => {
    setIsOpen(false);
    setText('');
    setParsedPrompts([]);
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[725px] bg-card/60 border border-white/10 backdrop-blur-xl shadow-2xl">
        <DialogHeader>
          <DialogTitle>Bulk Import Prompts</DialogTitle>
          <DialogDescription>
            Paste your text below. Prompts separated by at least one blank line will be imported individually.
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
            <div className="flex flex-col gap-4">
                <h3 className="text-sm font-medium">Paste Your Text Here</h3>
                <Textarea 
                    placeholder="Paste your prompts here..."
                    className="h-full min-h-[300px] md:min-h-[400px] bg-background/50"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                 <Button onClick={handleParse} disabled={!text.trim()}>
                    Split Prompts
                </Button>
            </div>
            <div className="flex flex-col gap-4">
                 <h3 className="text-sm font-medium">Parsed Prompts Preview</h3>
                <ScrollArea className="h-[300px] md:h-[400px] w-full rounded-md border border-input p-4 bg-background/50">
                    {parsedPrompts.length > 0 ? (
                        <div className="space-y-4">
                        {parsedPrompts.map((prompt, index) => (
                            <div key={index}>
                                <p className="text-sm text-muted-foreground line-clamp-4">{prompt}</p>
                                {index < parsedPrompts.length - 1 && <Separator className="mt-4"/>}
                            </div>
                        ))}
                        </div>
                    ) : (
                        <div className="flex items-center justify-center h-full">
                            <p className="text-sm text-muted-foreground">Prompts will be shown here after splitting.</p>
                        </div>
                    )}
                </ScrollArea>
                 <Button onClick={handleSave} disabled={parsedPrompts.length === 0}>
                    Create {parsedPrompts.length > 0 ? parsedPrompts.length : ''} Prompts
                </Button>
            </div>
        </div>

        <DialogFooter>
          <Button type="button" variant="ghost" onClick={handleClose}>Cancel</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
