
"use client";

import { useState, useEffect, useMemo } from 'react';
import type { Prompt } from '@/lib/types';
import { aiTagging } from '@/ai/flows/ai-tagging';
import { Header } from '@/components/header';
import { PromptCard } from '@/components/prompt-card';
import { PromptDialog } from '@/components/prompt-dialog';
import { ClipboardIndicator } from '@/components/clipboard-indicator';
import { DndContext, closestCenter, type DragEndEvent } from '@dnd-kit/core';
import { SortableContext, arrayMove } from '@dnd-kit/sortable';
import { Sidebar } from '@/components/sidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Folder, ChevronLeft, ChevronRight, PlusCircle, ArrowUpDown } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { ThemeProvider } from 'next-themes';
import Masonry from 'react-masonry-css';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const initialPrompts: Prompt[] = [
  {
    id: '1',
    title: 'Generate Sci-Fi Story Ideas',
    content: 'Create a list of 10 unique sci-fi story concepts. Each concept should include a protagonist, a setting, and a central conflict. Focus on themes of artificial intelligence, space exploration, and post-apocalyptic societies. The tone should be thought-provoking and slightly dystopian.',
    snippet: 'Create a list of 10 unique sci-fi story concepts. Each concept should include a protagonist, a setting...',
    tags: ['creative writing', 'sci-fi', 'ideas'],
    category: 'Writing',
    project: 'Novel In-Progress',
    version: '1.0',
    isFavorite: false,
    createdAt: new Date('2023-10-26T10:00:00Z'),
    updatedAt: new Date('2023-10-26T10:00:00Z'),
    usedWith: 'ChatGPT',
  },
  {
    id: '2',
    title: 'Marketing Copy for New Headphones',
    content: 'Write compelling marketing copy for a new line of noise-cancelling headphones. Highlight key features like battery life, sound quality, and comfort. Create a short, medium, and long version of the copy. Target audience: young professionals and students.',
    snippet: 'Write compelling marketing copy for a new line of noise-cancelling headphones...',
    tags: ['marketing', 'copywriting', 'product'],
    category: 'Business',
    project: 'AudioLaunch Q4',
    version: '1.1',
    isFavorite: true,
    createdAt: new Date('2023-10-25T14:30:00Z'),
    updatedAt: new Date('2023-10-27T11:00:00Z'),
    usedWith: 'Gemini',
  },
  {
    id: '3',
    title: 'Translate English to French',
    content: 'Translate the following business email from English to formal French: "Dear Team, Please find attached the quarterly report. We will discuss the findings in our meeting on Friday. Best regards, Management"',
    snippet: 'Translate the following business email from English to formal French...',
    tags: ['translation', 'french', 'email'],
    category: 'Communication',
    project: 'Internationalization',
    version: '1.0',
    isFavorite: false,
    createdAt: new Date('2023-10-24T09:00:00Z'),
    updatedAt: new Date('2023-10-24T09:00:00Z'),
  },
  {
    id: '4',
    title: 'Python Code for Data Scraping',
    content: 'Write a Python script using BeautifulSoup and Requests to scrape the titles of all articles from the homepage of a news website. The script should handle potential errors and save the titles to a CSV file.',
    snippet: 'Write a Python script using BeautifulSoup and Requests to scrape article titles...',
    tags: ['python', 'coding', 'web scraping'],
    category: 'Development',
    project: 'Data Analysis Tool',
    version: '1.0',
    isFavorite: false,
    createdAt: new Date('2023-11-01T11:20:00Z'),
    updatedAt: new Date('2023-11-01T11:20:00Z'),
    usedWith: 'Claude',
  },
    {
    id: '5',
    title: 'Vegan Dinner Recipe',
    content: 'Generate a recipe for a healthy and delicious vegan dinner that can be prepared in under 30 minutes. The recipe should include a list of ingredients and step-by-step instructions. Avoid common allergens like nuts.',
    snippet: 'Generate a recipe for a healthy and delicious vegan dinner that can be prepared in under 30 minutes...',
    tags: ['cooking', 'vegan', 'recipe'],
    category: 'Lifestyle',
    project: 'Personal',
    version: '1.2',
    isFavorite: true,
    createdAt: new Date('2023-10-20T18:00:00Z'),
    updatedAt: new Date('2023-10-28T20:00:00Z'),
  },
  {
    id: '6',
    title: 'Summarize Research Paper',
    content: 'Summarize a 10-page research paper on climate change into a 300-word executive summary. The summary should capture the key findings, methodology, and conclusions of the paper accurately.',
    snippet: 'Summarize a 10-page research paper on climate change into a 300-word executive summary...',
    tags: ['summarization', 'research', 'academic'],
    category: 'Education',
    project: 'Thesis Prep',
    version: '1.0',
    isFavorite: false,
    createdAt: new Date('2023-10-29T16:00:00Z'),
    updatedAt: new Date('2023-10-29T16:00:00Z'),
  },
   {
    id: '7',
    title: 'Brainstorm Podcast Episode Topics',
    content: 'Generate 15 topic ideas for a podcast about technology and futurism. The topics should be engaging, current, and appeal to a broad audience interested in tech.',
    snippet: 'Generate 15 topic ideas for a podcast about technology and futurism...',
    tags: ['podcast', 'ideas', 'technology'],
    category: 'Content Creation',
    project: 'Future Forward Podcast',
    version: '1.0',
    isFavorite: false,
    createdAt: new Date('2023-10-15T12:00:00Z'),
    updatedAt: new Date('2023-10-15T12:00:00Z'),
  },
  {
    id: '8',
    title: 'Create a Workout Plan',
    content: 'Design a 4-week workout plan for intermediate fitness levels, focusing on full-body strength and cardiovascular health. The plan should include 3-4 workout days per week with specific exercises, sets, and reps.',
    snippet: 'Design a 4-week workout plan for intermediate fitness levels...',
    tags: ['fitness', 'health', 'workout'],
    category: 'Lifestyle',
    project: 'Personal',
    version: '1.0',
    isFavorite: false,
    createdAt: new Date('2023-11-02T08:00:00Z'),
    updatedAt: new Date('2023-11-02T08:00:00Z'),
  },
    {
    id: '9',
    title: 'Plan a Vacation Itinerary',
    content: 'Create a 7-day itinerary for a trip to Tokyo, Japan. Include a mix of popular tourist attractions, cultural experiences, and local dining recommendations. Budget is moderate.',
    snippet: 'Create a 7-day itinerary for a trip to Tokyo, Japan...',
    tags: ['travel', 'planning', 'japan'],
    category: 'Lifestyle',
    project: 'Vacation 2024',
    version: '1.0',
    isFavorite: false,
    createdAt: new Date('2023-10-22T13:45:00Z'),
    updatedAt: new Date('2023-10-22T13:45:00Z'),
  },
];

const PROMPTS_PER_PAGE = 8;
type SortOption = 'createdAt' | 'updatedAt' | 'category';


export default function Home() {
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPrompt, setEditingPrompt] = useState<Prompt | null>(null);
  const [showClipboardIndicator, setShowClipboardIndicator] = useState(false);
  const [activeView, setActiveView] = useState<string>('All Prompts');
  const [isAutoTagging, setIsAutoTagging] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOption, setSortOption] = useState<SortOption>('updatedAt');
  const { toast } = useToast();

  useEffect(() => {
    const storedPrompts = localStorage.getItem('prompts');
    if (storedPrompts) {
      // Dates are stored as strings, so we need to convert them back
      const parsedPrompts = JSON.parse(storedPrompts).map((p: Prompt) => ({
        ...p,
        createdAt: new Date(p.createdAt),
        updatedAt: new Date(p.updatedAt),
      }));
      setPrompts(parsedPrompts);
    } else {
      setPrompts(initialPrompts);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('prompts', JSON.stringify(prompts));
  }, [prompts]);
  
  useEffect(() => {
    setCurrentPage(1);
  }, [activeView, searchQuery, sortOption]);


  useEffect(() => {
    const handlePaste = async (event: ClipboardEvent) => {
      if (!isAutoTagging) return;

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
            isFavorite: false,
            createdAt: new Date(),
            updatedAt: new Date(),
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
            isFavorite: false,
            createdAt: new Date(),
            updatedAt: new Date(),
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
  }, [isAutoTagging]);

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
    const now = new Date();
    
    if (editingPrompt) {
      // Update existing prompt
      const currentVersion = parseFloat(promptToSave.version) || 1.0;
      newPrompts = prompts.map(p => p.id === promptToSave.id ? {
        ...promptToSave,
        updatedAt: now,
        version: (currentVersion + 0.1).toFixed(1)
      } : p);
    } else {
      // Create new prompt
      const newPrompt = { 
        ...promptToSave,
        id: `prompt_${Date.now()}`,
        createdAt: now,
        updatedAt: now,
        version: '1.0'
      };
      newPrompts = [newPrompt, ...prompts];
    }
    setPrompts(newPrompts);
    setIsDialogOpen(false);
    setEditingPrompt(null);
  };

  const handleCopyPrompt = (content: string) => {
    navigator.clipboard.writeText(content);
    toast({
      title: "Prompt Copied!",
      description: "The prompt content is now in your clipboard.",
    });
  };

  const handleToggleFavorite = (promptId: string) => {
    setPrompts(prompts.map(p => p.id === promptId ? { ...p, isFavorite: !p.isFavorite } : p));
  };


  const projects = useMemo(() => {
    const projectSet = new Set(prompts.map(p => p.project).filter(Boolean));
    return ['All', ...Array.from(projectSet)];
  }, [prompts]);

  const filteredAndSortedPrompts = useMemo(() => {
    let intermediatePrompts = prompts;

    // Filter by view
    if (activeView === 'All Prompts') {
      intermediatePrompts = prompts;
    } else if (activeView === 'Favorites') {
      intermediatePrompts = prompts.filter(p => p.isFavorite);
    } else if (activeView !== 'Projects' && activeView !== 'Search' && projects.includes(activeView)) {
      intermediatePrompts = prompts.filter(p => p.project === activeView);
    }

    // Filter by search query
    if (searchQuery) {
        intermediatePrompts = intermediatePrompts.filter(prompt => 
        prompt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prompt.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prompt.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
        prompt.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort
    return [...intermediatePrompts].sort((a, b) => {
        switch (sortOption) {
            case 'createdAt':
                return b.createdAt.getTime() - a.createdAt.getTime();
            case 'updatedAt':
                return b.updatedAt.getTime() - a.updatedAt.getTime();
            case 'category':
                return a.category.localeCompare(b.category);
            default:
                return b.updatedAt.getTime() - a.updatedAt.getTime();
        }
    });
  }, [prompts, searchQuery, activeView, projects, sortOption]);
  
  const paginatedPrompts = useMemo(() => {
    const startIndex = (currentPage - 1) * PROMPTS_PER_PAGE;
    return filteredAndSortedPrompts.slice(startIndex, startIndex + PROMPTS_PER_PAGE);
  }, [filteredAndSortedPrompts, currentPage]);

  const totalPages = Math.ceil(filteredAndSortedPrompts.length / PROMPTS_PER_PAGE);

  function handleDragEnd(event: DragEndEvent) {
    const {active, over} = event;

    if (!over) return;
    
    if (active.id !== over.id) {
      setPrompts((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        if (oldIndex === -1 || newIndex === -1) return items;
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  }

  const handleMovePrompt = (promptId: string, newProject: string) => {
    setPrompts(items => items.map(item => {
      if (item.id === promptId) {
        return { ...item, project: newProject };
      }
      return item;
    }));
  };

  const handleSelectView = (view: string) => {
      setSearchQuery('');
      setActiveView(view);
  };

  const getHeading = () => {
    if (searchQuery && activeView !== 'Projects') {
      return `Search results for "${searchQuery}"`;
    }
    if (activeView === 'All Prompts') {
      return 'Prompt Library';
    }
    if (activeView === 'Projects') {
        return 'Projects';
    }
    return activeView;
  }
  
  const handlePageChange = (newPage: number) => {
    if (newPage > 0 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const breakpointColumnsObj = {
    default: 4,
    1536: 4, // 2xl
    1280: 3, // xl
    1024: 2, // lg
    768: 2, // md
    640: 1, // sm
  };


  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <DndContext
        onDragEnd={handleDragEnd}
        collisionDetection={closestCenter}
      >
        <div className="flex min-h-screen bg-background text-foreground">
          <Sidebar 
            activeView={activeView}
            onSelectView={handleSelectView}
            isAutoTagging={isAutoTagging}
            onAutoTaggingChange={setIsAutoTagging}
          />
          <div className="flex-1 flex flex-col pl-20">
            <Header onNewPrompt={handleNewPrompt} onSearchChange={setSearchQuery} />
            
            <main className="flex-1 p-6 md:p-8 flex flex-col">
               <div className="flex justify-between items-center mb-6">
                  <h1 className="text-2xl md:text-3xl font-bold font-sans text-foreground/90">{getHeading()}</h1>
                  <div className="flex items-center gap-2">
                    {activeView === 'Projects' ? (
                       <Button variant="outline" onClick={handleNewPrompt}>
                          <PlusCircle className="mr-2 h-4 w-4" />
                          New Project
                       </Button>
                    ) : (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline">
                            <ArrowUpDown className="mr-2 h-4 w-4" />
                            Sort By
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem onClick={() => setSortOption('updatedAt')}>
                            Date Modified
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => setSortOption('createdAt')}>
                            Date Created
                          </DropdownMenuItem>
                           <DropdownMenuItem onClick={() => setSortOption('category')}>
                            Category
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </div>
               </div>
               
                <div className="flex-1">
                  {activeView === 'Projects' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-6">
                      {projects.filter(p => p !== 'All').map(project => (
                         <Card
                          key={project}
                          onClick={() => setActiveView(project)}
                          className="cursor-pointer transition-all duration-300 group flex flex-col h-full bg-card/60 border border-white/10 shadow-lg hover:shadow-primary/20 backdrop-blur-xl hover:-translate-y-2"
                        >
                          <CardHeader>
                              <CardTitle className="flex items-center gap-3 text-lg font-bold leading-tight font-sans">
                                <Folder className="w-6 h-6 text-foreground/80"/> 
                                {project}
                              </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-muted-foreground">
                              {prompts.filter(p => p.project === project).length} prompts
                            </p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <SortableContext items={paginatedPrompts.map(p => p.id)} strategy={arrayMove}>
                       <Masonry
                          breakpointCols={breakpointColumnsObj}
                          className="flex w-auto -ml-6"
                          columnClassName="pl-6 bg-clip-padding"
                        >
                        {paginatedPrompts.map((prompt) => (
                          <div key={prompt.id} className="mb-6">
                            <PromptCard 
                              prompt={prompt}
                              projects={projects}
                              onEdit={() => handleEditPrompt(prompt)} 
                              onMove={handleMovePrompt}
                              onCopy={() => handleCopyPrompt(prompt.content)}
                              onToggleFavorite={() => handleToggleFavorite(prompt.id)}
                            />
                          </div>
                        ))}
                      </Masonry>
                    </SortableContext>
                  )}
                </div>

                {totalPages > 1 && activeView !== 'Projects' && (
                  <div className="flex justify-center items-center mt-8 gap-2">
                      <Button variant="outline" size="icon" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>
                          <ChevronLeft className="h-4 w-4" />
                      </Button>
                      <span className="text-sm text-muted-foreground">
                          Page {currentPage} of {totalPages}
                      </span>
                      <Button variant="outline" size="icon" onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>
                          <ChevronRight className="h-4 w-4" />
                      </Button>
                  </div>
                )}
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
    </ThemeProvider>
  );
}
