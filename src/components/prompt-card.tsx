
"use client";

import type { Prompt } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Folder, Move, Copy, Star, Edit } from 'lucide-react';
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
    transition: 'transform 300ms ease-in-out',
  };

  const stopPropagation = (e: React.MouseEvent) => e.stopPropagation();
  
  return (
    <div ref={setNodeRef} style={style} {...attributes}>
       <Card 
        className="cursor-pointer transition-all duration-300 group flex flex-col h-full 
                   bg-card/60 border border-white/10 shadow-lg hover:shadow-primary/20 
                   hover:-translate-y-2 backdrop-blur-xl"
      >
        <CardHeader className="flex-grow pb-2" {...listeners}>
            <CardTitle className="text-base font-semibold leading-tight font-sans truncate">{prompt.title}</CardTitle>
            <CardDescription className="flex items-center pt-1 text-xs text-muted-foreground">
              <Folder className="w-3 h-3 mr-1.5"/> 
              {prompt.project}
            </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow py-2">
          <p className="text-sm text-muted-foreground line-clamp-3 font-sans">{prompt.content}</p>
        </CardContent>
        <CardFooter className="flex flex-col items-start gap-4 p-4">
          <div className="flex flex-wrap gap-1.5">
              {prompt.tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="secondary" className="font-normal rounded-md">{tag}</Badge>
              ))}
          </div>
          <div className="w-full flex justify-end items-center gap-1" onClick={stopPropagation}>
            <TooltipProvider delayDuration={100}>
              <Tooltip>
                <TooltipTrigger asChild>
                   <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg" onClick={onToggleFavorite}>
                      <Star className={cn("h-4 w-4", prompt.isFavorite ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground")} />
                   </Button>
                </TooltipTrigger>
                <TooltipContent><p>Favorite</p></TooltipContent>
              </Tooltip>
              <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg" onClick={onCopy}>
                      <Copy className="h-4 w-4 text-muted-foreground" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent><p>Copy</p></TooltipContent>
              </Tooltip>
              <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg" onClick={onEdit}>
                      <Edit className="h-4 w-4 text-muted-foreground" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent><p>Edit</p></TooltipContent>
              </Tooltip>
             <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg">
                  <Move className="h-4 w-4 text-muted-foreground" />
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
