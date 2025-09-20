import React from "react";
import RecipeCard from "./RecipeCard";

function App() {
  const recipes = [
    {
      name: "Spaghetti Carbonara",
      cookingTime: "25 mins",
      difficulty: "Medium",
      description: "A creamy pasta dish with pancetta and parmesan.",
      image: "https://images.immediate.co.uk/production/volatile/sites/30/2020/08/recipe-image-legacy-id-1001491_11-2e0fa5c.jpg",
      ingredients: ["Spaghetti", "Eggs", "Parmesan", "Pancetta"],
      dietaryTags: ["Gluten"],
    },
    {
      name: "Avocado Toast",
      cookingTime: "10 mins",
      difficulty: "Easy",
      description: "Toasted bread topped with smashed avocado.",
      image: "https://www.allrecipes.com/thmb/8NccFzsaq0_OZPDKmf7Yee-aG78=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/AvocadoToastwithEggFranceC4x3-bb87e3bbf1944657b7db35f1383fabdb.jpg",
      ingredients: ["Bread", "Avocado", "Lemon Juice"],
      dietaryTags: ["Vegan", "Vegetarian"],
    },
    {
      name: "Beef Steak",
      cookingTime: "40 mins",
      difficulty: "Hard",
      description: "Juicy steak cooked to perfection.",
      image: "https://i.ytimg.com/vi/nsw0Px-Pho8/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCwRpHMsrM3rJdIy9U1Nou-Zf5Kww",
    },
    {
      name: "Caesar Salad",
      cookingTime: "15 mins",
      difficulty: "Easy",
      description: "Fresh romaine lettuce with Caesar dressing.",
      image: "https://cdn.loveandlemons.com/wp-content/uploads/2024/12/caesar-salad.jpg",
      dietaryTags: ["Vegetarian"],
    },
  ];

  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
      {recipes.map((recipe, index) => (
        <RecipeCard key={index} {...recipe} />
      ))}
    </div>
  );
}

export default App;
