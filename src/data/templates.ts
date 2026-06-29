export interface TemplateColors {
  palette: string;
  heroGradient: string;
  cardGradient: string;
  accentText: string;
  accentBg: string;
}

export interface DemoMenuItem {
  name: string;
  category: string;
  description: string;
  price: number;
  popular?: boolean;
}

export interface MenuTemplate {
  slug: string;
  name: string;
  title: string;
  category: string;
  description: string;
  descriptionEn: string;
  colors: TemplateColors;
  palette: string;
  dishes: string[];
  demoCategories: string[];
  demoMenuItems: DemoMenuItem[];
  sections: {
    name: string;
    items: {
      name: string;
      description: string;
      price: number;
      badge?: string;
    }[];
  }[];
}

function createTemplate(template: Omit<MenuTemplate, "title" | "palette" | "dishes" | "sections"> & { descriptionEn: string }): MenuTemplate {
  const dishes = template.demoMenuItems.slice(0, 3).map((item) => item.name);
  const sections = template.demoCategories.map((category) => ({
    name: category,
    items: template.demoMenuItems
      .filter((item) => item.category === category)
      .slice(0, 3)
      .map((item) => ({
        name: item.name,
        description: item.description,
        price: item.price,
        badge: item.popular ? "Popular" : undefined,
      })),
  }));

  return {
    ...template,
    title: template.name,
    palette: template.colors.palette,
    dishes,
    sections,
  };
}

export const templates: MenuTemplate[] = [
  createTemplate({
    slug: "luxe-dining",
    name: "Luxe Dining",
    category: "Fine Dining",
    description: "قالب فاخر للمطاعم الراقية مع مساحة قوية للصور والأطباق المختارة.",
    descriptionEn: "A luxurious template for fine dining restaurants with rich imagery and curated dish showcases.",
    colors: {
      palette: "from-stone-950 via-slate-800 to-orange-500",
      heroGradient: "from-stone-950 via-slate-900 to-orange-600",
      cardGradient: "from-stone-900 to-orange-500",
      accentText: "text-orange-300",
      accentBg: "from-orange-100 to-amber-100",
    },
    demoCategories: ["Signature", "Starters", "Dessert"],
    demoMenuItems: [
      { name: "Wagyu Steak", category: "Signature", description: "قطعة واغيو مع زبدة الأعشاب وصلصة الفلفل.", price: 48, popular: true },
      { name: "Truffle Pasta", category: "Signature", description: "باستا كريمية مع شرائح الترافل وجبن بارميزان.", price: 32 },
      { name: "Saffron Risotto", category: "Signature", description: "ريزوتو ناعم بالزعفران ومرق الخضار.", price: 29 },
      { name: "Burrata Plate", category: "Starters", description: "بوراتا طازجة مع طماطم كرزية وزيت ريحان.", price: 18 },
      { name: "Gold Tiramisu", category: "Dessert", description: "تيراميسو كلاسيكي بلمسة قهوة مركزة.", price: 18, popular: true },
    ],
  }),
  createTemplate({
    slug: "cafe-bloom",
    name: "Cafe Bloom",
    category: "Cafe",
    description: "مناسب للمقاهي العصرية التي تريد منيو دافئ وسريع القراءة.",
    descriptionEn: "A warm, modern template ideal for cafes that want a friendly, easy-to-read digital menu.",
    colors: {
      palette: "from-emerald-600 via-teal-500 to-amber-300",
      heroGradient: "from-emerald-700 via-teal-600 to-amber-400",
      cardGradient: "from-emerald-500 to-amber-300",
      accentText: "text-emerald-200",
      accentBg: "from-emerald-100 to-amber-100",
    },
    demoCategories: ["Coffee", "Bakery", "Breakfast"],
    demoMenuItems: [
      { name: "Iced Latte", category: "Coffee", description: "اسبريسو بارد مع حليب مخملي ومكعبات ثلج.", price: 7 },
      { name: "Spanish Latte", category: "Coffee", description: "لاتيه حلو ومتوازن بطبقة كريمية.", price: 8, popular: true },
      { name: "Pistachio Cake", category: "Bakery", description: "كيك فستق ناعم مع كريمة خفيفة.", price: 9, popular: true },
      { name: "Berry Toast", category: "Breakfast", description: "توست بريوش مع توت طازج وعسل.", price: 11 },
      { name: "Croissant Box", category: "Bakery", description: "كرواسون زبدة مع مربى موسمي.", price: 6 },
    ],
  }),
  createTemplate({
    slug: "burger-lab",
    name: "Burger Lab",
    category: "Fast Casual",
    description: "قالب جريء لمطاعم البرجر والوجبات السريعة مع إبراز العروض.",
    descriptionEn: "A bold, vibrant template for burger joints and fast-casual spots that want strong promotional visuals.",
    colors: {
      palette: "from-red-500 via-orange-500 to-yellow-300",
      heroGradient: "from-red-600 via-orange-500 to-yellow-400",
      cardGradient: "from-red-500 to-yellow-300",
      accentText: "text-yellow-200",
      accentBg: "from-red-100 to-yellow-100",
    },
    demoCategories: ["Burgers", "Sides", "Sauces"],
    demoMenuItems: [
      { name: "Smash Burger", category: "Burgers", description: "لحم طازج، جبن شيدر، مخلل، وصوص خاص.", price: 13, popular: true },
      { name: "Fire Chicken", category: "Burgers", description: "دجاج مقرمش بصوص حار وخس طازج.", price: 12 },
      { name: "Loaded Fries", category: "Sides", description: "بطاطا مع جبن، هالبينو، وصوص البيت.", price: 8, popular: true },
      { name: "Onion Rings", category: "Sides", description: "حلقات بصل مقرمشة مع صوص رانش.", price: 6 },
      { name: "Spicy Sauce", category: "Sauces", description: "صوص فلفل مدخن للمشاركة.", price: 2 },
    ],
  }),
  createTemplate({
    slug: "sushi-minimal",
    name: "Sushi Minimal",
    category: "Japanese",
    description: "واجهة هادئة ونظيفة للمطاعم اليابانية وتجارب السوشي.",
    descriptionEn: "A calm, clean interface for Japanese restaurants and sushi experiences with minimalist aesthetics.",
    colors: {
      palette: "from-slate-900 via-indigo-500 to-sky-300",
      heroGradient: "from-slate-950 via-indigo-700 to-sky-500",
      cardGradient: "from-indigo-500 to-sky-300",
      accentText: "text-sky-200",
      accentBg: "from-sky-100 to-indigo-100",
    },
    demoCategories: ["Rolls", "Nigiri", "Starters"],
    demoMenuItems: [
      { name: "Dragon Roll", category: "Rolls", description: "روبيان تمبورا، أفوكادو، وصوص ياباني حلو.", price: 19, popular: true },
      { name: "Salmon Nigiri", category: "Nigiri", description: "سلمون طازج فوق أرز سوشي متوازن.", price: 16 },
      { name: "Tuna Crunch", category: "Rolls", description: "تونة حارة مع خيار وقرمشة خفيفة.", price: 18 },
      { name: "Miso Soup", category: "Starters", description: "شوربة ميسو دافئة مع توفو وبصل أخضر.", price: 6 },
      { name: "Edamame", category: "Starters", description: "فول صويا مطهو بالبخار مع ملح بحري.", price: 5 },
    ],
  }),
  createTemplate({
    slug: "sweet-studio",
    name: "Sweet Studio",
    category: "Desserts",
    description: "قالب مبهج للحلويات والمخابز مع عرض بصري لطيف للمنتجات.",
    descriptionEn: "A delightful template for dessert shops and bakeries with a soft, inviting visual style.",
    colors: {
      palette: "from-pink-500 via-rose-300 to-orange-200",
      heroGradient: "from-pink-600 via-rose-400 to-orange-300",
      cardGradient: "from-pink-400 to-orange-200",
      accentText: "text-rose-100",
      accentBg: "from-pink-100 to-orange-100",
    },
    demoCategories: ["Cakes", "Tarts", "Arabic Sweets"],
    demoMenuItems: [
      { name: "Milk Cake", category: "Cakes", description: "كيكة حليب باردة مع صوص فانيلا.", price: 10, popular: true },
      { name: "Honey Tart", category: "Tarts", description: "تارت عسل ذهبي مع كريمة خفيفة.", price: 9 },
      { name: "Date Pudding", category: "Arabic Sweets", description: "بودنغ تمر دافئ مع كراميل.", price: 8 },
      { name: "Rose Cheesecake", category: "Cakes", description: "تشيز كيك ورد مع طبقة بسكوت.", price: 11 },
      { name: "Mini Kunafa", category: "Arabic Sweets", description: "كنافة صغيرة بالجبن والفستق.", price: 7, popular: true },
    ],
  }),
  createTemplate({
    slug: "levant-table",
    name: "Levant Table",
    category: "Arabic",
    description: "قالب عربي فخم للمشاوي والمطاعم الشرقية مع RTL ممتاز.",
    descriptionEn: "A premium Arabic template for grills and eastern restaurants with excellent RTL support.",
    colors: {
      palette: "from-brand-ink via-brand-orange to-brand-amber",
      heroGradient: "from-brand-ink via-orange-700 to-brand-amber",
      cardGradient: "from-brand-orange to-brand-amber",
      accentText: "text-brand-amber",
      accentBg: "from-orange-100 to-amber-100",
    },
    demoCategories: ["مشاوي", "مقبلات", "حلويات", "مشروبات"],
    demoMenuItems: [
      { name: "Mixed Grill", category: "مشاوي", description: "تشكيلة كباب، تكّة، ودجاج مشوي مع خبز حار.", price: 26, popular: true },
      { name: "Lamb Kebab", category: "مشاوي", description: "كباب لحم عراقي مع سماق وبصل مشوي.", price: 18 },
      { name: "Fattoush", category: "مقبلات", description: "خضار طازجة، خبز مقرمش، ودبس رمان.", price: 8 },
      { name: "Kunafa", category: "حلويات", description: "كنافة ساخنة بالجبن والقطر.", price: 9, popular: true },
      { name: "Saffron Tea", category: "مشروبات", description: "شاي أحمر مع زعفران وهيل.", price: 5 },
    ],
  }),
];

export function getTemplateBySlug(slug: string) {
  return templates.find((template) => template.slug === slug);
}

export function getTemplateOrDefault(slug?: string | null) {
  return (slug ? getTemplateBySlug(slug) : undefined) ?? templates[0];
}
