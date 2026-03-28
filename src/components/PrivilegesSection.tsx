import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Utensils, ShoppingBag, HeartPulse, GraduationCap, Plane, Car, ArrowRight, X } from "lucide-react";
import DownloadButtons from "@/components/DownloadButtons";

const categories = [
  { icon: Utensils, label: "Restaurants", discount: "Jusqu'à -30%", count: "61 partenaires" },
  { icon: ShoppingBag, label: "Shopping", discount: "Jusqu'à -40%", count: "60 partenaires" },
  { icon: HeartPulse, label: "Santé & Bien-être", discount: "Jusqu'à -25%", count: "35 partenaires" },
  { icon: GraduationCap, label: "Éducation", discount: "Jusqu'à -20%", count: "20 partenaires" },
  { icon: Plane, label: "Voyages", discount: "Jusqu'à -35%", count: "25 partenaires" },
  { icon: Car, label: "Automobile", discount: "Jusqu'à -15%", count: "15 partenaires" },
];

const PrivilegesSection = () => {
  const [isActivateOpen, setIsActivateOpen] = useState(false);

  return (
    <section id="privileges" className="py-24 bg-gradient-subtle">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-accent">
            Des avantages exclusifs
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3">
            Vos privilèges au quotidien
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
            Profitez de réductions chez nos enseignes partenaires conventionnées avec la BIAT,
            dans tous les domaines de votre vie quotidienne.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-card rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all hover:-translate-y-1 group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center group-hover:bg-gradient-hero group-hover:text-primary-foreground transition-all">
                  <cat.icon size={24} className="text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <span className="text-sm font-bold text-accent">{cat.discount}</span>
              </div>
              <h3 className="text-base font-bold text-foreground mb-1">{cat.label}</h3>
              <p className="text-xs text-muted-foreground">{cat.count}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button
            onClick={() => setIsActivateOpen(true)}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-coral text-accent-foreground font-bold text-lg hover:opacity-90 transition-opacity shadow-float"
          >
            Activer mon compte
            <ArrowRight size={20} />
          </button>
        </motion.div>
      </div>

      {/* Activate popup */}
      <AnimatePresence>
        {isActivateOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsActivateOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-card rounded-2xl p-8 shadow-2xl border border-border max-w-md w-full text-center z-[60]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsActivateOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-muted transition-colors"
              >
                <X size={20} className="text-muted-foreground" />
              </button>
              <h3 className="text-xl font-bold text-foreground mb-2">Activer mon compte</h3>
              <p className="text-sm text-muted-foreground mb-6">Téléchargez l'application sur votre store préféré</p>
              <DownloadButtons className="justify-center" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PrivilegesSection;
