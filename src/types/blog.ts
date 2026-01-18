export type Blog = {
  id?: number;
  title: string;
  category: string[];
  description: string;
  date?: string;
  coverImage?: string;
  content: string;
  author?: {
    name: string;
    role: string;
    avatar?: string;
  };
  readTime?: string;
};
