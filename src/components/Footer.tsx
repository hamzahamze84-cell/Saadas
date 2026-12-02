import { MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  BOUTIQUE_PHONE_DISPLAY,
  BOUTIQUE_PHONE_RAW,
  buildWhatsAppUrl,
  Language,
  TRANSLATIONS,
} from '../data/collection';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  return (
    <footer
      id="boutique-location"
      className="bg-[#181512] text-[#faf7f2] border-t border-[#181512]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-[#faf7f2]/15">
          <div>
            <p className="text-xs tracking-[0.12em] text-[#c68b59] font-medium">
              {TRANSLATIONS.footer.atelierTitle[lang]}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#faf7f2] tracking-wide">
              {TRANSLATIONS.brandName[lang]}
            </h2>
            <p className="mt-2 text-sm text-[#faf7f2]/75">
              {TRANSLATIONS.footer.hours[lang]}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7 text-sm text-[#faf7f2]/90">
            <div className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#c68b59] shrink-0" aria-hidden="true" />
              <span>{TRANSLATIONS.footer.location[lang]}</span>
            </div>

            <a
              href={`tel:+${BOUTIQUE_PHONE_RAW}`}
              className="inline-flex items-center gap-2 hover:text-[#c68b59] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#c68b59] shrink-0" aria-hidden="true" />
              <span>{BOUTIQUE_PHONE_DISPLAY}</span>
            </a>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-[#c68b59] transition-colors tabular-nums"
            >
              <MessageCircle className="w-4 h-4 text-[#c68b59] shrink-0" aria-hidden="true" />
              <span>WhatsApp: {BOUTIQUE_PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#faf7f2]/65">
          <p className="tabular-nums">
            Seada&apos;s Collection — {TRANSLATIONS.footer.location[lang]} | {TRANSLATIONS.footer.phoneLabel[lang]}: {BOUTIQUE_PHONE_DISPLAY}
          </p>
          <p>{TRANSLATIONS.footer.poweredBy[lang]}</p>
        </div>
      </div>
    </footer>
  );
}
