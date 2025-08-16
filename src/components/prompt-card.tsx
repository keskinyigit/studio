
"use client";

import type { Prompt } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Folder, Move, Copy, Star } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from './ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

type PromptCardProps = {
  prompt: Prompt;
  projects: string[];
  onEdit: () => void;
  onMove: (promptId: string, newProject: string) => void;
  onCopy: () => void;
  onToggleFavorite: () => void;
};

export function PromptCard({ prompt, projects, onEdit, onMove, onCopy, onToggleFavorite }: PromptCardProps) {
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

  const stopPropagation = (e: React.MouseEvent) => e.stopPropagation();
  
  return (
    <div ref={setNodeRef} style={style} {...attributes}>
      <Card
        onClick={onEdit}
        className={cn("cursor-pointer transition-all duration-300 group flex flex-col h-full neumorphism-flat border-none")}
      >
        <CardHeader className="flex-grow">
          <div className="flex justify-between items-start">
            <div {...listeners} className="cursor-grab flex-grow">
              <CardTitle className="text-lg font-bold leading-tight font-sans">{prompt.title}</CardTitle>
              <CardDescription className="flex items-center pt-1 font-mono text-sm">
                <Folder className="w-4 h-4 mr-2 text-muted-foreground"/> 
                {prompt.project}
              </CardDescription>
            </div>
             <div onClick={stopPropagation}>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                       <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={onToggleFavorite}>
                          <Star className={cn("h-4 w-4", prompt.isFavorite ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground")} />
                       </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Favorite</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
             </div>
          </div>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-sm text-muted-foreground line-clamp-3 font-sans">{prompt.content}</p>
        </CardContent>
        <CardFooter className="flex flex-col items-start gap-4 pt-4">
          <div className="flex flex-wrap gap-2">
              {prompt.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="font-mono font-normal rounded-lg">{tag}</Badge>
              ))}
          </div>
          <div className="w-full flex justify-end items-center gap-1" onClick={stopPropagation}>
            <TooltipProvider>
              <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={onCopy}>
                      <Copy className="h-4 w-4 text-muted-foreground" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent><p>Copy</p></TooltipContent>
              </Tooltip>
             <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="rounded-lg">
                  <Move className="h-4 w-4 mr-2" />
                  Move
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {projects.filter(p => p !== 'All' && p !== prompt.project).map(project => (
                  <DropdownMenuItem key={project} onClick={() => onMove(prompt.id, project)}>
                    <span>{project}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            </TooltipProvider>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
