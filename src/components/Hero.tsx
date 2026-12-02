import { Language, ProductItem, TRANSLATIONS } from '../data/collection';
import { LuxuryImage } from './LuxuryImage';

interface HeroProps {
  lang: Language;
  featuredProduct?: ProductItem;
}

export function Hero({ lang }: HeroProps) {
  return (
    <section id="top" className="border-b border-[#181512]/10 bg-[#181512]">
      {/* Full-Width Luxury Modest Fashion Editorial Banner */}
      <div className="relative w-full min-h-[480px] sm:min-h-[540px] lg:min-h-[600px] flex items-end">
        <div className="absolute inset-0">
          <LuxuryImage
            src="/src/assets/images/hero_modest_banner_1796212009245.jpg"
            alt={
              lang === 'am'
                ? 'ሰዓዳስ ኮሌክሽን — የዱባይ እና የቱርክ ልዩ የአባያና ሂጃብ ውበት'
                : "Seada's Collection — Dubai & Turkish Modest Luxury in Addis Ababa"
            }
            loading="eager"
            className="w-full h-full"
          />
          {/* Subtle Dark-Gold Gradient Scrim for Guaranteed WCAG AA Contrast */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#181512]/90 via-[#181512]/65 to-[#c68b59]/20"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#181512]/90 via-[#181512]/30 to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-[13px] tracking-[0.14em] text-[#e5be9b] font-medium mb-3">
              {TRANSLATIONS.heroEyebrow[lang]}
            </p>

            <h1
              className="font-display font-semibold text-[#faf7f2] tracking-[-0.01em] leading-[1.12]"
              style={{ fontSize: 'clamp(2.15rem, 4vw, 3.65rem)' }}
            >
              {TRANSLATIONS.heroHeadline[lang]}
            </h1>

            <p className="mt-4 text-[15px] sm:text-base leading-[1.7] text-[#faf7f2]/85 max-w-xl">
              {TRANSLATIONS.heroSubtitle[lang]}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#collection"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium bg-[#c68b59] text-[#181512] rounded-md hover:bg-[#d89e6c] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#faf7f2]"
              >
                {TRANSLATIONS.heroPrimaryCta[lang]}
              </a>

              <a
                href="#boutique-booking"
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#faf7f2] border border-[#faf7f2]/35 rounded-md hover:border-[#c68b59] hover:text-[#e5be9b] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c68b59]"
              >
                {TRANSLATIONS.heroSecondaryCta[lang]}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Trust Strip */}
      <div className="bg-[#faf7f2] border-t border-[#181512]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-6 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8">
          {TRANSLATIONS.trustItems.map((item, idx) => (
            <div key={idx} className="flex flex-col gap-0.5">
              <div className="text-sm font-semibold text-[#181512]">
                {item.title[lang]}
              </div>
              <div className="text-[13px] text-[#5c534b]">
                {item.detail[lang]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
