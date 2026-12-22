import { useMemo, useState } from "react";
import {
  Search, ShoppingBasket, MapPin, ChevronDown, ArrowRight,
  Clock3, ShieldCheck, Truck, Leaf, Plus, Minus, Menu, X,
  Heart, Star, Check
} from "lucide-react";
import "./App.css";

const categories = [
  { name: "Fruits", icon: "🍎", color: "peach" },
  { name: "Vegetables", icon: "🥦", color: "mint" },
  { name: "Dairy & Eggs", icon: "🥛", color: "lavender" },
  { name: "Bakery", icon: "🥐", color: "cream" },
  { name: "Snacks", icon: "🍿", color: "pink" },
  { name: "Beverages", icon: "🥤", color: "blue" },
  { name: "Staples", icon: "🌾", color: "yellow" },
  { name: "Personal Care", icon: "🧴", color: "lilac" }
];

const products = [
  { id: 1, name: "Fresh Red Apples", category: "Fruits", detail: "1 kg · Farm fresh", price: 149, oldPrice: 180, rating: 4.8, image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600&q=85", tag: "12% OFF" },
  { id: 2, name: "Organic Broccoli", category: "Vegetables", detail: "1 piece · Organic", price: 59, oldPrice: 75, rating: 4.7, image: "https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?w=600&q=85", tag: "BESTSELLER" },
  { id: 3, name: "Farm Fresh Milk", category: "Dairy & Eggs", detail: "1 litre · Full cream", price: 68, oldPrice: 72, rating: 4.9, image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&q=85", tag: "FRESH PICK" },
  { id: 4, name: "Whole Wheat Bread", category: "Bakery", detail: "400 g · Baked today", price: 45, oldPrice: 55, rating: 4.6, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=85", tag: "18% OFF" },
  { id: 5, name: "Sweet Strawberries", category: "Fruits", detail: "250 g · Juicy & sweet", price: 99, oldPrice: 120, rating: 4.8, image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600&q=85", tag: "SEASONAL" },
  { id: 6, name: "Farm Carrots", category: "Vegetables", detail: "500 g · Naturally fresh", price: 39, oldPrice: 49, rating: 4.5, image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=600&q=85", tag: "20% OFF" },
  { id: 7, name: "Free Range Eggs", category: "Dairy & Eggs", detail: "6 pieces · Protein rich", price: 72, oldPrice: 84, rating: 4.9, image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=600&q=85", tag: "FARM FRESH" },
  { id: 8, name: "Butter Croissants", category: "Bakery", detail: "Pack of 2 · Flaky & soft", price: 89, oldPrice: 110, rating: 4.7, image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=85", tag: "18% OFF" }
];

function App() {
  const [cart, setCart] = useState({});
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [notice, setNotice] = useState("");

  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = `${product.name} ${product.category}`.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  }), [activeCategory, search]);

  const cartCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  const cartTotal = products.reduce((sum, product) => sum + product.price * (cart[product.id] || 0), 0);

  const updateCart = (id, amount) => {
    setCart((current) => {
      const nextQuantity = (current[id] || 0) + amount;
      const next = { ...current };
      if (nextQuantity <= 0) delete next[id];
      else next[id] = nextQuantity;
      return next;
    });
  };

  const toggleFavorite = (id) => {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };

  const addToCart = (product) => {
    updateCart(product.id, 1);
    setNotice(`${product.name} added to your basket`);
    window.setTimeout(() => setNotice(""), 2200);
  };

  return (
    <div className="app-shell">
      <div className="announcement">
        <span>🌿 Freshness you can trust, delivered to your door.</span>
        <span className="announcement-right">Free delivery on orders above ₹499</span>
      </div>

      <header className="site-header">
        <div className="header-main container">
          <a className="brand" href="#" aria-label="FreshMart home">
            <span className="brand-mark"><Leaf size={23} strokeWidth={2.6} /></span>
            <span>fresh<span>mart</span><small>GOOD FOOD. GOOD MOOD.</small></span>
          </a>

          <div className="delivery-location">
            <MapPin size={18} />
            <div><small>Delivering to</small><strong>Warangal, Telangana <ChevronDown size={14} /></strong></div>
          </div>

          <label className="search-box">
            <Search size={19} />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search for fruits, vegetables, milk..." />
            <kbd>⌘ K</kbd>
          </label>

          <button className="basket-button" onClick={() => setNotice(cartCount ? `Your basket has ${cartCount} item(s) · Total ₹${cartTotal}` : "Your basket is empty. Add some fresh picks!")}>
            <span className="basket-icon"><ShoppingBasket size={21} /><b>{cartCount}</b></span>
            <span className="basket-copy"><small>Your basket</small><strong>₹{cartTotal}</strong></span>
          </button>
          <button className="mobile-menu-button" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu">
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </div>
        <nav className={`nav-bar ${mobileMenu ? "nav-open" : ""}`}>
          <div className="container nav-inner">
            <a className="nav-active" href="#home" onClick={() => setMobileMenu(false)}>Home</a>
            <a href="#categories" onClick={() => setMobileMenu(false)}>Shop by category</a>
            <a href="#products" onClick={() => setMobileMenu(false)}>Today's deals</a>
            <a href="#why-us" onClick={() => setMobileMenu(false)}>Why FreshMart?</a>
            <a href="#footer" onClick={() => setMobileMenu(false)}>Contact</a>
            <span className="nav-promo">✨ Fresh deals every day</span>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero container" id="home">
          <div className="hero-content">
            <div className="eyebrow"><span></span> YOUR EVERYDAY FRESH MARKET</div>
            <h1>Good food.<br /><em>Fresh</em> mood.</h1>
            <p>Handpicked goodness, everyday essentials, and farm-fresh favourites — all delivered right to your doorstep.</p>
            <div className="hero-actions">
              <a className="primary-button" href="#products">Shop groceries <ArrowRight size={18} /></a>
              <div className="delivery-note"><Clock3 size={17} /><span><strong>Fast delivery</strong><small>At your convenience</small></span></div>
            </div>
            <div className="hero-trust"><div className="avatar-stack"><span>👩🏻</span><span>👨🏽</span><span>👩🏾</span></div><div><strong>Loved by happy homes</strong><small>Fresh choices, happy customers</small></div><div className="hero-rating"><Star size={14} fill="currentColor" /> 4.9/5</div></div>
          </div>
          <div className="hero-visual">
            <div className="hero-circle"></div>
            <img className="hero-image" src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1100&q=90" alt="Fresh vegetables and groceries in a market basket" />
            <div className="floating-card fresh-card"><span>🥬</span><div><strong>100% Fresh</strong><small>Picked with care</small></div></div>
            <div className="floating-card offer-card"><strong>UP TO <b>30%</b></strong><small>OFF ON FRESH PICKS</small></div>
            <span className="hero-sparkle sparkle-one">✳</span><span className="hero-sparkle sparkle-two">✦</span>
          </div>
          <div className="hero-bottom-label">FRESHNESS, IN EVERY BITE <span>✳</span></div>
        </section>

        <section className="benefits-strip">
          <div className="container benefits-grid">
            <div className="benefit"><span><Truck size={21} /></span><div><strong>Quick delivery</strong><small>At your doorstep</small></div></div>
            <div className="benefit"><span><ShieldCheck size={21} /></span><div><strong>Quality guaranteed</strong><small>Only the best for you</small></div></div>
            <div className="benefit"><span><Leaf size={21} /></span><div><strong>Farm fresh</strong><small>Freshness you can taste</small></div></div>
            <div className="benefit"><span>♡</span><div><strong>Made with care</strong><small>For you and your family</small></div></div>
          </div>
        </section>

        <section className="section container" id="categories">
          <div className="section-heading">
            <div><span className="section-kicker">A LITTLE SOMETHING FOR EVERYONE</span><h2>Shop by <em>category</em></h2><p>All your daily essentials, in one happy place.</p></div>
            <a className="text-link" href="#products">Explore all <ArrowRight size={17} /></a>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <button key={category.name} className={`category-card ${activeCategory === category.name ? "category-selected" : ""}`} onClick={() => { setActiveCategory(category.name); document.getElementById("products").scrollIntoView({ behavior: "smooth" }); }}>
                <span className={`category-art ${category.color}`}>{category.icon}</span><strong>{category.name}</strong><small>Explore now <ArrowRight size={12} /></small>
              </button>
            ))}
          </div>
        </section>

        <section className="deal-banner container">
          <div className="deal-copy"><span className="deal-label">THE FRESH DEAL OF THE DAY</span><h2>A little more fresh.<br /><em>A little less spend.</em></h2><p>Save more on your everyday favourites. Good things are waiting!</p><a href="#products" className="deal-button">Grab the deals <ArrowRight size={17} /></a></div>
          <div className="deal-art"><span className="deal-sticker">FRESH<br />DEALS</span><img src="https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=800&q=85" alt="Fresh fruit bowl" /><span className="deal-leaf">✳</span></div>
          <div className="deal-side-note">GOOD FOOD, GREAT SAVINGS</div>
        </section>

        <section className="section products-section container" id="products">
          <div className="section-heading products-heading">
            <div><span className="section-kicker">FRESH FROM OUR SHELVES</span><h2>Popular <em>picks</em></h2><p>Customer favourites, picked fresh for you.</p></div>
            <div className="product-filters">
              {["All", "Fruits", "Vegetables", "Dairy & Eggs", "Bakery"].map((item) => <button key={item} className={activeCategory === item ? "filter-active" : ""} onClick={() => setActiveCategory(item)}>{item}</button>)}
            </div>
          </div>
          {search && <p className="search-result">Showing results for “{search}”</p>}
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image-wrap"><img src={product.image} alt={product.name} /><span className="product-tag">{product.tag}</span><button className={`favorite-button ${favorites.includes(product.id) ? "is-favorite" : ""}`} onClick={() => toggleFavorite(product.id)} aria-label="Add to favourites"><Heart size={17} fill={favorites.includes(product.id) ? "currentColor" : "none"} /></button></div>
                <div className="product-info"><div className="product-meta"><span>{product.category}</span><span className="rating"><Star size={12} fill="currentColor" /> {product.rating}</span></div><h3>{product.name}</h3><p>{product.detail}</p><div className="product-buy-row"><div><strong>₹{product.price}</strong><del>₹{product.oldPrice}</del></div>{cart[product.id] ? <div className="quantity-control"><button onClick={() => updateCart(product.id, -1)} aria-label="Decrease quantity"><Minus size={14} /></button><b>{cart[product.id]}</b><button onClick={() => updateCart(product.id, 1)} aria-label="Increase quantity"><Plus size={14} /></button></div> : <button className="add-button" onClick={() => addToCart(product)}><Plus size={15} /> Add</button>}</div></div>
              </article>
            ))}
          </div>
          {visibleProducts.length === 0 && <div className="empty-state"><span>🧺</span><h3>No products found</h3><p>Try another search or choose a different category.</p><button onClick={() => { setSearch(""); setActiveCategory("All"); }}>Show all products</button></div>}
          <div className="all-products"><button onClick={() => { setActiveCategory("All"); setSearch(""); }}>View all products <ArrowRight size={17} /></button></div>
        </section>

        <section className="why-section" id="why-us"><div className="container why-inner"><div className="why-intro"><span className="section-kicker">THE FRESHMART PROMISE</span><h2>Fresh is not<br />just a word.<br /><em>It's our way.</em></h2><p>We believe everyday food should be fresh, honest, and full of goodness. That's why we bring you quality you can count on.</p><a href="#products" className="text-link">Shop with confidence <ArrowRight size={17} /></a></div><div className="why-cards"><div className="why-card"><span>🌱</span><h3>Carefully sourced</h3><p>We partner with trusted growers and suppliers to bring you quality produce.</p></div><div className="why-card"><span>🧺</span><h3>Fresh every day</h3><p>Daily fresh picks mean better taste and better meals for your family.</p></div><div className="why-card"><span>💚</span><h3>Customer first</h3><p>Your happiness matters. We're here to make grocery shopping simple.</p></div><div className="why-card"><span>🚲</span><h3>At your doorstep</h3><p>Convenient delivery that saves you time for what matters most.</p></div></div></div></section>

        <section className="newsletter container"><div className="newsletter-icon">✉</div><div><span className="section-kicker">A FRESH NOTE FROM US</span><h2>Good things in your inbox.</h2><p>Get updates on fresh arrivals, seasonal picks, and special offers.</p></div><form onSubmit={(e) => { e.preventDefault(); setNotice("Thanks for subscribing to FreshMart!"); e.target.reset(); }}><input type="email" required placeholder="Enter your email address" aria-label="Email address" /><button type="submit">Subscribe <ArrowRight size={16} /></button></form></section>
      </main>

      <footer className="footer" id="footer"><div className="container footer-main"><div className="footer-brand"><a className="brand brand-light" href="#"><span className="brand-mark"><Leaf size={23} /></span><span>fresh<span>mart</span><small>GOOD FOOD. GOOD MOOD.</small></span></a><p>Making everyday grocery shopping a little fresher, easier, and happier.</p><div className="socials"><a href="#footer" aria-label="Instagram">ig</a><a href="#footer" aria-label="Facebook">f</a><a href="#footer" aria-label="Twitter">𝕏</a></div></div><div className="footer-column"><h4>Explore</h4><a href="#categories">Categories</a><a href="#products">Popular products</a><a href="#products">Today's deals</a><a href="#why-us">Our promise</a></div><div className="footer-column"><h4>Help & support</h4><a href="#footer">Contact us</a><a href="#footer">FAQs</a><a href="#footer">Delivery information</a><a href="#footer">Returns & refunds</a></div><div className="footer-contact"><h4>Get in touch</h4><p>Have a question? We'd love to hear from you.</p><a href="mailto:hello@freshmart.example">hello@freshmart.example</a><span>Warangal, Telangana, India</span></div></div><div className="container footer-bottom"><span>© 2026 FreshMart. All rights reserved.</span><span>Made fresh, with <b>♥</b></span></div></footer>
      {notice && <div className="toast"><span><Check size={16} /></span>{notice}<button onClick={() => setNotice("")} aria-label="Close notification"><X size={15} /></button></div>}
    </div>
  );
}

export default App;
