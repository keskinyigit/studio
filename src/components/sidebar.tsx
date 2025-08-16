
"use client";

import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { BrainCircuit, Folder, LifeBuoy, Settings } from "lucide-react";

interface SidebarProps {
  projects: string[];
  activeProject: string;
  onSelectProject: (project: string | null) => void;
}

export function Sidebar({ projects, activeProject, onSelectProject }: SidebarProps) {
  return (
    <div className="hidden md:flex flex-col w-72 border-r bg-background p-6">
        <a className="mb-8 flex items-center space-x-2" href="/">
            <BrainCircuit className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">
                PromptCraft
            </span>
        </a>
      <h2 className="text-base font-semibold text-muted-foreground px-4 mb-3">Folders</h2>
      <div className="space-y-1">
        {projects.map((project) => (
          <Button
            key={project}
            variant={activeProject === project ? "secondary" : "ghost"}
            className="w-full justify-start h-12 text-base"
            onClick={() => onSelectProject(project === "All" ? 'All' : project)}
          >
            <Folder className="mr-3 h-5 w-5" />
            {project}
          </Button>
        ))}
      </div>
      <div className="mt-auto space-y-1">
         <Button variant="ghost" className="w-full justify-start h-12 text-base">
            <LifeBuoy className="mr-3 h-5 w-5" />
            Help & Support
          </Button>
          <Button variant="ghost" className="w-full justify-start h-12 text-base">
            <Settings className="mr-3 h-5 w-5" />
            Settings
          </Button>
      </div>
    </div>
  );
}
