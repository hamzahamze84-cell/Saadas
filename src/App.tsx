import { useEffect, useState } from 'react';
import { BagDrawer } from './components/BagDrawer';
import { BoutiqueBookingSection } from './components/BoutiqueBookingSection';
import { CollectionSection } from './components/CollectionSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MenuDrawer } from './components/MenuDrawer';
import { OrderModal } from './components/OrderModal';
import {
  BagItem,
  CategoryKey,
  ColorSwatch,
  Language,
  ProductItem,
  PRODUCTS,
  ProductSize,
} from './data/collection';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all');

  // Independent color swatch state keyed by product.id for all 12 items
  const [selectedColors, setSelectedColors] = useState<Record<string, string>>(() =>
    PRODUCTS.reduce<Record<string, string>>((acc, product) => {
      acc[product.id] = product.colors[0].id;
      return acc;
    }, {})
  );

  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [isBagOpen, setIsBagOpen] = useState<boolean>(false);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.lang = lang === 'am' ? 'am' : 'en';
  }, [lang]);

  const handleSelectColor = (productId: string, colorId: string) => {
    setSelectedColors((prev) => ({
      ...prev,
      [productId]: colorId,
    }));
  };

  const handleAddToBag = (
    product: ProductItem,
    color: ColorSwatch,
    size: ProductSize,
    quantity: number,
    openBagAfter: boolean
  ) => {
    const key = `${product.id}__${color.id}__${size}`;
    setBagItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
            : item
        );
      }
      return [...prev, { key, product, color, size, quantity }];
    });

    if (openBagAfter) {
      setActiveProduct(null);
      setIsBagOpen(true);
    }
  };

  const handleUpdateBagQuantity = (key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveBagItem = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearBag = () => {
    setBagItems([]);
  };

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2] text-[#181512]">
      <Header
        lang={lang}
        activeCategory={activeCategory}
        onLanguageChange={setLang}
        onSelectCategory={setActiveCategory}
        bagCount={totalBagCount}
        onOpenBag={() => setIsBagOpen(true)}
        onOpenMenu={() => setIsMenuOpen(true)}
      />

      <main className="flex-1">
        <Hero lang={lang} />

        <CollectionSection
          lang={lang}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          selectedColors={selectedColors}
          onSelectColor={handleSelectColor}
          onOpenProduct={setActiveProduct}
        />

        <BoutiqueBookingSection lang={lang} />
      </main>

      <Footer lang={lang} />

      <MenuDrawer
        isOpen={isMenuOpen}
        lang={lang}
        activeCategory={activeCategory}
        bagCount={totalBagCount}
        onClose={() => setIsMenuOpen(false)}
        onSelectCategory={setActiveCategory}
        onLanguageChange={setLang}
        onOpenBag={() => setIsBagOpen(true)}
      />

      <OrderModal
        product={activeProduct}
        lang={lang}
        selectedColorId={
          activeProduct
            ? selectedColors[activeProduct.id] ?? activeProduct.colors[0].id
            : ''
        }
        onSelectColor={handleSelectColor}
        onAddToBag={handleAddToBag}
        onClose={() => setActiveProduct(null)}
      />

      <BagDrawer
        isOpen={isBagOpen}
        lang={lang}
        items={bagItems}
        onClose={() => setIsBagOpen(false)}
        onUpdateQuantity={handleUpdateBagQuantity}
        onRemoveItem={handleRemoveBagItem}
        onClearBag={handleClearBag}
      />
    </div>
  );
}
