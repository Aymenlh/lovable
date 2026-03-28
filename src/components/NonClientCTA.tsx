import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, UserPlus } from "lucide-react";
import AccountFormModal from "@/components/AccountFormModal";

const NonClientCTA = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section id="devenir-client" className="py-24 bg-gradient-subtle">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden bg-gradient-hero p-10 md:p-16 text-center"
          >
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-biat-coral/20 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-biat-navy-light/30 blur-3xl" />

            <div className="relative z-10 max-w-2xl mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center mx-auto mb-8">
                <UserPlus size={32} className="text-accent-foreground" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                Pas encore client BIAT ?
              </h2>
              <p className="text-primary-foreground/80 text-lg mb-8 leading-relaxed">
                Ouvrez votre compte en ligne en quelques minutes et commencez immédiatement
                à profiter de tous les avantages BIAT Privilege.
              </p>
              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-coral text-accent-foreground font-bold text-lg hover:opacity-90 transition-opacity shadow-float"
              >
                Devenir client
                <ArrowRight size={20} />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <AccountFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default NonClientCTA;
