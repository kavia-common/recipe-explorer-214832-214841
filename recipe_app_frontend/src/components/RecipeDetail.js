import React, { useEffect } from "react";
import { useRecipes } from "../store";

/**
 * PUBLIC_INTERFACE
 * RecipeDetail shows a modal for the selected recipe.
 */
export default function RecipeDetail() {
  const { selectedRecipe, setSelectedRecipe } = useRecipes();

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setSelectedRecipe(null);
    }
    if (selectedRecipe) {
      window.addEventListener("keydown", onKey);
    }
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedRecipe, setSelectedRecipe]);

  if (!selectedRecipe) return null;

  const r = selectedRecipe;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={`${r.title} details`} onClick={() => setSelectedRecipe(null)}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">{r.title}</div>
          <button className="icon-btn" aria-label="Close" onClick={() => setSelectedRecipe(null)}>✕</button>
        </div>
        <div className="modal-body">
          <div>
            <img className="modal-img" src={r.image} alt={r.title} />
            <div style={{ marginTop: 10, display: "flex", gap: 10, flexWrap: "wrap" }}>
              <span className="badge">🍽️ {r.category}</span>
              <span className="badge">⏱️ {r.time} minutes</span>
            </div>
          </div>
          <div>
            <h4>Ingredients</h4>
            <ul className="list">
              {(r.ingredients || []).map((i, idx) => (
                <li key={idx}>{i}</li>
              ))}
            </ul>
            <h4 style={{ marginTop: 16 }}>Steps</h4>
            <ol className="list">
              {(r.steps || []).map((s, idx) => (
                <li key={idx}>{s}</li>
              ))}
            </ol>

            <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
              <button className="btn">⭐ Save</button>
              <button className="btn primary">Start Cooking ▶</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
