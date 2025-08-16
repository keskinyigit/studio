
"use client";

import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { Folder, Search, Star } from "lucide-react";

interface SidebarProps {
  activeView: string;
  onSelectView: (view: string) => void;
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
    <div className="relative group">
       <Button
        variant="ghost"
        onClick={onClick}
        className={cn(
          "w-full h-16 justify-center text-base rounded-none px-6 relative",
          isActive ? "text-primary-foreground" : "text-gray-400 hover:text-white"
        )}
      >
        <div className="flex items-center">
          {icon}
        </div>
      </Button>
      {isActive && (
        <div
          className="absolute -right-[1px] top-0 h-full w-[41px] bg-background"
          style={{
            clipPath: 'path("M 0 0 L 40 18 C 30 20, 30 44, 40 46 L 0 64 Z")',
          }}
        ></div>
      )}
    </div>
  );
}

export function Sidebar({ activeView, onSelectView }: SidebarProps) {
  return (
    <div className="fixed top-0 left-0 h-full w-24 bg-[hsl(var(--sidebar))] flex flex-col items-center py-6 z-50">
      <a className="mb-8 font-mono text-2xl font-bold text-primary" href="/">
        Recall
      </a>
      <div className="w-full flex-1 space-y-2">
        <SidebarButton
            label="Projects"
            icon={<Folder className="h-6 w-6" />}
            isActive={activeView === 'Projects'}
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
    </div>
  );
}
