export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  currency?: string;
  variants?: {
  id: string;
  options: Record<string, string>;
  }[];
  selectedVariantId?: string;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviewCount: number;
  image: string;
  images: string[];
  category: string;
  badges?: ('NEW' | 'HOT' | 'SALE' | 'LOW_STOCK')[];
  colors?: string[];
  sizes?: string[];
  inStock: boolean;
  description: string;
  specs: Record<string, string>;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  icon: string;
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
  slug: string;
}

export const categories: Category[] = [
{
  id: '1',
  name: 'Electronics',
  slug: 'electronics',
  image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800',
  icon: 'Laptop'
},
{
  id: '2',
  name: 'Fashion',
  slug: 'fashion',
  image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800',
  icon: 'Shirt'
},
{
  id: '3',
  name: 'Home & Living',
  slug: 'home-living',
  image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800',
  icon: 'Home'
},
{
  id: '4',
  name: 'Beauty',
  slug: 'beauty',
  image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800',
  icon: 'Sparkles'
},
{
  id: '5',
  name: 'Gaming',
  slug: 'gaming',
  image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800',
  icon: 'Gamepad2'
},
{
  id: '6',
  name: 'Groceries',
  slug: 'groceries',
  image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800',
  icon: 'ShoppingBasket'
},
{
  id: '7',
  name: 'Sports',
  slug: 'sports',
  image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800',
  icon: 'Dumbbell'
},
{
  id: '8',
  name: 'Accessories',
  slug: 'accessories',
  image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
  icon: 'Watch'
}];


export const brands: Brand[] = [
{
  id: '1',
  name: 'TechCore',
  logo: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=200',
  slug: 'techcore'
},
{
  id: '2',
  name: 'StyleHub',
  logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200',
  slug: 'stylehub'
},
{
  id: '3',
  name: 'HomeEssence',
  logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200',
  slug: 'homeessence'
},
{
  id: '4',
  name: 'GlowLux',
  logo: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=200',
  slug: 'glowlux'
},
{
  id: '5',
  name: 'GameZone',
  logo: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=200',
  slug: 'gamezone'
},
{
  id: '6',
  name: 'FreshMart',
  logo: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=200',
  slug: 'freshmart'
}];


const rawProducts: Product[] = [
{
  id: '1',
  name: 'Wireless Noise-Cancelling Headphones Pro',
  brand: 'TechCore',
  price: 299,
  originalPrice: 399,
  discount: 25,
  rating: 4.8,
  reviewCount: 2847,
  image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
  images: [
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
  'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800',
  'https://images.unsplash.com/photo-1545127398-14699f92334b?w=800'],

  category: 'electronics',
  badges: ['HOT', 'SALE'],
  colors: ['Black', 'Silver', 'Blue'],
  inStock: true,
  description:
  'Premium wireless headphones with industry-leading noise cancellation, 30-hour battery life, and studio-quality sound.',
  specs: {
    'Battery Life': '30 hours',
    Connectivity: 'Bluetooth 5.3',
    Weight: '250g',
    'Noise Cancellation': 'Active ANC'
  }
},
{
  id: '2',
  name: 'Ultra-Slim Laptop 15"',
  brand: 'TechCore',
  price: 1299,
  originalPrice: 1599,
  discount: 19,
  rating: 4.9,
  reviewCount: 1523,
  image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800',
  images: [
  'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800',
  'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800'],

  category: 'electronics',
  badges: ['NEW'],
  inStock: true,
  description:
  'Powerful ultrabook with 16GB RAM, 512GB SSD, and all-day battery life. Perfect for professionals.',
  specs: {
    Processor: 'Intel i7 12th Gen',
    RAM: '16GB',
    Storage: '512GB SSD',
    Display: '15.6" FHD'
  }
},
{
  id: '3',
  name: 'Smart Watch Series X',
  brand: 'TechCore',
  price: 399,
  rating: 4.7,
  reviewCount: 3421,
  image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
  images: [
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
  'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800'],

  category: 'accessories',
  badges: ['HOT'],
  colors: ['Black', 'Silver', 'Gold', 'Rose Gold'],
  inStock: true,
  description:
  'Advanced fitness tracking, heart rate monitoring, and smartphone notifications on your wrist.',
  specs: {
    Display: '1.9" AMOLED',
    Battery: '48 hours',
    'Water Resistance': '50m',
    Sensors: 'Heart Rate, GPS, SpO2'
  }
},
{
  id: '4',
  name: 'Premium Leather Jacket',
  brand: 'StyleHub',
  price: 249,
  originalPrice: 349,
  discount: 29,
  rating: 4.6,
  reviewCount: 892,
  image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800',
  images: [
  'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800',
  'https://images.unsplash.com/photo-1520975954732-35dd22299614?w=800'],

  category: 'fashion',
  badges: ['SALE'],
  sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  colors: ['Black', 'Brown'],
  inStock: true,
  description:
  'Genuine leather jacket with modern fit and timeless style. Perfect for any season.',
  specs: {
    Material: '100% Genuine Leather',
    Lining: 'Polyester',
    Care: 'Professional Clean Only',
    Origin: 'Italy'
  }
},
{
  id: '5',
  name: 'Designer Sneakers',
  brand: 'StyleHub',
  price: 159,
  rating: 4.5,
  reviewCount: 1247,
  image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
  images: [
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
  'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800'],

  category: 'fashion',
  badges: ['NEW'],
  sizes: ['7', '8', '9', '10', '11', '12'],
  colors: ['White', 'Black', 'Navy'],
  inStock: true,
  description:
  'Comfortable and stylish sneakers for everyday wear. Premium materials and cushioned sole.',
  specs: {
    Upper: 'Premium Canvas',
    Sole: 'Rubber',
    Fit: 'True to size',
    Style: 'Low-top'
  }
},
{
  id: '6',
  name: 'Modern Sofa Set',
  brand: 'HomeEssence',
  price: 1899,
  originalPrice: 2499,
  discount: 24,
  rating: 4.8,
  reviewCount: 456,
  image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
  images: [
  'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
  'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=800'],

  category: 'home-living',
  badges: ['SALE'],
  colors: ['Gray', 'Beige', 'Navy'],
  inStock: true,
  description:
  'Luxurious 3-seater sofa with premium upholstery and ergonomic design. Transform your living space.',
  specs: {
    Seating: '3-Seater',
    Material: 'Fabric Upholstery',
    Frame: 'Solid Wood',
    Dimensions: '220cm x 90cm x 85cm'
  }
},
{
  id: '7',
  name: 'Smart LED Desk Lamp',
  brand: 'HomeEssence',
  price: 79,
  rating: 4.4,
  reviewCount: 678,
  image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800',
  images: [
  'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800'],

  category: 'home-living',
  badges: ['NEW'],
  inStock: true,
  description:
  'Adjustable LED lamp with touch controls, multiple brightness levels, and USB charging port.',
  specs: {
    Power: '12W LED',
    'Brightness Levels': '5',
    'Color Temperature': '3000K-6000K',
    Features: 'USB Charging, Touch Control'
  }
},
{
  id: '8',
  name: 'Luxury Skincare Set',
  brand: 'GlowLux',
  price: 129,
  originalPrice: 179,
  discount: 28,
  rating: 4.9,
  reviewCount: 2134,
  image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800',
  images: [
  'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800',
  'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800'],

  category: 'beauty',
  badges: ['HOT', 'SALE'],
  inStock: true,
  description:
  'Complete skincare routine with cleanser, toner, serum, and moisturizer. Dermatologist-tested.',
  specs: {
    Includes: '4 Products',
    'Skin Type': 'All Types',
    'Cruelty-Free': 'Yes',
    Vegan: 'Yes'
  }
},
{
  id: '9',
  name: 'Professional Hair Dryer',
  brand: 'GlowLux',
  price: 149,
  rating: 4.7,
  reviewCount: 1089,
  image: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=800',
  images: [
  'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=800'],

  category: 'beauty',
  badges: ['NEW'],
  inStock: true,
  description:
  'Ionic technology hair dryer with multiple heat settings and cool shot button. Salon-quality results.',
  specs: {
    Power: '1875W',
    'Heat Settings': '3',
    'Speed Settings': '2',
    Technology: 'Ionic'
  }
},
{
  id: '10',
  name: 'Gaming Console Pro',
  brand: 'GameZone',
  price: 499,
  rating: 4.9,
  reviewCount: 5678,
  image: 'https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=800',
  images: [
  'https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=800',
  'https://images.unsplash.com/photo-1605901309584-818e25960a8f?w=800'],

  category: 'gaming',
  badges: ['HOT'],
  inStock: true,
  description:
  'Next-gen gaming console with 4K graphics, ray tracing, and ultra-fast SSD. Includes wireless controller.',
  specs: {
    Resolution: '4K',
    Storage: '1TB SSD',
    'Frame Rate': 'Up to 120fps',
    HDR: 'Yes'
  }
},
{
  id: '11',
  name: 'Mechanical Gaming Keyboard',
  brand: 'GameZone',
  price: 179,
  originalPrice: 229,
  discount: 22,
  rating: 4.8,
  reviewCount: 3421,
  image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800',
  images: [
  'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800'],

  category: 'gaming',
  badges: ['SALE'],
  inStock: true,
  description:
  'RGB mechanical keyboard with customizable keys, macro support, and premium switches.',
  specs: {
    Switches: 'Mechanical Red',
    RGB: 'Per-Key',
    Connectivity: 'USB-C',
    Features: 'Macro Support, Media Keys'
  }
},
{
  id: '12',
  name: 'Organic Coffee Beans 1kg',
  brand: 'FreshMart',
  price: 24,
  rating: 4.6,
  reviewCount: 892,
  image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800',
  images: ['https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800'],
  category: 'groceries',
  badges: ['NEW'],
  inStock: true,
  description:
  'Premium organic coffee beans, medium roast. Ethically sourced from sustainable farms.',
  specs: {
    Weight: '1kg',
    Roast: 'Medium',
    Origin: 'Colombia',
    Organic: 'Yes'
  }
},
{
  id: '13',
  name: 'Yoga Mat Premium',
  brand: 'StyleHub',
  price: 49,
  rating: 4.7,
  reviewCount: 1234,
  image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800',
  images: [
  'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800'],

  category: 'sports',
  badges: ['HOT'],
  colors: ['Purple', 'Blue', 'Pink', 'Black'],
  inStock: true,
  description:
  'Non-slip yoga mat with extra cushioning. Perfect for yoga, pilates, and floor exercises.',
  specs: {
    Thickness: '6mm',
    Material: 'TPE',
    Size: '183cm x 61cm',
    'Non-Slip': 'Yes'
  }
},
{
  id: '14',
  name: 'Wireless Earbuds Pro',
  brand: 'TechCore',
  price: 149,
  originalPrice: 199,
  discount: 25,
  rating: 4.8,
  reviewCount: 4567,
  image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800',
  images: [
  'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800',
  'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=800'],

  category: 'electronics',
  badges: ['SALE', 'HOT'],
  colors: ['White', 'Black'],
  inStock: true,
  description:
  'True wireless earbuds with active noise cancellation and 24-hour battery life with charging case.',
  specs: {
    'Battery Life': '6h + 18h case',
    'Noise Cancellation': 'Active ANC',
    'Water Resistance': 'IPX4',
    Connectivity: 'Bluetooth 5.2'
  }
},
{
  id: '15',
  name: '4K Smart TV 55"',
  brand: 'TechCore',
  price: 699,
  originalPrice: 899,
  discount: 22,
  rating: 4.7,
  reviewCount: 2341,
  image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800',
  images: [
  'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800'],

  category: 'electronics',
  badges: ['SALE'],
  inStock: true,
  description:
  'Ultra HD 4K Smart TV with HDR, built-in streaming apps, and voice control.',
  specs: {
    'Screen Size': '55 inches',
    Resolution: '4K UHD',
    HDR: 'Yes',
    'Smart Features': 'Built-in Apps, Voice Control'
  }
},
{
  id: '16',
  name: 'Denim Jeans Classic Fit',
  brand: 'StyleHub',
  price: 89,
  rating: 4.5,
  reviewCount: 1567,
  image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800',
  images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=800'],
  category: 'fashion',
  sizes: ['28', '30', '32', '34', '36', '38'],
  colors: ['Blue', 'Black', 'Gray'],
  inStock: true,
  description:
  'Premium denim jeans with classic fit and modern styling. Comfortable for all-day wear.',
  specs: {
    Material: '98% Cotton, 2% Elastane',
    Fit: 'Classic',
    Rise: 'Mid-rise',
    Care: 'Machine Wash'
  }
},
{
  id: '17',
  name: 'Ceramic Dinner Set 16-Piece',
  brand: 'HomeEssence',
  price: 129,
  rating: 4.6,
  reviewCount: 789,
  image: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800',
  images: [
  'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800'],

  category: 'home-living',
  colors: ['White', 'Gray', 'Blue'],
  inStock: true,
  description:
  'Modern ceramic dinner set for 4. Microwave and dishwasher safe.',
  specs: {
    Pieces: '16',
    Service: '4 People',
    Material: 'Ceramic',
    'Dishwasher Safe': 'Yes'
  }
},
{
  id: '18',
  name: 'Perfume Luxury Collection',
  brand: 'GlowLux',
  price: 89,
  rating: 4.8,
  reviewCount: 2456,
  image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800',
  images: [
  'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800'],

  category: 'beauty',
  badges: ['NEW'],
  inStock: true,
  description:
  'Signature fragrance with notes of jasmine, vanilla, and sandalwood. Long-lasting scent.',
  specs: {
    Volume: '100ml',
    Type: 'Eau de Parfum',
    Notes: 'Floral, Woody',
    Longevity: '8-10 hours'
  }
},
{
  id: '19',
  name: 'Gaming Mouse RGB',
  brand: 'GameZone',
  price: 69,
  originalPrice: 89,
  discount: 22,
  rating: 4.7,
  reviewCount: 3421,
  image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800',
  images: [
  'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800'],

  category: 'gaming',
  badges: ['SALE'],
  inStock: true,
  description:
  'Ergonomic gaming mouse with customizable RGB lighting and programmable buttons.',
  specs: {
    DPI: 'Up to 16000',
    Buttons: '8 Programmable',
    RGB: 'Yes',
    Connectivity: 'USB'
  }
},
{
  id: '20',
  name: 'Protein Powder 2kg',
  brand: 'FreshMart',
  price: 59,
  rating: 4.6,
  reviewCount: 1890,
  image: 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?w=800',
  images: [
  'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?w=800'],

  category: 'groceries',
  badges: ['HOT'],
  inStock: true,
  description:
  'Whey protein isolate with 25g protein per serving. Available in multiple flavors.',
  specs: {
    Weight: '2kg',
    'Protein per Serving': '25g',
    Flavors: 'Chocolate, Vanilla, Strawberry',
    Servings: '66'
  }
},
{
  id: '21',
  name: 'Running Shoes Pro',
  brand: 'StyleHub',
  price: 139,
  rating: 4.8,
  reviewCount: 2345,
  image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800',
  images: [
  'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800'],

  category: 'sports',
  badges: ['NEW'],
  sizes: ['7', '8', '9', '10', '11', '12'],
  colors: ['Black', 'White', 'Blue', 'Red'],
  inStock: true,
  description:
  'Lightweight running shoes with responsive cushioning and breathable mesh upper.',
  specs: {
    Weight: '280g',
    Drop: '10mm',
    Cushioning: 'Responsive Foam',
    Upper: 'Breathable Mesh'
  }
},
{
  id: '22',
  name: 'Backpack Travel 40L',
  brand: 'StyleHub',
  price: 79,
  rating: 4.7,
  reviewCount: 1234,
  image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800',
  images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800'],
  category: 'accessories',
  colors: ['Black', 'Gray', 'Navy'],
  inStock: true,
  description:
  'Durable travel backpack with laptop compartment and multiple pockets. TSA-friendly design.',
  specs: {
    Capacity: '40L',
    'Laptop Compartment': 'Up to 17"',
    Material: 'Water-resistant Nylon',
    Dimensions: '55cm x 35cm x 25cm'
  }
},
{
  id: '23',
  name: 'Wireless Charger Fast',
  brand: 'TechCore',
  price: 39,
  rating: 4.5,
  reviewCount: 2890,
  image: 'https://images.unsplash.com/photo-1591290619762-c588f7e8e86f?w=800',
  images: [
  'https://images.unsplash.com/photo-1591290619762-c588f7e8e86f?w=800'],

  category: 'electronics',
  badges: ['NEW'],
  colors: ['Black', 'White'],
  inStock: true,
  description:
  '15W fast wireless charging pad compatible with all Qi-enabled devices.',
  specs: {
    Power: '15W',
    Compatibility: 'Qi-enabled devices',
    Safety: 'Overcharge Protection',
    'LED Indicator': 'Yes'
  }
},
{
  id: '24',
  name: 'Cotton T-Shirt Pack of 3',
  brand: 'StyleHub',
  price: 39,
  rating: 4.6,
  reviewCount: 4567,
  image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
  images: [
  'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800'],

  category: 'fashion',
  sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  colors: ['White', 'Black', 'Gray'],
  inStock: true,
  description:
  'Premium cotton t-shirts in pack of 3. Soft, comfortable, and durable.',
  specs: {
    Material: '100% Cotton',
    Fit: 'Regular',
    Pack: '3 T-shirts',
    Care: 'Machine Wash'
  }
},
{
  id: '25',
  name: 'Air Purifier Smart',
  brand: 'HomeEssence',
  price: 199,
  originalPrice: 249,
  discount: 20,
  rating: 4.8,
  reviewCount: 1567,
  image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800',
  images: [
  'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800'],

  category: 'home-living',
  badges: ['SALE'],
  inStock: true,
  description:
  'HEPA air purifier with smart sensors and app control. Covers up to 500 sq ft.',
  specs: {
    Coverage: '500 sq ft',
    Filter: 'True HEPA',
    'Smart Features': 'App Control, Auto Mode',
    'Noise Level': '25-50 dB'
  }
}];


export const products: Product[] = rawProducts.map((product) => ({
  ...product,
  price: Math.round(product.price * 1500 / 1000) * 1000,
  originalPrice: product.originalPrice ? Math.round(product.originalPrice * 1500 / 1000) * 1000 : undefined
}));

export const featuredProducts = products.
filter((p) => p.badges?.includes('HOT')).
slice(0, 6);
export const trendingProducts = products.slice(0, 8);
export const flashSaleProducts = products.
filter((p) => p.discount && p.discount > 20).
slice(0, 6);
export const newArrivals = products.
filter((p) => p.badges?.includes('NEW')).
slice(0, 8);
export const bestSellers = products.
filter((p) => p.reviewCount > 2000).
slice(0, 8);