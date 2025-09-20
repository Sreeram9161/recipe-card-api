import React from "react";
import "./RecipeCard.css";

const difficultyColors = {
  Easy: "green",
  Medium: "orange",
  Hard: "red",
};

const RecipeCard = ({
  name,
  cookingTime,
  difficulty,
  description,
  image,
  ingredients,
  dietaryTags,
}) => {
  return (
    <div className="recipe-card">
      <img
        src={image || "https://via.placeholder.com/300x200?text=No+Image"}
        alt={name}
        className="recipe-img"
      />
      <div className="recipe-content">
        <h2>{name}</h2>
        <p><strong>Cooking Time:</strong> {cookingTime}</p>
        <p>
          <strong>Difficulty:</strong>{" "}
          <span style={{ color: difficultyColors[difficulty] || "black" }}>
            {difficulty}
          </span>
        </p>
        <p className="description">{description}</p>
        {ingredients && ingredients.length > 0 && (
          <div className="ingredients">
            <strong>Ingredients:</strong>
            <ul>
              {ingredients.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        )}
        {dietaryTags && dietaryTags.length > 0 && (
          <div className="tags">
            {dietaryTags.map((tag, index) => (
              <span key={index} className="tag">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeCard;
