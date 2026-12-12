import { BookOpen, CalendarDays, Clock3 } from "lucide-react";

import type { Article, ArticleContentBlock } from "../types/blog.types";

interface ArticleReaderProps {
  article: Article | null;
}

const renderContentBlock = (block: ArticleContentBlock, index: number) => {
  switch (block.type) {
    case "paragraph":
      return <p key={index}>{block.text}</p>;

    case "heading":
      return <h3 key={index}>{block.text}</h3>;

    case "code":
      return (
        <div key={index} className="blog-code-block">
          <div className="blog-code-header">{block.language}</div>

          <pre>
            <code>{block.code}</code>
          </pre>
        </div>
      );

    case "quote":
      return <blockquote key={index}>{block.text}</blockquote>;

    case "list":
      return (
        <ul key={index}>
          {block.items.map((item, itemIndex) => (
            <li key={itemIndex}>{item}</li>
          ))}
        </ul>
      );
  }
};

const ArticleReader = ({ article }: ArticleReaderProps) => {
  if (!article) {
    return (
      <div className="blog-reader blog-empty-state">
        <BookOpen size={40} aria-hidden="true" />

        <h3>Select an article</h3>

        <p>Choose an article from the journal to begin reading.</p>
      </div>
    );
  }

  return (
    <article className="blog-reader" aria-label={article.title}>
      <header className="blog-reader-header">
        <div className="blog-article-meta">
          <span>{article.category}</span>

          <span className={`blog-status blog-status-${article.status}`}>
            {article.status}
          </span>
        </div>

        <h2>{article.title}</h2>

        <p className="blog-reader-description">{article.description}</p>

        <div className="blog-reader-information">
          {article.publishedAt && (
            <span>
              <CalendarDays size={15} aria-hidden="true" />

              <time dateTime={article.publishedAt}>{article.publishedAt}</time>
            </span>
          )}

          {article.readingTime !== undefined && (
            <span>
              <Clock3 size={15} aria-hidden="true" />
              {article.readingTime} min read
            </span>
          )}
        </div>

        <div className="blog-tags">
          {article.tags.map((tag) => (
            <span key={tag} className="blog-tag">
              {tag}
            </span>
          ))}
        </div>
      </header>

      {article.status !== "published" && (
        <div className="blog-draft-notice">
          This article is currently being prepared for publication.
        </div>
      )}

      <div className="blog-reader-content">
        {article.content.map(renderContentBlock)}
      </div>
    </article>
  );
};

export default ArticleReader;
