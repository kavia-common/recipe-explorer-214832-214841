import React from "react";
import "./App.css";
import "./theme.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { RecipeProvider } from "./store";
import Home from "./pages/Home";

/**
 * PUBLIC_INTERFACE
 * App is the root component configuring routes and providers.
 * Current routes:
 *  - "/" Home page with recipe browsing
 */
function App() {
  return (
    <RecipeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </RecipeProvider>
  );
}

export default App;
