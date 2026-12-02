import {
  CATEGORY_TABS,
  CategoryKey,
  Language,
  ProductItem,
  PRODUCTS,
  TRANSLATIONS,
} from '../data/collection';
import { ProductCard } from './ProductCard';

interface CollectionSectionProps {
  lang: Language;
  activeCategory: CategoryKey;
  onCategoryChange: (cat: CategoryKey) => void;
  selectedColors: Record<string, string>;
  onSelectColor: (productId: string, colorId: string) => void;
  onOpenProduct: (product: ProductItem) => void;
}

export function CollectionSection({
  lang,
  activeCategory,
  onCategoryChange,
  selectedColors,
  onSelectColor,
  onOpenProduct,
}: CollectionSectionProps) {
  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeCategory);

  return (
    <section id="collection" className="py-14 sm:py-20 bg-[#faf7f2]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Section Header & 5 Zero-Lag Category Filter Tabs */}
        <div className="flex flex-col gap-6 pb-8 border-b border-[#181512]/10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-[13px] tracking-[0.12em] text-[#9e6537] font-medium">
              {TRANSLATIONS.collectionEyebrow[lang]}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#181512] tracking-tight">
              {TRANSLATIONS.collectionTitle[lang]}
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#5c534b]">
              {TRANSLATIONS.collectionSubtitle[lang]}
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#f2ece2] border border-[#181512]/10 rounded-lg self-start"
            role="tablist"
            aria-label="Collection categories"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(tab.key)}
                  className={`px-3.5 py-2 text-xs sm:text-[13px] font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c68b59] ${
                    isActive
                      ? 'bg-[#181512] text-[#faf7f2]'
                      : 'text-[#5c534b] hover:text-[#181512]'
                  }`}
                >
                  {tab.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center text-sm text-[#5c534b]">
            {TRANSLATIONS.emptyCategory[lang]}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                lang={lang}
                selectedColorId={selectedColors[product.id] ?? product.colors[0].id}
                onSelectColor={onSelectColor}
                onOpenProduct={onOpenProduct}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
