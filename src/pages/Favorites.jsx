// src/pages/Favorites.jsx
import { useFavorites } from "../context/FavoritesContext";
import RecipeCard from "../components/RecipeCard";
import { Link } from "react-router-dom";

export default function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <Link to="/" className="text-green-500 hover:underline">
        ← Retour
      </Link>

      <h1 className="text-3xl font-bold mb-6 text-center">⭐ Mes Favoris</h1>

      {favorites.length === 0 ? (
        <p className="text-center text-gray-500">
          Aucun favori pour l’instant. Ajoute-en depuis les recettes !
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favorites.map((r, i) => (
            <RecipeCard key={r.id} recipe={r} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
