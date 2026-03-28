import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import heroImage from "@/assets/hero-app-mockup.png";
import DownloadButtons from "@/components/DownloadButtons";
import AccountFormModal from "@/components/AccountFormModal";
import { Play, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

const slides = [
  { id: 0 },
  { id: 1 },
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const next = useCallback(() => setCurrent((c) => (c + 1) % slides.length), []);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + slides.length) % slides.length), []);

  // Auto-play every 12s
  useEffect(() => {
    const timer = setInterval(next, 12000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-subtle">
      {/* Decorative blobs */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full bg-biat-coral/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-biat-navy/5 blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <AnimatePresence mode="wait">
          {current === 1 && (
            <motion.div
              key="slide-0"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.5 }}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              {/* Text */}
              <div>
                <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold uppercase tracking-wider mb-6">
                  Bienvenue dans l'univers BIAT Privilège, la nouvelle application mobile de la BIAT
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-foreground mb-6">
                  Vos privilèges,{" "}
                  <span className="text-gradient-navy">à portée de main</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-lg mb-8 leading-relaxed">
                  Découvrez BIAT Privilege : des réductions exclusives chez nos partenaires,
                  activées en quelques secondes depuis votre smartphone.
                </p>
                <DownloadButtons />
                {/* Stats */}
                <div className="flex gap-8 mt-10 pt-8 border-t border-border">
                  {[
                    { value: "200+", label: "Partenaires" },
                    { value: "50%", label: "Jusqu'à de réduction" },
                    { value: "100K+", label: "Clients satisfaits" },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <div className="text-2xl font-bold text-primary">{stat.value}</div>
                      <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Image */}
              <div className="relative flex justify-center items-end overflow-hidden">
                <img
                  src={heroImage}
                  alt="BIAT Privilege App"
                  className="w-full max-w-2xl drop-shadow-2xl object-contain object-bottom scale-110"
                />
              </div>
            </motion.div>
          )}

          {current === 0 && (
            <motion.div
              key="slide-1"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.5 }}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              {/* Text */}
              <div>
                <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold uppercase tracking-wider mb-6">
                  Découvrez en vidéo
                </span>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight text-foreground mb-6">
                  Pas encore client BIAT et vous rêvez d'un quotidien{" "}
                  <span className="text-gradient-navy">privilégié</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-lg mb-8 leading-relaxed">
                  Devenez-le en quelques clics et profitez pleinement des avantages de BIAT Privilège !
                </p>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-coral text-accent-foreground font-bold text-lg hover:opacity-90 transition-opacity shadow-float"
                >
                  Devenir client
                  <ArrowRight size={20} />
                </button>
              </div>
              {/* Video */}
              <div className="relative flex justify-center">
                <div className="relative aspect-video w-full max-w-xl rounded-2xl overflow-hidden bg-muted/30 border border-border shadow-float flex items-center justify-center group cursor-pointer">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
                  <div className="relative z-10 flex flex-col items-center gap-4">
                    <div className="w-20 h-20 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                      <Play size={36} className="text-primary ml-1" />
                    </div>
                    <span className="text-muted-foreground font-medium text-sm">
                      Vidéo promotionnelle bientôt disponible
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation dots & arrows */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <button onClick={prev} className="p-2 rounded-full hover:bg-muted transition-colors" aria-label="Slide précédente">
            <ChevronLeft size={20} className="text-muted-foreground" />
          </button>
          {slides.map((s) => (
            <button
              key={s.id}
              onClick={() => setCurrent(s.id)}
              className={`w-3 h-3 rounded-full transition-all ${current === s.id ? "bg-primary scale-125" : "bg-muted-foreground/30"}`}
              aria-label={`Slide ${s.id + 1}`}
            />
          ))}
          <button onClick={next} className="p-2 rounded-full hover:bg-muted transition-colors" aria-label="Slide suivante">
            <ChevronRight size={20} className="text-muted-foreground" />
          </button>
        </div>
      </div>

      <AccountFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};

export default HeroSection;
