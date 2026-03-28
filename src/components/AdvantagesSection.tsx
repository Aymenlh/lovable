import { motion } from "framer-motion";
import { Shield, Zap, Smartphone, Clock } from "lucide-react";

const advantages = [
  {
    icon: Smartphone,
    title: "100% Mobile",
    description: "Une expérience entièrement digitale, conçue pour votre smartphone.",
  },
  {
    icon: Zap,
    title: "Activation instantanée",
    description: "Activez votre compte en quelques secondes avec un simple code SMS.",
  },
  {
    icon: Shield,
    title: "Sécurisé & fiable",
    description: "Vos données sont protégées par les standards de sécurité bancaire BIAT.",
  },
  {
    icon: Clock,
    title: "Disponible 24/7",
    description: "Accédez à vos privilèges à tout moment, où que vous soyez.",
  },
];

const AdvantagesSection = () => {
  return (
    <section id="avantages" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: headline */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              Pourquoi BIAT Privilege ?
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6">
              Des services pour vous gâter
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              BIAT Privilege s'inscrit dans la stratégie d'innovation de la BIAT en intégrant
              des services extra-bancaires qui enrichissent votre quotidien. Plus qu'une banque,
              un partenaire de vie.
            </p>
            <a
              href="#etapes"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
            >
              Découvrir le parcours →
            </a>
          </motion.div>

          {/* Right: grid of advantages */}
          <div className="grid sm:grid-cols-2 gap-5">
            {advantages.map((adv, i) => (
              <motion.div
                key={adv.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-background rounded-2xl p-6 shadow-card"
              >
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <adv.icon size={20} className="text-accent" />
                </div>
                <h3 className="text-sm font-bold text-foreground mb-2">{adv.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{adv.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdvantagesSection;
