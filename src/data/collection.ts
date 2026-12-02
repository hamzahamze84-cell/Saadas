export type Language = 'am' | 'en';

export type CategoryKey =
  | 'all'
  | 'dubai-abayas'
  | 'turkish-styles'
  | 'luxury-hijabs'
  | 'eid-bridal';

export type AbayaSize = '52' | '54' | '56' | '58' | '60';
export type HijabSize = 'Standard' | 'Maxi';
export type ProductSize = AbayaSize | HijabSize;

export type PaymentMethod = 'telebirr' | 'cbe' | 'cod';

export interface BilingualText {
  am: string;
  en: string;
}

export interface ColorSwatch {
  id: string;
  hex: string;
  name: BilingualText;
}

export interface ProductItem {
  id: string;
  category: Exclude<CategoryKey, 'all'>;
  categoryLabel: BilingualText;
  sizeType: 'abaya' | 'hijab';
  name: BilingualText;
  origin: BilingualText;
  fabric: BilingualText;
  description: BilingualText;
  priceETB: number;
  image: string;
  colors: ColorSwatch[];
}

export interface BagItem {
  key: string;
  product: ProductItem;
  color: ColorSwatch;
  size: ProductSize;
  quantity: number;
}

export const BOUTIQUE_PHONE_RAW = '251911638134';
export const BOUTIQUE_PHONE_DISPLAY = '+251 911 638 134';
export const BOUTIQUE_TELEGRAM_URL = `https://t.me/+${BOUTIQUE_PHONE_RAW}`;

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${BOUTIQUE_PHONE_RAW}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const ABAYA_SIZES: AbayaSize[] = ['52', '54', '56', '58', '60'];
export const HIJAB_SIZES: Array<{ id: HijabSize; label: BilingualText; dims: string }> = [
  {
    id: 'Standard',
    label: { am: 'መደበኛ (Standard)', en: 'Standard' },
    dims: '180 × 70 cm',
  },
  {
    id: 'Maxi',
    label: { am: 'ማክሲ (Maxi)', en: 'Maxi' },
    dims: '200 × 85 cm',
  },
];

export const SIZE_GUIDE_ROWS: Array<{
  size: AbayaSize;
  lengthIn: string;
  lengthCm: string;
  heightRange: BilingualText;
}> = [
  {
    size: '52',
    lengthIn: '52"',
    lengthCm: '132 cm',
    heightRange: { am: '152 – 158 ሴ.ሜ (5\'0" – 5\'2")', en: '152 – 158 cm (5\'0" – 5\'2")' },
  },
  {
    size: '54',
    lengthIn: '54"',
    lengthCm: '137 cm',
    heightRange: { am: '159 – 164 ሴ.ሜ (5\'3" – 5\'4")', en: '159 – 164 cm (5\'3" – 5\'4")' },
  },
  {
    size: '56',
    lengthIn: '56"',
    lengthCm: '142 cm',
    heightRange: { am: '165 – 170 ሴ.ሜ (5\'5" – 5\'7")', en: '165 – 170 cm (5\'5" – 5\'7")' },
  },
  {
    size: '58',
    lengthIn: '58"',
    lengthCm: '147 cm',
    heightRange: { am: '171 – 176 ሴ.ሜ (5\'8" – 5\'9")', en: '171 – 176 cm (5\'8" – 5\'9")' },
  },
  {
    size: '60',
    lengthIn: '60"',
    lengthCm: '152 cm',
    heightRange: { am: '177 – 183 ሴ.ሜ (5\'10" – 6\'0")', en: '177 – 183 cm (5\'10" – 6\'0")' },
  },
];

export const ADDIS_DELIVERY_AREAS: BilingualText[] = [
  { am: 'ቦሌ 14/15', en: 'Bole 14/15' },
  { am: 'ቦሌ አትላስ', en: 'Bole Atlas' },
  { am: 'ካዛንቺስ', en: 'Kazanchis' },
  { am: 'ሲኤምሲ', en: 'CMC' },
  { am: 'ኦልድ ኤርፖርት', en: 'Old Airport' },
  { am: 'ሳርቤት', en: 'Sarbet' },
];

export const SWATCH_PALETTE = {
  black: { id: 'black', hex: '#181512', name: { am: 'ጥቁር (Black)', en: 'Black' } },
  emerald: { id: 'emerald', hex: '#184a3c', name: { am: 'ኤመራልድ (Emerald)', en: 'Emerald' } },
  champagne: { id: 'champagne', hex: '#d4b48c', name: { am: 'ሻምፓኝ (Champagne)', en: 'Champagne' } },
  dustyRose: { id: 'dusty-rose', hex: '#b76e79', name: { am: 'ደስቲ ሮዝ (Dusty Rose)', en: 'Dusty Rose' } },
  navy: { id: 'navy', hex: '#1d2b44', name: { am: 'ኔቪ ሰማያዊ (Navy)', en: 'Navy' } },
  maroon: { id: 'maroon', hex: '#5f222c', name: { am: 'ማሩን (Maroon)', en: 'Maroon' } },
  mocha: { id: 'mocha', hex: '#735748', name: { am: 'ሞካ ቡኒ (Mocha)', en: 'Mocha' } },
} as const;

export const PRODUCTS: ProductItem[] = [
  {
    id: 'dubai-nida-butterfly-farasha',
    category: 'dubai-abayas',
    categoryLabel: { am: 'የዱባይ አባያ', en: 'Dubai Abayas' },
    sizeType: 'abaya',
    name: {
      am: 'ዱባይ ኒዳ ባተርፍላይ ፋራሻ አባያ',
      en: 'Dubai Nida Butterfly Farasha',
    },
    origin: { am: 'ዱባይ ኩቱር', en: 'Dubai Couture' },
    fabric: {
      am: '100% ኦሪጅናል ኮሪያን ኒድሃ',
      en: '100% Authentic Korean Nidha',
    },
    description: {
      am: 'በእጅ የተሰራ የሻምፓኝ ዕንቁ ጥልፍ በእጅጌው እና በፊት ለፊት ያለው፣ ሰፊና የሚፈስ ፋራሻ ዲዛይን ከተመሳሳይ ሻይላ ጋር።',
      en: 'Fluid butterfly farasha silhouette cut from genuine Korean Nidha with hand-beaded pearl cuffs and matching shayla.',
    },
    priceETB: 14800,
    image: '/src/assets/images/abaya_dubai_pearl_1796211166939.jpg',
    colors: [
      SWATCH_PALETTE.black,
      SWATCH_PALETTE.emerald,
      SWATCH_PALETTE.champagne,
      SWATCH_PALETTE.dustyRose,
    ],
  },
  {
    id: 'crystal-trimmed-evening-abaya',
    category: 'dubai-abayas',
    categoryLabel: { am: 'የዱባይ አባያ', en: 'Dubai Abayas' },
    sizeType: 'abaya',
    name: {
      am: 'በክሪስታል የተጌጠ የምሽት አባያ',
      en: 'Crystal-Trimmed Evening Abaya',
    },
    origin: { am: 'ዱባይ አቴሊዬ', en: 'Dubai Evening Line' },
    fabric: {
      am: 'ጃፓናዊ ሳቲን ክሬፕ እና የሻምፓኝ ፓይፒንግ',
      en: 'Japanese Silk-Crepe & Metallic Trim',
    },
    description: {
      am: 'ረጋ ያለ የሻምፓኝ ወርቅ መስመር እና የተመጣጠነ ቀበቶ ያለው፣ ለምሽት ግብዣዎች እና ለክብር ፕሮግራሞች ተስማሚ።',
      en: 'Tailored column cut accented with shimmering champagne piping, belted waist, and matching silk-crepe shayla.',
    },
    priceETB: 16500,
    image: '/src/assets/images/abaya_emerald_crepe_1796211797644.jpg',
    colors: [
      SWATCH_PALETTE.emerald,
      SWATCH_PALETTE.black,
      SWATCH_PALETTE.navy,
      SWATCH_PALETTE.mocha,
    ],
  },
  {
    id: 'dubai-rosewood-layered-abaya',
    category: 'dubai-abayas',
    categoryLabel: { am: 'የዱባይ አባያ', en: 'Dubai Abayas' },
    sizeType: 'abaya',
    name: {
      am: 'ዱባይ ደስቲ-ሮዝ ባለ ሶስት ክፍል አባያ',
      en: 'Dubai Rose-Gold 3-Piece Open Abaya',
    },
    origin: { am: 'ዱባይ ስብስብ', en: 'Dubai Resort Collection' },
    fabric: {
      am: 'ጆርጄት ሺፎን እና ሳቲን ውስጣዊ ቀሚስ',
      en: 'Georgette Chiffon & Satin Inner Dress',
    },
    description: {
      am: 'ከውስጥ የሻምፓኝ ሳቲን ቀሚስ፣ ከላይ ክፍት አባያ እና ተመሳሳይ ሂጃብ አንድ ላይ የተሟላ የዱባይ ስብስብ።',
      en: 'Effortless three-piece Dubai ensemble uniting an airy open abaya, luminous satin slip dress, and matching chiffon hijab.',
    },
    priceETB: 15200,
    image: '/src/assets/images/abaya_rosewood_open_1796211799892.jpg',
    colors: [
      SWATCH_PALETTE.dustyRose,
      SWATCH_PALETTE.champagne,
      SWATCH_PALETTE.maroon,
      SWATCH_PALETTE.black,
    ],
  },
  {
    id: 'turkish-medina-silk-3pc-set',
    category: 'turkish-styles',
    categoryLabel: { am: 'የቱርክ ስታይል', en: 'Turkish Styles' },
    sizeType: 'abaya',
    name: {
      am: 'የቱርክ መዲና ሲልክ ባለ 3 ክፍል ስብስብ',
      en: 'Turkish Medina Silk 3-Piece Set',
    },
    origin: { am: 'ኢስታንቡል አቴሊዬ', en: 'Istanbul Atelier' },
    fabric: {
      am: 'ኦሪጅናል የቱርክ መዲና ሲልክ እና ክሬፕ',
      en: 'Turkish Medina Silk & Pleated Crepe',
    },
    description: {
      am: 'በኢስታንቡል ዘይቤ የተሰፋ ኪሞኖ ፕሊትድ አባያ፣ መቀነት እና ለስላሳ ሂጃብ ለዕለታዊ እና ለልዩ ውበት።',
      en: 'Istanbul knife-pleated kimono abaya with sculpted sash and coordinated inner layer crafted for breathable all-day grace.',
    },
    priceETB: 13400,
    image: '/src/assets/images/abaya_turkish_kimono_1796211167557.jpg',
    colors: [
      SWATCH_PALETTE.mocha,
      SWATCH_PALETTE.champagne,
      SWATCH_PALETTE.navy,
      SWATCH_PALETTE.black,
    ],
  },
  {
    id: 'pleated-linen-open-bisht',
    category: 'turkish-styles',
    categoryLabel: { am: 'የቱርክ ስታይል', en: 'Turkish Styles' },
    sizeType: 'abaya',
    name: {
      am: 'ፕሊትድ ሊነን ክፍት ቢሽት አባያ',
      en: 'Pleated Linen Open Bisht',
    },
    origin: { am: 'የቱርክ ዲዛይነር ስብስብ', en: 'Turkish Designer Edit' },
    fabric: {
      am: 'የተመረጠ ሊነን እና ኦርጋንዛ ዘርፍ',
      en: 'Fine Turkish Linen & Organza Overlay',
    },
    description: {
      am: 'ቀለል ያለ እና በንፋስ የሚውለበለብ የቱርክ ቢሽት አባያ፣ ከውስጥ ቀሚስ እና ከተመሳሳይ ሻሽ ጋር።',
      en: 'Draped open-front bisht tailoring with subtle metallic thread detailing and wide ceremonial sleeves.',
    },
    priceETB: 17800,
    image: '/src/assets/images/bridal_champagne_bisht_1796211169095.jpg',
    colors: [
      SWATCH_PALETTE.champagne,
      SWATCH_PALETTE.dustyRose,
      SWATCH_PALETTE.mocha,
      SWATCH_PALETTE.black,
    ],
  },
  {
    id: 'velvet-winter-coat-abaya',
    category: 'turkish-styles',
    categoryLabel: { am: 'የቱርክ ስታይል', en: 'Turkish Styles' },
    sizeType: 'abaya',
    name: {
      am: 'ቬልቬት የክረምት ኮት አባያ',
      en: 'Velvet Winter Coat Abaya',
    },
    origin: { am: 'ኢስታንቡል ዊንተር ኤዲት', en: 'Istanbul Winter Atelier' },
    fabric: {
      am: 'ማይክሮ ሲልክ ቬልቬት እና የወርቅ ጥልፍ',
      en: 'Micro-Silk Velvet & Gold Embroidery',
    },
    description: {
      am: 'ለአዲስ አበባ ቀዝቃዛ ምሽቶች እና ክረምት የሚሆን፣ በእጅ የተሰራ የሮዝ-ጎልድ ጥልፍ ያለው ወፍራም የቬልቬት ኮት አባያ።',
      en: 'Structured Turkish velvet coat abaya lined for cool Addis evenings, finished with artisanal floral embroidery.',
    },
    priceETB: 18900,
    image: '/src/assets/images/eid_midnight_velvet_1796211799566.jpg',
    colors: [
      SWATCH_PALETTE.black,
      SWATCH_PALETTE.maroon,
      SWATCH_PALETTE.emerald,
      SWATCH_PALETTE.navy,
    ],
  },
  {
    id: 'turkish-silk-chiffon-hijab',
    category: 'luxury-hijabs',
    categoryLabel: { am: 'ሂጃብ እና ሻሽ', en: 'Luxury Hijabs' },
    sizeType: 'hijab',
    name: {
      am: 'የቱርክ ሲልክ ሺፎን በጥልፍ ሂጃብ',
      en: 'Turkish Silk Chiffon Hijab',
    },
    origin: { am: 'ኢስታንቡል ሲልክ', en: 'Istanbul Silk Craft' },
    fabric: {
      am: 'ንጹህ ሲልክ-ሺፎን ከክሪስታል ጠርዝ ጋር',
      en: 'Silk-Blend Chiffon with Beaded Border',
    },
    description: {
      am: 'የማያንሸራትት የቱርክ ሲልክ ሺፎን ሂጃብ፣ በጠርዙ ላይ በእጅ የተሰራ ረቂቅ ጥልፍ ያለው።',
      en: 'Featherlight silk-chiffon weave framed with delicate hand-beaded floral borders for effortless formal styling.',
    },
    priceETB: 4600,
    image: '/src/assets/images/hijab_chiffon_rosegold_1796211167549.jpg',
    colors: [
      SWATCH_PALETTE.dustyRose,
      SWATCH_PALETTE.champagne,
      SWATCH_PALETTE.black,
      SWATCH_PALETTE.navy,
    ],
  },
  {
    id: 'modal-jersey-everyday-wrap',
    category: 'luxury-hijabs',
    categoryLabel: { am: 'ሂጃብ እና ሻሽ', en: 'Luxury Hijabs' },
    sizeType: 'hijab',
    name: {
      am: 'ሞዳል ጀርሲ የዕለት ተዕለት ሂጃብ',
      en: 'Modal Jersey Everyday Wrap',
    },
    origin: { am: 'ቱርክ ኦርጋኒክ ሞዳል', en: 'Turkish Bamboo Modal' },
    fabric: {
      am: 'ተለጣጭ 100% ባምቡ ሞዳል ጀርሲ',
      en: 'Breathable Bamboo Modal Jersey',
    },
    description: {
      am: 'ያለ ፒን በቀላሉ የሚታሰር፣ አየር የሚያስገባ እና በቆዳ ላይ ለስላሳ ስሜት የሚሰጥ የዕለት ተዕለት ሂጃብ።',
      en: 'Ultra-soft, pin-free everyday wrap with gentle four-way stretch and matte finish from morning to evening.',
    },
    priceETB: 3400,
    image: '/src/assets/images/hijab_modal_jersey_1796211799202.jpg',
    colors: [
      SWATCH_PALETTE.mocha,
      SWATCH_PALETTE.black,
      SWATCH_PALETTE.emerald,
      SWATCH_PALETTE.dustyRose,
    ],
  },
  {
    id: 'crinkle-cotton-luxury-scarf',
    category: 'luxury-hijabs',
    categoryLabel: { am: 'ሂጃብ እና ሻሽ', en: 'Luxury Hijabs' },
    sizeType: 'hijab',
    name: {
      am: 'ክሪንክል ኮተን እና መዲና ሲልክ ሻሽ',
      en: 'Crinkle Cotton Luxury Scarf',
    },
    origin: { am: 'ዱባይ እና መዲና ስብስብ', en: 'Dubai & Medina Weave' },
    fabric: {
      am: 'ኦርጋኒክ ክሪንክል ኮተን እና ማት ሲልክ',
      en: 'Soft Crinkle Cotton & Matte Silk Blend',
    },
    description: {
      am: 'መተኮስ የማይፈልግ፣ ሙሉ ሽፋን የሚሰጥ እና በቀላሉ የሚቆም የቅንጦት ሻሽ በተፈጥሮ ቀለማት።',
      en: 'No-iron textured weave engineered for airy volume, non-slip hold, and rich matte saturation.',
    },
    priceETB: 4200,
    image: '/src/assets/images/hijab_medina_silk_1796211168113.jpg',
    colors: [
      SWATCH_PALETTE.champagne,
      SWATCH_PALETTE.maroon,
      SWATCH_PALETTE.mocha,
      SWATCH_PALETTE.black,
    ],
  },
  {
    id: 'satin-evening-hijab-set',
    category: 'luxury-hijabs',
    categoryLabel: { am: 'ሂጃብ እና ሻሽ', en: 'Luxury Hijabs' },
    sizeType: 'hijab',
    name: {
      am: 'ሳቲን የምሽት እና የግብዣ ሂጃብ ስብስብ',
      en: 'Satin Evening Hijab Set',
    },
    origin: { am: 'ኢስታንቡል ሲልክ ሃውስ', en: 'Istanbul Silk House' },
    fabric: {
      am: '100% ንጹህ ትዊል ሳቲን ሐር',
      en: '100% Pure Twill Satin Silk',
    },
    description: {
      am: 'በሻምፓኝ ወርቅ እና በጂኦሜትሪክ ጠርዝ የተጌጠ፣ ለሰርግ፣ ለበዓል እና ለልዩ ግብዣዎች የቀረበ።',
      en: 'Lustrous pure silk twill bordered with architectural gold-thread motifs, complete with matching under-cap.',
    },
    priceETB: 5800,
    image: '/src/assets/images/hijab_printed_silk_1796211798778.jpg',
    colors: [
      SWATCH_PALETTE.champagne,
      SWATCH_PALETTE.navy,
      SWATCH_PALETTE.emerald,
      SWATCH_PALETTE.maroon,
    ],
  },
  {
    id: 'hand-embroidered-gold-eid-abaya',
    category: 'eid-bridal',
    categoryLabel: { am: 'ለበዓል እና ሰርግ', en: 'Eid & Bridal' },
    sizeType: 'abaya',
    name: {
      am: 'በእጅ በወርቅ የተጠለፈ የኢድ አባያ',
      en: 'Hand-Embroidered Gold Eid Abaya',
    },
    origin: { am: 'የኢድ ልዩ ኩቱር', en: 'Eid Signature Couture' },
    fabric: {
      am: 'ዱቼስ ሳቲን እና በዕንቁ የተጌጠ ኦርጋንዛ ኬፕ',
      en: 'Duchess Satin & Pearl Organza Cape',
    },
    description: {
      am: 'ለኢድ እና ለታላላቅ ግብዣዎች የተዘጋጀ፣ በዕንቁ እና በወርቅ ክር የተጌጠ ረጅም የኬፕ ዲዛይን አባያ።',
      en: 'Celebration satin gown draped with sheer pearl-scattered cape sleeves and hand-worked gold accents.',
    },
    priceETB: 24500,
    image: '/src/assets/images/bridal_pearl_cape_1796211800786.jpg',
    colors: [
      SWATCH_PALETTE.champagne,
      SWATCH_PALETTE.dustyRose,
      SWATCH_PALETTE.maroon,
      SWATCH_PALETTE.black,
    ],
  },
  {
    id: 'ivory-silk-lace-bridal-abaya',
    category: 'eid-bridal',
    categoryLabel: { am: 'ለበዓል እና ሰርግ', en: 'Eid & Bridal' },
    sizeType: 'abaya',
    name: {
      am: 'የኒካህ እና የሙሽራ ሲልክና ዳንቴል አባያ',
      en: 'Ivory Silk & Lace Bridal Abaya',
    },
    origin: { am: 'ሰዓዳስ የሙሽራ አቴሊዬ', en: "Seada's Bridal Atelier" },
    fabric: {
      am: 'ንጹህ ሐር እና የፈረንሳይ ቻንቲሊ ዳንቴል',
      en: 'Pure Silk Crepe & Chantilly Lace',
    },
    description: {
      am: 'ለኒካህ እና ለሰርግ ፕሮግራሞች የተዘጋጀ፣ በዕንቁ የተከበበ ረጅም ቬሎ ያለው የክብር የሙሽራ አባያ።',
      en: 'Ceremonial Nikah bridal abaya crafted from pure silk crepe and French floral lace with a pearl-trimmed veil.',
    },
    priceETB: 29800,
    image: '/src/assets/images/bridal_ivory_lace_1796211168460.jpg',
    colors: [
      SWATCH_PALETTE.champagne,
      SWATCH_PALETTE.dustyRose,
      SWATCH_PALETTE.mocha,
    ],
  },
];

export const CATEGORY_TABS: Array<{ key: CategoryKey; label: BilingualText }> = [
  { key: 'all', label: { am: 'ሁሉም', en: 'All' } },
  { key: 'dubai-abayas', label: { am: 'የዱባይ አባያ', en: 'Dubai Abayas' } },
  { key: 'turkish-styles', label: { am: 'የቱርክ ስታይል', en: 'Turkish Styles' } },
  { key: 'luxury-hijabs', label: { am: 'ሂጃብ እና ሻሽ', en: 'Luxury Hijabs' } },
  { key: 'eid-bridal', label: { am: 'ለበዓል እና ሰርግ', en: 'Eid & Bridal' } },
];

export const HEADER_QUICK_LINKS: Array<{ key: CategoryKey; label: BilingualText }> = [
  { key: 'dubai-abayas', label: { am: 'የዱባይ አባያ', en: 'Dubai Abayas' } },
  { key: 'turkish-styles', label: { am: 'የቱርክ ስታይል', en: 'Turkish Styles' } },
  { key: 'luxury-hijabs', label: { am: 'ሂጃብ እና ሻሽ', en: 'Luxury Hijabs' } },
  { key: 'eid-bridal', label: { am: 'ለበዓል እና ሰርግ', en: 'Eid & Bridal' } },
];

export const PAYMENT_METHODS: Array<{
  id: PaymentMethod;
  label: BilingualText;
  detail: BilingualText;
}> = [
  {
    id: 'telebirr',
    label: { am: 'ቴሌብር (Telebirr)', en: 'Telebirr' },
    detail: { am: 'ፈጣን የሞባይል ክፍያ', en: 'Instant Mobile Payment' },
  },
  {
    id: 'cbe',
    label: { am: 'የኢትዮጵያ ንግድ ባንክ (CBE)', en: 'CBE Transfer' },
    detail: { am: 'በባንክ ሂሳብ ማስተላለፍ', en: 'Commercial Bank of Ethiopia' },
  },
  {
    id: 'cod',
    label: { am: 'ሲደርስ በጥሬ ገንዘብ', en: 'Cash on Delivery' },
    detail: { am: 'አዲስ አበባ ውስጥ ሲደርስ መክፈል', en: 'Pay upon courier arrival' },
  },
];

export const TRANSLATIONS = {
  brandName: {
    am: 'ሰዓዳስ ኮሌክሽን',
    en: "SEADA'S COLLECTION",
  },
  heroEyebrow: {
    am: 'ቦሌ 14/15 · አዲስ አበባ',
    en: 'ሰዓዳስ ኮሌክሽን · Bole 14/15, Addis Ababa',
  },
  heroHeadline: {
    am: 'ሰዓዳስ ኮሌክሽን — የዱባይ እና የቱርክ ልዩ የአባያና ሂጃብ ውበት',
    en: "Seada's Collection — Dubai & Turkish Modest Luxury in Addis Ababa",
  },
  heroSubtitle: {
    am: 'ከዱባይ እና ከቱርክ የተመረጡ ኦሪጅናል አባያዎችን፣ የመዲና ሲልክ ሂጃቦችን እና የኢድ እንዲሁም የኒካህ ሙሽራ አልባሳትን በቦሌ 14/15 ያገኛሉ።',
    en: 'Discover curated Dubai Nidha abayas, Istanbul silk sets, luminous hijabs, and hand-embroidered Eid and bridal wear in Bole 14/15.',
  },
  heroPrimaryCta: {
    am: 'ስብስቡን ይመልከቱ',
    en: 'Explore Collection',
  },
  heroSecondaryCta: {
    am: 'የግል መልበሻ ቀጠሮ',
    en: 'Book Private Fitting',
  },
  trustItems: [
    {
      title: {
        am: '5.0★ በቦሌ 14/15 የተመሰገነ ቡቲክ',
        en: '5.0★ Rated Boutique in Bole 14/15',
      },
      detail: {
        am: 'በአዲስ አበባ ደንበኞች የታመነ የቅንጦት መዳረሻ',
        en: 'Trusted Modest Fashion Destination in Addis',
      },
    },
    {
      title: {
        am: '100% ኦሪጅናል የዱባይ እና የቱርክ ጨርቆች',
        en: '100% Authentic Dubai & Turkish Fabrics',
      },
      detail: {
        am: 'ኮሪያን ኒድሃ፣ መዲና ሲልክ እና የፈረንሳይ ዳንቴል',
        en: 'Korean Nidha, Medina Silk & French Lace',
      },
    },
    {
      title: {
        am: 'በዕለቱ አዲስ አበባ ውስጥ ማድረስ',
        en: 'Same-Day Addis Ababa Delivery',
      },
      detail: {
        am: 'ቀጥታ ወደ ቤትዎ ወይም ቢሮዎ የሚደርስ',
        en: 'Fast Direct Courier to Your Doorstep',
      },
    },
  ],
  collectionEyebrow: {
    am: 'የተመረጡ ስብስቦች',
    en: 'Curated Atelier Catalog',
  },
  collectionTitle: {
    am: 'የዱባይ እና የቱርክ ስብስብ',
    en: 'The Modest Couture Collection',
  },
  collectionSubtitle: {
    am: 'ለእያንዳንዱ ልብስ የሚፈልጉትን ቀለም መርጠው በዌብሳይቱ፣ በቴሌግራም ወይም በ WhatsApp በቀጥታ ይዘዙ።',
    en: 'Select your preferred shade on any piece and order seamlessly via our Website Bag, Telegram, or WhatsApp.',
  },
  colorLabel: { am: 'ቀለም', en: 'Shade' },
  quickViewButton: {
    am: 'ይመልከቱ እና ይዘዙ',
    en: 'Select & Order',
  },
  emptyCategory: {
    am: 'በዚህ ምድብ ውስጥ ምንም ዕቃ አልተገኘም።',
    en: 'No pieces available in this category.',
  },
  modal: {
    eyebrow: {
      am: 'የምርት ዝርዝር እና ፈጣን ትዕዛዝ',
      en: 'Product Detail & Instant Order',
    },
    close: { am: 'ዝጋ', en: 'Close' },
    fabricLabel: { am: 'ጨርቅ', en: 'Fabric' },
    selectColor: { am: 'ቀለም ይምረጡ', en: 'Select Shade' },
    selectSize: { am: 'መጠን ይምረጡ', en: 'Select Size' },
    sizeGuideBtn: { am: 'የመጠን መለኪያ', en: 'Size Guide' },
    hideSizeGuide: { am: 'መለኪያውን ደብቅ', en: 'Hide Guide' },
    sizeColSize: { am: 'መጠን', en: 'Size' },
    sizeColLength: { am: 'ርዝመት', en: 'Length' },
    sizeColHeight: { am: 'የሚመከር ቁመት', en: 'Recommended Height' },
    hijabSizeGuideTitle: {
      am: 'የሂጃብ መጠኖች',
      en: 'Hijab Dimensions',
    },
    quantity: { am: 'ብዛት', en: 'Quantity' },
    totalLabel: { am: 'ጠቅላላ ዋጋ', en: 'Total Price' },
    directBagOrderBtn: {
      am: 'ዌብሳይቱ ላይ ቀጥታ ይዘዙ',
      en: 'Add to Bag & Direct Website Order',
    },
    addAndContinueBtn: {
      am: '+ ወደ ቦርሳ ጨምረው ሌላ ይመልከቱ',
      en: '+ Add to Bag & Keep Browsing',
    },
    addedToast: {
      am: 'ወደ የግዢ ቦርሳዎ ተጨምሯል።',
      en: 'Added to your shopping bag.',
    },
    telegramBtn: {
      am: 'በቴሌግራም ይዘዙ',
      en: 'Order via Telegram',
    },
    whatsappBtn: {
      am: 'በ WhatsApp ይዘዙ',
      en: 'Order via WhatsApp',
    },
    telegramCopied: {
      am: 'የትዕዛዝዎ ዝርዝር ተቀድቷል — ቴሌግራም ላይ ይለጥፉት።',
      en: 'Order summary copied — paste directly in our Telegram chat.',
    },
  },
  bag: {
    title: { am: 'የግዢ ቦርሳ', en: 'Shopping Bag' },
    close: { am: 'ዝጋ', en: 'Close Bag' },
    emptyTitle: {
      am: 'የግዢ ቦርሳዎ ባዶ ነው',
      en: 'Your shopping bag is empty',
    },
    emptySubtitle: {
      am: 'ከላይ ካለው ስብስብ ውስጥ የሚወዱትን አባያ ወይም ሂጃብ ይምረጡ።',
      en: 'Explore our Dubai and Turkish collection above to add pieces to your bag.',
    },
    browseBtn: {
      am: 'ስብስቡን ይመልከቱ',
      en: 'Browse Collection',
    },
    remove: { am: 'አስወግድ', en: 'Remove' },
    subtotal: { am: 'ጠቅላላ ድምር', en: 'Bag Subtotal' },
    deliveryFee: {
      am: 'አዲስ አበባ ማድረሻ',
      en: 'Addis Ababa Delivery',
    },
    deliverySameDay: {
      am: 'በዕለቱ የሚደርስ',
      en: 'Same-Day Courier',
    },
    checkoutHeading: {
      am: 'ዌብሳይቱ ላይ ቀጥታ ይዘዙ',
      en: 'Direct Website Order Form',
    },
    nameLabel: { am: 'ሙሉ ስም *', en: 'Full Name *' },
    namePlaceholder: { am: 'ለምሳሌ፡ ሐናን አህመድ', en: 'e.g., Hanan Ahmed' },
    phoneLabel: { am: 'ስልክ ቁጥር *', en: 'Phone Number *' },
    phonePlaceholder: { am: '0911 ...', en: '0911 ...' },
    areaLabel: { am: 'የአዲስ አበባ መላኪያ አካባቢ *', en: 'Addis Ababa Delivery Area *' },
    areaPlaceholder: {
      am: 'ለምሳሌ፡ ቦሌ 14/15፣ ካዛንቺስ፣ ሲኤምሲ...',
      en: 'e.g., Bole Atlas, Kazanchis, CMC...',
    },
    paymentLabel: { am: 'የክፍያ ዘዴ', en: 'Payment Method' },
    confirmOrderBtn: {
      am: 'ትዕዛዙን አሁን ያረጋግጡ',
      en: 'Confirm Website Order',
    },
    validationError: {
      am: 'እባክዎ ስም፣ ስልክ ቁጥር እና የመላኪያ አካባቢ ያስገቡ።',
      en: 'Please enter your name, phone number, and Addis Ababa delivery area.',
    },
    orInstantChat: {
      am: 'ወይም ሙሉ ቦርሳውን በቀጥታ ይላኩ',
      en: 'Or send your full bag directly via',
    },
    orderConfirmedTitle: {
      am: 'ትዕዛዝዎ በተሳካ ሁኔታ ተመዝግቧል!',
      en: 'Order Confirmed!',
    },
    orderRefLabel: { am: 'የትዕዛዝ መለያ', en: 'Order Reference' },
    orderConfirmedDesc: {
      am: 'ቡድናችን ከቦሌ 14/15 ቡቲክ በጥቂት ደቂቃዎች ውስጥ ለማድረስ ይደውልልዎታል።',
      en: 'Our Bole 14/15 boutique concierge will contact you shortly to arrange same-day delivery.',
    },
    sendCopyWhatsApp: {
      am: 'የትዕዛዝ ደረሰኙን በ WhatsApp ይላኩ',
      en: 'Send Confirmation Copy on WhatsApp',
    },
    startNewOrder: {
      am: 'ግብይት ይቀጥሉ',
      en: 'Continue Shopping',
    },
  },
  booking: {
    eyebrow: {
      am: 'የግል መልበሻ ቀጠሮ · ቦሌ 14/15',
      en: 'Private Styling & Fitting · Bole 14/15',
    },
    title: {
      am: 'ቦሌ 14/15 በሚገኘው ቡቲክ የግል ቀጠሮ ይያዙ',
      en: 'Book a Private Store Fitting in Bole 14/15',
    },
    subtitle: {
      am: 'ለኒካህ፣ ለሰርግ ወይም ለኢድ ልዩ ልብስ መለካት እና ከስታይሊስቶቻችን ጋር መመካከር ከፈለጉ ቀጠሮዎን በቀጥታ በ WhatsApp ያስይዙ።',
      en: 'Reserve a private fitting for Eid, Nikah bridal attire, or personal styling at our Bole 14/15 showroom in Addis Ababa.',
    },
    hoursLabel: { am: 'የስራ ሰዓት', en: 'Boutique Hours' },
    hoursValue: { am: 'ሰኞ – እሁድ · 3:00 – 2:00', en: 'Mon – Sun · 9:00 AM – 8:00 PM' },
    directLineLabel: { am: 'ቀጥታ ስልክ / WhatsApp', en: 'Direct Phone / WhatsApp' },
    addressLabel: { am: 'አድራሻ', en: 'Showroom Address' },
    addressValue: { am: 'ቦሌ 14/15፣ አዲስ አበባ', en: 'Bole 14/15, Addis Ababa' },
    nameLabel: { am: 'ሙሉ ስም', en: 'Your Name' },
    namePlaceholder: { am: 'ለምሳሌ፡ ሐናን አህመድ', en: 'e.g., Hanan Ahmed' },
    dateLabel: { am: 'የሚመርጡት ቀን እና ሰዓት', en: 'Preferred Date & Time' },
    datePlaceholder: { am: 'ለምሳሌ፡ ቅዳሜ ከሰዓት 8:00', en: 'e.g., Saturday at 2:00 PM' },
    interestLabel: { am: 'የሚፈልጉት ስብስብ', en: 'Collection Interest' },
    interests: [
      { id: 'dubai-abayas', am: 'የዱባይ እና የቱርክ አባያዎች', en: 'Dubai & Turkish Abayas' },
      { id: 'luxury-hijabs', am: 'የመዲና ሲልክ እና ሺፎን ሂጃቦች', en: 'Silk & Modal Hijabs' },
      { id: 'eid-bridal', am: 'የኢድ እና የኒካህ ሙሽራ ልብስ', en: 'Eid & Bridal Couture' },
    ],
    notesLabel: { am: 'ተጨማሪ መረጃ (አማራጭ)', en: 'Notes or Preferred Size (Optional)' },
    notesPlaceholder: { am: 'ለምሳሌ፡ መጠን 56 ወይም የሙሽራ ምክክር...', en: 'e.g., Size 56, bridal consultation...' },
    submitWhatsApp: { am: 'ቀጠሮ በ WhatsApp ይያዙ', en: 'Book Visit via WhatsApp' },
    submitTelegram: { am: 'በቴሌግራም ይላኩ', en: 'Send via Telegram' },
    telegramCopied: {
      am: 'የቀጠሮ ዝርዝርዎ ተቀድቷል — በቴሌግራም ይላኩ።',
      en: 'Booking details copied — paste directly in our Telegram chat.',
    },
  },
  menu: {
    buttonLabel: { am: 'ምናሌ', en: 'Menu' },
    openMenuAria: { am: 'የአሰሳ ምናሌን ክፈት', en: 'Open navigation menu' },
    closeMenuAria: { am: 'ምናሌን ዝጋ', en: 'Close navigation menu' },
    collectionsHeading: { am: 'የልብስ ስብስቦች', en: 'Collections' },
    boutiqueHeading: { am: 'ቡቲክ እና አገልግሎቶች', en: 'Boutique & Services' },
    homeLink: { am: 'ዋና ገጽ', en: 'Home' },
    fittingLink: { am: 'የግል መልበሻ ቀጠሮ', en: 'Book Private Fitting' },
    locationLink: { am: 'ቦሌ 14/15 አድራሻ', en: 'Bole 14/15 Location' },
    conciergeHeading: { am: 'ቀጥታ መልዕክት', en: 'Direct Concierge' },
  },
  footer: {
    atelierTitle: {
      am: 'ቦሌ 14/15 ቡቲክ',
      en: 'Bole 14/15 Showroom',
    },
    location: {
      am: 'ቦሌ 14/15፣ አዲስ አበባ፣ ኢትዮጵያ',
      en: 'Bole 14/15, Addis Ababa, Ethiopia',
    },
    hours: {
      am: 'ሰኞ – እሁድ · ከጠዋቱ 3:00 – ምሽቱ 2:00',
      en: 'Mon – Sun · 9:00 AM – 8:00 PM',
    },
    phoneLabel: {
      am: 'ስልክ / WhatsApp',
      en: 'Phone / WhatsApp',
    },
    poweredBy: {
      am: 'Powered by Halal Digital Marketing',
      en: 'Powered by Halal Digital Marketing',
    },
  },
} as const;

export function formatETB(amount: number, lang: Language): string {
  const formatted = amount.toLocaleString('en-US');
  return lang === 'am' ? `${formatted} ብር` : `${formatted} ETB`;
}
