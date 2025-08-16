
"use client";

import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { Folder } from "lucide-react";

interface SidebarProps {
  projects: string[];
  activeProject: string;
  onSelectProject: (project: string | null) => void;
}

export function Sidebar({ projects, activeProject, onSelectProject }: SidebarProps) {
  return (
    <div className="hidden md:block w-64 border-r bg-card/50 p-4">
      <h2 className="text-lg font-semibold mb-4">Projects</h2>
      <div className="space-y-2">
        {projects.map((project) => (
          <Button
            key={project}
            variant={activeProject === project ? "secondary" : "ghost"}
            className="w-full justify-start"
            onClick={() => onSelectProject(project === "All" ? null : project)}
          >
            <Folder className="mr-2 h-4 w-4" />
            {project}
          </Button>
        ))}
      </div>
    </div>
  );
}
