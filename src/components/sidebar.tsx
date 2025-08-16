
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
                      "w-full h-14 justify-center text-base rounded-lg px-6 relative group",
                      isActive
                        ? "bg-accent/20 text-accent-foreground"
                        : "text-sidebar-foreground/70 hover:bg-accent/10 hover:text-sidebar-foreground"
                    )}
                >
                    <div className="flex items-center">
                    {icon}
                    </div>
                </Button>
            </TooltipTrigger>
            <TooltipContent side="right" className="bg-popover border-border text-popover-foreground backdrop-blur-lg">
                <p>{label}</p>
            </TooltipContent>
        </Tooltip>
    </TooltipProvider>

  );
}

export function Sidebar({ activeView, onSelectView, isAutoTagging, onAutoTaggingChange }: SidebarProps) {
  return (
    <div className="fixed top-0 left-0 h-full w-20 bg-sidebar border-r border-border backdrop-blur-lg flex flex-col items-center p-3 gap-4 z-50">
      <a className="mb-4" href="/">
        <Logo className="h-12 w-12"/>
      </a>
      <div className="w-full flex-1 flex flex-col items-center gap-2">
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

       <div className="w-full flex flex-col items-center p-2 gap-3">
         <TooltipProvider>
           <Tooltip>
             <TooltipTrigger>
                <Bot className="h-5 w-5 text-muted-foreground" />
             </TooltipTrigger>
             <TooltipContent side="right" className="bg-popover border-border text-popover-foreground backdrop-blur-lg">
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
