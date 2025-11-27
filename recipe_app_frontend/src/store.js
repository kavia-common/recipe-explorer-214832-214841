import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

// PUBLIC_INTERFACE
export const RecipeContext = createContext(null);

/**
 * PUBLIC_INTERFACE
 * RecipeProvider provides recipes data, filters, and UI state.
 * Attempts to fetch from API using REACT_APP_API_BASE or REACT_APP_BACKEND_URL.
 * Falls back to mock data if env not set or fetch fails.
 */
export function RecipeProvider({ children }) {
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  // Construct base URL from env
  const baseUrl = process.env.REACT_APP_API_BASE || process.env.REACT_APP_BACKEND_URL || "";

  // Mock data used as fallback and initial render
  const mockRecipes = useMemo(
    () => [
      {
        id: "r1",
        title: "Grilled Lemon Herb Chicken",
        category: "Main",
        time: 30,
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=1000&auto=format&fit=crop",
        ingredients: [
          "2 chicken breasts",
          "2 tbsp olive oil",
          "1 lemon (zest + juice)",
          "2 garlic cloves, minced",
          "1 tsp dried oregano",
          "Salt & pepper"
        ],
        steps: [
          "Mix oil, lemon, garlic, and oregano; season chicken.",
          "Marinate 15 minutes.",
          "Grill 5–6 minutes each side until cooked through.",
          "Rest 5 minutes and serve."
        ]
      },
      {
        id: "r2",
        title: "Creamy Mushroom Pasta",
        category: "Pasta",
        time: 25,
        image: "https://images.unsplash.com/photo-1476127395594-7e39d1ba4d3a?q=80&w=1000&auto=format&fit=crop",
        ingredients: ["200g pasta", "200g mushrooms", "1 cup cream", "1 tbsp butter", "Parmesan", "Salt & pepper"],
        steps: [
          "Cook pasta al dente.",
          "Sauté mushrooms in butter until golden.",
          "Add cream, simmer, season.",
          "Toss with pasta and parmesan."
        ]
      },
      {
        id: "r3",
        title: "Avocado Toast with Egg",
        category: "Breakfast",
        time: 10,
        image: "https://images.unsplash.com/photo-1543339318-ef0a387a2755?q=80&w=1000&auto=format&fit=crop",
        ingredients: ["2 slices sourdough", "1 avocado", "1 egg", "Chili flakes", "Lemon", "Salt"],
        steps: ["Toast bread.", "Mash avocado with lemon & salt.", "Fry egg to preference.", "Assemble and top with chili."]
      },
      {
        id: "r4",
        title: "Berry Yogurt Parfait",
        category: "Dessert",
        time: 8,
        image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?q=80&w=1000&auto=format&fit=crop",
        ingredients: ["Greek yogurt", "Mixed berries", "Granola", "Honey"],
        steps: ["Layer yogurt, berries, granola.", "Drizzle honey and serve."]
      }
    ],
    []
  );

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      setError("");
      try {
        if (baseUrl) {
          const res = await fetch(`${baseUrl.replace(/\/$/, "")}/recipes`);
          if (!res.ok) {
            throw new Error(`Failed to fetch recipes (${res.status})`);
          }
          const data = await res.json();
          if (!mounted) return;
          const normalized = (Array.isArray(data) ? data : data?.recipes || []).map((r, idx) => ({
            id: r.id?.toString?.() ?? `api-${idx}`,
            title: r.title || r.name || "Untitled Recipe",
            category: r.category || "Other",
            time: r.time || r.cookTime || r.totalTime || 0,
            image: r.image || r.photo || "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1000&auto=format&fit=crop",
            ingredients: r.ingredients || [],
            steps: r.steps || r.directions || []
          }));
          setRecipes(normalized);
        } else {
          // use mock
          setRecipes(mockRecipes);
        }
      } catch (e) {
        console.warn("Using mock data due to error:", e);
        if (mounted) {
          setError(baseUrl ? "Could not reach backend. Showing sample recipes." : "");
          setRecipes(mockRecipes);
        }
      } finally {
        mounted && setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, [baseUrl, mockRecipes]);

  useEffect(() => {
    const unique = Array.from(new Set(recipes.map(r => r.category))).sort();
    setCategories(["All", ...unique]);
  }, [recipes]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return recipes.filter(r => {
      const matchesCategory = selectedCategory === "All" || r.category === selectedCategory;
      const matchesSearch =
        !q ||
        r.title.toLowerCase().includes(q) ||
        (r.ingredients || []).some(i => i.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [recipes, search, selectedCategory]);

  const value = {
    recipes,
    filtered,
    categories,
    selectedCategory,
    setSelectedCategory,
    search,
    setSearch,
    loading,
    error,
    selectedRecipe,
    setSelectedRecipe,
  };

  return <RecipeContext.Provider value={value}>{children}</RecipeContext.Provider>;
}

/**
 * PUBLIC_INTERFACE
 * Hook to access recipe store.
 */
export function useRecipes() {
  const ctx = useContext(RecipeContext);
  if (!ctx) throw new Error("useRecipes must be used within RecipeProvider");
  return ctx;
}
