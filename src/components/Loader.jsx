import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Loader() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Vérifie le thème actuel
    const darkActive = document.documentElement.classList.contains("dark");
    setIsDark(darkActive);
  }, []);

  return (
    <motion.div
      className={`fixed inset-0 flex flex-col items-center justify-center z-50 transition-colors duration-700 ${
        isDark ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-gray-900"
      }`}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
        className="text-6xl mb-4"
      >
        🍓
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-lg font-medium"
      >
        Préparation des ingrédients...
      </motion.p>
    </motion.div>
  );
}
