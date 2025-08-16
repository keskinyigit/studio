
"use client";

import type { Prompt } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Folder } from 'lucide-react';

type PromptCardProps = {
  prompt: Prompt;
  onEdit: () => void;
};

export function PromptCard({ prompt, onEdit }: PromptCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({id: prompt.id});

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  
  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <Card
        onClick={onEdit}
        className={cn("cursor-pointer bg-card transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group border-none shadow-sm")}
      >
        <CardHeader>
          <CardTitle className="text-lg font-bold leading-tight font-sans">{prompt.title}</CardTitle>
          <CardDescription className="flex items-center pt-1 font-mono">
            <Folder className="w-4 h-4 mr-2 text-muted-foreground"/> 
            {prompt.project}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-4 font-sans">{prompt.content}</p>
        </CardContent>
        <CardFooter className="flex flex-col items-start gap-3 pt-4">
          <div className="flex flex-wrap gap-2">
              {prompt.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="font-mono font-normal">{tag}</Badge>
              ))}
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
