import { Menu, ShoppingBag } from 'lucide-react';
import {
  CategoryKey,
  HEADER_QUICK_LINKS,
  Language,
  TRANSLATIONS,
} from '../data/collection';

interface HeaderProps {
  lang: Language;
  activeCategory: CategoryKey;
  onLanguageChange: (lang: Language) => void;
  onSelectCategory: (category: CategoryKey) => void;
  bagCount: number;
  onOpenBag: () => void;
  onOpenMenu: () => void;
}

export function Header({
  lang,
  activeCategory,
  onLanguageChange,
  onSelectCategory,
  bagCount,
  onOpenBag,
  onOpenMenu,
}: HeaderProps) {
  const handleQuickLink = (category: CategoryKey) => {
    onSelectCategory(category);
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#faf7f2]/95 backdrop-blur-md border-b border-[#181512]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3 sm:gap-8">
        {/* Left: Menu Trigger (mobile/tablet) + Brand Logo */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label={TRANSLATIONS.menu.openMenuAria[lang]}
            className="inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-medium text-[#181512] bg-[#f2ece2] border border-[#181512]/10 rounded-md hover:border-[#c68b59] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c68b59]"
          >
            <Menu className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{TRANSLATIONS.menu.buttonLabel[lang]}</span>
          </button>

          <a
            href="#top"
            className="font-display text-base sm:text-xl font-semibold tracking-[0.06em] text-[#181512] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c68b59] rounded-sm"
          >
            {lang === 'am' ? TRANSLATIONS.brandName.am : "SEADA'S COLLECTION"}
          </a>
        </div>

        {/* Center: Desktop Category Quick-Links Menu */}
        <nav
          className="hidden lg:flex items-center gap-6 text-[13px] font-medium text-[#5c534b]"
          aria-label="Category navigation"
        >
          {HEADER_QUICK_LINKS.map((link) => {
            const isActive = activeCategory === link.key;
            return (
              <button
                key={link.key}
                type="button"
                onClick={() => handleQuickLink(link.key)}
                className={`underline-offset-4 decoration-[#c68b59] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c68b59] rounded-sm ${
                  isActive
                    ? 'text-[#181512] underline'
                    : 'hover:text-[#181512] hover:underline'
                }`}
              >
                {link.label[lang]}
              </button>
            );
          })}
        </nav>

        {/* Right: Language Toggle + Shopping Bag */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            className="flex items-center p-0.5 bg-[#f2ece2] border border-[#181512]/10 rounded-md shrink-0"
            role="group"
            aria-label="Language toggle"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('am')}
              aria-pressed={lang === 'am'}
              className={`px-2 sm:px-2.5 py-1.5 text-xs font-medium rounded-[5px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c68b59] ${
                lang === 'am'
                  ? 'bg-[#181512] text-[#faf7f2]'
                  : 'text-[#5c534b] hover:text-[#181512]'
              }`}
            >
              አማርኛ
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={lang === 'en'}
              className={`px-2 sm:px-2.5 py-1.5 text-xs font-medium rounded-[5px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c68b59] ${
                lang === 'en'
                  ? 'bg-[#181512] text-[#faf7f2]'
                  : 'text-[#5c534b] hover:text-[#181512]'
              }`}
            >
              English
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`${TRANSLATIONS.bag.title[lang]} (${bagCount})`}
            className="relative inline-flex items-center gap-2 px-3 py-2 text-xs sm:text-[13px] font-medium bg-[#181512] text-[#faf7f2] rounded-md hover:bg-[#2c2621] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c68b59]"
          >
            <ShoppingBag className="w-4 h-4 text-[#c68b59] shrink-0" aria-hidden="true" />
            <span className="tabular-nums font-semibold">{bagCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
