// src/pages/Recipe.jsx
import { useParams, Link } from "react-router-dom";
import { recipes } from "../data/recipes";
import RecipeSteps from "../components/RecipeSteps";
import { motion } from "framer-motion";

export default function Recipe() {
  const { id } = useParams();
  const recipe = recipes.find((r) => r.id === parseInt(id));

  if (!recipe) return <p>Recette introuvable 😢</p>;

  return (
    <motion.div
      className="relative min-h-screen p-8 flex flex-col items-center justify-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* --- Dégradé de fond radial --- */}
      <div className="absolute inset-0 bg-gradient-radial from-green-500/10 via-transparent to-transparent opacity-70 blur-3xl"></div>

      <div className="w-full max-w-6xl relative z-10">
        <Link
          to="/"
          className="text-green-400 hover:underline block mb-6 text-sm"
        >
          ← Retour aux recettes
        </Link>

        {/* --- Carte principale --- */}
        <motion.div
          className="flex flex-col lg:flex-row items-center lg:items-start gap-10 backdrop-blur-2xl bg-white/10 dark:bg-gray-800/20 border border-white/10 dark:border-gray-700/20 shadow-[0_0_20px_rgba(0,255,150,0.15)] rounded-3xl p-8"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* --- Image gauche --- */}
          <motion.div
            className="w-full lg:w-1/2 flex justify-center"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              <img
                src={recipe.image}
                alt={recipe.title}
                className="w-full max-w-md rounded-2xl object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-40 hover:opacity-20 transition-opacity"></div>
            </div>
          </motion.div>

          {/* --- Texte et contenu droite --- */}
          <motion.div
            className="w-full lg:w-1/2 text-center lg:text-left"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h1 className="text-4xl font-bold mb-2 text-green-400 drop-shadow-[0_0_6px_rgba(0,255,150,0.3)]">
              {recipe.title}
            </h1>
            <p className="text-gray-400 mb-6 text-lg">⏱️ {recipe.time}</p>

            <h2 className="text-2xl font-semibold mb-3">Ingrédients</h2>
            <ul className="list-disc list-inside text-left mb-6 space-y-1 text-gray-200">
              {recipe.ingredients.map((ing, i) => (
                <li key={i}>{ing}</li>
              ))}
            </ul>

            <h2 className="text-2xl font-semibold mb-3">Étapes</h2>
            <div className="text-gray-100">
              <RecipeSteps steps={recipe.steps} />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
