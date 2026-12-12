import { useState } from "react";

import CategoryFilter from "./components/CategoryFilter";

import ArticleList from "./components/ArticleList";

import ArticleReader from "./components/ArticleReader";

import ComingSoonOverlay from "./components/ComingSoonOverlay";

import { articles } from "./data/articles";

import type { BlogCategory } from "./types/blog.types";

import "./styles/Blog.css";

const BLOG_ENABLED: boolean = false;

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState<BlogCategory>("All");

  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(
    articles[0]?.id ?? null,
  );

  const availableArticles = BLOG_ENABLED
    ? articles.filter((article) => article.status === "published")
    : articles;

  const filteredArticles =
    activeCategory === "All"
      ? availableArticles
      : availableArticles.filter(
          (article) => article.category === activeCategory,
        );

  const selectedArticle =
    filteredArticles.find((article) => article.id === selectedArticleId) ??
    filteredArticles[0] ??
    null;

  const handleCategoryChange = (category: BlogCategory) => {
    setActiveCategory(category);
    setSelectedArticleId(null);
  };

  const handleArticleSelect = (articleId: string) => {
    setSelectedArticleId(articleId);
  };

  return (
    <section className="blog-workspace" aria-label="Engineering Journal">
      <div
        className="blog-workspace-content"
        inert={!BLOG_ENABLED}
        aria-hidden={!BLOG_ENABLED ? true : undefined}
      >
        <header className="blog-header">
          <span className="blog-eyebrow">CodingWithMBJ</span>

          <h1>Engineering Journal</h1>

          <p>
            Documenting my journey through software engineering, one project and
            lesson at a time.
          </p>
        </header>

        <CategoryFilter
          activeCategory={activeCategory}
          onCategoryChange={handleCategoryChange}
        />

        <div className="blog-layout">
          <ArticleList
            articles={filteredArticles}
            selectedArticleId={selectedArticle?.id ?? null}
            onArticleSelect={handleArticleSelect}
          />

          <ArticleReader
            key={selectedArticle?.id ?? "empty"}
            article={selectedArticle}
          />
        </div>
      </div>

      {!BLOG_ENABLED && <ComingSoonOverlay />}
    </section>
  );
};

export default Blog;
