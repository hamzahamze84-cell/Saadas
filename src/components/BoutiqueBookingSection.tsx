import { useState } from 'react';
import { Calendar, Check, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import {
  BOUTIQUE_PHONE_DISPLAY,
  BOUTIQUE_PHONE_RAW,
  BOUTIQUE_TELEGRAM_URL,
  buildWhatsAppUrl,
  Language,
  TRANSLATIONS,
} from '../data/collection';

interface BoutiqueBookingSectionProps {
  lang: Language;
}

export function BoutiqueBookingSection({ lang }: BoutiqueBookingSectionProps) {
  const [customerName, setCustomerName] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [interestId, setInterestId] = useState<string>(TRANSLATIONS.booking.interests[0].id);
  const [notes, setNotes] = useState('');
  const [telegramCopied, setTelegramCopied] = useState(false);

  const selectedInterest =
    TRANSLATIONS.booking.interests.find((i) => i.id === interestId) ??
    TRANSLATIONS.booking.interests[0];

  const displayName =
    customerName.trim() || (lang === 'am' ? 'ደንበኛ' : 'Guest');
  const displayDate =
    preferredDate.trim() ||
    (lang === 'am' ? 'በስልክ የሚመቻች' : 'To be confirmed');
  const displayNotes = notes.trim();

  const bookingMessage =
    lang === 'am'
      ? [
          `ሰላም ሰዓዳስ ኮሌክሽን (Seada's Collection)፣`,
          `ቦሌ 14/15 በሚገኘው ቡቲክ የግል ቀጠሮ ማስያዝ እፈልጋለሁ፦`,
          `• ስም: ${displayName}`,
          `• ቀን እና ሰዓት: ${displayDate}`,
          `• የምርት ምድብ: ${selectedInterest.am}`,
          ...(displayNotes ? [`• ተጨማሪ መረጃ: ${displayNotes}`] : []),
        ].join('\n')
      : [
          `Hello Seada's Collection (ሰዓዳስ ኮሌክሽን),`,
          `I would like to book a private boutique fitting in Bole 14/15:`,
          `• Name: ${displayName}`,
          `• Preferred Date & Time: ${displayDate}`,
          `• Collection Interest: ${selectedInterest.en}`,
          ...(displayNotes ? [`• Notes: ${displayNotes}`] : []),
        ].join('\n');

  const whatsappBookingUrl = buildWhatsAppUrl(bookingMessage);

  const handleTelegramBooking = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(bookingMessage).catch(() => {});
    }
    setTelegramCopied(true);
  };

  return (
    <section
      id="boutique-booking"
      className="py-14 sm:py-20 border-t border-[#181512]/10 bg-[#f2ece2]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Showroom Details */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <p className="text-xs sm:text-[13px] tracking-[0.12em] text-[#9e6537] font-medium">
                {TRANSLATIONS.booking.eyebrow[lang]}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#181512] tracking-tight">
                {TRANSLATIONS.booking.title[lang]}
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#5c534b]">
                {TRANSLATIONS.booking.subtitle[lang]}
              </p>
            </div>

            <div className="pt-5 border-t border-[#181512]/10 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#c68b59] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-xs text-[#5c534b]">
                    {TRANSLATIONS.booking.addressLabel[lang]}
                  </div>
                  <div className="font-medium text-[#181512]">
                    {TRANSLATIONS.booking.addressValue[lang]}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#c68b59] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-xs text-[#5c534b]">
                    {TRANSLATIONS.booking.directLineLabel[lang]}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <a
                      href={`tel:+${BOUTIQUE_PHONE_RAW}`}
                      className="font-semibold text-[#181512] hover:text-[#9e6537] transition-colors tabular-nums"
                    >
                      {BOUTIQUE_PHONE_DISPLAY}
                    </a>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-[#9e6537] hover:underline underline-offset-4"
                    >
                      WhatsApp ({BOUTIQUE_PHONE_DISPLAY})
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="w-4 h-4 text-[#c68b59] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-xs text-[#5c534b]">
                    {TRANSLATIONS.booking.hoursLabel[lang]}
                  </div>
                  <div className="font-medium text-[#181512] tabular-nums">
                    {TRANSLATIONS.booking.hoursValue[lang]}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Private Fitting Booking Form */}
          <div className="lg:col-span-7 bg-white border border-[#181512]/10 rounded-xl p-6 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-xs font-medium text-[#181512] mb-2"
                >
                  {TRANSLATIONS.booking.nameLabel[lang]}
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={TRANSLATIONS.booking.namePlaceholder[lang]}
                  className="w-full h-[44px] px-3.5 text-sm bg-[#faf7f2] text-[#181512] placeholder:text-[#5c534b]/60 border border-[#181512]/20 rounded-md focus:outline-none focus:border-[#c68b59]"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-xs font-medium text-[#181512] mb-2"
                >
                  {TRANSLATIONS.booking.dateLabel[lang]}
                </label>
                <input
                  id="booking-date"
                  type="text"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  placeholder={TRANSLATIONS.booking.datePlaceholder[lang]}
                  className="w-full h-[44px] px-3.5 text-sm bg-[#faf7f2] text-[#181512] placeholder:text-[#5c534b]/60 border border-[#181512]/20 rounded-md focus:outline-none focus:border-[#c68b59]"
                />
              </div>
            </div>

            <div className="mt-5">
              <span className="block text-xs font-medium text-[#181512] mb-2">
                {TRANSLATIONS.booking.interestLabel[lang]}
              </span>
              <div
                className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
                role="radiogroup"
                aria-label={TRANSLATIONS.booking.interestLabel[lang]}
              >
                {TRANSLATIONS.booking.interests.map((interest) => {
                  const isActive = interestId === interest.id;
                  return (
                    <button
                      key={interest.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      onClick={() => setInterestId(interest.id)}
                      className={`px-3 py-2.5 text-xs font-medium rounded-md text-left transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-[#181512] text-[#faf7f2]'
                          : 'bg-[#faf7f2] text-[#181512] border border-[#181512]/15 hover:border-[#c68b59]'
                      }`}
                    >
                      {interest[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="booking-notes"
                className="block text-xs font-medium text-[#181512] mb-2"
              >
                {TRANSLATIONS.booking.notesLabel[lang]}
              </label>
              <input
                id="booking-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={TRANSLATIONS.booking.notesPlaceholder[lang]}
                className="w-full h-[44px] px-3.5 text-sm bg-[#faf7f2] text-[#181512] placeholder:text-[#5c534b]/60 border border-[#181512]/20 rounded-md focus:outline-none focus:border-[#c68b59]"
              />
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={whatsappBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[46px] px-4 py-2.5 inline-flex items-center justify-center gap-2 text-sm font-medium bg-[#181512] text-[#faf7f2] rounded-md hover:bg-[#2c2621] transition-colors duration-150 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#c68b59] shrink-0" aria-hidden="true" />
                <span>{TRANSLATIONS.booking.submitWhatsApp[lang]}</span>
              </a>

              <a
                href={BOUTIQUE_TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleTelegramBooking}
                className="min-h-[46px] px-4 py-2.5 inline-flex items-center justify-center gap-2 text-sm font-medium bg-[#b76e79] text-[#faf7f2] rounded-md hover:bg-[#9c5762] transition-colors duration-150 whitespace-nowrap"
              >
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{TRANSLATIONS.booking.submitTelegram[lang]}</span>
              </a>
            </div>

            {telegramCopied && (
              <p className="mt-3 flex items-center gap-1.5 text-xs text-[#9e6537] font-medium">
                <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{TRANSLATIONS.booking.telegramCopied[lang]}</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
