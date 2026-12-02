import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  Send,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  ADDIS_DELIVERY_AREAS,
  BagItem,
  BOUTIQUE_PHONE_DISPLAY,
  BOUTIQUE_TELEGRAM_URL,
  buildWhatsAppUrl,
  formatETB,
  Language,
  PAYMENT_METHODS,
  PaymentMethod,
  TRANSLATIONS,
} from '../data/collection';
import { LuxuryImage } from './LuxuryImage';

interface BagDrawerProps {
  isOpen: boolean;
  lang: Language;
  items: BagItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
}

interface ConfirmedOrder {
  orderRef: string;
  customerName: string;
  phone: string;
  deliveryArea: string;
  paymentMethod: PaymentMethod;
  totalETB: number;
  itemsSnapshot: BagItem[];
}

export function BagDrawer({
  isOpen,
  lang,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}: BagDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryArea, setDeliveryArea] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('telebirr');
  const [formError, setFormError] = useState(false);
  const [telegramCopied, setTelegramCopied] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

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

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.priceETB * item.quantity,
    0
  );

  const buildBagSummaryMessage = (
    orderList: BagItem[],
    total: number,
    refCode?: string
  ) => {
    const lines = orderList.map(
      (item, idx) =>
        `${idx + 1}. ${item.product.name[lang]} (${item.color.name[lang]}, ${
          lang === 'am' ? 'መጠን' : 'Size'
        }: ${item.size}) × ${item.quantity} — ${(
          item.product.priceETB * item.quantity
        ).toLocaleString('en-US')} ${lang === 'am' ? 'ብር' : 'ETB'}`
    );

    const paymentLabel =
      PAYMENT_METHODS.find((p) => p.id === paymentMethod)?.label[lang] ?? paymentMethod;

    const header =
      lang === 'am'
        ? `ሰላም ሰዓዳስ ኮሌክሽን (Seada's Collection)${refCode ? ` — መለያ ${refCode}` : ''}፣`
        : `Hello Seada's Collection (ሰዓዳስ ኮሌክሽን)${refCode ? ` — Ref ${refCode}` : ''},`;

    const customerLine =
      customerName.trim() || phone.trim() || deliveryArea.trim()
        ? [
            customerName.trim()
              ? `${lang === 'am' ? 'ስም' : 'Name'}: ${customerName.trim()}`
              : null,
            phone.trim()
              ? `${lang === 'am' ? 'ስልክ' : 'Phone'}: ${phone.trim()}`
              : null,
            deliveryArea.trim()
              ? `${lang === 'am' ? 'አካባቢ' : 'Area'}: ${deliveryArea.trim()}`
              : null,
            `${lang === 'am' ? 'ክፍያ' : 'Payment'}: ${paymentLabel}`,
          ]
            .filter(Boolean)
            .join('\n')
        : '';

    return [
      header,
      ...lines,
      `${lang === 'am' ? 'ጠቅላላ ድምር' : 'Total'}: ${total.toLocaleString('en-US')} ${
        lang === 'am' ? 'ብር' : 'ETB'
      }`,
      ...(customerLine ? [customerLine] : []),
    ].join('\n');
  };

  const whatsappBagUrl = buildWhatsAppUrl(buildBagSummaryMessage(items, subtotal));

  const handleTelegramBag = () => {
    const msg = buildBagSummaryMessage(items, subtotal);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(msg).catch(() => {});
    }
    setTelegramCopied(true);
  };

  const handleSubmitDirectOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !deliveryArea.trim()) {
      setFormError(true);
      return;
    }

    setFormError(false);
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setConfirmedOrder({
      orderRef: `SC-${randomNum}`,
      customerName: customerName.trim(),
      phone: phone.trim(),
      deliveryArea: deliveryArea.trim(),
      paymentMethod,
      totalETB: subtotal,
      itemsSnapshot: [...items],
    });
    onClearBag();
  };

  const handleStartNewOrder = () => {
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#181512]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={TRANSLATIONS.bag.title[lang]}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-[#faf7f2] border-l border-[#181512]/15 flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-5 sm:px-6 py-4 bg-[#faf7f2] border-b border-[#181512]/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#c68b59]" aria-hidden="true" />
            <h2 className="font-display text-xl font-semibold text-[#181512]">
              {TRANSLATIONS.bag.title[lang]}
            </h2>
            <span className="text-xs text-[#5c534b] tabular-nums">
              ({items.reduce((sum, i) => sum + i.quantity, 0)})
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={TRANSLATIONS.bag.close[lang]}
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#5c534b] hover:text-[#181512] hover:bg-[#f2ece2] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5">
          {confirmedOrder ? (
            /* Instant On-Site Order Confirmation Receipt */
            <div className="bg-white border border-[#181512]/10 rounded-xl p-6 flex flex-col gap-5">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-6 h-6 text-[#184a3c] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#181512]">
                    {TRANSLATIONS.bag.orderConfirmedTitle[lang]}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#9e6537] tabular-nums">
                    {TRANSLATIONS.bag.orderRefLabel[lang]}: #{confirmedOrder.orderRef}
                  </p>
                </div>
              </div>

              <p className="text-sm text-[#5c534b] leading-relaxed">
                {TRANSLATIONS.bag.orderConfirmedDesc[lang]}
              </p>

              <div className="pt-4 border-t border-[#181512]/10 space-y-2 text-xs text-[#181512]">
                <div className="flex justify-between gap-2">
                  <span className="text-[#5c534b]">{TRANSLATIONS.bag.nameLabel[lang].replace(' *', '')}</span>
                  <span className="font-medium">{confirmedOrder.customerName}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#5c534b]">{TRANSLATIONS.bag.phoneLabel[lang].replace(' *', '')}</span>
                  <span className="font-medium tabular-nums">{confirmedOrder.phone}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#5c534b]">{TRANSLATIONS.bag.areaLabel[lang].replace(' *', '')}</span>
                  <span className="font-medium">{confirmedOrder.deliveryArea}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#5c534b]">{TRANSLATIONS.bag.paymentLabel[lang]}</span>
                  <span className="font-medium">
                    {
                      PAYMENT_METHODS.find((p) => p.id === confirmedOrder.paymentMethod)
                        ?.label[lang]
                    }
                  </span>
                </div>
                <div className="pt-2 border-t border-[#181512]/10 flex justify-between gap-2 text-sm font-semibold">
                  <span>{TRANSLATIONS.bag.subtotal[lang]}</span>
                  <span className="tabular-nums">
                    {formatETB(confirmedOrder.totalETB, lang)}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-2">
                <a
                  href={buildWhatsAppUrl(
                    buildBagSummaryMessage(
                      confirmedOrder.itemsSnapshot,
                      confirmedOrder.totalETB,
                      confirmedOrder.orderRef
                    )
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 py-2.5 inline-flex items-center justify-center gap-2 text-sm font-medium bg-[#c68b59] text-[#181512] rounded-md hover:bg-[#d89e6c] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{TRANSLATIONS.bag.sendCopyWhatsApp[lang]}</span>
                </a>

                <button
                  type="button"
                  onClick={handleStartNewOrder}
                  className="min-h-[42px] px-4 py-2 text-sm font-medium bg-[#181512] text-[#faf7f2] rounded-md hover:bg-[#2c2621] transition-colors cursor-pointer"
                >
                  {TRANSLATIONS.bag.startNewOrder[lang]}
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            /* Empty State */
            <div className="py-16 text-center flex flex-col items-center gap-3">
              <ShoppingBag className="w-8 h-8 text-[#c68b59]" aria-hidden="true" />
              <h3 className="font-display text-2xl font-semibold text-[#181512]">
                {TRANSLATIONS.bag.emptyTitle[lang]}
              </h3>
              <p className="text-sm text-[#5c534b] max-w-xs">
                {TRANSLATIONS.bag.emptySubtitle[lang]}
              </p>
              <a
                href="#collection"
                onClick={onClose}
                className="mt-2 px-5 py-2.5 text-sm font-medium bg-[#181512] text-[#faf7f2] rounded-md hover:bg-[#2c2621] transition-colors"
              >
                {TRANSLATIONS.bag.browseBtn[lang]}
              </a>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {/* Bag Items List */}
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.key}
                    className="flex gap-3.5 p-3 bg-white border border-[#181512]/10 rounded-lg"
                  >
                    <div className="w-20 aspect-[3/4] rounded overflow-hidden bg-[#f2ece2] shrink-0">
                      <LuxuryImage
                        src={item.product.image}
                        alt={item.product.name[lang]}
                        className="w-full h-full"
                      />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-display text-base font-semibold text-[#181512] leading-snug truncate">
                            {item.product.name[lang]}
                          </h4>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={TRANSLATIONS.bag.remove[lang]}
                            className="text-[#5c534b] hover:text-[#5f222c] p-1 cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <p className="text-xs text-[#5c534b] mt-0.5">
                          {item.color.name[lang]} · {item.size}
                        </p>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-2 px-1.5 py-0.5 bg-[#faf7f2] border border-[#181512]/15 rounded">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, -1)}
                            aria-label="Decrease quantity"
                            className="w-6 h-6 inline-flex items-center justify-center text-[#181512] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" aria-hidden="true" />
                          </button>
                          <span className="text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, 1)}
                            aria-label="Increase quantity"
                            className="w-6 h-6 inline-flex items-center justify-center text-[#181512] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[#181512] tabular-nums">
                          {formatETB(item.product.priceETB * item.quantity, lang)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals Summary */}
              <div className="pt-4 border-t border-[#181512]/10 space-y-1.5 text-sm">
                <div className="flex justify-between text-xs text-[#5c534b]">
                  <span>{TRANSLATIONS.bag.deliveryFee[lang]}</span>
                  <span>{TRANSLATIONS.bag.deliverySameDay[lang]}</span>
                </div>
                <div className="flex justify-between font-semibold text-[#181512] text-base">
                  <span>{TRANSLATIONS.bag.subtotal[lang]}</span>
                  <span className="tabular-nums">{formatETB(subtotal, lang)}</span>
                </div>
              </div>

              {/* Direct Website Order Form */}
              <form
                onSubmit={handleSubmitDirectOrder}
                className="p-4 sm:p-5 bg-white border border-[#181512]/10 rounded-xl space-y-3.5"
                noValidate
              >
                <h3 className="font-display text-xl font-semibold text-[#181512]">
                  {TRANSLATIONS.bag.checkoutHeading[lang]}
                </h3>

                <div>
                  <label
                    htmlFor="bag-customer-name"
                    className="block text-xs font-medium text-[#181512] mb-1"
                  >
                    {TRANSLATIONS.bag.nameLabel[lang]}
                  </label>
                  <input
                    id="bag-customer-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (formError) setFormError(false);
                    }}
                    placeholder={TRANSLATIONS.bag.namePlaceholder[lang]}
                    className="w-full h-10 px-3 text-sm bg-[#faf7f2] text-[#181512] border border-[#181512]/20 rounded-md focus:outline-none focus:border-[#c68b59]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bag-customer-phone"
                    className="block text-xs font-medium text-[#181512] mb-1"
                  >
                    {TRANSLATIONS.bag.phoneLabel[lang]}
                  </label>
                  <input
                    id="bag-customer-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (formError) setFormError(false);
                    }}
                    placeholder={TRANSLATIONS.bag.phonePlaceholder[lang]}
                    className="w-full h-10 px-3 text-sm bg-[#faf7f2] text-[#181512] border border-[#181512]/20 rounded-md focus:outline-none focus:border-[#c68b59] tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bag-delivery-area"
                    className="block text-xs font-medium text-[#181512] mb-1"
                  >
                    {TRANSLATIONS.bag.areaLabel[lang]}
                  </label>
                  <input
                    id="bag-delivery-area"
                    type="text"
                    required
                    value={deliveryArea}
                    onChange={(e) => {
                      setDeliveryArea(e.target.value);
                      if (formError) setFormError(false);
                    }}
                    placeholder={TRANSLATIONS.bag.areaPlaceholder[lang]}
                    className="w-full h-10 px-3 text-sm bg-[#faf7f2] text-[#181512] border border-[#181512]/20 rounded-md focus:outline-none focus:border-[#c68b59]"
                  />
                  <div className="mt-1.5 flex flex-wrap gap-x-2.5 gap-y-1 text-[11px]">
                    {ADDIS_DELIVERY_AREAS.map((area) => (
                      <button
                        key={area.en}
                        type="button"
                        onClick={() => {
                          setDeliveryArea(area[lang]);
                          if (formError) setFormError(false);
                        }}
                        className="text-[#5c534b] hover:text-[#181512] hover:underline underline-offset-2 cursor-pointer"
                      >
                        {area[lang]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Payment Method: Telebirr / CBE / Cash on Delivery */}
                <div>
                  <span className="block text-xs font-medium text-[#181512] mb-1.5">
                    {TRANSLATIONS.bag.paymentLabel[lang]}
                  </span>
                  <div className="space-y-1.5" role="radiogroup" aria-label={TRANSLATIONS.bag.paymentLabel[lang]}>
                    {PAYMENT_METHODS.map((pm) => {
                      const active = paymentMethod === pm.id;
                      return (
                        <button
                          key={pm.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setPaymentMethod(pm.id)}
                          className={`w-full px-3 py-2 text-left rounded-md border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                            active
                              ? 'bg-[#181512] text-[#faf7f2] border-[#181512]'
                              : 'bg-[#faf7f2] text-[#181512] border-[#181512]/15 hover:border-[#c68b59]'
                          }`}
                        >
                          <span className="text-xs font-medium">{pm.label[lang]}</span>
                          <span
                            className={`text-[11px] ${
                              active ? 'text-[#e5be9b]' : 'text-[#5c534b]'
                            }`}
                          >
                            {pm.detail[lang]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {formError && (
                  <p className="text-xs text-[#5f222c] font-medium">
                    {TRANSLATIONS.bag.validationError[lang]}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full min-h-[44px] px-4 py-2.5 text-sm font-medium bg-[#181512] text-[#faf7f2] rounded-md hover:bg-[#2c2621] transition-colors cursor-pointer"
                >
                  {TRANSLATIONS.bag.confirmOrderBtn[lang]}
                </button>
              </form>

              {/* Alternative Bag Ordering via Telegram & WhatsApp */}
              <div className="space-y-2.5 pb-4">
                <p className="text-center text-xs text-[#5c534b]">
                  {TRANSLATIONS.bag.orInstantChat[lang]}
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={BOUTIQUE_TELEGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleTelegramBag}
                    className="min-h-[42px] px-3 py-2 inline-flex items-center justify-center gap-1.5 text-xs font-medium bg-[#b76e79] text-[#faf7f2] rounded-md hover:bg-[#9c5762] transition-colors whitespace-nowrap"
                  >
                    <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{TRANSLATIONS.modal.telegramBtn[lang]}</span>
                  </a>

                  <a
                    href={whatsappBagUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[42px] px-3 py-2 inline-flex items-center justify-center gap-1.5 text-xs font-medium bg-[#c68b59] text-[#181512] rounded-md hover:bg-[#d89e6c] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{TRANSLATIONS.modal.whatsappBtn[lang]}</span>
                  </a>
                </div>
                <p className="text-center text-[11px] text-[#5c534b] tabular-nums">
                  {BOUTIQUE_PHONE_DISPLAY}
                </p>
                {telegramCopied && (
                  <p className="text-center text-xs text-[#9e6537] font-medium">
                    {TRANSLATIONS.modal.telegramCopied[lang]}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
