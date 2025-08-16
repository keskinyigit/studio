
"use client";

import type { Prompt } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Folder, Move, Copy, Star, Edit, Bot, Braces } from 'lucide-react';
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
  onCopyJson: () => void;
};

export function PromptCard({ prompt, projects, onEdit, onMove, onCopy, onToggleFavorite, onCopyJson }: PromptCardProps) {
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

  const handleButtonClick = (e: React.MouseEvent, action: () => void) => {
    e.stopPropagation();
    action();
  }
  
  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      {...attributes} 
      onClick={onEdit}
    >
       <Card 
        className="cursor-pointer transition-all duration-300 group flex flex-col h-full 
                   bg-card/60 border border-white/10 shadow-lg hover:shadow-primary/20 
                   hover:-translate-y-2 backdrop-blur-xl"
      >
        <CardHeader className="flex-grow pb-2" {...listeners}>
            <CardTitle className="text-sm font-semibold leading-tight font-sans truncate">{prompt.title}</CardTitle>
            <CardDescription className="flex items-center pt-1 text-xs text-muted-foreground">
              <Folder className="w-3 h-3 mr-1.5"/> 
              {prompt.project}
            </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow py-2">
          <p className="text-xs text-muted-foreground line-clamp-3 font-sans">{prompt.content}</p>
        </CardContent>
        <CardFooter className="flex flex-col items-start gap-2.5 p-3">
          <div className="flex flex-wrap gap-1.5">
              {prompt.tags.slice(0, 2).map((tag) => (
                <Badge key={tag} variant="secondary" className="font-normal text-xs rounded-md">{tag}</Badge>
              ))}
              {prompt.usedWith && (
                 <Badge variant="outline" className="font-normal text-xs rounded-md flex items-center gap-1">
                    <Bot size={12} />
                    {prompt.usedWith}
                  </Badge>
              )}
          </div>
          <div className="w-full flex justify-end items-center gap-0.5">
            <TooltipProvider delayDuration={100}>
              <Tooltip>
                <TooltipTrigger asChild>
                   <Button variant="ghost" size="icon" className="h-7 w-7 rounded-lg" onClick={(e) => handleButtonClick(e, onToggleFavorite)}>
                      <Star className={cn("h-3.5 w-3.5", prompt.isFavorite ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground")} />
                   </Button>
                </TooltipTrigger>
                <TooltipContent><p>Favorite</p></TooltipContent>
              </Tooltip>
              <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-7 w-7 rounded-lg" onClick={(e) => handleButtonClick(e, onCopy)}>
                      <Copy className="h-3.5 w-3.5 text-muted-foreground" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent><p>Copy</p></TooltipContent>
              </Tooltip>
               <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-7 w-7 rounded-lg" onClick={(e) => handleButtonClick(e, onCopyJson)}>
                      <Braces className="h-3.5 w-3.5 text-muted-foreground" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent><p>Copy as JSON</p></TooltipContent>
              </Tooltip>
              <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-7 w-7 rounded-lg" onClick={(e) => handleButtonClick(e, onEdit)}>
                      <Edit className="h-3.5 w-3.5 text-muted-foreground" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent><p>Edit</p></TooltipContent>
              </Tooltip>
             <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-7 w-7 rounded-lg" onClick={(e) => e.stopPropagation()}>
                  <Move className="h-3.5 w-3.5 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent onClick={(e) => e.stopPropagation()}>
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
