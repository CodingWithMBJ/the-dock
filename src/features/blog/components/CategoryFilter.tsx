import { blogCategories } from "../data/articles";

import type { BlogCategory } from "../types/blog.types";

interface CategoryFilterProps {
  activeCategory: BlogCategory;
  onCategoryChange: (category: BlogCategory) => void;
}

const CategoryFilter = ({
  activeCategory,
  onCategoryChange,
}: CategoryFilterProps) => {
  return (
    <div
      className="blog-category-filter"
      role="group"
      aria-label="Filter articles by category"
    >
      {blogCategories.map((category) => (
        <button
          key={category}
          type="button"
          className={[
            "blog-category-button",
            activeCategory === category ? "active" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          aria-pressed={activeCategory === category}
          onClick={() => onCategoryChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
