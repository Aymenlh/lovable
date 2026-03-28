import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Qu'est-ce que BIAT Privilèges ?",
    answer:
      "BIAT Privilèges est une application mobile lancée par la BIAT qui permet à ses clients de bénéficier de réductions exclusives chez un réseau de partenaires conventionnés (restaurants, commerces, loisirs, bien-être, etc.).",
  },
  {
    question: "Qui peut bénéficier de BIAT Privilèges ?",
    answer:
      "Tous les clients de la BIAT peuvent télécharger l'application et activer leur compte. Les non-clients peuvent ouvrir un compte en ligne pour devenir clients et profiter des avantages.",
  },
  {
    question: "Comment activer mon compte ?",
    answer:
      "Téléchargez l'application depuis l'App Store ou Google Play, saisissez le code reçu par SMS, et votre compte sera activé en quelques secondes.",
  },
  {
    question: "Les réductions sont-elles cumulables ?",
    answer:
      "Les réductions varient selon les partenaires. Certaines offres peuvent être cumulées avec d'autres promotions en cours. Consultez les conditions de chaque offre dans l'application.",
  },
  {
    question: "Combien de partenaires sont disponibles ?",
    answer:
      "Plus de 200 partenaires sont déjà conventionnés avec la BIAT dans différentes catégories : restauration, shopping, bien-être, loisirs, voyages et bien plus encore.",
  },
  {
    question: "L'application est-elle gratuite ?",
    answer:
      "Oui, l'application BIAT Privilèges est entièrement gratuite pour tous les clients de la BIAT. Il suffit d'avoir un compte actif pour en profiter.",
  },
  {
    question: "Comment devenir client BIAT ?",
    answer:
      "Vous pouvez ouvrir un compte en ligne directement depuis notre site en remplissant le formulaire dédié. Un conseiller vous contactera pour finaliser l'ouverture de votre compte.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold uppercase tracking-wider mb-4">
            Questions fréquentes
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Tout savoir sur{" "}
            <span className="text-gradient-navy">BIAT Privilèges</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Retrouvez les réponses aux questions les plus posées sur notre programme de fidélité.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card rounded-xl border border-border px-6 shadow-card data-[state=open]:shadow-card-hover transition-shadow"
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
