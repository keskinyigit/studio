
"use client";

import type { Prompt } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

type PromptCardProps = {
  prompt: Prompt;
  onClick: () => void;
};

export function PromptCard({ prompt, onClick }: PromptCardProps) {
  return (
    <Card 
      onClick={onClick}
      className={cn(
          "cursor-pointer bg-card/80 transition-all duration-200 hover:shadow-xl hover:-translate-y-1",
          prompt.color
      )}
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
  );
}
