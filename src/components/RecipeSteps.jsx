// src/components/RecipeSteps.jsx
import { useState } from "react";
import { motion } from "framer-motion";

export default function RecipeSteps({ steps }) {
  const [index, setIndex] = useState(0);

  return (
    <div className="text-center">
      <motion.p
        key={index}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-lg"
      >
        {steps[index]}
      </motion.p>

      <div className="mt-4 flex justify-center gap-2">
        <button
          onClick={() => setIndex(Math.max(index - 1, 0))}
          className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded"
        >
          Précédent
        </button>
        <button
          onClick={() => setIndex(Math.min(index + 1, steps.length - 1))}
          className="px-3 py-1 bg-green-500 text-white rounded"
        >
          Suivant
        </button>
      </div>
    </div>
  );
}
