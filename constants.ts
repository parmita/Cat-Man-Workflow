
import { Product, KPI, Season, LocationCluster } from './types';

export const COMPETITOR_BENCHMARKS = [
  { name: 'Nordstrom', marketShare: 15 },
  { name: 'Bloomingdale\'s', marketShare: 12 },
  { name: 'Zara', marketShare: 22 },
  { name: 'H&M', marketShare: 18 }
];

export const LOCATION_CLUSTERS: LocationCluster[] = [
  { id: 'all', name: 'National Overview', type: 'Regional' },
  { id: 'east', name: 'East Coast Flagships', type: 'Regional' },
  { id: 'west', name: 'West Coast / Tech Hubs', type: 'Regional' },
  { id: 'south', name: 'Southern / Sunbelt', type: 'Regional' },
  { id: 'midwest', name: 'Midwest Traditional', type: 'Regional' },
  { id: 'digital', name: 'E-Commerce Global DC', type: 'Digital' },
  { id: 'outlet', name: 'Backstage / Outlet Tier', type: 'Tier' },
];

export const DEPARTMENTS = [
  { id: 'all', label: 'Plan All', subCats: [] },
  { 
    id: 'women', 
    label: 'Women', 
    subCats: [
      'Coats & Jackets', 'Dresses', 'Hoodies & Sweatshirts', 
      'Jeans & Denim', 'Jumpsuits & Rompers', 'Pajamas & Robes', 
      'Pants & Leggings', 'Shorts'
    ] 
  },
  { 
    id: 'men', 
    label: 'Men', 
    subCats: ['Suits & Blazers', 'Casual Shirts', 'Activewear', 'Denim', 'Outerwear'] 
  },
  { id: 'beauty', label: 'Beauty', subCats: ['Skincare', 'Makeup', 'Fragrance', 'Bath & Body'] },
  { id: 'shoes', label: 'Shoes', subCats: ['Boots', 'Heels', 'Sneakers', 'Sandals', 'Flats'] },
  { id: 'home', label: 'Home', subCats: ['Bedding', 'Bath', 'Kitchen', 'Home Decor'] },
];

// 30 Static Products to ensure consistent state across the user story
export const MOCK_PRODUCTS: Product[] = [
  // WOMEN - DRESSES
  { id: 'w1', name: 'Linen Midi Dress', brand: 'Fashion Curated', category: 'women', subCategory: 'Dresses', price: 189, cost: 58, color: 'Oatmeal', fabric: 'Linen', status: 'Approved', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400', forecastedDemand: 8500, inventory: 6000, margin: 69, sellThrough: 82, returnRate: 5, turnoverRate: 4.2, trendScore: 85, customerRating: 4.8 },
  { id: 'w2', name: 'Silk Slip Dress', brand: 'Luxe Label', category: 'women', subCategory: 'Dresses', price: 220, cost: 75, color: 'Emerald', fabric: 'Silk', status: 'Active', image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400', forecastedDemand: 4200, inventory: 3000, margin: 66, sellThrough: 91, returnRate: 8, turnoverRate: 3.8, trendScore: 94, customerRating: 4.6 },
  { id: 'w3', name: 'Wrap Floral Gown', brand: 'Botanica', category: 'women', subCategory: 'Dresses', price: 145, cost: 42, color: 'Multi', fabric: 'Viscose', status: 'Approved', image: 'https://images.unsplash.com/photo-1572804013307-a9a11117bb41?w=400', forecastedDemand: 12000, inventory: 8000, margin: 71, sellThrough: 76, returnRate: 12, turnoverRate: 5.1, trendScore: 78, customerRating: 4.3 },
  { id: 'w4', name: 'Boho Mini Dress', brand: 'Free Flow', category: 'women', subCategory: 'Dresses', price: 95, cost: 28, color: 'Rust', fabric: 'Cotton', status: 'Draft', image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400', forecastedDemand: 15000, inventory: 0, margin: 70, sellThrough: 0, returnRate: 0, turnoverRate: 0, trendScore: 92, customerRating: 0 },
  { id: 'w5', name: 'Structured Shift', brand: 'Modernist', category: 'women', subCategory: 'Dresses', price: 165, cost: 50, color: 'Black', fabric: 'Crepe', status: 'Active', image: 'https://images.unsplash.com/photo-1539109132382-381bb3f1c2b5?w=400', forecastedDemand: 5000, inventory: 4500, margin: 70, sellThrough: 88, returnRate: 4, turnoverRate: 4.5, trendScore: 65, customerRating: 4.9 },
  
  // WOMEN - DENIM
  { id: 'w6', name: 'High-Rise Skinny', brand: 'Denim Co', category: 'women', subCategory: 'Jeans & Denim', price: 110, cost: 35, color: 'Indigo', fabric: 'Stretch Denim', status: 'Active', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400', forecastedDemand: 25000, inventory: 22000, margin: 68, sellThrough: 94, returnRate: 14, turnoverRate: 7.2, trendScore: 88, customerRating: 4.4 },
  { id: 'w7', name: 'Wide Leg Cargo', brand: 'Urban Edge', category: 'women', subCategory: 'Jeans & Denim', price: 125, cost: 40, color: 'Olive', fabric: 'Canvas', status: 'In-Production', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400', forecastedDemand: 18000, inventory: 15000, margin: 68, sellThrough: 65, returnRate: 6, turnoverRate: 3.4, trendScore: 96, customerRating: 4.7 },
  
  // MEN - SUITS
  { id: 'm1', name: 'Italian Wool Suit', brand: 'Sartorial', category: 'men', subCategory: 'Suits & Blazers', price: 595, cost: 180, color: 'Navy', fabric: 'Wool', status: 'Approved', image: 'https://images.unsplash.com/photo-1594932224456-75a779401e28?w=400', forecastedDemand: 2000, inventory: 1200, margin: 70, sellThrough: 60, returnRate: 3, turnoverRate: 2.1, trendScore: 82, customerRating: 4.9 },
  { id: 'm2', name: 'Modern Fit Blazer', brand: 'Sartorial', category: 'men', subCategory: 'Suits & Blazers', price: 295, cost: 85, color: 'Grey', fabric: 'Wool Blend', status: 'Active', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400', forecastedDemand: 4500, inventory: 3800, margin: 71, sellThrough: 84, returnRate: 5, turnoverRate: 4.0, trendScore: 75, customerRating: 4.7 },
  
  // MEN - ACTIVEWEAR
  { id: 'm3', name: 'Performance Tee', brand: 'Velocity', category: 'men', subCategory: 'Activewear', price: 45, cost: 12, color: 'Slate', fabric: 'Recycled Poly', status: 'Active', image: 'https://images.unsplash.com/photo-1581009146145-b5ef03a7403f?w=400', forecastedDemand: 50000, inventory: 42000, margin: 73, sellThrough: 98, returnRate: 2, turnoverRate: 14.5, trendScore: 99, customerRating: 4.8 },
  { id: 'm4', name: 'Tech Joggers', brand: 'Velocity', category: 'men', subCategory: 'Activewear', price: 85, cost: 24, color: 'Black', fabric: 'Nylon Blend', status: 'Approved', image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=400', forecastedDemand: 35000, inventory: 30000, margin: 72, sellThrough: 89, returnRate: 7, turnoverRate: 9.2, trendScore: 91, customerRating: 4.6 },
  
  // BEAUTY
  { id: 'b1', name: 'Peptide Serum', brand: 'Glow Lab', category: 'beauty', subCategory: 'Skincare', price: 68, cost: 14, color: 'Clear', fabric: 'N/A', status: 'Active', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400', forecastedDemand: 85000, inventory: 78000, margin: 79, sellThrough: 92, returnRate: 1, turnoverRate: 11.8, trendScore: 98, customerRating: 4.9 },
  { id: 'b2', name: 'Velvet Matte Lipstick', brand: 'Aura', category: 'beauty', subCategory: 'Makeup', price: 32, cost: 6, color: 'Crimson', fabric: 'N/A', status: 'Active', image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400', forecastedDemand: 120000, inventory: 110000, margin: 81, sellThrough: 96, returnRate: 2, turnoverRate: 15.2, trendScore: 95, customerRating: 4.7 },
  { id: 'b3', name: 'Midnight Oud', brand: 'Essence', category: 'beauty', subCategory: 'Fragrance', price: 145, cost: 35, color: 'Gold', fabric: 'N/A', status: 'Approved', image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400', forecastedDemand: 15000, inventory: 12000, margin: 76, sellThrough: 78, returnRate: 4, turnoverRate: 5.4, trendScore: 89, customerRating: 4.8 },
  
  // SHOES
  { id: 's1', name: 'Chelsea Boot', brand: 'Cobbler & Co', category: 'shoes', subCategory: 'Boots', price: 225, cost: 70, color: 'Tan', fabric: 'Leather', status: 'Active', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', forecastedDemand: 9500, inventory: 8200, margin: 69, sellThrough: 81, returnRate: 9, turnoverRate: 4.1, trendScore: 72, customerRating: 4.5 },
  { id: 's2', name: 'Minimalist Sneaker', brand: 'Sole', category: 'shoes', subCategory: 'Sneakers', price: 165, cost: 48, color: 'White', fabric: 'Leather', status: 'Active', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400', forecastedDemand: 42000, inventory: 38000, margin: 71, sellThrough: 95, returnRate: 6, turnoverRate: 8.8, trendScore: 97, customerRating: 4.9 },
  { id: 's3', name: 'Strappy Heel', brand: 'Luxe Step', category: 'shoes', subCategory: 'Heels', price: 145, cost: 40, color: 'Nude', fabric: 'Suede', status: 'Approved', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400', forecastedDemand: 6000, inventory: 5200, margin: 72, sellThrough: 74, returnRate: 15, turnoverRate: 3.2, trendScore: 68, customerRating: 4.2 },
  
  // HOME
  { id: 'h1', name: 'Pure Linen Sheets', brand: 'Haven', category: 'home', subCategory: 'Bedding', price: 285, cost: 95, color: 'Sand', fabric: 'Linen', status: 'Active', image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400', forecastedDemand: 12000, inventory: 10500, margin: 67, sellThrough: 88, returnRate: 3, turnoverRate: 5.8, trendScore: 92, customerRating: 4.9 },
  { id: 'h2', name: 'Ceramic Vase Set', brand: 'Atelier', category: 'home', subCategory: 'Home Decor', price: 75, cost: 20, color: 'Stone', fabric: 'Ceramic', status: 'Approved', image: 'https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=400', forecastedDemand: 8000, inventory: 7200, margin: 73, sellThrough: 82, returnRate: 4, turnoverRate: 4.9, trendScore: 84, customerRating: 4.7 },
  
  // ADDITIONAL FILLER TO REACH 30
  { id: 'w8', name: 'Pleated Trousers', brand: 'Modernist', category: 'women', subCategory: 'Pants & Leggings', price: 145, cost: 45, color: 'Grey', fabric: 'Wool Blend', status: 'Active', image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400', forecastedDemand: 9000, inventory: 7500, margin: 69, sellThrough: 85, returnRate: 7, turnoverRate: 5.2, trendScore: 76, customerRating: 4.6 },
  { id: 'w9', name: 'Oversized Hoodie', brand: 'Free Flow', category: 'women', subCategory: 'Hoodies & Sweatshirts', price: 85, cost: 22, color: 'Cream', fabric: 'Cotton Fleece', status: 'Active', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400', forecastedDemand: 22000, inventory: 20000, margin: 74, sellThrough: 94, returnRate: 8, turnoverRate: 10.4, trendScore: 93, customerRating: 4.8 },
  { id: 'w10', name: 'Silk Blouse', brand: 'Luxe Label', category: 'women', subCategory: 'Dresses', price: 155, cost: 45, color: 'Ivory', fabric: 'Silk', status: 'Approved', image: 'https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=400', forecastedDemand: 6500, inventory: 5000, margin: 71, sellThrough: 79, returnRate: 6, turnoverRate: 4.8, trendScore: 82, customerRating: 4.7 },
  { id: 'm5', name: 'Linen Button-Down', brand: 'Sartorial', category: 'men', subCategory: 'Casual Shirts', price: 95, cost: 25, color: 'White', fabric: 'Linen', status: 'Active', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400', forecastedDemand: 15000, inventory: 13500, margin: 74, sellThrough: 91, returnRate: 5, turnoverRate: 8.4, trendScore: 94, customerRating: 4.9 },
  { id: 'm6', name: 'Slim Fit Chinos', brand: 'Modernist', category: 'men', subCategory: 'Denim', price: 98, cost: 28, color: 'Khaki', fabric: 'Cotton Twill', status: 'Active', image: 'https://images.unsplash.com/photo-1473966968600-fa804b86932b?w=400', forecastedDemand: 28000, inventory: 25000, margin: 71, sellThrough: 93, returnRate: 10, turnoverRate: 9.8, trendScore: 81, customerRating: 4.5 },
  { id: 's4', name: 'Leather Loafers', brand: 'Cobbler & Co', category: 'shoes', subCategory: 'Flats', price: 195, cost: 60, color: 'Black', fabric: 'Leather', status: 'Approved', image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=400', forecastedDemand: 5000, inventory: 4200, margin: 69, sellThrough: 72, returnRate: 7, turnoverRate: 3.1, trendScore: 78, customerRating: 4.6 },
  { id: 'b4', name: 'Night Repair Oil', brand: 'Glow Lab', category: 'beauty', subCategory: 'Skincare', price: 85, cost: 18, color: 'Amber', fabric: 'N/A', status: 'Active', image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=400', forecastedDemand: 45000, inventory: 41000, margin: 79, sellThrough: 96, returnRate: 1, turnoverRate: 13.2, trendScore: 97, customerRating: 4.9 },
  { id: 'h3', name: 'Weighted Blanket', brand: 'Haven', category: 'home', subCategory: 'Bedding', price: 195, cost: 65, color: 'Grey', fabric: 'Cotton', status: 'Active', image: 'https://images.unsplash.com/photo-1550583724-125581f779ed?w=400', forecastedDemand: 8000, inventory: 7200, margin: 67, sellThrough: 92, returnRate: 8, turnoverRate: 6.5, trendScore: 90, customerRating: 4.8 },
  { id: 'w11', name: 'Tweed Jacket', brand: 'Fashion Curated', category: 'women', subCategory: 'Coats & Jackets', price: 245, cost: 80, color: 'Monochrome', fabric: 'Wool Blend', status: 'Approved', image: 'https://images.unsplash.com/photo-1544441893-675973e31d85?w=400', forecastedDemand: 3500, inventory: 3000, margin: 67, sellThrough: 74, returnRate: 5, turnoverRate: 2.8, trendScore: 84, customerRating: 4.8 },
  { id: 'm7', name: 'Leather Biker Jacket', brand: 'Urban Edge', category: 'men', subCategory: 'Outerwear', price: 495, cost: 160, color: 'Black', fabric: 'Leather', status: 'In-Production', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400', forecastedDemand: 1500, inventory: 1200, margin: 68, sellThrough: 55, returnRate: 4, turnoverRate: 1.8, trendScore: 88, customerRating: 4.7 },
  { id: 'b5', name: 'Matte Face Primer', brand: 'Aura', category: 'beauty', subCategory: 'Makeup', price: 38, cost: 8, color: 'Translucent', fabric: 'N/A', status: 'Active', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?w=400', forecastedDemand: 55000, inventory: 51000, margin: 79, sellThrough: 94, returnRate: 2, turnoverRate: 12.4, trendScore: 92, customerRating: 4.8 }
];

export const CURRENT_SEASON: Season = {
  id: 'ss27',
  name: 'Spring/Summer 2027',
  year: 2027,
  budget: 125000000, 
  spent: 78200000,  
};
