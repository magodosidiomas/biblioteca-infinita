import React from 'react';
import { Sheet, SheetContent } from './ui/sheet';
import {
  AppGridIcon,
  BookOpenTextIcon,
  ClockIcon,
  ExternalLinkIcon,
} from './icons/EcosystemIcons';

interface EcosystemTool {
  id: string;
  name: string;
  description: string;
  href: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const ECOSYSTEM_TOOLS: EcosystemTool[] = [
  {
    id: 'language-reader',
    name: 'Leitor de idiomas',
    description: 'Leia textos no idioma e aprenda vocabulário',
    href: 'https://language-reader.pages.dev',
    icon: BookOpenTextIcon,
  },
  {
    id: 'imerso',
    name: 'Imerso',
    description: 'Registre suas horas e acompanhe sua evolução',
    href: 'https://imerso.pages.dev',
    icon: ClockIcon,
  },
];

interface AppSwitcherProps {
  onOpen?: () => void;
}

export const AppSwitcher: React.FC<AppSwitcherProps> = ({ onOpen }) => {
  const [desktopOpen, setDesktopOpen] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setDesktopOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDesktopOpen(false);
    };

    if (desktopOpen) {
      document.addEventListener('mousedown', handleOutside);
      document.addEventListener('keydown', handleKey);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [desktopOpen]);

  const handleToggle = () => {
    onOpen?.();
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setMobileOpen(true);
    } else {
      setDesktopOpen((prev) => !prev);
    }
  };

  const closeAll = () => {
    setDesktopOpen(false);
    setMobileOpen(false);
  };

  const renderToolItems = (isMobile: boolean) => (
    <div className={isMobile ? 'space-y-1.5' : 'space-y-1'}>
      {ECOSYSTEM_TOOLS.map((tool) => {
        const Icon = tool.icon;
        return (
          <a
            key={tool.id}
            href={tool.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeAll}
            className={`group flex items-center justify-between gap-3 rounded-xl transition-colors no-underline cursor-pointer ${
              isMobile
                ? 'min-h-[56px] px-3.5 py-3 hover:bg-zinc-800/40 active:bg-zinc-800/60'
                : 'px-2.5 py-2.5 hover:bg-[#18181b]/80'
            }`}
          >
            <div className="flex items-start gap-3 min-w-0">
              <Icon
                size={18}
                className="text-zinc-400 group-hover:text-zinc-200 shrink-0 mt-0.5 transition-colors"
              />
              <div className="min-w-0">
                <div className="text-sm font-semibold text-zinc-100 leading-snug">
                  {tool.name}
                </div>
                <div className="text-xs text-zinc-400 leading-relaxed mt-0.5">
                  {tool.description}
                </div>
              </div>
            </div>
            <ExternalLinkIcon
              size={15}
              className="text-zinc-500 group-hover:text-zinc-300 shrink-0 transition-colors"
            />
          </a>
        );
      })}
    </div>
  );

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={handleToggle}
        aria-label="Outras ferramentas"
        aria-expanded={desktopOpen || mobileOpen}
        aria-haspopup="menu"
        className={`h-9 w-9 rounded-lg bg-[#111114] border text-zinc-300 flex items-center justify-center transition-colors cursor-pointer hover:text-zinc-100 hover:border-zinc-700 active:scale-95 ${
          desktopOpen ? 'border-zinc-700 bg-[#16161a] text-zinc-100' : 'border-zinc-800'
        }`}
      >
        <AppGridIcon size={17} />
      </button>

      {/* Popover Desktop (>= 768px) */}
      {desktopOpen && (
        <div
          role="menu"
          aria-label="Outras ferramentas"
          className="hidden md:block absolute right-0 mt-1.5 w-80 bg-[#111114] border border-zinc-800 rounded-xl p-2 shadow-xl shadow-black/60 z-50 animate-in fade-in zoom-in-95 duration-100"
        >
          <div className="px-2.5 pt-1 pb-2 text-xs font-medium text-zinc-400">
            Outras ferramentas
          </div>
          {renderToolItems(false)}
        </div>
      )}

      {/* Bottom Sheet Mobile (< 768px) */}
      <Sheet open={mobileOpen} onOpenChange={(open) => !open && setMobileOpen(false)}>
        <SheetContent className="max-h-[75vh] p-4 bg-[#121215] border-t border-zinc-800 rounded-t-[24px]">
          <div className="px-2 mb-3">
            <h2 className="text-base font-semibold tracking-tight text-zinc-100">
              Outras ferramentas
            </h2>
          </div>
          {renderToolItems(true)}
        </SheetContent>
      </Sheet>
    </div>
  );
};
