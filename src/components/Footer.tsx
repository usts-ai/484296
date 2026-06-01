import React from "react";
import { motion } from "framer-motion";

const footerLinks = {
  Produit: ["Stock en temps reel", "Programme fidelite", "Campagnes email", "Personnalisation"],
  Entreprise: ["A propos", "Carriere", "Presse", "Contact"],
  Legal: ["Mentions legales", "CGU", "Confidentialite", "Cookies"],
};

const socials = [
  { name: "Instagram", icon: "IG", href: "#" },
  { name: "Facebook", icon: "FB", href: "#" },
  { name: "LinkedIn", icon: "IN", href: "#" },
  { name: "TikTok", icon: "TK", href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative bg-black text-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-[#E60023]/5 to-transparent pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E60023] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          <div className="lg:col-span-2">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-2 mb-4"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E60023] to-[#FF6F00] flex items-center justify-center">
                <span className="font-black">S</span>
              </div>
              <span className="font-bold text-xl">
                Saveurs<span className="text-[#FF6F00]">Live</span>
              </span>
            </motion.div>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm mb-6">
              Transformez votre experience client avec le stock live, la fidelite
              geolocalisee et des emails personnalises qui convertissent.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.name}
                  href={s.href}
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-xs font-bold hover:border-[#E60023] hover:bg-[#E60023]/20 transition-colors"
                  aria-label={s.name}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-sm uppercase tracking-wider text-[#FF6F00] mb-4">
                {title}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 4, color: "#FFC0CB" }}
                      className="text-sm text-white/60 hover:text-white transition-colors inline-block"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs text-white/40">
            2026 SaveursLive. Tous droits reserves.
          </p>
          <div className="flex items-center gap-2">
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-2 h-2 rounded-full bg-[#4CAF50]"
            />
            <span className="text-xs text-white/50">Systeme operationnel</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
