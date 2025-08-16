
"use client";

import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { Folder, Search, Star, Bot, LayoutGrid } from "lucide-react";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import { Logo } from "./logo";


interface SidebarProps {
  activeView: string;
  onSelectView: (view: string) => void;
  isAutoTagging: boolean;
  onAutoTaggingChange: (value: boolean) => void;
}

function SidebarButton({
  icon,
  isActive,
  onClick,
  label,
}: {
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
      <TooltipProvider>
        <Tooltip>
            <TooltipTrigger asChild>
                <Button
                    variant="ghost"
                    onClick={onClick}
                    className={cn(
                      "w-full h-16 justify-center text-base rounded-none px-6 relative group",
                      isActive
                        ? "bg-background text-foreground"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    )}
                >
                    <div className="flex items-center">
                    {icon}
                    </div>
                </Button>
            </TooltipTrigger>
            <TooltipContent side="right">
                <p>{label}</p>
            </TooltipContent>
        </Tooltip>
    </TooltipProvider>

  );
}

export function Sidebar({ activeView, onSelectView, isAutoTagging, onAutoTaggingChange }: SidebarProps) {
  return (
    <div className="fixed top-0 left-0 h-full w-24 bg-[hsl(var(--sidebar))] flex flex-col items-center py-6 z-50">
      <a className="mb-8 px-4" href="/">
        <Logo />
      </a>
      <div className="w-full flex-1 space-y-2">
         <SidebarButton
            label="All Prompts"
            icon={<LayoutGrid className="h-6 w-6" />}
            isActive={activeView === 'All Prompts'}
            onClick={() => onSelectView('All Prompts')}
        />
        <SidebarButton
            label="Projects"
            icon={<Folder className="h-6 w-6" />}
            isActive={activeView === 'Projects' || (!['Favorites', 'Search', 'All Prompts'].includes(activeView) && activeView !== 'Projects')}
            onClick={() => onSelectView('Projects')}
        />
        <SidebarButton
            label="Favorites"
            icon={<Star className="h-6 w-6" />}
            isActive={activeView === 'Favorites'}
            onClick={() => onSelectView('Favorites')}
        />
        <SidebarButton
            label="Search"
            icon={<Search className="h-6 w-6" />}
            isActive={activeView === 'Search'}
            onClick={() => onSelectView('Search')}
        />
      </div>

       <div className="w-full flex flex-col items-center p-4 gap-4">
         <TooltipProvider>
           <Tooltip>
             <TooltipTrigger>
                <Bot className="h-6 w-6 text-white/80" />
             </TooltipTrigger>
             <TooltipContent side="right">
                <p>Toggle AI auto-tagging on paste</p>
             </TooltipContent>
           </Tooltip>
         </TooltipProvider>
        <div className="flex items-center space-x-2">
            <Switch
                id="ai-autotag"
                checked={isAutoTagging}
                onCheckedChange={onAutoTaggingChange}
            />
        </div>
      </div>
    </div>
  );
}
