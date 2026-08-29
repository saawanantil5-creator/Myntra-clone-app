import { useEffect, useMemo, useState } from 'react';

const API_BASE = import.meta.env.VITE_API_URL || '/api';
const API_URL = `${API_BASE}/products`;
const ORDERS_URL = `${API_BASE}/orders`;

const categories = ['All', 'Women', 'Men', 'Kids', 'Beauty'];
const sortOptions = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to High', value: 'lowToHigh' },
  { label: 'Price: High to Low', value: 'highToLow' },
  { label: 'Rating', value: 'rating' },
];

function App() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState('');
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('myntra-cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('myntra-wishlist');
    return saved ? JSON.parse(saved) : [];
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [view, setView] = useState('home');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [orderMessage, setOrderMessage] = useState('');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error('Failed to load products');
        }
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message || 'Something went wrong');
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  useEffect(() => {
    localStorage.setItem('myntra-cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('myntra-wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (selectedProduct) {
      setSelectedImage(selectedProduct.gallery?.[0] || selectedProduct.image);
    }
  }, [selectedProduct]);

  const cartCount = cart.length;
  const wishlistItems = products.filter((product) => wishlist.includes(product.id));

  const filteredProducts = useMemo(() => {
    const searchText = searchQuery.trim().toLowerCase();

    const items = products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        product.category?.toLowerCase() === selectedCategory.toLowerCase();

      const matchesSearch =
        searchText.length === 0 ||
        [product.company, product.item_name].some((field) =>
          field.toLowerCase().includes(searchText)
        );

      return matchesCategory && matchesSearch;
    });

    switch (sortBy) {
      case 'lowToHigh':
        return [...items].sort((a, b) => a.current_price - b.current_price);
      case 'highToLow':
        return [...items].sort((a, b) => b.current_price - a.current_price);
      case 'rating':
        return [...items].sort((a, b) => b.rating.stars - a.rating.stars);
      default:
        return items;
    }
  }, [products, searchQuery, selectedCategory, sortBy]);

  const cartSummary = useMemo(() => {
    return cart.reduce(
      (summary, item) => {
        summary.total += Number(item.current_price || 0);
        summary.items += 1;
        return summary;
      },
      { total: 0, items: 0 }
    );
  }, [cart]);

  const addToCart = (product) => {
    setCart((previousCart) => [...previousCart, product]);
    setView('cart');
    setOrderMessage('');
  };

  const toggleWishlist = (productId) => {
    setWishlist((previousWishlist) => {
      if (previousWishlist.includes(productId)) {
        return previousWishlist.filter((id) => id !== productId);
      }

      return [...previousWishlist, productId];
    });
  };

  const removeFromCart = (productId) => {
    setCart((previousCart) => previousCart.filter((item) => item.id !== productId));
  };

  const openProduct = (product) => {
    setSelectedProduct(product);
    setView('detail');
  };

  const goHome = () => {
    setView('home');
    setOrderMessage('');
  };

  const goToCart = () => {
    setView('cart');
    setOrderMessage('');
  };

  const goToWishlist = () => {
    setView('wishlist');
  };

  const handlePlaceOrder = async () => {
    if (!customerName.trim() || !customerEmail.trim()) {
      setOrderMessage('Please enter your name and email to place the order.');
      return;
    }

    setIsPlacingOrder(true);
    setOrderMessage('');

    try {
      const response = await fetch(ORDERS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: customerName.trim(),
          email: customerEmail.trim(),
          items: cart,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to place order');
      }

      setOrderMessage(`Order placed successfully! Your order ID is ${result.orderId}.`);
      setCart([]);
      setCustomerName('');
      setCustomerEmail('');
    } catch (error) {
      setOrderMessage(error.message || 'Unable to place order. Try again.');
    } finally {
      setIsPlacingOrder(false);
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand-wrap" onClick={goHome} type="button">
          <div className="brand-mark">M</div>
          <span className="brand-name">Myntra</span>
        </button>

        <nav className="nav-links">
          {categories.filter((category) => category !== 'All').map((category) => (
            <button
              key={category}
              type="button"
              className="nav-pill"
              onClick={() => {
                setSelectedCategory(category);
                setView('home');
              }}
            >
              {category}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <button className="ghost-btn" type="button" onClick={goToWishlist}>
            Wishlist ({wishlist.length})
          </button>
          <button className="ghost-btn bag-btn" type="button" onClick={goToCart}>
            Bag ({cartCount})
          </button>
        </div>
      </header>

      <main className="main-content">
        {view === 'home' && (
          <>
            <section className="hero-section">
              <div className="hero-copy">
                <span className="eyebrow">New Season</span>
                <h1>Style made effortless.</h1>
                <p>
                  Discover trending fashion with premium essentials, fresh colors, and
                  everyday comfort for every moment.
                </p>
                <div className="hero-actions">
                  <button className="primary-btn" type="button" onClick={() => window.scrollTo({ top: 500, behavior: 'smooth' })}>
                    Shop now
                  </button>
                  <button className="secondary-btn" type="button" onClick={goToCart}>Explore deals</button>
                </div>
                <div className="stats-row">
                  <div>
                    <strong>1.2M+</strong>
                    <span>happy shoppers</span>
                  </div>
                  <div>
                    <strong>24/7</strong>
                    <span>style support</span>
                  </div>
                  <div>
                    <strong>Free</strong>
                    <span>shipping above ₹999</span>
                  </div>
                </div>
              </div>

              <div className="hero-visual">
                <div className="floating-badge top">Up to 70% Off</div>
                <div className="floating-badge bottom">Free delivery</div>
                <div className="feature-card">
                  <img
                    src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80"
                    alt="Featured fashion item"
                  />
                </div>
              </div>
            </section>

            <section className="filters-panel">
              <div className="search-box">
                <span>🔎</span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search products or brands"
                />
              </div>

              <div className="filter-row">
                <div className="chip-group">
                  {categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      className={`chip ${selectedCategory === category ? 'active' : ''}`}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                <select value={sortBy} onChange={(event) => setSortBy(event.target.value)} className="sort-select">
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </div>
            </section>

            <section className="products-section">
              <div className="section-heading">
                <div>
                  <span className="section-tag">Trending</span>
                  <h2>Fresh picks for you</h2>
                </div>
                <a href="#">View all</a>
              </div>

              {loading ? (
                <div className="status">Loading products...</div>
              ) : error ? (
                <div className="status error">{error}</div>
              ) : filteredProducts.length === 0 ? (
                <div className="status">No products match your search.</div>
              ) : (
                <div className="product-grid">
                  {filteredProducts.map((product) => {
                    const isWishlisted = wishlist.includes(product.id);

                    return (
                      <article className="product-card" key={product.id}>
                        <div className="image-wrap">
                          <img src={product.image} alt={product.item_name} />
                          {product.badge && <span className="mini-badge">{product.badge}</span>}
                          <button
                            type="button"
                            className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
                            onClick={() => toggleWishlist(product.id)}
                            aria-label="Toggle wishlist"
                          >
                            {isWishlisted ? '♥' : '♡'}
                          </button>
                        </div>
                        <div className="rating">{product.rating.stars} ★ | {product.rating.count}</div>
                        <h3>{product.company}</h3>
                        <p>{product.item_name}</p>
                        <p className="product-description">{product.description}</p>
                        <div className="price-row">
                          <span className="current-price">₹{product.current_price}</span>
                          <span className="old-price">₹{product.original_price}</span>
                          <span className="discount">({product.discount_percentage}% OFF)</span>
                        </div>
                        <div className="product-actions">
                          <button className="secondary-btn small-btn" type="button" onClick={() => openProduct(product)}>
                            View details
                          </button>
                          <button className="add-btn small-btn" type="button" onClick={() => addToCart(product)}>
                            Add to Bag
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          </>
        )}

        {view === 'wishlist' && (
          <section className="wishlist-page">
            <div className="cart-header-row">
              <h2>Your Wishlist</h2>
              <button className="secondary-btn" type="button" onClick={goHome}>Back to shop</button>
            </div>

            {wishlistItems.length === 0 ? (
              <div className="empty-cart">
                <h3>No saved items yet.</h3>
                <p>Tap the heart icon on any product to save it here.</p>
                <button className="primary-btn" type="button" onClick={goHome}>Start shopping</button>
              </div>
            ) : (
              <div className="product-grid">
                {wishlistItems.map((product) => (
                  <article className="product-card" key={product.id}>
                    <div className="image-wrap">
                      <img src={product.image} alt={product.item_name} />
                      <button
                        type="button"
                        className="wishlist-btn active"
                        onClick={() => toggleWishlist(product.id)}
                        aria-label="Remove from wishlist"
                      >
                        ♥
                      </button>
                    </div>
                    <div className="rating">{product.rating.stars} ★ | {product.rating.count}</div>
                    <h3>{product.company}</h3>
                    <p>{product.item_name}</p>
                    <p className="product-description">{product.description}</p>
                    <div className="price-row">
                      <span className="current-price">₹{product.current_price}</span>
                      <span className="old-price">₹{product.original_price}</span>
                    </div>
                    <div className="product-actions">
                      <button className="secondary-btn small-btn" type="button" onClick={() => openProduct(product)}>
                        View details
                      </button>
                      <button className="add-btn small-btn" type="button" onClick={() => addToCart(product)}>
                        Add to Bag
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {view === 'detail' && selectedProduct && (
          <section className="detail-page">
            <button className="back-btn" type="button" onClick={goHome}>← Back to home</button>
            <div className="detail-layout">
              <div className="detail-gallery-panel">
                <div className="detail-main-image-wrap">
                  <img src={selectedImage} alt={selectedProduct.item_name} />
                </div>
                <div className="gallery-strip">
                  {(selectedProduct.gallery || [selectedProduct.image]).map((image, index) => (
                    <button
                      key={`${image}-${index}`}
                      type="button"
                      className={`gallery-thumb ${selectedImage === image ? 'active' : ''}`}
                      onClick={() => setSelectedImage(image)}
                    >
                      <img src={image} alt={`${selectedProduct.item_name} preview ${index + 1}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="detail-content">
                <span className="section-tag">Premium pick</span>
                <h2>{selectedProduct.company}</h2>
                <p className="detail-name">{selectedProduct.item_name}</p>
                {selectedProduct.badge && <span className="detail-badge">{selectedProduct.badge}</span>}

                <div className="detail-rating">{selectedProduct.rating.stars} ★ | {selectedProduct.rating.count} ratings</div>

                <div className="detail-price-row">
                  <span className="current-price">₹{selectedProduct.current_price}</span>
                  <span className="old-price">₹{selectedProduct.original_price}</span>
                  <span className="discount">({selectedProduct.discount_percentage}% OFF)</span>
                </div>

                <p className="detail-description">{selectedProduct.description}</p>

                <div className="detail-meta">
                  <div>
                    <strong>{selectedProduct.return_period} days</strong>
                    <span>return available</span>
                  </div>
                  <div>
                    <strong>{selectedProduct.delivery_date}</strong>
                    <span>delivery by</span>
                  </div>
                </div>

                <div className="feature-list">
                  <h3>Product details</h3>
                  <ul>
                    <li><strong>Material:</strong> {selectedProduct.material}</li>
                    <li><strong>Colors:</strong> {selectedProduct.colors?.join(', ')}</li>
                    <li><strong>Sizes:</strong> {selectedProduct.sizes?.join(', ')}</li>
                  </ul>
                </div>

                <div className="detail-actions">
                  <button className="add-btn" type="button" onClick={() => addToCart(selectedProduct)}>
                    Add to Bag
                  </button>
                  <button className="secondary-btn" type="button" onClick={goToCart}>
                    Go to Cart
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {view === 'cart' && (
          <section className="cart-page">
            <div className="cart-header-row">
              <h2>Your Bag</h2>
              <button className="secondary-btn" type="button" onClick={goHome}>Continue shopping</button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <h3>Your cart is empty.</h3>
                <p>Add a few premium picks to get started.</p>
                <button className="primary-btn" type="button" onClick={goHome}>Shop now</button>
              </div>
            ) : (
              <div className="cart-layout">
                <div className="cart-items">
                  {cart.map((item, index) => (
                    <div className="cart-item" key={`${item.id}-${index}`}>
                      <img src={item.image} alt={item.item_name} />
                      <div className="cart-item-info">
                        <h3>{item.company}</h3>
                        <p>{item.item_name}</p>
                        <div className="cart-price-row">
                          <span className="current-price">₹{item.current_price}</span>
                          <span className="old-price">₹{item.original_price}</span>
                        </div>
                        <div className="cart-meta">{item.return_period} days return available</div>
                      </div>
                      <button className="remove-btn" type="button" onClick={() => removeFromCart(item.id)}>
                        Remove
                      </button>
                    </div>
                  ))}
                </div>

                <aside className="summary-box">
                  <h3>Price details</h3>
                  <div className="summary-row">
                    <span>Items</span>
                    <strong>{cartSummary.items}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Subtotal</span>
                    <strong>₹{cartSummary.total}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Shipping</span>
                    <strong>Free</strong>
                  </div>
                  <div className="summary-total">
                    <span>Total</span>
                    <strong>₹{cartSummary.total}</strong>
                  </div>

                  <div className="checkout-form">
                    <input
                      type="text"
                      placeholder="Full name"
                      value={customerName}
                      onChange={(event) => setCustomerName(event.target.value)}
                    />
                    <input
                      type="email"
                      placeholder="Email address"
                      value={customerEmail}
                      onChange={(event) => setCustomerEmail(event.target.value)}
                    />
                  </div>

                  {orderMessage && <div className="order-message">{orderMessage}</div>}

                  <button className="primary-btn full-width" type="button" onClick={handlePlaceOrder} disabled={isPlacingOrder}>
                    {isPlacingOrder ? 'Placing order...' : 'Place order'}
                  </button>
                </aside>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
