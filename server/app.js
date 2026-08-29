const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const products = [
  {
    id: '001',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80'
    ],
    company: 'Carlton London',
    item_name: 'Rhodium-Plated CZ Floral Studs',
    category: 'Women',
    badge: 'Bestseller',
    description: 'Elegant statement earrings with a premium finish and timeless feminine appeal.',
    material: 'Brass with CZ stones',
    colors: ['Rose Gold', 'Silver'],
    sizes: ['One Size'],
    original_price: 1045,
    current_price: 606,
    discount_percentage: 42,
    return_period: 14,
    delivery_date: '10 Oct 2023',
    rating: { stars: 4.5, count: 1400 },
  },
  {
    id: '002',
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80'
    ],
    company: 'CUKOO',
    item_name: 'Women Padded Halter Neck Swimming Dress',
    category: 'Women',
    badge: 'Trending',
    description: 'A flattering swim dress with soft padding and smooth texture for effortless beach styling.',
    material: 'Nylon blend',
    colors: ['Coral', 'Navy', 'Black'],
    sizes: ['S', 'M', 'L', 'XL'],
    original_price: 2599,
    current_price: 1507,
    discount_percentage: 42,
    return_period: 14,
    delivery_date: '10 Oct 2023',
    rating: { stars: 4.3, count: 24 },
  },
  {
    id: '003',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80'
    ],
    company: 'NUEVOSDAMAS',
    item_name: 'Women Red & White Printed A-Line Knee-Length Skirts',
    category: 'Women',
    badge: 'Hot Deal',
    description: 'Bright, festive and flowy for daytime brunches, outings and travel-ready style.',
    material: 'Cotton blend',
    colors: ['Red', 'White'],
    sizes: ['XS', 'S', 'M', 'L'],
    original_price: 1599,
    current_price: 495,
    discount_percentage: 69,
    return_period: 14,
    delivery_date: '10 Oct 2023',
    rating: { stars: 4.1, count: 249 },
  },
  {
    id: '004',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80'
    ],
    company: 'ADIDAS',
    item_name: 'Indian Cricket ODI Jersey',
    category: 'Men',
    badge: 'Match Day',
    description: 'Classic sports jersey designed for comfort, movement and a polished athletic look.',
    material: 'Moisture-wicking fabric',
    colors: ['Blue', 'White'],
    sizes: ['S', 'M', 'L', 'XL'],
    original_price: 999,
    current_price: 999,
    discount_percentage: 0,
    return_period: 14,
    delivery_date: '10 Oct 2023',
    rating: { stars: 5.0, count: 10 },
  },
  {
    id: '005',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80'
    ],
    company: 'Roadster',
    item_name: 'Pure Cotton T-shirt',
    category: 'Men',
    badge: 'Value Pick',
    description: 'Soft everyday cotton tee that fits beautifully and layers well for any look.',
    material: '100% Cotton',
    colors: ['Black', 'White', 'Maroon'],
    sizes: ['S', 'M', 'L', 'XL'],
    original_price: 1399,
    current_price: 489,
    discount_percentage: 65,
    return_period: 14,
    delivery_date: '10 Oct 2023',
    rating: { stars: 4.2, count: 3500 },
  },
  {
    id: '006',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?auto=format&fit=crop&w=900&q=80'
    ],
    company: 'Nike',
    item_name: 'Men ReactX Running Shoes',
    category: 'Men',
    badge: 'Elite',
    description: 'Responsive cushioning and a sporty profile for daily runs and active routines.',
    material: 'Engineered knit',
    colors: ['Grey', 'Black'],
    sizes: ['7', '8', '9', '10', '11'],
    original_price: 14995,
    current_price: 14995,
    discount_percentage: 0,
    return_period: 14,
    delivery_date: '10 Oct 2023',
    rating: { stars: 0.0, count: 0 },
  },
  {
    id: '007',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80'
    ],
    company: 'The Indian Garage Co',
    item_name: 'Men Slim Fit Regular Shorts',
    category: 'Men',
    badge: 'Summer Ready',
    description: 'Comfortable and tailored shorts for casual weekends and travel days.',
    material: 'Cotton twill',
    colors: ['Olive', 'Blue', 'Black'],
    sizes: ['M', 'L', 'XL'],
    original_price: 1599,
    current_price: 639,
    discount_percentage: 60,
    return_period: 14,
    delivery_date: '10 Oct 2023',
    rating: { stars: 4.2, count: 388 },
  },
  {
    id: '008',
    image: 'https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80'
    ],
    company: 'Nivea',
    item_name: 'Men Fresh Deodrant 150ml',
    category: 'Beauty',
    badge: 'Daily Essential',
    description: 'A crisp, fresh fragrance that keeps you confident all day long.',
    material: 'Aqua-based fragrance',
    colors: ['Fresh Blue'],
    sizes: ['150 ml'],
    original_price: 285,
    current_price: 142,
    discount_percentage: 50,
    return_period: 14,
    delivery_date: '10 Oct 2023',
    rating: { stars: 4.2, count: 5200 },
  },
  {
    id: '009',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80'
    ],
    company: 'H&M Kids',
    item_name: 'Pastel Cotton Play Set',
    category: 'Kids',
    badge: 'New Arrival',
    description: 'Soft pastel co-ords built for comfort, movement and playful everyday adventures.',
    material: 'Cotton knit',
    colors: ['Mint', 'Pink', 'Sky Blue'],
    sizes: ['2Y', '3Y', '4Y', '5Y'],
    original_price: 1499,
    current_price: 799,
    discount_percentage: 47,
    return_period: 14,
    delivery_date: '12 Oct 2023',
    rating: { stars: 4.4, count: 910 },
  },
  {
    id: '010',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80'
    ],
    company: 'Biba',
    item_name: 'Women Printed Festive Kurta Set',
    category: 'Women',
    badge: 'Festive Edit',
    description: 'Graceful festive wear with rich prints and a comfortable premium finish.',
    material: 'Rayon and cotton',
    colors: ['Saffron', 'Ivory', 'Burgundy'],
    sizes: ['S', 'M', 'L', 'XL'],
    original_price: 3499,
    current_price: 2099,
    discount_percentage: 40,
    return_period: 14,
    delivery_date: '14 Oct 2023',
    rating: { stars: 4.6, count: 2200 },
  },
  {
    id: '011',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80'
    ],
    company: 'Zivame',
    item_name: 'Soft Cotton Lounge Set',
    category: 'Beauty',
    badge: 'Self Care',
    description: 'Lightweight lounge comfort made for slow mornings and easy weekend resets.',
    material: 'Cotton blend',
    colors: ['Cream', 'Dusty Pink'],
    sizes: ['S', 'M', 'L'],
    original_price: 1999,
    current_price: 1099,
    discount_percentage: 45,
    return_period: 14,
    delivery_date: '08 Oct 2023',
    rating: { stars: 4.3, count: 1820 },
  },
  {
    id: '012',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80'
    ],
    company: 'Mango',
    item_name: 'Classic Denim Jacket',
    category: 'Men',
    badge: 'Wardrobe Staple',
    description: 'Classic blue denim layering piece for comfortable city dressing and everyday wear.',
    material: 'Stretch denim',
    colors: ['Blue', 'Black'],
    sizes: ['S', 'M', 'L', 'XL'],
    original_price: 3999,
    current_price: 2399,
    discount_percentage: 40,
    return_period: 14,
    delivery_date: '09 Oct 2023',
    rating: { stars: 4.5, count: 570 },
  },
  {
    id: '013',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80'
    ],
    company: 'Maybelline',
    item_name: 'Soft Matte Lipstick Duo',
    category: 'Beauty',
    badge: 'Beauty Favorite',
    description: 'A richly pigmented lip duo for a smooth matte finish and all-day elegance.',
    material: 'Creamy matte formula',
    colors: ['Rose', 'Nude'],
    sizes: ['2 x 4.2 g'],
    original_price: 1499,
    current_price: 799,
    discount_percentage: 47,
    return_period: 14,
    delivery_date: '12 Oct 2023',
    rating: { stars: 4.7, count: 1180 },
  },
  {
    id: '014',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80'
    ],
    company: 'Peppy Kids',
    item_name: 'Printed Casual Hoodie Set',
    category: 'Kids',
    badge: 'Comfort First',
    description: 'A cozy and playful outfit perfect for school runs, weekends and easy layering.',
    material: 'Fleece-lined cotton',
    colors: ['Lavender', 'Blue'],
    sizes: ['4Y', '5Y', '6Y', '7Y'],
    original_price: 1999,
    current_price: 1199,
    discount_percentage: 40,
    return_period: 14,
    delivery_date: '15 Oct 2023',
    rating: { stars: 4.3, count: 650 },
  }
];

const categories = ['All', ...new Set(products.map((product) => product.category))];

const router = express.Router();

router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Myntra backend is running',
    timestamp: new Date().toISOString()
  });
});

router.get('/categories', (req, res) => {
  res.json(categories);
});

router.get('/products', (req, res) => {
  const { category, search } = req.query;
  let filteredProducts = [...products];

  if (category && category !== 'All') {
    filteredProducts = filteredProducts.filter(
      (product) => product.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (search) {
    const query = search.toLowerCase();
    filteredProducts = filteredProducts.filter(
      (product) =>
        product.company.toLowerCase().includes(query) ||
        product.item_name.toLowerCase().includes(query)
    );
  }

  res.json(filteredProducts);
});

router.get('/products/:id', (req, res) => {
  const product = products.find((item) => item.id === req.params.id);

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  return res.json(product);
});

router.post('/orders', (req, res) => {
  const { items, customerName, email } = req.body || {};

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'Order items are required.' });
  }

  if (!customerName || !email) {
    return res.status(400).json({ message: 'Customer details are required.' });
  }

  const orderTotal = items.reduce((sum, item) => sum + Number(item.current_price || 0), 0);

  return res.status(201).json({
    success: true,
    orderId: `MYN-${Date.now()}`,
    customerName,
    itemCount: items.length,
    total: orderTotal,
    message: 'Order placed successfully.'
  });
});

// Support both /api/* and root/splat route mounts for standalone server and Netlify functions
app.use('/api', router);
app.use('/.netlify/functions/api', router);
app.use('/', router);

module.exports = app;
