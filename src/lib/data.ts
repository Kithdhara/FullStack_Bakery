export type MenuCategory = 'pastries' | 'bread' | 'coffee' | 'brunch' | 'sweets'

export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: MenuCategory
  image: string
  tags?: string[]
  featured?: boolean
}

export interface Location {
  id: string
  name: string
  address: string
  city: string
  phone: string
  hours: { day: string; time: string }[]
  features: string[]
}

export interface GalleryItem {
  id: string
  src: string
  alt: string
  category: string
  span?: 'wide' | 'tall' | 'normal'
}

export const menuItems: MenuItem[] = [
  {
    id: 'butter-croissant',
    name: 'Butter Croissant',
    description: '72 layers of hand-laminated French dough, fermented overnight and baked until deep golden.',
    price: 4.5,
    category: 'pastries',
    image: '/images/hero-croissant.jpg',
    tags: ['Signature', 'V'],
    featured: true,
  },
  {
    id: 'pain-chocolat',
    name: 'Pain au Chocolat',
    description: 'The same laminated dough wrapped around two batons of Valrhona dark chocolate.',
    price: 5.25,
    category: 'pastries',
    image: '/images/menu-pain-chocolat.jpg',
    tags: ['Bestseller'],
    featured: true,
  },
  {
    id: 'cinnamon-roll',
    name: 'Cardamom Cinnamon Roll',
    description: 'Soft enriched dough swirled with Ceylon cinnamon, cardamom, and brown butter glaze.',
    price: 5.75,
    category: 'pastries',
    image: '/images/menu-cinnamon.jpg',
    tags: ['Limited'],
    featured: true,
  },
  {
    id: 'sourdough',
    name: 'Country Sourdough',
    description: '48-hour natural levain loaf with an open crumb and caramelized crust. Baked daily at 5am.',
    price: 9.0,
    category: 'bread',
    image: '/images/menu-sourdough.jpg',
    tags: ['Daily bake'],
    featured: true,
  },
  {
    id: 'baguette',
    name: 'Traditional Baguette',
    description: 'Four-ingredient classic: flour, water, salt, yeast. Crackling crust, tender interior.',
    price: 4.0,
    category: 'bread',
    image: '/images/gallery-baguette.jpg',
    tags: ['Classic'],
  },
  {
    id: 'espresso',
    name: 'House Espresso',
    description: 'Single-origin Ethiopian blend roasted in-house. Chocolate, citrus, and a lingering finish.',
    price: 3.5,
    category: 'coffee',
    image: '/images/menu-espresso.jpg',
    tags: ['House roast'],
    featured: true,
  },
  {
    id: 'latte',
    name: 'Flat White',
    description: 'Double ristretto stretched with velvety microfoam. Our baristas pull it by hand.',
    price: 5.0,
    category: 'coffee',
    image: '/images/coffee-latte.jpg',
    tags: ['Popular'],
    featured: true,
  },
  {
    id: 'matcha',
    name: 'Ceremonial Matcha Latte',
    description: 'Stone-ground Uji matcha whisked to order with oat or whole milk.',
    price: 6.25,
    category: 'coffee',
    image: '/images/menu-matcha.jpg',
    tags: ['GF option'],
  },
  {
    id: 'avocado-toast',
    name: 'Avocado Tartine',
    description: 'Sourdough toast, smashed avocado, chili oil, pickled shallots, soft herbs, lemon zest.',
    price: 12.5,
    category: 'brunch',
    image: '/images/menu-avocado.jpg',
    tags: ['Brunch', 'V'],
    featured: true,
  },
  {
    id: 'fruit-tart',
    name: 'Seasonal Fruit Tart',
    description: 'Vanilla bean pâtisserie cream in a buttery shell, finished with market fruit.',
    price: 7.5,
    category: 'sweets',
    image: '/images/menu-tart.jpg',
    tags: ['Seasonal'],
    featured: true,
  },
  {
    id: 'macaron-box',
    name: 'Macaron Box (6)',
    description: 'Assorted French macarons — pistachio, rose, chocolate, lemon, vanilla, and salted caramel.',
    price: 18.0,
    category: 'sweets',
    image: '/images/gallery-macarons.jpg',
    tags: ['Gift'],
  },
  {
    id: 'pour-over',
    name: 'Single-Origin Pour Over',
    description: 'Rotating microlot brewed on Kalita Wave. Ask your barista for today’s origin notes.',
    price: 5.5,
    category: 'coffee',
    image: '/images/barista.jpg',
    tags: ['Rotating'],
  },
]

export const coffeeDetails = [
  {
    name: 'Origin Story',
    title: 'Traceable beans, honest roast',
    body: 'We source directly from smallholder co-ops in Ethiopia, Colombia, and Guatemala. Every bag lists farm, elevation, and process — because great coffee has a place and a people behind it.',
    image: '/images/barista.jpg',
  },
  {
    name: 'Our Roast',
    title: 'Roasted in small batches',
    body: 'Light-to-medium profiles that preserve origin character. We roast twice weekly in 12kg drums so nothing sits stale on the shelf.',
    image: '/images/menu-espresso.jpg',
  },
  {
    name: 'In the Cup',
    title: 'Dialed in every morning',
    body: 'Our baristas taste and adjust extraction before doors open. If it isn’t sweet, balanced, and clean — it doesn’t leave the bar.',
    image: '/images/coffee-latte.jpg',
  },
]

export const locations: Location[] = [
  {
    id: 'soho',
    name: 'SoHo Flagship',
    address: '214 Spring Street',
    city: 'New York, NY 10012',
    phone: '(212) 555-0142',
    hours: [
      { day: 'Mon – Fri', time: '7:00 AM – 7:00 PM' },
      { day: 'Saturday', time: '8:00 AM – 8:00 PM' },
      { day: 'Sunday', time: '8:00 AM – 6:00 PM' },
    ],
    features: ['Full bakery', 'Espresso bar', 'Indoor seating', 'Wi-Fi'],
  },
  {
    id: 'williamsburg',
    name: 'Williamsburg',
    address: '87 N 6th Street',
    city: 'Brooklyn, NY 11249',
    phone: '(718) 555-0198',
    hours: [
      { day: 'Mon – Fri', time: '7:30 AM – 6:30 PM' },
      { day: 'Sat – Sun', time: '8:00 AM – 7:00 PM' },
    ],
    features: ['Bakery counter', 'Pour-over bar', 'Patio', 'Takeaway'],
  },
  {
    id: 'west-village',
    name: 'West Village',
    address: '42 Grove Street',
    city: 'New York, NY 10014',
    phone: '(212) 555-0177',
    hours: [
      { day: 'Daily', time: '7:00 AM – 6:00 PM' },
    ],
    features: ['Pastry-focused', 'Coffee to-go', 'Neighborhood bakery'],
  },
]

export const galleryItems: GalleryItem[] = [
  { id: 'g1', src: '/images/hero-croissant.jpg', alt: 'Golden butter croissant', category: 'Bakery', span: 'wide' },
  { id: 'g2', src: '/images/coffee-latte.jpg', alt: 'Latte art in ceramic cup', category: 'Coffee' },
  { id: 'g3', src: '/images/gallery-macarons.jpg', alt: 'Colorful French macarons', category: 'Sweets' },
  { id: 'g4', src: '/images/cafe-interior.jpg', alt: 'Warm café interior', category: 'Space', span: 'tall' },
  { id: 'g5', src: '/images/pastry-display.jpg', alt: 'Pastry display case', category: 'Bakery' },
  { id: 'g6', src: '/images/menu-tart.jpg', alt: 'Seasonal fruit tarts', category: 'Sweets' },
  { id: 'g7', src: '/images/gallery-baguette.jpg', alt: 'Fresh baguettes', category: 'Bread', span: 'wide' },
  { id: 'g8', src: '/images/barista.jpg', alt: 'Barista at work', category: 'Coffee' },
  { id: 'g9', src: '/images/gallery-dining.jpg', alt: 'Friends at the café', category: 'Moments' },
  { id: 'g10', src: '/images/menu-sourdough.jpg', alt: 'Artisan sourdough loaf', category: 'Bread' },
  { id: 'g11', src: '/images/menu-cinnamon.jpg', alt: 'Cardamom cinnamon roll', category: 'Bakery' },
  { id: 'g12', src: '/images/menu-avocado.jpg', alt: 'Avocado tartine brunch', category: 'Brunch' },
]

export const testimonials = [
  {
    id: 't1',
    quote: 'The croissant alone is worth the subway ride. Flaky, buttery, and still warm if you arrive before nine.',
    name: 'Maya Chen',
    role: 'Food editor, Eater NY',
  },
  {
    id: 't2',
    quote: 'Finally a café that takes both bread and coffee seriously. The flat white is textbook. The sourdough is transcendent.',
    name: 'James Okonkwo',
    role: 'Regular · SoHo',
  },
  {
    id: 't3',
    quote: 'We host our Saturday meetings here. The room feels calm, the pastries never disappoint, and the staff remember your order.',
    name: 'Priya Shah',
    role: 'Creative director',
  },
]

export const values = [
  {
    title: '72-hour fermentation',
    body: 'Time is our main ingredient. Slow dough develops flavor you cannot rush.',
  },
  {
    title: 'Laminated by hand',
    body: 'Every croissant is rolled, folded, and shaped by bakers — not machines.',
  },
  {
    title: 'Baked before dawn',
    body: 'Ovens fire at 4am so the first tray hits the case as we unlock the door.',
  },
  {
    title: 'No preservatives',
    body: 'What you taste is flour, butter, water, salt, and craft. Nothing shelf-stable.',
  },
]

export const categoryLabels: Record<MenuCategory | 'all', string> = {
  all: 'All',
  pastries: 'Pastries',
  bread: 'Bread',
  coffee: 'Coffee',
  brunch: 'Brunch',
  sweets: 'Sweets',
}

export function formatPrice(n: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n)
}
