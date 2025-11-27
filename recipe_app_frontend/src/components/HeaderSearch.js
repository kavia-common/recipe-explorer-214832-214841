import React from "react";
import { useRecipes } from "../store";

/**
 * PUBLIC_INTERFACE
 * HeaderSearch renders the app brand and search bar.
 */
export default function HeaderSearch() {
  const { search, setSearch } = useRecipes();

  return (
    <header className="header" role="banner">
      <div className="container header-inner">
        <div className="brand" aria-label="Recipe Explorer Home">
          <div className="brand-logo" />
          <div className="brand-title">Recipe Explorer</div>
        </div>

        <div className="search" role="search">
          <span className="search-icon" aria-hidden>🔎</span>
          <input
            aria-label="Search recipes"
            type="text"
            placeholder="Search recipes by title or ingredients..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button
              className="clear-btn"
              aria-label="Clear search"
              onClick={() => setSearch("")}
              title="Clear search"
            >
              ✕
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
