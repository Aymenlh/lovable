import { motion } from "framer-motion";
import { Play } from "lucide-react";

const VideoSection = () => {
  return (
    <section id="video" className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-foreground/10 text-primary-foreground text-xs font-semibold uppercase tracking-wider mb-4">
            Découvrez en vidéo
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary-foreground mb-4">
            BIAT Privilèges en action
          </h2>
          <p className="text-primary-foreground/70 max-w-xl mx-auto">
            Regardez notre vidéo promotionnelle et découvrez comment profiter de vos avantages exclusifs.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          {/* Video placeholder – replace the div below with an <iframe> or <video> when the URL is ready */}
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-primary-foreground/5 border border-primary-foreground/10 shadow-float flex items-center justify-center group cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-foreground/5 to-transparent" />
            <div className="relative z-10 flex flex-col items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-primary-foreground/30 transition-colors">
                <Play size={36} className="text-primary-foreground ml-1" />
              </div>
              <span className="text-primary-foreground/80 font-medium text-sm">
                Vidéo promotionnelle bientôt disponible
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VideoSection;
