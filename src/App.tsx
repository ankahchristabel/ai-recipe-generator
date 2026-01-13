import { useState } from "react";
import "./App.css";

function App() {
  const [ingredients, setIngredients] = useState("");
  const [recipe, setRecipe] = useState("");

  const generateRecipe = () => {
    setRecipe("Your AI-generated recipe will appear here...");
  };

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto", textAlign: "center" }}>
      <h1>🍲 AI Recipe Generator</h1>

      <textarea
        placeholder="Enter ingredients (e.g. rice, chicken, tomatoes)"
        value={ingredients}
        onChange={(e) => setIngredients(e.target.value)}
        style={{ width: "100%", height: "100px", padding: "10px" }}
      />

      <br /><br />

      <button onClick={generateRecipe} style={{ padding: "10px 20px" }}>
        Generate Recipe
      </button>

      <div style={{ marginTop: "30px", whiteSpace: "pre-wrap" }}>
        {recipe}
      </div>
    </div>
  );
}

export default App;
