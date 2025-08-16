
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
            "relative w-16 h-16"
          )}
        >
          <Button
            variant="ghost"
            className={cn(
                "w-16 h-16 justify-center text-base rounded-2xl",
                isActive ? "neumorphism-pressed" : "neumorphism-flat"
            )}
            onClick={() => onSelectProject(project === "All" ? 'All' : project)}
          >
            <FolderKanban className={cn("h-7 w-7", isActive && "text-primary")} />
          </Button>
        </div>
      </TooltipTrigger>
      <TooltipContent side="right" className="neumorphism-flat border-none">
        <p>{project}</p>
      </TooltipContent>
    </Tooltip>
  );
}


export function Sidebar({ projects, activeProject, onSelectProject }: SidebarProps) {
  return (
    <TooltipProvider>
      <div className="hidden md:flex flex-col w-28 border-r bg-transparent p-6">
          <a className="mb-8 flex items-center justify-center" href="/">
              <BrainCircuit className="h-10 w-10 text-primary" />
          </a>
        <div className="space-y-4 flex flex-col items-center">
          {projects.map((project) => (
             <Folder 
                key={project} 
                project={project}
                activeProject={activeProject}
                onSelectProject={onSelectProject}
              />
          ))}
        </div>
        <div className="mt-auto space-y-4 flex flex-col items-center">
           <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" className="w-16 h-16 justify-center text-base rounded-2xl neumorphism-flat">
                  <LifeBuoy className="h-7 w-7" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right" className="neumorphism-flat border-none">
              <p>Help & Support</p>
            </TooltipContent>
          </Tooltip>
           <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" className="w-16 h-16 justify-center text-base rounded-2xl neumorphism-flat">
                  <Settings className="h-7 w-7" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right" className="neumorphism-flat border-none">
              <p>Settings</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
    </TooltipProvider>
  );
}
