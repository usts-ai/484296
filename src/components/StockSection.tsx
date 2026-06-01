import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  products,
  statusLabels,
  statusColors,
  type StockStatus,
} from "../data/mockData";

function StatusBadge({ status }: { status: StockStatus }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
      style={{
        backgroundColor: `${statusColors[status]}20`,
        color: statusColors[status],
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full animate-pulse"
        style={{ backgroundColor: statusColors[status] }}
      />
      {statusLabels[status]}
    </span>
  );
}

export default function StockSection() {
  const [tick, setTick] = useState(0);
  const [filter, setFilter] = useState<StockStatus | "all">("all");

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 4000);
    return () => clearInterval(id);
  }, []);

  const filtered =
    filter === "all" ? products : products.filter((p) => p.status === filter);

  const counts = {
    disponible: products.filter((p) => p.status === "disponible").length,
    bientot_rupture: products.filter((p) => p.status === "bientot_rupture").length,
    rupture: products.filter((p) => p.status === "rupture").length,
  };

  return (
    <section id="stock" className="py-20 sm:py-28 bg-[#FAFAFA] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFC0CB]/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#4CAF50]/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-[#E60023] text-sm font-bold uppercase tracking-widest">
            Temps reel
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black mt-2 mb-4">
            Stock live du menu
          </h2>
          <p className="text-black/60 max-w-2xl mx-auto text-sm sm:text-base">
            Chaque produit affiche son statut instantanement : disponible, bientot
            en rupture ou rupture de stock.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10"
        >
          {(["all", "disponible", "bientot_rupture", "rupture"] as const).map((f) => (
            <motion.button
              key={f}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                filter === f
                  ? "bg-black text-white shadow-lg"
                  : "bg-white text-black/70 border border-black/10 hover:border-[#E60023]"
              }`}
            >
              {f === "all"
                ? `Tous (${products.length})`
                : `${statusLabels[f]} (${counts[f]})`}
            </motion.button>
          ))}
        </motion.div>

        <div className="flex items-center justify-center gap-2 mb-8 text-xs text-black/40">
          <motion.span
            key={tick}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-1.5"
          >
            <span className="w-2 h-2 rounded-full bg-[#4CAF50] animate-pulse" />
            Derniere synchro : il y a quelques secondes
          </motion.span>
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                whileHover={{ y: -8 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-shadow border border-black/5"
              >
                <div className="relative h-44 sm:h-48 overflow-hidden">
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.5 }}
                  />
                  <div className="absolute top-3 left-3">
                    <StatusBadge status={product.status} />
                  </div>
                  <div className="absolute top-3 right-3 px-2 py-1 bg-black/60 backdrop-blur rounded-lg text-xs text-white font-mono">
                    x{product.quantity}
                  </div>
                </div>
                <div className="p-4 sm:p-5">
                  <span className="text-xs text-[#FF6F00] font-semibold uppercase">
                    {product.category}
                  </span>
                  <h3 className="font-bold text-black text-lg mt-1">{product.name}</h3>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xl font-black text-[#E60023]">
                      {product.price.toFixed(2)} EUR
                    </span>
                    <span className="text-xs text-[#4CAF50] font-semibold bg-[#4CAF50]/10 px-2 py-1 rounded-full">
                      +{product.points} pts
                    </span>
                  </div>
                  <motion.div
                    className="mt-3 h-1.5 bg-black/5 rounded-full overflow-hidden"
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{
                        width: `${Math.min(100, (product.quantity / 50) * 100)}%`,
                      }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: statusColors[product.status] }}
                    />
                  </motion.div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
