"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const STORAGE_KEY = "aurel_estates_intro_seen";

export function Preloader() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduced) return;
    try {
      const seen = window.sessionStorage.getItem(STORAGE_KEY);
      if (seen) return;

      setVisible(true);
      const timer = window.setTimeout(() => {
        setVisible(false);
        window.sessionStorage.setItem(STORAGE_KEY, "1");
      }, 950);

      return () => window.clearTimeout(timer);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [reduced]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#151713] px-6 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <span className="text-[10px] font-medium uppercase tracking-[0.38em] text-[#B7A17A]">
              Coimbatore · Architecture
            </span>
            <p className="font-serif text-3xl tracking-[0.16em] text-[#F2F0E9] sm:text-4xl">
              AUREL ESTATES
            </p>
            <div className="mt-1 h-px w-20 bg-[#B7A17A]/50" />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
