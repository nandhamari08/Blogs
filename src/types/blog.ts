export interface Blog {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorRole?: string;
  authorImage?: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  tags?: string[];
}
