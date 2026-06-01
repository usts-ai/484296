import React from "react";
import { motion } from "framer-motion";
import { salesData } from "../data/mockData";

const maxValue = Math.max(...salesData.map((d) => d.value));

export default function SalesChart() {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-6">
        <span className="text-sm font-semibold text-black/70">Ventes hebdomadaires</span>
        <span className="text-xs text-[#4CAF50] font-semibold flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-[#4CAF50]" />
          +12% vs semaine precedente
        </span>
      </div>
      <div className="flex items-end justify-between gap-2 sm:gap-4 h-40 sm:h-48">
        {salesData.map((d, i) => {
          const heightPct = (d.value / maxValue) * 100;
          return (
            <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: `${heightPct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-[48px] mx-auto rounded-t-lg relative group cursor-default"
                style={{
                  background: `linear-gradient(to top, #E60023, #FF6F00)`,
                  minHeight: 4,
                }}
              >
                <motion.span
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 + i * 0.05 }}
                  className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-black opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap"
                >
                  {d.value}
                </motion.span>
              </motion.div>
              <span className="text-xs text-black/50 font-medium">{d.day}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
