import { ArrowUpRight, BookOpen } from "lucide-react";

import type { Article } from "../types/blog.types";

interface ArticleListProps {
  articles: Article[];
  selectedArticleId: string | null;
  onArticleSelect: (id: string) => void;
}

const ArticleList = ({
  articles,
  selectedArticleId,
  onArticleSelect,
}: ArticleListProps) => {
  return (
    <aside className="blog-article-list" aria-label="Journal articles">
      <div className="blog-list-heading">
        <h3>Articles</h3>

        <span className="blog-article-count">{articles.length}</span>
      </div>

      {articles.length === 0 ? (
        <div className="blog-empty-state">
          <BookOpen size={28} aria-hidden="true" />

          <p>No articles available.</p>
        </div>
      ) : (
        <ul className="blog-article-items">
          {articles.map((article) => (
            <li key={article.id}>
              <button
                type="button"
                className={[
                  "blog-article-card",
                  selectedArticleId === article.id ? "active" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                aria-pressed={selectedArticleId === article.id}
                onClick={() => onArticleSelect(article.id)}
              >
                <div className="blog-article-meta">
                  <span>{article.category}</span>

                  <span className={`blog-status blog-status-${article.status}`}>
                    {article.status}
                  </span>
                </div>

                <div className="blog-article-title">
                  <span>{article.title}</span>

                  <ArrowUpRight size={16} aria-hidden="true" />
                </div>

                <p>{article.description}</p>

                {article.readingTime !== undefined && (
                  <span className="blog-reading-time">
                    {article.readingTime} min read
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
};

export default ArticleList;
