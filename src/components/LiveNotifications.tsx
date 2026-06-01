import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const notifications = [
  { id: 1, text: "Wrap Poulet Curry : bientot en rupture (6 restants)", type: "warning" },
  { id: 2, text: "+130 points gagnes sur Bowl Mediterraneen", type: "success" },
  { id: 3, text: "Campagne geo activee : 2 340 clients notifies", type: "info" },
  { id: 4, text: "Tarte Citron : rupture de stock au Stand Central", type: "error" },
];

const typeStyles = {
  warning: "border-[#FF6F00] bg-black/90",
  success: "border-[#4CAF50] bg-black/90",
  info: "border-blue-400 bg-black/90",
  error: "border-[#E60023] bg-black/90",
};

export default function LiveNotifications() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % notifications.length);
        setVisible(true);
      }, 400);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  const current = notifications[index];

  return (
    <div className="fixed bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-sm z-40 pointer-events-none">
      <AnimatePresence mode="wait">
        {visible && (
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 20, x: 20 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: -10, x: 20 }}
            transition={{ duration: 0.4 }}
            className={`px-4 py-3 rounded-xl border backdrop-blur-xl shadow-xl pointer-events-auto ${typeStyles[current.type as keyof typeof typeStyles]}`}
          >
            <div className="flex items-start gap-3">
              <span className="w-2 h-2 rounded-full bg-current mt-1.5 shrink-0 animate-pulse" />
              <p className="text-xs sm:text-sm text-white font-medium leading-snug">
                {current.text}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
