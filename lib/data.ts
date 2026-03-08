// ─── Site Info ────────────────────────────────────────────────────────────────
export const SITE = {
  name:       "Barista Cafe",
  nameHindi:  "बरिस्ता कैफे",
  tagline:    "Premium Coffee Experience in Shahpura, Bhopal",
  rating:     "4.8",
  reviews:    18,
  priceRange: "₹400–₹600",
  phone:      "+91 XXXXX XXXXX",
  address: {
    line1:    "Parkrati Pavilion, 65, Indus Empire",
    line2:    "Shahpura, Bhopal, Madhya Pradesh 462039",
    plusCode: "5CQF+4R Bhopal, Madhya Pradesh",
    full:     "Parkrati Pavilion, 65, Indus Empire, Shahpura, Bhopal, Madhya Pradesh 462039",
    mapsUrl:  "https://maps.google.com/?q=Barista+Cafe+Shahpura+Bhopal",
    embedUrl: "https://www.google.com/maps?q=Shahpura,+Bhopal,+Madhya+Pradesh+462039&output=embed",
  },
  hours: {
    weekdays: "9:00 AM – 11:00 PM",
    weekends: "8:00 AM – 11:30 PM",
  },
  social: {
    instagram: "https://instagram.com",
    zomato:    "https://zomato.com",
    gmaps:     "https://maps.google.com",
  },
};

// ─── Menu ─────────────────────────────────────────────────────────────────────
export interface MenuItem { name: string; price: number; tag?: string; veg?: boolean; }
export interface MenuSection { id: string; label: string; emoji: string; items: MenuItem[]; image: string; }

export const MENU: MenuSection[] = [
  {
    id: "wraps", label: "Wraps", emoji: "🌯",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&q=80",
    items: [
      { name: "Veggies Delight Wrap",  price: 245, veg: true },
      { name: "Pepper Tikka Wrap",     price: 265, veg: true },
      { name: "Chicken Tikka Wrap",    price: 285 },
      { name: "Three Chicken Wrap",    price: 295, tag: "Popular" },
    ],
  },
  {
    id: "salads", label: "Salads", emoji: "🥗",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80",
    items: [
      { name: "Veggies Delight Salad",  price: 245, veg: true },
      { name: "Smoked Chicken Salad",   price: 295, tag: "Chef's Choice" },
    ],
  },
  {
    id: "pizzas", label: "Pizzas", emoji: "🍕",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80",
    items: [
      { name: "Margherita",            price: 405, veg: true },
      { name: "Veggies Delight Pizza", price: 425, veg: true },
      { name: "Paneer Tikka Pizza",    price: 455, veg: true, tag: "Popular" },
      { name: "Chicken Tikka Pizza",   price: 480 },
      { name: "Smoked Chicken Pizza",  price: 480, tag: "Best Seller" },
    ],
  },
  {
    id: "sandwiches", label: "Sandwiches", emoji: "🥪",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&q=80",
    items: [
      { name: "Veggies Delight Sandwich",  price: 300, veg: true },
      { name: "Paneer Tikka Sandwich",     price: 300, veg: true },
      { name: "Spinach & Corn Sandwich",   price: 300, veg: true, tag: "Healthy" },
      { name: "Chicken Tikka Sandwich",    price: 310 },
      { name: "Smoked Chicken Sandwich",   price: 310, tag: "Popular" },
      { name: "Three Chicken Sandwich",    price: 310 },
      { name: "Chicken Salsa Sandwich",    price: 310 },
    ],
  },
  {
    id: "coffee", label: "Coffee & Beverages", emoji: "☕",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&q=80",
    items: [
      { name: "Espresso",      price: 120, veg: true },
      { name: "Americano",     price: 130, veg: true },
      { name: "Cappuccino",    price: 150, veg: true, tag: "Popular" },
      { name: "Latte",         price: 160, veg: true },
      { name: "Mocha",         price: 170, veg: true, tag: "Must Try" },
      { name: "Cold Coffee",   price: 180, veg: true },
      { name: "Iced Latte",    price: 190, veg: true },
      { name: "Hot Chocolate", price: 160, veg: true },
      { name: "Lemon Tea",     price: 110, veg: true },
      { name: "Iced Tea",      price: 130, veg: true },
    ],
  },
  {
    id: "desserts", label: "Desserts", emoji: "🍮",
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&q=80",
    items: [
      { name: "Affogato",          price: 195, veg: true, tag: "Signature" },
      { name: "Chocolate Brownie", price: 175, veg: true, tag: "Popular" },
      { name: "Tiramisu Jar",      price: 225, veg: true, tag: "Must Try" },
      { name: "Cheesecake",        price: 215, veg: true },
    ],
  },
];

// ─── Reviews ──────────────────────────────────────────────────────────────────
export const REVIEWS = [
  { name: "Arjun Mehta",    stars: 5, text: "Great coffee and incredibly friendly staff. The cappuccino is perfectly balanced — creamy, smooth, and full of flavour. Will definitely be coming back!", date: "2 weeks ago",    avatar: "A" },
  { name: "Priya Sharma",   stars: 5, text: "Everything is good here — taste, ambiance, service, and seating. The tiramisu jar is an absolute must-try. Such a cozy corner of Shahpura!", date: "1 month ago",   avatar: "P" },
  { name: "Rohit Verma",    stars: 5, text: "Nice place, awesome taste in both food and beverages. The smoked chicken pizza is outstanding. Perfect hangout spot with the gang.", date: "3 weeks ago",  avatar: "R" },
  { name: "Sneha Agarwal",  stars: 4, text: "Loved the ambiance — warm lighting, comfortable chairs, soft music. The paneer tikka wrap was delicious. Slightly busy on weekends but worth the wait.", date: "5 days ago",    avatar: "S" },
  { name: "Vikram Singh",   stars: 5, text: "Hands down the best cafe in Shahpura. Mocha is exceptional and the staff truly cares about customer experience. Great addition to Bhopal's cafe scene.", date: "2 months ago", avatar: "V" },
  { name: "Ananya Joshi",   stars: 5, text: "The affogato is just divine — a perfect balance of hot espresso and cold ice cream. Charming interior, very Instagrammable, and great value for money.", date: "1 week ago",   avatar: "N" },
];

// ─── Gallery ──────────────────────────────────────────────────────────────────
export const GALLERY = [
  { src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80", label: "Coffee Craft",   cat: "coffee" },
  { src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80", label: "Latte Art",      cat: "coffee" },
  { src: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&q=80",   label: "Desserts",       cat: "food"   },
  { src: "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=800&q=80", label: "Pizza Night",    cat: "food"   },
  { src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80",   label: "Cafe Vibes",     cat: "vibe"   },
  { src: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=800&q=80", label: "Cozy Corner",   cat: "vibe"   },
  { src: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80", label: "Artisan Pizza", cat: "food"   },
  { src: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80", label: "Fresh Salads",  cat: "food"   },
];
