import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Lock, Phone } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { clientRequests } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

const gouvernorats = [
  "Tunis", "Ariana", "Ben Arous", "Manouba", "Nabeul", "Zaghouan",
  "Bizerte", "Béja", "Jendouba", "Le Kef", "Siliana", "Sousse",
  "Monastir", "Mahdia", "Sfax", "Kairouan", "Kasserine", "Sidi Bouzid",
  "Gabès", "Médenine", "Tataouine", "Gafsa", "Tozeur", "Kébili",
];

interface AccountFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AccountFormModal = ({ isOpen, onClose }: AccountFormModalProps) => {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [email, setEmail] = useState("");
  const [profil, setProfil] = useState("");
  const [gouvernorat, setGouvernorat] = useState("");
  const [objectifVous, setObjectifVous] = useState("");
  const [objectifSouhaite, setObjectifSouhaite] = useState("");
  const [rgpdAccepted, setRgpdAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rgpdAccepted) return;
    setSubmitting(true);

    const { error } = await clientRequests.create({
      nom, prenom, telephone, email,
      profil: profil || null,
      gouvernorat: gouvernorat || null,
      objectif_vous: objectifVous || null,
      objectif_souhaite: objectifSouhaite || null,
    });

    if (error) {
      toast({ title: "Erreur", description: "Une erreur est survenue. Veuillez réessayer.", variant: "destructive" });
    } else {
      toast({ title: "Demande envoyée !", description: "Un conseiller vous contactera sous 24 à 48h." });
      onClose();
      setNom(""); setPrenom(""); setTelephone(""); setEmail("");
      setProfil(""); setGouvernorat(""); setObjectifVous(""); setObjectifSouhaite("");
      setRgpdAccepted(false);
    }
    setSubmitting(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-gradient-to-b from-card to-background border border-border shadow-2xl p-8 z-[60]"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full hover:bg-muted transition-colors">
              <X size={20} className="text-muted-foreground" />
            </button>

            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground mb-1">Devenez client BIAT</h2>
            <p className="text-xl font-bold text-primary mb-3">et débloquez tous vos privilèges</p>
            <p className="text-sm text-muted-foreground mb-8">
              Profitez pleinement de BIAT Privilège en ouvrant votre compte BIAT.
              Un conseiller vous accompagne à chaque étape.
            </p>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nom">Nom *</Label>
                  <Input id="nom" value={nom} onChange={(e) => setNom(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="prenom">Prénom *</Label>
                  <Input id="prenom" value={prenom} onChange={(e) => setPrenom(e.target.value)} required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Numéro de téléphone *</Label>
                <Input id="phone" type="tel" value={telephone} onChange={(e) => setTelephone(e.target.value)} required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Adresse e-mail *</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>

              <div className="space-y-2">
                <Label>Vous êtes :</Label>
                <RadioGroup value={profil} onValueChange={setProfil} className="flex flex-wrap gap-4">
                  {["Salarié", "Indépendant / Profession libérale", "Étudiant"].map((opt) => (
                    <div key={opt} className="flex items-center gap-2">
                      <RadioGroupItem value={opt} id={`profil-${opt}`} />
                      <Label htmlFor={`profil-${opt}`} className="text-sm font-normal cursor-pointer">{opt}</Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label>Ville / Gouvernorat *</Label>
                <Select value={gouvernorat} onValueChange={setGouvernorat}>
                  <SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                  <SelectContent className="z-[70] bg-popover" position="popper" sideOffset={4}>
                    {gouvernorats.map((g) => (<SelectItem key={g} value={g}>{g}</SelectItem>))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Vous êtes :</Label>
                  <RadioGroup value={objectifVous} onValueChange={setObjectifVous} className="space-y-2">
                    {["Ouvrir un compte BIAT", "Être contacté pour plus d'informations"].map((opt) => (
                      <div key={opt} className="flex items-center gap-2">
                        <RadioGroupItem value={opt} id={`vous-${opt}`} />
                        <Label htmlFor={`vous-${opt}`} className="text-xs font-normal cursor-pointer">{opt}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
                <div className="space-y-2">
                  <Label>Je souhaite :</Label>
                  <RadioGroup value={objectifSouhaite} onValueChange={setObjectifSouhaite} className="space-y-2">
                    {["Ouvrir un compte BIAT", "Être contacté pour plus d'informations"].map((opt) => (
                      <div key={opt} className="flex items-center gap-2">
                        <RadioGroupItem value={opt} id={`souhaite-${opt}`} />
                        <Label htmlFor={`souhaite-${opt}`} className="text-xs font-normal cursor-pointer">{opt}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Checkbox id="rgpd" checked={rgpdAccepted} onCheckedChange={(checked) => setRgpdAccepted(checked === true)} className="mt-0.5" />
                  <Label htmlFor="rgpd" className="text-xs font-normal cursor-pointer leading-relaxed text-muted-foreground">
                    J'ai lu et j'accepte les <span className="underline text-foreground">conditions générales d'utilisation</span>,{" "}
                    la <span className="underline text-foreground">politique de confidentialité</span>{" "}
                    et la <span className="underline text-foreground">politique de cookies</span>.
                    J'autorise BIAT à collecter et traiter mes données personnelles conformément au RGPD.
                  </Label>
                </div>
              </div>

              <button
                type="submit"
                disabled={!rgpdAccepted || submitting}
                className="w-full py-4 rounded-xl bg-gradient-coral text-accent-foreground font-bold text-lg hover:opacity-90 transition-opacity shadow-float disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? "Envoi en cours..." : "Devenir client BIAT"}
              </button>

              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Lock size={14} />
                  <span>Vos données sont sécurisées et utilisées uniquement par BIAT</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={14} />
                  <span>Un conseiller BIAT vous contactera sous 24 à 48h</span>
                </div>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AccountFormModal;
