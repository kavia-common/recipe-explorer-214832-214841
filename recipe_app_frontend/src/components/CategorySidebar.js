import React from "react";
import { useRecipes } from "../store";

/**
 * PUBLIC_INTERFACE
 * CategorySidebar shows category filters.
 */
export default function CategorySidebar() {
  const { categories, selectedCategory, setSelectedCategory } = useRecipes();

  return (
    <aside className="sidebar" aria-label="Recipe categories">
      <h3>Categories</h3>
      <div className="category-list">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`chip ${selectedCategory === cat ? "active" : ""}`}
            onClick={() => setSelectedCategory(cat)}
            aria-pressed={selectedCategory === cat}
          >
            {selectedCategory === cat ? "🌊" : "🏷️"} {cat}
          </button>
        ))}
      </div>
      <p className="helper" style={{ marginTop: 12 }}>
        Tip: Use the search bar to filter by ingredients too.
      </p>
    </aside>
  );
}
