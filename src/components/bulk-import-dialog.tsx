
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
import { splitPrompts } from '@/ai/flows/split-prompts-flow';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type BulkImportDialogProps = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onSave: (prompts: string[]) => void;
};

export function BulkImportDialog({ isOpen, setIsOpen, onSave }: BulkImportDialogProps) {
  const [text, setText] = useState('');
  const [parsedPrompts, setParsedPrompts] = useState<string[]>([]);
  const [isSplitting, setIsSplitting] = useState(false);
  const { toast } = useToast();

  const handleSplit = async () => {
    setIsSplitting(true);
    setParsedPrompts([]);
    try {
      const result = await splitPrompts(text);
      if (result && result.prompts) {
        setParsedPrompts(result.prompts);
      } else {
        throw new Error("Failed to get a valid response from the AI.");
      }
    } catch (error) {
      console.error("Error splitting prompts:", error);
      toast({
        variant: "destructive",
        title: "Splitting Failed",
        description: "Could not split the prompts. Please check your input and try again.",
      });
    } finally {
      setIsSplitting(false);
    }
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
            Paste your text below. The AI will intelligently split the text into individual prompts.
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
                 <Button onClick={handleSplit} disabled={!text.trim() || isSplitting}>
                    {isSplitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Split Prompts
                </Button>
            </div>
            <div className="flex flex-col gap-4">
                 <h3 className="text-sm font-medium">Parsed Prompts Preview ({parsedPrompts.length})</h3>
                <ScrollArea className="h-[300px] md:h-[400px] w-full rounded-md border border-input p-4 bg-background/50">
                    {isSplitting ? (
                         <div className="flex items-center justify-center h-full">
                            <p className="text-sm text-muted-foreground flex items-center gap-2">
                                <Loader2 className="h-4 w-4 animate-spin" />
                                AI is working its magic...
                            </p>
                        </div>
                    ) : parsedPrompts.length > 0 ? (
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
                 <Button onClick={handleSave} disabled={parsedPrompts.length === 0 || isSplitting}>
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
