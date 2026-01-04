// src/components/RecipeCard.jsx
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useFavorites } from "../context/FavoritesContext";

export default function RecipeCard({ recipe, index }) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const favorite = isFavorite(recipe.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="relative backdrop-blur-md bg-white/20 dark:bg-gray-800/30 border border-white/10 dark:border-gray-700/30 shadow-lg rounded-2xl overflow-hidden hover:scale-[1.02] transition-transform duration-300 flex flex-col"
    >
      {/* Etoile */}
      <button
        onClick={() => toggleFavorite(recipe)}
        className="absolute top-3 right-3 text-2xl drop-shadow-sm"
        title={favorite ? "Retirer des favoris" : "Ajouter aux favoris"}
      >
        {favorite ? "⭐" : "☆"}
      </button>

      {/* Image */}
      <div className="w-full h-56 overflow-hidden flex items-center justify-center">
  <img
    src={recipe.image}
    alt={recipe.title}
    className="object-cover w-full h-full"
  />
</div>


      {/* Contenu */}
      <div className="p-4 flex flex-col justify-between flex-grow">
        <div>
          <h2 className="text-xl font-semibold mb-2 min-h-[56px]">
            {recipe.title}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            ⏱️ {recipe.time}
          </p>
        </div>
        <Link
          to={`/recipe/${recipe.id}`}
          className="inline-block bg-green-500/90 hover:bg-green-500 text-white px-4 py-2 rounded-lg shadow-md transition self-start"
        >
          Voir la recette
        </Link>
      </div>
    </motion.div>
  );
}
