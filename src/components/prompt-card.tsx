
"use client";

import type { Prompt } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Folder, Move } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from './ui/button';

type PromptCardProps = {
  prompt: Prompt;
  projects: string[];
  onEdit: () => void;
  onMove: (promptId: string, newProject: string) => void;
};

export function PromptCard({ prompt, projects, onEdit, onMove }: PromptCardProps) {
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

  const handleMoveClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent the card's onEdit from firing
  }
  
  return (
    <div ref={setNodeRef} style={style} {...attributes}>
      <Card
        onClick={onEdit}
        className={cn("cursor-pointer transition-all duration-300 group flex flex-col h-full neumorphism-flat border-none")}
      >
        <CardHeader className="flex-grow">
          <div {...listeners} className="cursor-grab">
            <CardTitle className="text-lg font-bold leading-tight font-sans">{prompt.title}</CardTitle>
            <CardDescription className="flex items-center pt-1 font-mono text-sm">
              <Folder className="w-4 h-4 mr-2 text-muted-foreground"/> 
              {prompt.project}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-sm text-muted-foreground line-clamp-4 font-sans">{prompt.content}</p>
        </CardContent>
        <CardFooter className="flex flex-col items-start gap-3 pt-4">
          <div className="flex flex-wrap gap-2">
              {prompt.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="font-mono font-normal rounded-lg">{tag}</Badge>
              ))}
          </div>
          <div className="w-full flex justify-end" onClick={handleMoveClick}>
             <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="rounded-lg">
                  <Move className="h-4 w-4 mr-2" />
                  Move
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="neumorphism-flat">
                {projects.filter(p => p !== 'All' && p !== prompt.project).map(project => (
                  <DropdownMenuItem key={project} onClick={() => onMove(prompt.id, project)}>
                    <span>{project}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
