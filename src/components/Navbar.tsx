import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import logoBiat from "@/assets/logo-biat.png";
import logoApp from "@/assets/logo-app-privilege.png";
import AccountFormModal from "@/components/AccountFormModal";
import DownloadButtons from "@/components/DownloadButtons";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isActivateOpen, setIsActivateOpen] = useState(false);

  const navItems = [
    { label: "Avantages", href: "#avantages" },
    { label: "Comment ça marche", href: "#etapes" },
    { label: "Privilèges", href: "#privileges" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-xl border-b border-border">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <img src={logoBiat} alt="BIAT" className="h-9" />
          <img src={logoApp} alt="BIAT Privilèges" className="h-12" />
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer"
            >
              {item.label}
            </a>
          ))}
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Devenir client
          </button>
          <button
            onClick={() => setIsActivateOpen(true)}
            className="px-5 py-2.5 rounded-lg bg-gradient-coral text-accent-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Activer mon compte
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-foreground"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-card border-b border-border overflow-hidden"
          >
            <div className="px-6 py-4 space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-sm font-medium text-muted-foreground hover:text-primary py-2 cursor-pointer"
                >
                  {item.label}
                </a>
              ))}
              <button
                onClick={() => { setIsOpen(false); setIsModalOpen(true); }}
                className="block w-full text-center px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold"
              >
                Devenir client
              </button>
              <button
                onClick={() => { setIsOpen(false); setIsActivateOpen(true); }}
                className="block w-full text-center px-5 py-2.5 rounded-lg bg-gradient-coral text-accent-foreground text-sm font-semibold"
              >
                Activer mon compte
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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

      <AccountFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </nav>
  );
};

export default Navbar;
