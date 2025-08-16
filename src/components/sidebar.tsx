
"use client";

import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { BrainCircuit, FolderKanban, LifeBuoy, Settings } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface SidebarProps {
  projects: string[];
  activeProject: string;
  onSelectProject: (project: string | null) => void;
}

function Folder({ project, activeProject, onSelectProject }: { project: string; activeProject: string; onSelectProject: (project: string | null) => void }) {
  const isActive = activeProject === project;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div
          className={cn(
            "relative w-14 h-14"
          )}
        >
          <Button
            variant={isActive ? "secondary" : "ghost"}
            className="w-14 h-14 justify-center text-base rounded-lg glass-effect"
            onClick={() => onSelectProject(project === "All" ? 'All' : project)}
          >
            <FolderKanban className="h-6 w-6" />
          </Button>
        </div>
      </TooltipTrigger>
      <TooltipContent side="right">
        <p>{project}</p>
      </TooltipContent>
    </Tooltip>
  );
}


export function Sidebar({ projects, activeProject, onSelectProject }: SidebarProps) {
  return (
    <TooltipProvider>
      <div className="hidden md:flex flex-col w-24 border-r bg-background/50 p-6">
          <a className="mb-8 flex items-center justify-center" href="/">
              <BrainCircuit className="h-8 w-8 text-primary" />
          </a>
        <div className="space-y-2 flex flex-col items-center">
          {projects.map((project) => (
             <Folder 
                key={project} 
                project={project}
                activeProject={activeProject}
                onSelectProject={onSelectProject}
              />
          ))}
        </div>
        <div className="mt-auto space-y-2 flex flex-col items-center">
           <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" className="w-14 h-14 justify-center text-base rounded-lg">
                  <LifeBuoy className="h-6 w-6" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">
              <p>Help & Support</p>
            </TooltipContent>
          </Tooltip>
           <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" className="w-14 h-14 justify-center text-base rounded-lg">
                  <Settings className="h-6 w-6" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">
              <p>Settings</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
    </TooltipProvider>
  );
}
