
"use client";

import type { Prompt } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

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
        className={cn("cursor-pointer bg-card transition-all duration-200 hover:shadow-xl hover:-translate-y-1")}
      >
        <CardHeader>
          <CardTitle className="text-base font-bold">{prompt.title}</CardTitle>
          <CardDescription>Project: {prompt.project}</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-3">{prompt.snippet}</p>
        </CardContent>
        <CardFooter className="flex flex-col items-start gap-2">
          <div className="flex flex-wrap gap-1">
              {prompt.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
              ))}
          </div>
          <div className="flex justify-between w-full text-xs text-muted-foreground pt-2">
              <span>{prompt.category}</span>
              <span>v{prompt.version}</span>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
