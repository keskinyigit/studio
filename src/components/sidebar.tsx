
"use client";

import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { BrainCircuit, Folder, Search, Star } from "lucide-react";

interface SidebarProps {
  projects: string[];
  activeProject: string;
  onSelectProject: (project: string | null) => void;
}

function SidebarButton({
  label,
  icon,
  isActive,
  onClick,
}: {
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <div className="relative">
      <Button
        variant="ghost"
        onClick={onClick}
        className={cn(
          "w-full h-16 justify-start text-base rounded-none px-6",
          isActive ? "text-primary-foreground" : "text-gray-400 hover:text-white"
        )}
      >
        <div className="flex items-center gap-4">
          {icon}
          <span>{label}</span>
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

export function Sidebar({ projects, activeProject, onSelectProject }: SidebarProps) {
  return (
    <div className="fixed top-0 left-0 h-full w-24 bg-[hsl(var(--sidebar))] flex flex-col items-center py-6 z-50">
      <a className="mb-8" href="/">
        <BrainCircuit className="h-10 w-10 text-primary" />
      </a>
      <div className="w-full flex-1 space-y-2">
        <SidebarButton
            label="Search"
            icon={<Search className="h-6 w-6" />}
            isActive={activeProject === 'Search'}
            onClick={() => onSelectProject('Search')}
        />
        <SidebarButton
            label="Favorites"
            icon={<Star className="h-6 w-6" />}
            isActive={activeProject === 'Favorites'}
            onClick={() => onSelectProject('Favorites')}
        />
        <div className="my-4 border-t border-gray-700 mx-4"></div>
        {projects.map((project) => (
          <SidebarButton
            key={project}
            label={project}
            icon={<Folder className="h-6 w-6" />}
            isActive={activeProject === project}
            onClick={() => onSelectProject(project)}
          />
        ))}
      </div>
    </div>
  );
}
