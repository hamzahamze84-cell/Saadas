import { useEffect } from 'react';
import { Calendar, MapPin, MessageCircle, Phone, Send, ShoppingBag, X } from 'lucide-react';
import {
  BOUTIQUE_PHONE_DISPLAY,
  BOUTIQUE_PHONE_RAW,
  BOUTIQUE_TELEGRAM_URL,
  buildWhatsAppUrl,
  CATEGORY_TABS,
  CategoryKey,
  Language,
  PRODUCTS,
  TRANSLATIONS,
} from '../data/collection';

interface MenuDrawerProps {
  isOpen: boolean;
  lang: Language;
  activeCategory: CategoryKey;
  bagCount: number;
  onClose: () => void;
  onSelectCategory: (cat: CategoryKey) => void;
  onLanguageChange: (lang: Language) => void;
  onOpenBag: () => void;
}

export function MenuDrawer({
  isOpen,
  lang,
  activeCategory,
  bagCount,
  onClose,
  onSelectCategory,
  onLanguageChange,
  onOpenBag,
}: MenuDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleNavigateCategory = (category: CategoryKey) => {
    onSelectCategory(category);
    onClose();
    setTimeout(() => {
      document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const handleNavigateSection = (sectionId: string) => {
    onClose();
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const getCategoryCount = (key: CategoryKey) =>
    key === 'all'
      ? PRODUCTS.length
      : PRODUCTS.filter((p) => p.category === key).length;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-start bg-[#181512]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={TRANSLATIONS.menu.buttonLabel[lang]}
      onClick={onClose}
    >
      <nav
        className="w-full max-w-sm h-full bg-[#faf7f2] border-r border-[#181512]/15 flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        aria-label="Boutique menu"
      >
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-[#181512]/10 flex items-center justify-between gap-4">
          <span className="font-display text-lg font-semibold tracking-[0.06em] text-[#181512]">
            {lang === 'am' ? TRANSLATIONS.brandName.am : "SEADA'S COLLECTION"}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={TRANSLATIONS.menu.closeMenuAria[lang]}
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#5c534b] hover:text-[#181512] hover:bg-[#f2ece2] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Menu Links */}
        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-7">
          {/* Collections Section */}
          <div>
            <p className="text-xs tracking-[0.06em] text-[#9e6537] font-semibold mb-3">
              {TRANSLATIONS.menu.collectionsHeading[lang]}
            </p>
            <div className="divide-y divide-[#181512]/10 border-y border-[#181512]/10">
              {CATEGORY_TABS.map((tab) => {
                const isActive = activeCategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => handleNavigateCategory(tab.key)}
                    className={`w-full py-3.5 flex items-center justify-between text-left transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#9e6537] font-semibold'
                        : 'text-[#181512] hover:text-[#9e6537]'
                    }`}
                  >
                    <span className="font-display text-xl">{tab.label[lang]}</span>
                    <span className="text-xs text-[#5c534b] tabular-nums">
                      {getCategoryCount(tab.key)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Boutique & Services */}
          <div>
            <p className="text-xs tracking-[0.06em] text-[#9e6537] font-semibold mb-3">
              {TRANSLATIONS.menu.boutiqueHeading[lang]}
            </p>
            <div className="space-y-1.5">
              <button
                type="button"
                onClick={() => handleNavigateSection('top')}
                className="w-full py-2.5 px-2 text-left text-sm font-medium text-[#181512] hover:bg-[#f2ece2] rounded-md transition-colors cursor-pointer"
              >
                {TRANSLATIONS.menu.homeLink[lang]}
              </button>
              <button
                type="button"
                onClick={() => handleNavigateSection('boutique-booking')}
                className="w-full py-2.5 px-2 text-left text-sm font-medium text-[#181512] hover:bg-[#f2ece2] rounded-md transition-colors cursor-pointer inline-flex items-center gap-2.5"
              >
                <Calendar className="w-4 h-4 text-[#c68b59]" aria-hidden="true" />
                <span>{TRANSLATIONS.menu.fittingLink[lang]}</span>
              </button>
              <button
                type="button"
                onClick={() => handleNavigateSection('boutique-location')}
                className="w-full py-2.5 px-2 text-left text-sm font-medium text-[#181512] hover:bg-[#f2ece2] rounded-md transition-colors cursor-pointer inline-flex items-center gap-2.5"
              >
                <MapPin className="w-4 h-4 text-[#c68b59]" aria-hidden="true" />
                <span>{TRANSLATIONS.menu.locationLink[lang]}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenBag();
                }}
                className="w-full py-2.5 px-2 text-left text-sm font-medium text-[#181512] hover:bg-[#f2ece2] rounded-md transition-colors cursor-pointer inline-flex items-center justify-between"
              >
                <span className="inline-flex items-center gap-2.5">
                  <ShoppingBag className="w-4 h-4 text-[#c68b59]" aria-hidden="true" />
                  <span>{TRANSLATIONS.bag.title[lang]}</span>
                </span>
                <span className="text-xs font-semibold tabular-nums text-[#9e6537]">
                  {bagCount}
                </span>
              </button>
            </div>
          </div>

          {/* Direct Concierge */}
          <div className="pt-4 border-t border-[#181512]/10 space-y-3">
            <p className="text-xs tracking-[0.06em] text-[#9e6537] font-semibold">
              {TRANSLATIONS.menu.conciergeHeading[lang]}
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 inline-flex items-center justify-center gap-1.5 text-xs font-medium bg-[#181512] text-[#faf7f2] rounded-md hover:bg-[#2c2621] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#c68b59]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={BOUTIQUE_TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 inline-flex items-center justify-center gap-1.5 text-xs font-medium bg-[#b76e79] text-[#faf7f2] rounded-md hover:bg-[#9c5762] transition-colors"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Telegram</span>
              </a>
            </div>
            <a
              href={`tel:+${BOUTIQUE_PHONE_RAW}`}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#5c534b] hover:text-[#181512] tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#c68b59]" aria-hidden="true" />
              <span>{BOUTIQUE_PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>

        {/* Bottom Language Switch */}
        <div className="px-5 py-4 border-t border-[#181512]/10 bg-[#f2ece2] flex items-center justify-between gap-3">
          <span className="text-xs text-[#5c534b]">
            {lang === 'am' ? 'ቋንቋ / Language' : 'Language / ቋንቋ'}
          </span>
          <div className="flex items-center p-0.5 bg-[#faf7f2] border border-[#181512]/10 rounded-md">
            <button
              type="button"
              onClick={() => onLanguageChange('am')}
              className={`px-2.5 py-1 text-xs font-medium rounded-[5px] cursor-pointer ${
                lang === 'am' ? 'bg-[#181512] text-[#faf7f2]' : 'text-[#5c534b]'
              }`}
            >
              አማርኛ
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`px-2.5 py-1 text-xs font-medium rounded-[5px] cursor-pointer ${
                lang === 'en' ? 'bg-[#181512] text-[#faf7f2]' : 'text-[#5c534b]'
              }`}
            >
              English
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}
