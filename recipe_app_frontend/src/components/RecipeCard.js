import React from "react";

/**
 * PUBLIC_INTERFACE
 * RecipeCard renders a single recipe preview card.
 */
export default function RecipeCard({ recipe, onOpen }) {
  return (
    <article className="card" onClick={() => onOpen?.(recipe)} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && onOpen?.(recipe)} role="button" aria-label={`View ${recipe.title}`}>
      <img src={recipe.image} alt={recipe.title} loading="lazy" />
      <div className="card-body">
        <div className="badge" aria-label={`Category ${recipe.category}`}>
          🍽️ {recipe.category}
        </div>
        <h4 className="card-title">{recipe.title}</h4>
        <div className="card-meta">
          <span>⏱️ {recipe.time}m</span>
        </div>
      </div>
    </article>
  );
}
