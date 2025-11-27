import React from "react";
import RecipeCard from "./RecipeCard";
import { useRecipes } from "../store";

/**
 * PUBLIC_INTERFACE
 * RecipeGrid shows filtered recipes with loading and error states.
 */
export default function RecipeGrid() {
  const { filtered, loading, error, setSelectedRecipe } = useRecipes();

  if (loading) {
    return <div className="state">Loading recipes...</div>;
  }

  if (error) {
    return <div className="state" role="alert">⚠️ {error}</div>;
  }

  if (!filtered.length) {
    return <div className="state">No recipes match your filters.</div>;
  }

  return (
    <section aria-label="Recipes" className="grid">
      {filtered.map((r) => (
        <RecipeCard key={r.id} recipe={r} onOpen={(rec) => setSelectedRecipe(rec)} />
      ))}
    </section>
  );
}
