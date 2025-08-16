
export type Prompt = {
  id: string;
  title: string;
  content: string;
  snippet: string;
  tags: string[];
  category: string;
  project: string;
  version: string;
  isFavorite: boolean;
  createdAt: Date;
  updatedAt: Date;
  usedWith?: string;
};
