import React from "react";
import { motion } from "framer-motion";
import SalesChart from "./SalesChart";

const features = [
  {
    title: "Contenu adapte",
    desc: "Affichage personnalise selon la navigation et les preferences client.",
    icon: "01",
    color: "#E60023",
  },
  {
    title: "Geolocalisation",
    desc: "Stand le plus proche, horaires et stock mis a jour en direct.",
    icon: "02",
    color: "#FF6F00",
  },
  {
    title: "Notifications smart",
    desc: "Alertes stock et points de fidelite au bon moment.",
    icon: "03",
    color: "#4CAF50",
  },
  {
    title: "Analytique ventes",
    desc: "Suivi des performances et engagement en temps reel.",
    icon: "04",
    color: "#FFC0CB",
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 sm:py-28 bg-gradient-to-b from-[#FAFAFA] to-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-[#E60023] text-sm font-bold uppercase tracking-widest">
            Personnalisation
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black mt-2 mb-4">
            Une experience sur mesure
          </h2>
          <p className="text-black/60 max-w-2xl mx-auto text-sm sm:text-base">
            Chaque visiteur decouvre un parcours unique, pense pour convertir et
            fideliser.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-14 sm:mb-20">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="p-5 sm:p-6 rounded-2xl bg-white border border-black/5 shadow-sm hover:shadow-xl transition-shadow group"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black text-white mb-4 group-hover:scale-110 transition-transform"
                style={{ backgroundColor: f.color }}
              >
                {f.icon}
              </div>
              <h3 className="font-bold text-black mb-2">{f.title}</h3>
              <p className="text-sm text-black/60 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <h3 className="text-2xl sm:text-3xl font-black text-black mb-4">
              Performance des ventes
            </h3>
            <p className="text-black/60 text-sm sm:text-base mb-6">
              Visualisez l impact de vos nouvelles fonctionnalites sur
              l engagement et le chiffre d affaires hebdomadaire.
            </p>
            <div className="flex flex-wrap gap-4">
              {[
                { label: "Ventes", value: "+24%", color: "#E60023" },
                { label: "Engagement", value: "+41%", color: "#FF6F00" },
                { label: "Retention", value: "+18%", color: "#4CAF50" },
              ].map((kpi) => (
                <div key={kpi.label} className="flex-1 min-w-[100px] p-4 rounded-xl bg-white border border-black/5">
                  <div className="text-2xl font-black" style={{ color: kpi.color }}>
                    {kpi.value}
                  </div>
                  <div className="text-xs text-black/50 mt-1">{kpi.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-3 p-4 sm:p-6 rounded-2xl bg-white border border-black/5 shadow-lg"
          >
            <SalesChart />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 sm:mt-20 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#E60023] via-[#FF6F00] to-[#E60023] animate-gradient-bg shadow-2xl shadow-[#E60023]/30">
            <div className="text-left sm:flex-1">
              <h3 className="text-2xl sm:text-3xl font-black text-white mb-2">
                Pret a dynamiser vos ventes ?
              </h3>
              <p className="text-white/80 text-sm sm:text-base">
                Lancez votre programme fidelite et vos campagnes email des aujourd hui.
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-[#E60023] font-bold rounded-full text-sm sm:text-base shrink-0 shadow-lg"
            >
              Demarrer maintenant
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
