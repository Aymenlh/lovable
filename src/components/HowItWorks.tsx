import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, MessageSquare, Gift, X } from "lucide-react";
import DownloadButtons from "@/components/DownloadButtons";

const steps = [
  {
    icon: Download,
    title: "Téléchargez l'application",
    description:
      "Disponible gratuitement sur App Store et Google Play. L'installation ne prend que quelques secondes.",
  },
  {
    icon: MessageSquare,
    title: "Activez avec votre code SMS",
    description:
      "Recevez un code par SMS et saisissez-le dans l'application pour activer votre compte BIAT Privilege.",
  },
  {
    icon: Gift,
    title: "Profitez de vos privilèges",
    description:
      "Accédez à des réductions exclusives chez nos partenaires conventionnés et économisez au quotidien.",
  },
];

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const HowItWorks = () => {
  const [isActivateOpen, setIsActivateOpen] = useState(false);
  return (
    <section id="etapes" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-accent">
            Parcours simple
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3">
            Comment ça marche ?
          </h2>
          <p className="text-muted-foreground mt-4 max-w-md mx-auto">
            Un parcours fluide en 3 étapes pour commencer à profiter de vos avantages.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              variants={item}
              className="relative bg-background rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-shadow group"
            >
              {/* Step number */}
              <div className="absolute -top-4 -left-2 w-8 h-8 rounded-full bg-gradient-coral flex items-center justify-center text-accent-foreground text-sm font-bold">
                {index + 1}
              </div>
              <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <step.icon size={28} className="text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-3">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Activate button */}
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
          </button>
        </motion.div>

        {/* Activate popup */}
        <AnimatePresence>
          {isActivateOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
              onClick={() => setIsActivateOpen(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative bg-card rounded-2xl p-8 shadow-2xl border border-border max-w-md w-full text-center"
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
      </div>
    </section>
  );
};

export default HowItWorks;
