import React from "react";
import HeaderSearch from "../components/HeaderSearch";
import CategorySidebar from "../components/CategorySidebar";
import RecipeGrid from "../components/RecipeGrid";
import RecipeDetail from "../components/RecipeDetail";

/**
 * PUBLIC_INTERFACE
 * Home page: header, sidebar, grid, and detail modal.
 */
export default function Home() {
  return (
    <div className="app-shell">
      <HeaderSearch />
      <main className="main container">
        <CategorySidebar />
        <div>
          <RecipeGrid />
        </div>
      </main>
      <RecipeDetail />
    </div>
  );
}
