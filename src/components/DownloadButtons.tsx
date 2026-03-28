import { Apple } from "lucide-react";

const DownloadButtons = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`flex flex-col sm:flex-row gap-3 ${className}`}>
      <a
        href="#"
        className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-gradient-hero text-primary-foreground font-semibold shadow-float hover:opacity-90 transition-opacity text-sm"
      >
        <Apple size={20} />
        App Store
      </a>
      <a
        href="#"
        className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-card text-foreground font-semibold shadow-card border border-border hover:shadow-card-hover transition-shadow text-sm"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
          <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.2l2.807 1.626a1 1 0 0 1 0 1.734l-2.807 1.626L15.206 12l2.492-2.493zM5.864 2.658L16.8 9.291l-2.302 2.302-8.634-8.935z" />
        </svg>
        Google Play
      </a>
      <a
        href="#"
        className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-card text-foreground font-semibold shadow-card border border-border hover:shadow-card-hover transition-shadow text-sm"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
          <path d="M2.65 2.68a.89.89 0 0 0-.65.92v16.8a.89.89 0 0 0 .65.92L12 12 2.65 2.68zm.96-.6L13.62 8.1l-2.5 2.5L3.61 2.08zm0 19.84l7.51-8.52-2.5-2.5L3.61 21.92zm11.01-8.6L16.73 12l-2.11-1.32-2.11 2.11 2.11 1.13zm4.86-2.37c.34.2.52.55.52.95s-.18.75-.52.95L17.7 14.4l-2.34-2.4 2.34-2.4 1.78 1.45z" />
        </svg>
        AppGallery
      </a>
    </div>
  );
};

export default DownloadButtons;
