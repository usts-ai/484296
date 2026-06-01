import React from "react";
import { motion } from "framer-motion";
import { emailCampaigns } from "../data/mockData";

const statusMap = {
  active: { label: "En cours", bg: "bg-[#4CAF50]/10 text-[#4CAF50]" },
  scheduled: { label: "Planifiee", bg: "bg-[#FF6F00]/10 text-[#FF6F00]" },
  draft: { label: "Brouillon", bg: "bg-black/10 text-black/50" },
};

export default function EmailSection() {
  return (
    <section id="emails" className="py-20 sm:py-28 bg-white relative overflow-hidden">
      <div className="absolute -left-32 top-1/2 w-64 h-64 bg-[#E60023]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-[#FF6F00] text-sm font-bold uppercase tracking-widest">
            Campagnes email
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black mt-2 mb-4">
            Emails personnalises par profil
          </h2>
          <p className="text-black/60 max-w-2xl mx-auto text-sm sm:text-base">
            Ciblez vos clients selon leur geolocalisation et leurs preferences
            pour des campagnes qui performent.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="space-y-4">
            {emailCampaigns.map((campaign, i) => (
              <motion.div
                key={campaign.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.02, x: 4 }}
                className="p-5 sm:p-6 rounded-2xl bg-[#FAFAFA] border border-black/5 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div
                    className="w-1 h-12 rounded-full shrink-0"
                    style={{ backgroundColor: campaign.color }}
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-black text-base sm:text-lg">
                      {campaign.title}
                    </h3>
                    <p className="text-sm text-black/50 mt-1">{campaign.audience}</p>
                  </div>
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full shrink-0 ${
                      statusMap[campaign.status].bg
                    }`}
                  >
                    {statusMap[campaign.status].label}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-black/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${campaign.openRate}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: campaign.color }}
                    />
                  </div>
                  <span className="text-sm font-bold text-black w-12 text-right">
                    {campaign.openRate}%
                  </span>
                </div>
                <p className="text-xs text-black/40 mt-2">Taux douverture</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-black/5">
              <img
                src="https://images.unsplash.com/photo-1557200134-90327ee9aafa?w=800&q=80"
                alt="Campagne marketing"
                className="w-full h-48 sm:h-56 object-cover"
              />
              <div className="p-6 sm:p-8 bg-gradient-to-br from-black to-[#1a1a1a] text-white">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-full bg-[#E60023] flex items-center justify-center text-xs font-bold">
                    SL
                  </div>
                  <div>
                    <p className="text-sm font-semibold">SaveursLive</p>
                    <p className="text-xs text-white/40">newsletter@saveurslive.fr</p>
                  </div>
                </div>
                <h4 className="text-xl font-bold mb-2">
                  Bonjour Marie, votre stand vous attend !
                </h4>
                <p className="text-sm text-white/60 leading-relaxed mb-4">
                  A seulement 300m de vous, le Stand Marche Central a recu de
                  nouveaux plats. Utilisez vos 2 450 points pour une reduction
                  exclusive.
                </p>
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="inline-block px-6 py-3 bg-gradient-to-r from-[#E60023] to-[#FF6F00] rounded-full text-sm font-bold cursor-default"
                >
                  Voir le menu proche
                </motion.div>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -top-4 -right-2 sm:right-4 px-3 py-2 bg-[#4CAF50] text-white text-xs font-bold rounded-full shadow-lg"
            >
              +68% ouverture geo
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
