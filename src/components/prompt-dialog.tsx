
"use client";

import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import type { Prompt } from '@/lib/types';
import { analyzePrompt } from '@/ai/flows/analyze-prompt-flow';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Wand2, Trash2, Loader2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

const promptSchema = z.object({
  title: z.string().min(3, { message: 'Title must be at least 3 characters.' }),
  content: z.string().min(10, { message: 'Content must be at least 10 characters.' }),
  project: z.string().min(1, { message: 'Project name is required.' }),
  category: z.string().min(1, { message: 'Category is required.' }),
  version: z.string().min(1, { message: 'Version is required.' }),
  tags: z.string().optional(),
  isFavorite: z.boolean().optional(),
  usedWith: z.string().optional(),
  usedWithOther: z.string().optional(),
});

type PromptFormValues = z.infer<typeof promptSchema>;

const LLM_SERVICES = ["Gemini", "ChatGPT", "Claude", "Midjourney", "Sora", "Other"];

type PromptDialogProps = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  prompt: Prompt | null;
  onSave: (prompt: Prompt) => void;
  onDelete: (promptId: string) => void;
};

export function PromptDialog({ isOpen, setIsOpen, prompt, onSave, onDelete }: PromptDialogProps) {
  const { toast } = useToast();
  const [isAnalyzing, setIsAnalyzing] = useState(false);


  const form = useForm<PromptFormValues>({
    resolver: zodResolver(promptSchema),
    defaultValues: {
      title: '',
      content: '',
      project: '',
      category: '',
      version: '1.0',
      tags: '',
      isFavorite: false,
      usedWith: '',
      usedWithOther: '',
    },
  });

  const usedWithValue = useWatch({
    control: form.control,
    name: "usedWith"
  });

  const contentValue = useWatch({
    control: form.control,
    name: 'content',
  });

  useEffect(() => {
    if (prompt) {
      const isOther = prompt.usedWith && !LLM_SERVICES.includes(prompt.usedWith);
      form.reset({
        title: prompt.title,
        content: prompt.content,
        project: prompt.project,
        category: prompt.category,
        version: prompt.version,
        tags: prompt.tags.join(', '),
        isFavorite: prompt.isFavorite,
        usedWith: isOther ? 'Other' : prompt.usedWith,
        usedWithOther: isOther ? prompt.usedWith : '',
      });
    } else {
      form.reset({
        title: '',
        content: '',
        project: 'General',
        category: 'Uncategorized',
        version: '1.0',
        tags: '',
        isFavorite: false,
        usedWith: 'Gemini',
        usedWithOther: '',
      });
    }
  }, [prompt, form]);
  
  const handleAnalyze = async () => {
    const content = form.getValues('content');
    if (!content || content.length < 20) {
      toast({
        variant: "destructive",
        title: "Content Too Short",
        description: "Please enter at least 20 characters of content for the AI to analyze.",
      });
      return;
    }
    
    setIsAnalyzing(true);
    try {
      const result = await analyzePrompt(content);
      if (result) {
        form.setValue('title', result.title, { shouldValidate: true });
        form.setValue('tags', result.tags.join(', '), { shouldValidate: true });
        toast({
          title: "AI Analysis Complete!",
          description: "The title and tags have been filled in.",
        });
      }
    } catch (error) {
      console.error("Error analyzing prompt:", error);
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "The AI could not analyze the prompt. Please try again.",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const onSubmit = (data: PromptFormValues) => {
    const snippet = data.content.substring(0, 100) + (data.content.length > 100 ? '...' : '');
    const tagsArray = data.tags ? data.tags.split(',').map(tag => tag.trim()).filter(Boolean) : [];
    
    const finalUsedWith = data.usedWith === 'Other' ? data.usedWithOther : data.usedWith;

    const savedPrompt: Prompt = {
      id: prompt?.id || '',
      title: data.title,
      content: data.content,
      snippet: snippet,
      tags: tagsArray,
      category: data.category,
      project: data.project,
      version: prompt?.version || '1.0',
      isFavorite: data.isFavorite || false,
      createdAt: prompt?.createdAt || new Date(),
      updatedAt: prompt?.updatedAt || new Date(),
      usedWith: finalUsedWith,
    };
    onSave(savedPrompt);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[625px] bg-card/60 border border-white/10 backdrop-blur-xl shadow-2xl">
        <DialogHeader>
          <DialogTitle>{prompt ? 'Edit Prompt' : 'Create New Prompt'}</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {prompt ? 'Modify the details of your prompt.' : 'Craft a new prompt to add to your collection.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Generate marketing copy" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                   <div className="flex justify-between items-center">
                    <FormLabel>Prompt Content</FormLabel>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={handleAnalyze}
                        disabled={isAnalyzing || !contentValue || contentValue.length < 20}
                        className="text-xs"
                    >
                        {isAnalyzing ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                            <Wand2 className="mr-2 h-4 w-4" />
                        )}
                        Auto-fill with AI
                    </Button>
                   </div>
                  <FormControl>
                    <Textarea placeholder="Enter the full prompt text here..." className="min-h-[120px]" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField control={form.control} name="project" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Project</FormLabel>
                        <FormControl><Input placeholder="e.g., Q3 Marketing" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )}/>
                <FormField control={form.control} name="category" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Category</FormLabel>
                        <FormControl><Input placeholder="e.g., Content Creation" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )}/>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField control={form.control} name="tags" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Tags (comma-separated)</FormLabel>
                        <FormControl><Input placeholder="e.g., ai, blog, seo" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )}/>
                <FormField control={form.control} name="version" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Version</FormLabel>
                        <FormControl><Input placeholder="e.g., 1.0" disabled {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )}/>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <FormField
                  control={form.control}
                  name="usedWith"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Used With</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {LLM_SERVICES.map(service => (
                            <SelectItem key={service} value={service}>{service}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
               {usedWithValue === 'Other' && (
                  <FormField
                    control={form.control}
                    name="usedWithOther"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Other Service Name</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Flux" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
               )}
            </div>
            <DialogFooter className="pt-4">
                {prompt && (
                    <Button type="button" variant="destructive" onClick={() => onDelete(prompt.id)} className="mr-auto">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                    </Button>
                )}
                <Button type="button" variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
                <Button type="submit">Save Prompt</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
