import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";

const words = ["Stock", "live.", "Fidelite", "intelligente.", "Emails", "qui", "convertissent."];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const smoothY = useSpring(y, { stiffness: 100, damping: 30 });

  return (
    <section
      id="accueil"
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden bg-black"
    >
      <motion.div style={{ y: smoothY, scale }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&q=80"
          alt="Plats gastronomiques"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#E60023]/20 via-transparent to-[#FF6F00]/10" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#4CAF50]/40 bg-[#4CAF50]/10 mb-6 sm:mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4CAF50] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4CAF50]" />
          </span>
          <span className="text-xs sm:text-sm text-[#4CAF50] font-medium">
            Mise a jour stock en temps reel
          </span>
        </motion.div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight mb-6 sm:mb-8">
          <span className="block overflow-hidden">
            {words.slice(0, 2).map((word, i) => (
              <motion.span
                key={word}
                initial={{ y: 80 }}
                animate={{ y: 0 }}
                transition={{ delay: 0.1 + i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block mr-3 sm:mr-4"
              >
                {word === "live." ? (
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E60023] to-[#FF6F00]">
                    {word}
                  </span>
                ) : (
                  word
                )}
              </motion.span>
            ))}
          </span>
          <span className="block overflow-hidden text-white/90">
            {words.slice(2, 4).map((word, i) => (
              <motion.span
                key={word}
                initial={{ y: 80 }}
                animate={{ y: 0 }}
                transition={{ delay: 0.3 + i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block mr-3 sm:mr-4"
              >
                {word === "intelligente." ? (
                  <span className="text-[#FFC0CB]">{word}</span>
                ) : (
                  word
                )}
              </motion.span>
            ))}
          </span>
          <span className="block overflow-hidden">
            {words.slice(4).map((word, i) => (
              <motion.span
                key={word}
                initial={{ y: 80 }}
                animate={{ y: 0 }}
                transition={{ delay: 0.5 + i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block mr-2 sm:mr-3 text-white/70 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold"
              >
                {word}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="text-base sm:text-lg text-white/60 max-w-xl mb-8 sm:mb-10 leading-relaxed"
        >
          Ameliorez votre site web avec un programme de fidelite geolocalise,
          des campagnes email personnalisees et une experience client qui
          dynamise vos ventes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <motion.a
            href="#fidelite"
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(230,0,35,0.4)" }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center justify-center px-8 py-4 text-sm sm:text-base font-bold text-white bg-gradient-to-r from-[#E60023] to-[#FF6F00] rounded-full"
          >
            Rejoindre le programme
          </motion.a>
          <motion.a
            href="#stock"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center justify-center px-8 py-4 text-sm sm:text-base font-semibold text-white border border-white/30 rounded-full hover:border-[#FFC0CB] hover:text-[#FFC0CB] transition-colors"
          >
            Voir le menu live
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-14 sm:mt-20 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg"
        >
          {[
            { value: "12k+", label: "Membres fidelite" },
            { value: "98%", label: "Precision stock" },
            { value: "3.2x", label: "ROI campagnes" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 + i * 0.1 }}
              className="text-center sm:text-left"
            >
              <div className="text-2xl sm:text-3xl font-black text-white">{stat.value}</div>
              <div className="text-xs sm:text-sm text-white/50 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-1 h-2 bg-white/60 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
