import React from "react";
import { motion } from "framer-motion";
import { stands } from "../data/mockData";

export default function LoyaltySection() {
  return (
    <section id="fidelite" className="py-20 sm:py-28 bg-black text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#E60023_0%,_transparent_50%)] opacity-30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_#FF6F00_0%,_transparent_50%)] opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[#FFC0CB] text-sm font-bold uppercase tracking-widest">
              Programme fidelite
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mt-2 mb-6 leading-tight">
              Vos points,
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E60023] to-[#FF6F00]">
                votre stand le plus proche
              </span>
            </h2>
            <p className="text-white/60 text-sm sm:text-base leading-relaxed mb-8">
              Creez votre compte, consultez votre solde de points en un clic et
              trouvez le stand le plus proche grace a la geolocalisation. Menu et
              prix toujours a jour.
            </p>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-6 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 backdrop-blur"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-white/50">Solde actuel</span>
                <span className="text-xs px-2 py-1 bg-[#4CAF50]/20 text-[#4CAF50] rounded-full font-semibold">
                  Membre Or
                </span>
              </div>
              <div className="flex items-end gap-2">
                <motion.span
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="text-5xl sm:text-6xl font-black text-[#FF6F00]"
                >
                  2 450
                </motion.span>
                <span className="text-lg text-white/60 mb-2">points</span>
              </div>
              <div className="mt-4 h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "78%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-[#E60023] to-[#FF6F00] rounded-full"
                />
              </div>
              <p className="text-xs text-white/40 mt-2">550 points avant le niveau Platine</p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            <div className="relative rounded-2xl overflow-hidden h-48 sm:h-56 mb-6">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80"
                alt="Stand restaurant"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#4CAF50] animate-pulse" />
                <span className="text-sm font-semibold">Geolocalisation active</span>
              </div>
            </div>

            {stands.map((stand, i) => (
              <motion.div
                key={stand.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ x: 8, borderColor: "rgba(255,111,0,0.5)" }}
                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 cursor-default"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-black ${
                    stand.open
                      ? "bg-[#4CAF50]/20 text-[#4CAF50]"
                      : "bg-white/10 text-white/40"
                  }`}
                >
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold truncate">{stand.name}</h4>
                  <p className="text-sm text-white/50">{stand.distance}</p>
                </div>
                <div className="text-right">
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded-full ${
                      stand.open
                        ? "bg-[#4CAF50]/20 text-[#4CAF50]"
                        : "bg-[#E60023]/20 text-[#E60023]"
                    }`}
                  >
                    {stand.open ? "Ouvert" : "Ferme"}
                  </span>
                  {stand.open && (
                    <div className="text-xs text-white/40 mt-1">
                      Stock {stand.stockLevel}%
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
