export type ArticleCategory =
  | "Frontend"
  | "Backend"
  | "Project Logs"
  | "Lessons Learned";

export type BlogCategory = "All" | ArticleCategory;

export type ArticleStatus = "planned" | "draft" | "published";

export type ArticleContentBlock =
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "heading";
      text: string;
    }
  | {
      type: "code";
      language: string;
      code: string;
    }
  | {
      type: "quote";
      text: string;
    }
  | {
      type: "list";
      items: string[];
    };

export interface Article {
  id: string;
  title: string;
  description: string;
  category: ArticleCategory;
  status: ArticleStatus;
  tags: string[];
  publishedAt?: string;
  readingTime?: number;
  content: ArticleContentBlock[];
}
