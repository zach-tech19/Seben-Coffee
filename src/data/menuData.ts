export type MenuCategory = 'hot-drinks' | 'fast-food';

export interface MenuItem {
  id: string;
  category: MenuCategory;
  nameAm: string;
  nameEn: string;
  description: string;
  price: number;
  currency: string;
  featured?: boolean;
}

export const MENU_ITEMS: MenuItem[] = [
  // Hot Drinks
  {
    id: 'hd-tea',
    category: 'hot-drinks',
    nameAm: 'ሻይ',
    nameEn: 'Spiced Black Tea',
    description: 'Fragrant Ethiopian black tea brewed fresh with subtle spice notes.',
    price: 25,
    currency: 'ብር',
  },
  {
    id: 'hd-qishir',
    category: 'hot-drinks',
    nameAm: 'ቀሽር',
    nameEn: 'Qishir Ginger Brew',
    description: 'Traditional roasted coffee husk infusion warmed with crushed ginger.',
    price: 40,
    currency: 'ብር',
  },
  {
    id: 'hd-buna',
    category: 'hot-drinks',
    nameAm: 'ቡና',
    nameEn: 'Ethiopian Buna',
    description: 'Single-origin highland Arabica freshly roasted and pulled to order.',
    price: 40,
    currency: 'ብር',
    featured: true,
  },
  {
    id: 'hd-espresso',
    category: 'hot-drinks',
    nameAm: 'እስፕሬሶ',
    nameEn: 'Espresso',
    description: 'Concentrated dark-roast shot with thick golden crema.',
    price: 40,
    currency: 'ብር',
  },
  {
    id: 'hd-lewz',
    category: 'hot-drinks',
    nameAm: 'ለውዝ',
    nameEn: 'Roasted Peanut Brew',
    description: 'Rich, velvety hot roasted peanut beverage lightly spiced.',
    price: 70,
    currency: 'ብር',
  },
  {
    id: 'hd-lewz-buna',
    category: 'hot-drinks',
    nameAm: 'ለውዝ በቡና',
    nameEn: 'Peanut Coffee Blend',
    description: 'House signature blend uniting creamy roasted peanut with Ethiopian coffee.',
    price: 100,
    currency: 'ብር',
    featured: true,
  },
  {
    id: 'hd-water-half',
    category: 'hot-drinks',
    nameAm: 'ውሃ 1/2',
    nameEn: 'Mineral Water (0.5L)',
    description: 'Pure spring water served chilled or room temperature.',
    price: 40,
    currency: 'ብር',
  },
  {
    id: 'hd-water-2l',
    category: 'hot-drinks',
    nameAm: 'ውሃ 2l',
    nameEn: 'Mineral Water (2L)',
    description: 'Large sharing bottle of natural spring water for the table.',
    price: 70,
    currency: 'ብር',
  },

  // Fast Food
  {
    id: 'ff-egg-sandwich',
    category: 'fast-food',
    nameAm: 'እንቁላል ሳንዱች',
    nameEn: 'Egg Sandwich',
    description: 'Fluffy farm-fresh scrambled eggs layered in toasted bakery bread.',
    price: 150,
    currency: 'ብር',
  },
  {
    id: 'ff-egg-firfir',
    category: 'fast-food',
    nameAm: 'እንቁላል ፍርፍር',
    nameEn: 'Egg Firfir',
    description: 'Warm torn flatbread tossed with spiced butter, onions, and eggs.',
    price: 200,
    currency: 'ብር',
    featured: true,
  },
  {
    id: 'ff-ertib-dabo',
    category: 'fast-food',
    nameAm: 'እርጥብ በዳቦ',
    nameEn: 'Ertib in Bread',
    description: 'Seasoned smashed potato, green chili, and house sauce inside fresh bread.',
    price: 100,
    currency: 'ብር',
  },
  {
    id: 'ff-ertib-kita',
    category: 'fast-food',
    nameAm: 'እርጥብ በቂጣ',
    nameEn: 'Ertib in Kita',
    description: 'Spiced potato filling folded in warm griddle-baked kita flatbread.',
    price: 120,
    currency: 'ብር',
  },
  {
    id: 'ff-ertib-egg-kita',
    category: 'fast-food',
    nameAm: 'እርጥብ በእንቁላል በቂጣ',
    nameEn: 'Ertib with Egg in Kita',
    description: 'Our savory spiced potato ertib topped with grilled egg in warm kita.',
    price: 170,
    currency: 'ብር',
  },
  {
    id: 'ff-special-ertib',
    category: 'fast-food',
    nameAm: 'እስፔሻል እርጥብ',
    nameEn: 'Special Ertib',
    description: 'Loaded house specialty ertib with double fillings and signature sauce.',
    price: 250,
    currency: 'ብር',
    featured: true,
  },
];

export const HOUSE_HIGHLIGHTS = [
  {
    id: 'taste',
    title: 'Great Taste',
    subtitle: '100% Ethiopian Highland Arabica',
  },
  {
    id: 'atmosphere',
    title: 'Relaxing Atmosphere',
    subtitle: 'Warm Seating & Quiet Acoustics',
  },
  {
    id: 'fresh',
    title: 'Always Fresh',
    subtitle: 'Roasted & Prepared Daily to Order',
  },
];
