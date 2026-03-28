import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Accessibility,
  X,
  ZoomIn,
  ZoomOut,
  Sun,
  Moon,
  Type,
  MousePointer2,
  RotateCcw,
  Underline,
  Space,
  Contrast,
} from "lucide-react";

type Settings = {
  fontSize: number; // 0 = normal, 1 = large, 2 = x-large
  highContrast: boolean;
  linkHighlight: boolean;
  bigCursor: boolean;
  letterSpacing: number; // 0 = normal, 1 = wide, 2 = wider
  lineHeight: number; // 0 = normal, 1 = tall, 2 = taller
  dyslexicFont: boolean;
};

const defaults: Settings = {
  fontSize: 0,
  highContrast: false,
  linkHighlight: false,
  bigCursor: false,
  letterSpacing: 0,
  lineHeight: 0,
  dyslexicFont: false,
};

const AccessibilityWidget = () => {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState<Settings>(() => {
    try {
      const saved = localStorage.getItem("a11y-settings");
      return saved ? { ...defaults, ...JSON.parse(saved) } : defaults;
    } catch {
      return defaults;
    }
  });

  const applySettings = useCallback((s: Settings) => {
    const root = document.documentElement;

    // Font size
    const sizes = ["100%", "115%", "130%"];
    root.style.fontSize = sizes[s.fontSize] || "100%";

    // High contrast
    root.classList.toggle("a11y-high-contrast", s.highContrast);

    // Link highlight
    root.classList.toggle("a11y-link-highlight", s.linkHighlight);

    // Big cursor
    root.classList.toggle("a11y-big-cursor", s.bigCursor);

    // Letter spacing
    const spacings = ["normal", "0.05em", "0.1em"];
    root.style.letterSpacing = spacings[s.letterSpacing] || "normal";

    // Line height
    const heights = ["", "1.8", "2.2"];
    root.style.lineHeight = heights[s.lineHeight] || "";

    // Dyslexic font
    root.classList.toggle("a11y-dyslexic", s.dyslexicFont);
  }, []);

  useEffect(() => {
    applySettings(settings);
    localStorage.setItem("a11y-settings", JSON.stringify(settings));
  }, [settings, applySettings]);

  const update = (key: keyof Settings, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const cycle = (key: "fontSize" | "letterSpacing" | "lineHeight", max: number) => {
    setSettings((prev) => ({ ...prev, [key]: (prev[key] + 1) % (max + 1) }));
  };

  const reset = () => {
    setSettings(defaults);
  };

  const isModified = JSON.stringify(settings) !== JSON.stringify(defaults);

  const options = [
    {
      label: "Taille du texte",
      icon: ZoomIn,
      sublabel: ["Normal", "Grand", "Très grand"][settings.fontSize],
      action: () => cycle("fontSize", 2),
      active: settings.fontSize > 0,
    },
    {
      label: "Contraste élevé",
      icon: Contrast,
      sublabel: settings.highContrast ? "Activé" : "Désactivé",
      action: () => update("highContrast", !settings.highContrast),
      active: settings.highContrast,
    },
    {
      label: "Surligner les liens",
      icon: Underline,
      sublabel: settings.linkHighlight ? "Activé" : "Désactivé",
      action: () => update("linkHighlight", !settings.linkHighlight),
      active: settings.linkHighlight,
    },
    {
      label: "Grand curseur",
      icon: MousePointer2,
      sublabel: settings.bigCursor ? "Activé" : "Désactivé",
      action: () => update("bigCursor", !settings.bigCursor),
      active: settings.bigCursor,
    },
    {
      label: "Espacement lettres",
      icon: Type,
      sublabel: ["Normal", "Large", "Très large"][settings.letterSpacing],
      action: () => cycle("letterSpacing", 2),
      active: settings.letterSpacing > 0,
    },
    {
      label: "Interligne",
      icon: Space,
      sublabel: ["Normal", "Grand", "Très grand"][settings.lineHeight],
      action: () => cycle("lineHeight", 2),
      active: settings.lineHeight > 0,
    },
    {
      label: "Police dyslexie",
      icon: Type,
      sublabel: settings.dyslexicFont ? "Activé" : "Désactivé",
      action: () => update("dyslexicFont", !settings.dyslexicFont),
      active: settings.dyslexicFont,
    },
  ];

  return (
    <>
      {/* Trigger button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed left-4 bottom-4 z-50 w-12 h-12 rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 transition-colors flex items-center justify-center"
        aria-label="Ouvrir les options d'accessibilité"
        title="Accessibilité"
      >
        <Accessibility size={22} />
      </button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-end sm:items-center justify-start p-4"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, x: -40, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -40, scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-xs overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-border bg-muted/30">
                <div className="flex items-center gap-2">
                  <Accessibility size={20} className="text-primary" />
                  <h3 className="font-bold text-foreground text-sm">Accessibilité</h3>
                </div>
                <div className="flex items-center gap-1">
                  {isModified && (
                    <button
                      onClick={reset}
                      className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                      title="Réinitialiser"
                    >
                      <RotateCcw size={16} />
                    </button>
                  )}
                  <button
                    onClick={() => setOpen(false)}
                    className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Options */}
              <div className="p-2 max-h-[60vh] overflow-y-auto space-y-1">
                {options.map((opt) => {
                  const Icon = opt.icon;
                  return (
                    <button
                      key={opt.label}
                      onClick={opt.action}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                        opt.active
                          ? "bg-primary/10 text-primary"
                          : "hover:bg-muted text-foreground"
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                          opt.active ? "bg-primary/20" : "bg-muted"
                        }`}
                      >
                        <Icon size={16} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium">{opt.label}</div>
                        <div className="text-xs text-muted-foreground">{opt.sublabel}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AccessibilityWidget;
