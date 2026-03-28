import logoBiat from "@/assets/logo-biat.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img src={logoBiat} alt="BIAT" className="h-8 brightness-0 invert" />
              <span className="text-lg font-bold">Privilege</span>
            </div>
            <p className="text-sm text-primary-foreground/60 leading-relaxed">
              Le programme de fidélité qui récompense les clients de la BIAT avec des privilèges exclusifs.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4 text-sm">Programme</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/60">
              <li><a href="#avantages" className="hover:text-primary-foreground transition-colors">Avantages</a></li>
              <li><a href="#etapes" className="hover:text-primary-foreground transition-colors">Comment ça marche</a></li>
              <li><a href="#privileges" className="hover:text-primary-foreground transition-colors">Nos partenaires</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">BIAT</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/60">
              <li><a href="https://www.biat.com.tn" target="_blank" rel="noopener noreferrer" className="hover:text-primary-foreground transition-colors">biat.com.tn</a></li>
              <li><a href="#devenir-client" className="hover:text-primary-foreground transition-colors">Ouvrir un compte</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Agences</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Contact</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/60">
              <li>Tél : 71 139 000</li>
              <li>contact@biat.com.tn</li>
              <li>Tunis, Tunisie</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 text-center text-xs text-primary-foreground/40">
          © {new Date().getFullYear()} BIAT - Banque Internationale Arabe de Tunisie. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
