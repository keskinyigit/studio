
"use client";

import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { improvePrompt } from '@/ai/flows/improve-prompt';
import { aiTagging } from '@/ai/flows/ai-tagging';
import { generateVariations } from '@/ai/flows/generate-variations';
import type { Prompt } from '@/lib/types';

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
import { Wand2, Sparkles, Trash2, Loader2, Dices } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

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
  const [isImproving, setIsImproving] = useState(false);
  const [isTagging, setIsTagging] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [variations, setVariations] = useState<{title: string, content: string}[] | null>(null);
  const [outputJson, setOutputJson] = useState(false);
  const { toast } = useToast();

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
        usedWith: '',
        usedWithOther: '',
      });
    }
    setVariations(null);
  }, [prompt, form]);

  const handleImprovePrompt = async () => {
    const content = form.getValues('content');
    if (content.length < 10) {
        toast({
            title: "Content too short",
            description: "Please provide more content to improve.",
            variant: "destructive",
        });
        return;
    }
    setIsImproving(true);
    try {
      const result = await improvePrompt({ promptText: content });
      form.setValue('content', result.improvedPrompt, { shouldValidate: true });
      toast({
        title: "Prompt Improved!",
        description: "The AI has enhanced your prompt content.",
      });
    } catch (error) {
      console.error('Failed to improve prompt:', error);
      toast({
        title: "Error",
        description: "Could not improve prompt. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsImproving(false);
    }
  };

  const handleAiTagging = async () => {
    const content = form.getValues('content');
    if (content.length < 10) {
        toast({
            title: "Content too short",
            description: "Please provide more content for tagging.",
            variant: "destructive",
        });
        return;
    }
    setIsTagging(true);
    try {
      const result = await aiTagging({ promptText: content });
      form.setValue('category', result.suggestedCategories[0] || form.getValues('category'), { shouldValidate: true });
      form.setValue('tags', result.suggestedTags.join(', '), { shouldValidate: true });
      toast({
        title: "AI Suggestions Added!",
        description: "Category and tags have been populated by AI.",
      });
    } catch (error) {
      console.error('Failed to get AI tags:', error);
       toast({
        title: "Error",
        description: "Could not get AI suggestions. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsTagging(false);
    }
  };

  const handleGenerateVariations = async () => {
    const content = form.getValues('content');
    if (content.length < 10) {
        toast({ title: "Content too short", description: "Please provide more content to generate variations.", variant: "destructive" });
        return;
    }
    setIsGenerating(true);
    setVariations(null);
    try {
      const result = await generateVariations({ promptText: content, outputAsJson: outputJson });
      setVariations(result.variations);
      toast({ title: "Variations Generated!", description: "AI has created new versions of your prompt." });
    } catch (error) {
      console.error('Failed to generate variations:', error);
      toast({ title: "Error", description: "Could not generate variations. Please try again.", variant: "destructive" });
    } finally {
      setIsGenerating(false);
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
    <Dialog open={isOpen} onOpenChange={(open) => { setIsOpen(open); if(!open) setVariations(null); }}>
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
                  <FormLabel>Prompt Content</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Enter the full prompt text here..." className="min-h-[120px]" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <div className="flex flex-wrap gap-2">
                <Button type="button" variant="outline" size="sm" onClick={handleImprovePrompt} disabled={isImproving}>
                  {isImproving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                  Improve
                </Button>
                <Button type="button" variant="outline" size="sm" onClick={handleAiTagging} disabled={isTagging}>
                  {isTagging ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                  Suggest Tags
                </Button>
                 <Button type="button" variant="outline" size="sm" onClick={handleGenerateVariations} disabled={isGenerating}>
                  {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Dices className="mr-2 h-4 w-4" />}
                  Generate Variations
                </Button>
            </div>
             {isGenerating && <div className="text-sm text-muted-foreground">Generating variations...</div>}
             {variations && (
                <div className="space-y-4 rounded-lg border bg-background/50 p-4">
                  <Alert>
                    <Sparkles className="h-4 w-4" />
                    <AlertTitle>Prompt Variations</AlertTitle>
                    <AlertDescription>
                      Here are some AI-generated variations. You can copy their content or replace your current prompt.
                    </AlertDescription>
                  </Alert>
                  {outputJson ? (
                      <Textarea readOnly value={JSON.stringify(variations, null, 2)} className="min-h-[150px] bg-muted/50 text-xs" />
                  ) : (
                    variations.map((v, i) => (
                      <div key={i} className="p-3 rounded-md bg-muted/30">
                          <p className="font-semibold text-sm">{v.title}</p>
                          <p className="text-xs text-muted-foreground pt-1">{v.content}</p>
                           <Button type="button" size="sm" variant="link" onClick={() => form.setValue('content', v.content)}>Use this version</Button>
                      </div>
                    ))
                  )}
                   <div className="flex items-center space-x-2 pt-2">
                      <Checkbox id="output-json" checked={outputJson} onCheckedChange={(checked) => setOutputJson(!!checked)} />
                      <label htmlFor="output-json" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                          Output as JSON
                      </label>
                  </div>
                </div>
            )}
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
                        <FormLabel>Tags</FormLabel>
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
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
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
