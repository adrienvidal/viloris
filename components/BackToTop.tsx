"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp } from "lucide-react";
import { useScrollVisibility } from "@/lib/use-scroll-visibility";

export function BackToTop() {
  const visible = useScrollVisibility(700);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Retour en haut"
          className="fixed bottom-8 right-6 z-40 hidden md:grid h-10 w-10 place-items-center rounded-full border border-border bg-surface/80 backdrop-blur-sm text-muted-foreground shadow-lg transition hover:bg-surface hover:text-foreground cursor-pointer"
        >
          <ChevronUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
