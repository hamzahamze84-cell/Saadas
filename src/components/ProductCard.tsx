import { ShoppingBag } from 'lucide-react';
import { formatETB, Language, ProductItem, TRANSLATIONS } from '../data/collection';
import { LuxuryImage } from './LuxuryImage';

interface ProductCardProps {
  product: ProductItem;
  lang: Language;
  selectedColorId: string;
  onSelectColor: (productId: string, colorId: string) => void;
  onOpenProduct: (product: ProductItem) => void;
}

export function ProductCard({
  product,
  lang,
  selectedColorId,
  onSelectColor,
  onOpenProduct,
}: ProductCardProps) {
  const activeColor =
    product.colors.find((c) => c.id === selectedColorId) ?? product.colors[0];

  return (
    <article
      onClick={() => onOpenProduct(product)}
      className="group flex flex-col bg-white border border-[#181512]/10 rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#c68b59]/60 cursor-pointer"
    >
      {/* Image Container: ~68% visual presence */}
      <div className="relative aspect-[3/4] w-full bg-[#f2ece2] overflow-hidden">
        <LuxuryImage
          src={product.image}
          alt={product.name[lang]}
          className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </div>

      {/* Product Metadata & Independent Swatches */}
      <div className="flex-1 flex flex-col justify-between p-5 gap-4">
        <div>
          <div className="flex items-center gap-2 text-[12px] text-[#9e6537] font-medium">
            <span>{product.categoryLabel[lang]}</span>
            <span aria-hidden="true" className="text-[#181512]/25">
              ·
            </span>
            <span className="text-[#5c534b]">{product.origin[lang]}</span>
          </div>

          <h3 className="mt-1.5 font-display text-xl font-semibold text-[#181512] leading-snug">
            {product.name[lang]}
          </h3>

          <p className="mt-1 text-[12px] text-[#5c534b] font-medium">
            {product.fabric[lang]}
          </p>
        </div>

        <div className="pt-3 border-t border-[#181512]/10 flex flex-col gap-3.5">
          {/* Independent Clickable Color Swatches + Price */}
          <div className="flex items-center justify-between gap-3">
            <div
              className="flex flex-col gap-1.5"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="flex items-center gap-2"
                role="radiogroup"
                aria-label={`${product.name[lang]} ${TRANSLATIONS.colorLabel[lang]}`}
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
                      title={swatch.name[lang]}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectColor(product.id, swatch.id);
                      }}
                      className={`w-6 h-6 rounded-full transition-transform duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c68b59] focus-visible:ring-offset-2 focus-visible:ring-offset-white ${
                        isSelected
                          ? 'ring-2 ring-[#c68b59] ring-offset-2 ring-offset-white scale-105'
                          : 'border border-[#181512]/20 hover:scale-105'
                      }`}
                      style={{ backgroundColor: swatch.hex }}
                    />
                  );
                })}
              </div>
              <span className="text-[12px] text-[#5c534b]">
                {activeColor.name[lang]}
              </span>
            </div>

            <div className="text-right shrink-0">
              <span className="text-[16px] font-semibold text-[#181512] tabular-nums">
                {formatETB(product.priceETB, lang)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenProduct(product);
            }}
            className="w-full min-h-[44px] px-4 py-2.5 inline-flex items-center justify-center gap-2 text-sm font-medium bg-[#181512] text-[#faf7f2] rounded-md hover:bg-[#b76e79] transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c68b59]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{TRANSLATIONS.quickViewButton[lang]}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
