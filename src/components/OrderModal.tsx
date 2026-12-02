import { useEffect, useMemo, useState } from 'react';
import { Check, MessageCircle, Minus, Plus, Ruler, Send, ShoppingBag, X } from 'lucide-react';
import {
  ABAYA_SIZES,
  BOUTIQUE_PHONE_DISPLAY,
  BOUTIQUE_TELEGRAM_URL,
  buildWhatsAppUrl,
  ColorSwatch,
  formatETB,
  HIJAB_SIZES,
  Language,
  ProductItem,
  ProductSize,
  SIZE_GUIDE_ROWS,
  TRANSLATIONS,
} from '../data/collection';
import { LuxuryImage } from './LuxuryImage';

interface OrderModalProps {
  product: ProductItem | null;
  lang: Language;
  selectedColorId: string;
  onSelectColor: (productId: string, colorId: string) => void;
  onAddToBag: (
    product: ProductItem,
    color: ColorSwatch,
    size: ProductSize,
    quantity: number,
    openBagAfter: boolean
  ) => void;
  onClose: () => void;
}

export function OrderModal({
  product,
  lang,
  selectedColorId,
  onSelectColor,
  onAddToBag,
  onClose,
}: OrderModalProps) {
  const [size, setSize] = useState<ProductSize>('56');
  const [quantity, setQuantity] = useState<number>(1);
  const [showSizeGuide, setShowSizeGuide] = useState<boolean>(false);
  const [telegramNotice, setTelegramNotice] = useState<boolean>(false);
  const [addedNotice, setAddedNotice] = useState<boolean>(false);

  // Reset modal defaults per opened product
  useEffect(() => {
    if (product) {
      setSize(product.sizeType === 'hijab' ? 'Standard' : '56');
      setQuantity(1);
      setShowSizeGuide(false);
      setTelegramNotice(false);
      setAddedNotice(false);
    }
  }, [product?.id, product?.sizeType]);

  // Escape key & scroll lock
  useEffect(() => {
    if (!product) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  const activeColor = useMemo(() => {
    if (!product) return null;
    return product.colors.find((c) => c.id === selectedColorId) ?? product.colors[0];
  }, [product, selectedColorId]);

  if (!product || !activeColor) {
    return null;
  }

  const totalPrice = product.priceETB * quantity;

  const sizeDisplay =
    product.sizeType === 'hijab'
      ? HIJAB_SIZES.find((h) => h.id === size)?.label[lang] ?? size
      : size;

  const orderSummaryText =
    lang === 'am'
      ? [
          `ሰላም ሰዓዳስ ኮሌክሽን (Seada's Collection)፣`,
          `የሚከተለውን ልብስ ማዘዝ እፈልጋለሁ፦`,
          `• ምርት: ${product.name.am} (${product.name.en})`,
          `• ቀለም: ${activeColor.name.am} (${activeColor.name.en})`,
          `• መጠን: ${sizeDisplay}`,
          `• ብዛት: ${quantity}`,
          `• ጠቅላላ ዋጋ: ${totalPrice.toLocaleString('en-US')} ብር`,
        ].join('\n')
      : [
          `Hello Seada's Collection (ሰዓዳስ ኮሌክሽን),`,
          `I would like to order:`,
          `• Item: ${product.name.en}`,
          `• Shade: ${activeColor.name.en}`,
          `• Size: ${sizeDisplay}`,
          `• Quantity: ${quantity}`,
          `• Total: ${totalPrice.toLocaleString('en-US')} ETB`,
        ].join('\n');

  const whatsappUrl = buildWhatsAppUrl(orderSummaryText);

  const handleTelegramClick = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(orderSummaryText).catch(() => {});
    }
    setTelegramNotice(true);
  };

  const handleAddAndCheckout = () => {
    onAddToBag(product, activeColor, size, quantity, true);
  };

  const handleAddAndBrowse = () => {
    onAddToBag(product, activeColor, size, quantity, false);
    setAddedNotice(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#181512]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-[#faf7f2] border border-[#181512]/15 rounded-xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 bg-[#faf7f2]/95 backdrop-blur-md border-b border-[#181512]/10">
          <span className="text-xs tracking-[0.1em] text-[#9e6537] font-medium">
            {TRANSLATIONS.modal.eyebrow[lang]}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={TRANSLATIONS.modal.close[lang]}
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#5c534b] hover:text-[#181512] hover:bg-[#f2ece2] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c68b59]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Content Grid */}
        <div className="p-5 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
          {/* Left: Product Image */}
          <div className="md:col-span-5 flex flex-col gap-3">
            <div className="aspect-[3/4] w-full rounded-lg overflow-hidden border border-[#181512]/10 bg-[#f2ece2]">
              <LuxuryImage
                src={product.image}
                alt={product.name[lang]}
                loading="eager"
                className="w-full h-full"
              />
            </div>
            <div className="text-xs text-[#5c534b] leading-relaxed">
              <span className="font-semibold text-[#181512]">{product.origin[lang]}</span>
              <span aria-hidden="true" className="mx-1.5 text-[#181512]/30">
                ·
              </span>
              <span>{product.fabric[lang]}</span>
            </div>
          </div>

          {/* Right: Configuration & 3-Way Ordering */}
          <div className="md:col-span-7 flex flex-col gap-5">
            <div>
              <h2
                id="order-modal-title"
                className="font-display text-2xl sm:text-3xl font-semibold text-[#181512] leading-tight"
              >
                {product.name[lang]}
              </h2>
              <p className="mt-1.5 text-lg font-semibold text-[#9e6537] tabular-nums">
                {formatETB(product.priceETB, lang)}
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-[#5c534b]">
                {product.description[lang]}
              </p>
            </div>

            {/* Color Swatches */}
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-medium text-[#181512]">
                  {TRANSLATIONS.modal.selectColor[lang]}
                </span>
                <span className="text-[#5c534b]">{activeColor.name[lang]}</span>
              </div>
              <div
                className="flex items-center gap-2.5"
                role="radiogroup"
                aria-label={TRANSLATIONS.modal.selectColor[lang]}
              >
                {product.colors.map((swatch) => {
                  const isSelected = swatch.id === activeColor.id;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      aria-label={swatch.name[lang]}
                      onClick={() => onSelectColor(product.id, swatch.id)}
                      className={`w-8 h-8 rounded-full transition-transform duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c68b59] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf7f2] ${
                        isSelected
                          ? 'ring-2 ring-[#c68b59] ring-offset-2 ring-offset-[#faf7f2] scale-105'
                          : 'border border-[#181512]/20 hover:scale-105'
                      }`}
                      style={{ backgroundColor: swatch.hex }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Size Selector + Size Guide Helper */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-medium text-[#181512]">
                  {TRANSLATIONS.modal.selectSize[lang]}
                </span>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide((prev) => !prev)}
                  aria-expanded={showSizeGuide}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9e6537] hover:text-[#181512] transition-colors cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {showSizeGuide
                      ? TRANSLATIONS.modal.hideSizeGuide[lang]
                      : TRANSLATIONS.modal.sizeGuideBtn[lang]}
                  </span>
                </button>
              </div>

              {product.sizeType === 'abaya' ? (
                <div
                  className="grid grid-cols-5 gap-2"
                  role="radiogroup"
                  aria-label={TRANSLATIONS.modal.selectSize[lang]}
                >
                  {ABAYA_SIZES.map((s) => {
                    const isActive = size === s;
                    return (
                      <button
                        key={s}
                        type="button"
                        role="radio"
                        aria-checked={isActive}
                        onClick={() => setSize(s)}
                        className={`min-h-[42px] py-2 text-sm font-medium rounded-md tabular-nums transition-colors duration-150 cursor-pointer ${
                          isActive
                            ? 'bg-[#181512] text-[#faf7f2]'
                            : 'bg-white text-[#181512] border border-[#181512]/15 hover:border-[#c68b59]'
                        }`}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div
                  className="grid grid-cols-2 gap-2.5"
                  role="radiogroup"
                  aria-label={TRANSLATIONS.modal.selectSize[lang]}
                >
                  {HIJAB_SIZES.map((h) => {
                    const isActive = size === h.id;
                    return (
                      <button
                        key={h.id}
                        type="button"
                        role="radio"
                        aria-checked={isActive}
                        onClick={() => setSize(h.id)}
                        className={`min-h-[44px] px-3 py-2 text-xs font-medium rounded-md transition-colors duration-150 cursor-pointer flex flex-col items-center justify-center ${
                          isActive
                            ? 'bg-[#181512] text-[#faf7f2]'
                            : 'bg-white text-[#181512] border border-[#181512]/15 hover:border-[#c68b59]'
                        }`}
                      >
                        <span>{h.label[lang]}</span>
                        <span
                          className={`text-[11px] tabular-nums ${
                            isActive ? 'text-[#e5be9b]' : 'text-[#5c534b]'
                          }`}
                        >
                          {h.dims}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {showSizeGuide && (
                <div className="mt-3 p-3.5 bg-white border border-[#181512]/10 rounded-lg text-xs">
                  {product.sizeType === 'abaya' ? (
                    <>
                      <div className="grid grid-cols-3 gap-2 pb-2 mb-2 border-b border-[#181512]/10 font-semibold text-[#181512]">
                        <span>{TRANSLATIONS.modal.sizeColSize[lang]}</span>
                        <span>{TRANSLATIONS.modal.sizeColLength[lang]}</span>
                        <span>{TRANSLATIONS.modal.sizeColHeight[lang]}</span>
                      </div>
                      <div className="space-y-1.5">
                        {SIZE_GUIDE_ROWS.map((row) => (
                          <div
                            key={row.size}
                            className={`grid grid-cols-3 gap-2 tabular-nums ${
                              row.size === size
                                ? 'font-semibold text-[#9e6537]'
                                : 'text-[#5c534b]'
                            }`}
                          >
                            <span>{row.size}</span>
                            <span>
                              {row.lengthIn} / {row.lengthCm}
                            </span>
                            <span>{row.heightRange[lang]}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div>
                      <div className="font-semibold text-[#181512] mb-2">
                        {TRANSLATIONS.modal.hijabSizeGuideTitle[lang]}
                      </div>
                      <div className="space-y-1.5 text-[#5c534b]">
                        {HIJAB_SIZES.map((h) => (
                          <div
                            key={h.id}
                            className={`flex justify-between tabular-nums ${
                              h.id === size ? 'font-semibold text-[#9e6537]' : ''
                            }`}
                          >
                            <span>{h.label[lang]}</span>
                            <span>{h.dims}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Quantity & Total Row */}
            <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#181512]/10">
              <div>
                <span className="block text-xs font-medium text-[#181512] mb-1.5">
                  {TRANSLATIONS.modal.quantity[lang]}
                </span>
                <div className="inline-flex items-center gap-3 px-2 py-1 bg-white border border-[#181512]/15 rounded-md">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    className="w-7 h-7 inline-flex items-center justify-center rounded text-[#181512] hover:bg-[#f2ece2] transition-colors cursor-pointer disabled:opacity-40"
                  >
                    <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <span className="text-sm font-semibold text-[#181512] tabular-nums min-w-[20px] text-center">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    className="w-7 h-7 inline-flex items-center justify-center rounded text-[#181512] hover:bg-[#f2ece2] transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="text-right">
                <div className="text-xs text-[#5c534b]">
                  {TRANSLATIONS.modal.totalLabel[lang]}
                </div>
                <div className="text-xl font-semibold text-[#181512] tabular-nums">
                  {formatETB(totalPrice, lang)}
                </div>
              </div>
            </div>

            {/* 3 Seamless Ordering Ways */}
            <div className="flex flex-col gap-2.5 pt-1">
              {/* Way 1: Add to Bag & Direct Website Order */}
              <button
                type="button"
                onClick={handleAddAndCheckout}
                className="w-full min-h-[46px] px-4 py-2.5 inline-flex items-center justify-center gap-2 text-sm font-medium bg-[#181512] text-[#faf7f2] rounded-md hover:bg-[#2c2621] transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c68b59]"
              >
                <ShoppingBag className="w-4 h-4 text-[#c68b59] shrink-0" aria-hidden="true" />
                <span>{TRANSLATIONS.modal.directBagOrderBtn[lang]}</span>
              </button>

              {/* Ways 2 & 3: Order via Telegram & Order via WhatsApp */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={BOUTIQUE_TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleTelegramClick}
                  className="min-h-[44px] px-4 py-2.5 inline-flex items-center justify-center gap-2 text-sm font-medium bg-[#b76e79] text-[#faf7f2] rounded-md hover:bg-[#9c5762] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181512]"
                >
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{TRANSLATIONS.modal.telegramBtn[lang]}</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 py-2.5 inline-flex items-center justify-center gap-2 text-sm font-medium bg-[#c68b59] text-[#181512] rounded-md hover:bg-[#d89e6c] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181512]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{TRANSLATIONS.modal.whatsappBtn[lang]}</span>
                </a>
              </div>

              {/* Keep browsing quick-add utility + direct phone caption */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[12px]">
                <button
                  type="button"
                  onClick={handleAddAndBrowse}
                  className="text-[#9e6537] hover:text-[#181512] font-medium underline-offset-4 hover:underline cursor-pointer"
                >
                  {TRANSLATIONS.modal.addAndContinueBtn[lang]}
                </button>
                <span className="text-[#5c534b] tabular-nums">
                  {BOUTIQUE_PHONE_DISPLAY}
                </span>
              </div>
            </div>

            {addedNotice && (
              <p className="flex items-center gap-1.5 text-xs text-[#184a3c] font-medium">
                <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{TRANSLATIONS.modal.addedToast[lang]}</span>
              </p>
            )}

            {telegramNotice && (
              <p className="flex items-center gap-1.5 text-xs text-[#9e6537] font-medium">
                <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{TRANSLATIONS.modal.telegramCopied[lang]}</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
