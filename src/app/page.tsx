
"use client";

import { useState, useEffect, useMemo } from 'react';
import type { Prompt } from '@/lib/types';
import { aiTagging } from '@/ai/flows/ai-tagging';
import { Header } from '@/components/header';
import { PromptCard } from '@/components/prompt-card';
import { PromptDialog } from '@/components/prompt-dialog';
import { ClipboardIndicator } from '@/components/clipboard-indicator';
import { DndContext, closestCenter, type DragEndEvent, useDroppable } from '@dnd-kit/core';
import { SortableContext, arrayMove, rectSortingStrategy } from '@dnd-kit/sortable';
import { Sidebar } from '@/components/sidebar';

const initialPrompts: Prompt[] = [
  {
    id: '1',
    title: 'Generate Sci-Fi Story Ideas',
    content: 'Create a list of 10 unique sci-fi story concepts. Each concept should include a protagonist, a setting, and a central conflict. Focus on themes of artificial intelligence, space exploration, and post-apocalyptic societies. The tone should be thought-provoking and slightly dystopian.',
    snippet: 'Create a list of 10 unique sci-fi story concepts. Each concept should include a protagonist, a setting...',
    tags: ['creative writing', 'sci-fi', 'ideas'],
    category: 'Writing',
    project: 'Novel In-Progress',
  },
  {
    id: '2',
    title: 'Marketing Copy for New Headphones',
    content: 'Write compelling marketing copy for a new line of noise-cancelling headphones. Highlight key features like battery life, sound quality, and comfort. Create a short, medium, and long version of the copy. Target audience: young professionals and students.',
    snippet: 'Write compelling marketing copy for a new line of noise-cancelling headphones...',
    tags: ['marketing', 'copywriting', 'product'],
    category: 'Business',
    project: 'AudioLaunch Q4',
  },
  {
    id: '3',
    title: 'Translate English to French',
    content: 'Translate the following business email from English to formal French: "Dear Team, Please find attached the quarterly report. We will discuss the findings in our meeting on Friday. Best regards, Management"',
    snippet: 'Translate the following business email from English to formal French...',
    tags: ['translation', 'french', 'email'],
    category: 'Communication',
    project: 'Internationalization',
  },
  {
    id: '4',
    title: 'Python Code for Data Scraping',
    content: 'Write a Python script using BeautifulSoup and Requests to scrape the titles of all articles from the homepage of a news website. The script should handle potential errors and save the titles to a CSV file.',
    snippet: 'Write a Python script using BeautifulSoup and Requests to scrape article titles...',
    tags: ['python', 'coding', 'web scraping'],
    category: 'Development',
    project: 'Data Analysis Tool',
  },
    {
    id: '5',
    title: 'Vegan Dinner Recipe',
    content: 'Generate a recipe for a healthy and delicious vegan dinner that can be prepared in under 30 minutes. The recipe should include a list of ingredients and step-by-step instructions. Avoid common allergens like nuts.',
    snippet: 'Generate a recipe for a healthy and delicious vegan dinner that can be prepared in under 30 minutes...',
    tags: ['cooking', 'vegan', 'recipe'],
    category: 'Lifestyle',
    project: 'Personal',
  },
  {
    id: '6',
    title: 'Summarize Research Paper',
    content: 'Summarize a 10-page research paper on climate change into a 300-word executive summary. The summary should capture the key findings, methodology, and conclusions of the paper accurately.',
    snippet: 'Summarize a 10-page research paper on climate change into a 300-word executive summary...',
    tags: ['summarization', 'research', 'academic'],
    category: 'Education',
    project: 'Thesis Prep',
  },
];

export default function Home() {
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPrompt, setEditingPrompt] = useState<Prompt | null>(null);
  const [showClipboardIndicator, setShowClipboardIndicator] = useState(false);
  const [activeProject, setActiveProject] = useState<string | null>('All');
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    setPrompts(initialPrompts);
  }, []);

  useEffect(() => {
    const handlePaste = async (event: ClipboardEvent) => {
      const text = event.clipboardData?.getData('text');
      if (text && text.trim().length > 10) {
        
        setShowClipboardIndicator(true);
        const indicatorTimeout = setTimeout(() => setShowClipboardIndicator(false), 3000);

        try {
          const { suggestedTags, suggestedCategories } = await aiTagging({ promptText: text });
          
          const newPrompt: Prompt = {
            id: `prompt_${Date.now()}`,
            title: text.substring(0, 40) + '...',
            content: text,
            snippet: text.substring(0, 100) + '...',
            tags: suggestedTags.slice(0, 3),
            category: suggestedCategories[0] || 'Uncategorized',
            project: 'Clipboard Import',
            version: '1.0',
          };
          
          setPrompts(prev => [newPrompt, ...prev]);
        } catch (error) {
          console.error("AI tagging failed:", error);
          const newPrompt: Prompt = {
            id: `prompt_${Date.now()}`,
            title: text.substring(0, 40) + '...',
            content: text,
            snippet: text.substring(0, 100) + '...',
            tags: [],
            category: 'Uncategorized',
            project: 'Clipboard Import',
            version: '1.0',
          };
          setPrompts(prev => [newPrompt, ...prev]);
        }
        
        return () => clearTimeout(indicatorTimeout);
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => {
      window.removeEventListener('paste', handlePaste);
    };
  }, []);

  const handleNewPrompt = () => {
    setEditingPrompt(null);
    setIsDialogOpen(true);
  };
  
  const handleEditPrompt = (prompt: Prompt) => {
    setEditingPrompt(prompt);
    setIsDialogOpen(true);
  };
  
  const handleDeletePrompt = (promptId: string) => {
    setPrompts(prompts.filter(p => p.id !== promptId));
    setIsDialogOpen(false);
  };

  const handleSavePrompt = (promptToSave: Prompt) => {
    let newPrompts = [...prompts];
    if (editingPrompt) {
      newPrompts = prompts.map(p => p.id === promptToSave.id ? promptToSave : p);
    } else {
      const newPrompt = { ...promptToSave, id: `prompt_${Date.now()}` };
      newPrompts = [newPrompt, ...prompts];
    }
    setPrompts(newPrompts);
    
    // Check if a new project was created and add it to the sidebar
    const projectExists = projects.includes(promptToSave.project);
    if (!projectExists) {
        const projectSet = new Set(newPrompts.map(p => p.project));
        // This won't directly update the sidebar, but ensures new projects are captured
    }

    setIsDialogOpen(false);
  };

  const projects = useMemo(() => {
    const projectSet = new Set(prompts.map(p => p.project));
    return ['All', ...Array.from(projectSet)];
  }, [prompts]);

  const filteredPrompts = useMemo(() => {
    let projectFiltered = prompts;
    if (activeProject && activeProject !== 'All') {
      projectFiltered = prompts.filter(p => p.project === activeProject);
    }

    if (!searchQuery) {
      return projectFiltered;
    }

    return projectFiltered.filter(prompt => 
      prompt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prompt.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
      prompt.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [prompts, searchQuery, activeProject]);

  function handleDragStart() {
    setIsDragging(true);
  }

  function handleDragEnd(event: DragEndEvent) {
    setIsDragging(false);
    const {active, over} = event;

    if (!over) return;
    
    // Handle dropping onto a folder
    if (over.id.toString().startsWith('folder-')) {
      const folderName = over.id.toString().replace('folder-', '');
      if (folderName === 'All') return;

      setPrompts(items => items.map(item => {
        if (item.id === active.id) {
          return { ...item, project: folderName };
        }
        return item;
      }));
      return;
    }

    // Handle reordering within the list
    if (active.id !== over.id) {
      setPrompts((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        if (oldIndex === -1 || newIndex === -1) return items;
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  }

  return (
    <DndContext
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      collisionDetection={closestCenter}
    >
      <div className="flex min-h-screen bg-background text-foreground">
        <Sidebar 
          projects={projects}
          activeProject={activeProject || 'All'}
          onSelectProject={setActiveProject}
          isDragging={isDragging}
        />
        <div className="flex-1 flex flex-col">
          <Header onNewPrompt={handleNewPrompt} onSearchChange={setSearchQuery} />
          
          <main className="flex-1 p-6 md:p-8">
             <h1 className="text-2xl md:text-3xl font-bold mb-6 font-sans">Prompt Library</h1>
              <SortableContext items={filteredPrompts} strategy={rectSortingStrategy}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                  {filteredPrompts.map((prompt) => (
                    <PromptCard key={prompt.id} prompt={prompt} onEdit={() => handleEditPrompt(prompt)} />
                  ))}
                </div>
              </SortableContext>
          </main>
        </div>

        {isDialogOpen && (
          <PromptDialog
            isOpen={isDialogOpen}
            setIsOpen={setIsDialogOpen}
            prompt={editingPrompt}
            onSave={handleSavePrompt}
            onDelete={handleDeletePrompt}
          />
        )}

        {showClipboardIndicator && <ClipboardIndicator />}
      </div>
    </DndContext>
  );
}
