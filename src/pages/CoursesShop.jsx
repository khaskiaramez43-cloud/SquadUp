import { GraduationCap, ShoppingBag } from "lucide-react";
import books from "../assets/market/books.jpg";
import image1 from "../assets/market/football.jpg";
import image2 from "../assets/market/web.jpg";
import image3 from "../assets/market/art.jpg";
import image4 from "../assets/market/fitness.jpg";
import image5 from "../assets/market/fallback-5.svg";
import image6 from "../assets/market/fallback-6.svg";
import image7 from "../assets/market/fallback-7.svg";
import image8 from "../assets/market/fallback-8.svg";
import image101 from "../assets/market/fallback-101.svg";
import image102 from "../assets/market/fallback-102.svg";
import image103 from "../assets/market/fallback-103.svg";
import image104 from "../assets/market/fallback-104.svg";
import image105 from "../assets/market/fallback-105.svg";
import image106 from "../assets/market/fallback-106.svg";
import image107 from "../assets/market/fallback-107.svg";
import image108 from "../assets/market/fallback-108.svg";
import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import "../styles/CoursesShop.css";

const courseData = [
  { id: 1, title: "Football Fundamentals", category: "Sports", level: "Beginner", duration: "4 Weeks", rating: 4.8, reviews: 256, enrolled: 38, description: "Build confidence, sharpen your technique, and play as a team.", image: image1 },
  { id: 2, title: "Web Development Basics", category: "Technology", level: "Beginner", duration: "6 Weeks", rating: 4.9, reviews: 412, enrolled: 96, description: "Create your first responsive websites from scratch.", image: image2 },
  { id: 3, title: "Sketching Architecture", category: "Art & Design", level: "Intermediate", duration: "4 Weeks", rating: 4.7, reviews: 188, enrolled: 27, description: "Learn to draw buildings, spaces, and city scenes.", image: image3 },
  { id: 4, title: "Strength & Conditioning", category: "Health & Fitness", level: "All Levels", duration: "8 Weeks", rating: 4.8, reviews: 301, enrolled: 74, description: "Build strength and create a healthy training routine.", image: image4 },
  { id: 5, title: "Trail Hiking Essentials", category: "Life Skills", level: "Beginner", duration: "3 Weeks", rating: 4.6, reviews: 143, enrolled: 52, description: "Prepare for safer, smarter outdoor adventures.", image: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=85", fallback: image5 },
  { id: 6, title: "Creative Photography", category: "Art & Design", level: "Intermediate", duration: "5 Weeks", rating: 4.9, reviews: 219, enrolled: 61, description: "Tell stronger stories through your camera lens.", image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=900&q=85", fallback: image6 },
  { id: 7, title: "Everyday Nutrition", category: "Health & Fitness", level: "All Levels", duration: "2 Weeks", rating: 4.7, reviews: 176, enrolled: 43, description: "Understand the basics of balanced everyday meals.", image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=85", fallback: image7 },
  { id: 8, title: "Personal Finance 101", category: "Academics", level: "Beginner", duration: "4 Weeks", rating: 4.8, reviews: 205, enrolled: 88, description: "Make a simple plan for saving and budgeting.", image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=85", fallback: image8 },
];

const productData = [
  { id: 101, name: "Hiking Boots", category: "Outdoor & Hiking", rating: 4.8, reviews: 324, price: 89.99, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85", fallback: image101 },
  { id: 102, name: "Football (Size 5)", category: "Sports & Fitness", rating: 4.7, reviews: 198, price: 24.99, image: "https://images.unsplash.com/photo-1614632537423-1e6c2e7e0b5c?auto=format&fit=crop&w=700&q=85", fallback: image102 },
  { id: 103, name: "Camping Tent (3P)", category: "Camping", rating: 4.9, reviews: 412, price: 129.99, image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=700&q=85", fallback: image103 },
  { id: 104, name: "Hiking Backpack (40L)", category: "Outdoor & Hiking", rating: 4.8, reviews: 267, price: 74.99, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85", fallback: image104 },
  { id: 105, name: "Trekking Poles (Pair)", category: "Outdoor & Hiking", rating: 4.6, reviews: 143, price: 39.99, image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=700&q=85", fallback: image105 },
  { id: 106, name: "Cycling Helmet", category: "Cycling", rating: 4.7, reviews: 201, price: 49.99, image: "https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=700&q=85", fallback: image106 },
  { id: 107, name: "Water Bottle (1L)", category: "Accessories", rating: 4.8, reviews: 379, price: 19.99, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=700&q=85", fallback: image107 },
  { id: 108, name: "Yoga Mat", category: "Sports & Fitness", rating: 4.6, reviews: 158, price: 29.99, image: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?auto=format&fit=crop&w=700&q=85", fallback: image108 },
];

const courseCategories = ["All", "Sports", "Technology", "Art & Design", "Academics", "Health & Fitness", "Life Skills"];
const shopCategories = ["All Items", "Outdoor & Hiking", "Sports & Fitness", "Camping", "Cycling", "Team Sports", "Accessories"];

function Icon({ children }) { return <span className="icon" aria-hidden="true">{children}</span>; }
function money(value) { return `$${value.toFixed(2)}`; }

function PageIntro({ eyebrow, title, description, icon }) {
  const isCourse = icon === "✦";
  const HeroIcon = isCourse ? GraduationCap : ShoppingBag;
  return <section className="page-intro"><div className="intro-icon"><HeroIcon size={42} strokeWidth={1.6} /></div><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div><div className="intro-decoration" aria-hidden="true">{isCourse ? <img src={books} alt="" /> : <ShoppingBag size={100} strokeWidth={1.2} />}</div></section>;
}

function CoursePage() {
  const { t: translate, i18n } = useTranslation();
  const t = (key) => translate(`market_${key}`, { keySeparator: false, defaultValue: key });
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All Levels");
  const [sort, setSort] = useState("Popular");
  const [favorites, setFavorites] = useState([]);
  const [enrolled, setEnrolled] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);

  const filtered = useMemo(() => {
    let result = courseData.filter(c =>
      (category === "All" || c.category === category) &&
      (level === "All Levels" || c.level === level) &&
      `${c.title} ${c.description} ${c.category} ${t(c.title)} ${t(c.description)} ${t(c.category)}`.toLowerCase().includes(query.toLowerCase()) &&
      (!showFavorites || favorites.includes(c.id))
    );
    if (sort === "Top rated") result = [...result].sort((a, b) => b.rating - a.rating);
    if (sort === "Most popular") result = [...result].sort((a, b) => b.enrolled - a.enrolled);
    return result;
  }, [query, category, level, sort, favorites, showFavorites, i18n.language]);

  const toggleFavorite = id => setFavorites(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]);

  return (
    <>
      <PageIntro eyebrow={t("FIND YOUR NEXT THING")} title={t("Learn something together.")} description={t("Explore skills, meet your people, and turn your interests into something bigger.")} icon="✦" />
      <section className="filter-panel">
        <label className="search-box"><Icon>⌕</Icon><input value={query} onChange={e => setQuery(e.target.value)} placeholder={t("Search courses, skills, or interests...")} /></label>
        <select aria-label={t("Filter by level")} value={level} onChange={e => setLevel(e.target.value)}><option value="All Levels">{t("All Levels")}</option><option value="Beginner">{t("Beginner")}</option><option value="Intermediate">{t("Intermediate")}</option></select>
        <select aria-label={t("Sort courses")} value={sort} onChange={e => setSort(e.target.value)}><option value="Popular">{t("Popular")}</option><option value="Most popular">{t("Most popular")}</option><option value="Top rated">{t("Top rated")}</option></select>
        <button className={showFavorites ? "outline-button selected" : "outline-button"} onClick={() => setShowFavorites(!showFavorites)}>♡ {t("Saved")} ({favorites.length})</button>
      </section>
      <div className="category-row">
        {courseCategories.map((item, i) => <button key={t(item)} className={category === item ? "category-chip selected" : "category-chip"} onClick={() => setCategory(item)}>{["✧","⚽","⌘","◈","▤","♡","✳"][i]} <span>{t(item)}</span></button>)}
      </div>
      <div className="section-heading"><div><span className="section-kicker">{t("A GOOD PLACE TO START")}</span><h2>{showFavorites ? t("Your saved courses") : t("Popular right now")} <span className="result-count">{filtered.length}</span></h2></div><span className="muted">{filtered.length} {t("courses to explore")}</span></div>
      <div className="course-grid">
        {filtered.map(course => <article className="course-card" key={course.id}>
          <div className="course-image" style={{ backgroundImage: `url("${course.image}")${course.fallback ? `, url("${course.fallback}")` : ""}` }}>
            <span className="image-tag">{t(course.category)}</span>
            <button className={favorites.includes(course.id) ? "favorite active" : "favorite"} onClick={() => toggleFavorite(course.id)} aria-label={t("Save course")}>{favorites.includes(course.id) ? "♥" : "♡"}</button>
          </div>
          <div className="card-body"><div className="card-meta"><span>★ {course.rating} <small>({course.reviews})</small></span><span>{t(course.level)}</span><span>{course.duration.split(" ")[0]} {t("Weeks")}</span></div>
            <h3>{t(course.title)}</h3><p>{t(course.description)}</p>
            <div className="card-footer"><span className="people"><span className="mini-avatars">●●●</span> +{course.enrolled} {t("learning")}</span>
              <button className={enrolled.includes(course.id) ? "primary-button enrolled" : "primary-button"} onClick={() => setEnrolled(old => old.includes(course.id) ? old : [...old, course.id])}>{enrolled.includes(course.id) ? t("Joined ✓") : t("Join course →")}</button>
            </div>
          </div>
        </article>)}
      </div>
      {filtered.length === 0 && <div className="empty-state"><span>✧</span><h3>{t("No courses found")}</h3><p>{t("Try another search or choose a different category.")}</p><button className="text-button" onClick={() => {setQuery("");setCategory("All");setLevel("All Levels");setShowFavorites(false);}}>{t("Clear filters")}</button></div>}
    </>
  );
}

function ShopPage() {
  const { t: translate, i18n } = useTranslation();
  const t = (key) => translate(`market_${key}`, { keySeparator: false, defaultValue: key });
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All Items");
  const [sort, setSort] = useState("Popular");
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const filtered = useMemo(() => {
    let result = productData.filter(p => (category === "All Items" || p.category === category) && `${p.name} ${p.category} ${t(p.name)} ${t(p.category)}`.toLowerCase().includes(query.toLowerCase()));
    if (sort === "Price: low to high") result = [...result].sort((a,b) => a.price-b.price);
    if (sort === "Top rated") result = [...result].sort((a,b) => b.rating-a.rating);
    return result;
  }, [query, category, sort, i18n.language]);

  const addToCart = id => setCart(old => old.some(item => item.id === id) ? old.map(item => item.id === id ? {...item, qty: item.qty + 1} : item) : [...old, {id, qty: 1}]);
  const changeQty = (id, amount) => setCart(old => old.map(item => item.id === id ? {...item, qty: item.qty + amount} : item).filter(item => item.qty > 0));
  const removeFromCart = id => setCart(old => old.filter(item => item.id !== id));
  const cartItems = cart.map(item => ({...item, product: productData.find(p => p.id === item.id)})).filter(item => item.product);
  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const shipping = subtotal === 0 || subtotal >= 75 ? 0 : 4.99;
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <>
      <PageIntro eyebrow={t("THE SQUADUP MARKET")} title={t("Gear up for what you love.")} description={t("Thoughtful essentials for your next practice, project, or outdoor adventure.")} icon="⌑" />
      <div className="shop-layout">
        <aside className="shop-sidebar">
          <div className="sidebar-title"><span>▤</span><h3>{t("Categories")}</h3></div>
          {shopCategories.map((item, i) => <button key={t(item)} className={category === item ? "side-category active" : "side-category"} onClick={() => setCategory(item)}><span>{["✧","⌁","⚽","△","⌁","♧","◇"][i]}</span>{t(item)}</button>)}
          <div className="sidebar-note"><span>✦</span><strong>{t("Good gear, good times.")}</strong><p>{t("Find the little things that make your next adventure better.")}</p></div>
        </aside>
        <section className="shop-main">
          <div className="shop-toolbar">
            <label className="search-box"><Icon>⌕</Icon><input value={query} onChange={e => setQuery(e.target.value)} placeholder={t("Search the shop...")} /></label>
            <select value={sort} onChange={e => setSort(e.target.value)} aria-label={t("Sort products")}><option value="Popular">{t("Popular")}</option><option value="Price: low to high">{t("Price: low to high")}</option><option value="Top rated">{t("Top rated")}</option></select>
            <button className="cart-mobile-button" onClick={() => setShowCart(!showCart)}>{t("Cart")} ({count})</button>
          </div>
          <div className="shop-section-title"><div><span className="section-kicker">{t("MADE FOR YOUR INTERESTS")}</span><h2>Shop essentials <span className="result-count">{filtered.length}</span></h2></div><span className="muted">{t("Free shipping over $75")}</span></div>
          <div className="product-grid">
            {filtered.map(product => <article className="product-card" key={product.id}>
              <div className="product-image" style={{backgroundImage: `url("${product.image}")${product.fallback ? `, url("${product.fallback}")` : ""}`}}>
                <button className={favorites.includes(product.id) ? "favorite active" : "favorite"} onClick={() => setFavorites(old => old.includes(product.id) ? old.filter(x => x !== product.id) : [...old, product.id])} aria-label={t("Save product")}>{favorites.includes(product.id) ? "♥" : "♡"}</button>
              </div>
              <div className="product-info"><span className="product-category">{t(product.category)}</span><h3>{t(product.name)}</h3><div className="rating">★ {product.rating} <small>({product.reviews})</small></div><div className="product-buy"><strong>{money(product.price)}</strong><button className="add-button" onClick={() => addToCart(product.id)}>{t("＋ Add")}</button></div></div>
            </article>)}
          </div>
          {filtered.length === 0 && <div className="empty-state"><span>✧</span><h3>{t("Nothing here yet")}</h3><p>{t("Try a different search or category.")}</p></div>}
        </section>
        <aside className={showCart ? "cart-panel show" : "cart-panel"}>
          <div className="cart-heading"><div><span>♧</span><h3>{t("Your cart")}</h3><em>{count}</em></div><button className="close-cart" onClick={() => setShowCart(false)}>×</button></div>
          <div className="cart-items">
            {cartItems.length ? cartItems.map(item => <div className="cart-item" key={item.id}>
              <div className="cart-thumb" style={{backgroundImage: `url("${item.product.image}")${item.product.fallback ? `, url("${item.product.fallback}")` : ""}`}} />
              <div className="cart-item-info"><strong>{t(item.product.name)}</strong><b>{money(item.product.price)}</b><div className="quantity"><button onClick={() => changeQty(item.id, -1)} aria-label={t("Decrease quantity")}>−</button><span>{item.qty}</span><button onClick={() => changeQty(item.id, 1)} aria-label={t("Increase quantity")}>＋</button></div></div>
              <button className="remove-item" onClick={() => removeFromCart(item.id)} aria-label={t("Remove item")}>×</button>
            </div>) : <div className="cart-empty">{t("Your cart is waiting for something good.")}</div>}
          </div>
          <div className="cart-summary"><div><span>{t("Subtotal")}</span><strong>{money(subtotal)}</strong></div><div><span>{t("Shipping")}</span><strong>{shipping === 0 ? t("Free") : money(shipping)}</strong></div><div className="cart-total"><span>{t("Total")}</span><strong>{money(subtotal + shipping)}</strong></div><button className="checkout-button" disabled={!cartItems.length} onClick={() => alert(t("Checkout demo — connect your payment flow here."))}>{t("Continue to checkout")} <span>→</span></button><p>{t("Secure checkout · Easy returns")}</p></div>
        </aside>
      </div>
    </>
  );
}


export function Courses() { return <div className="market-shell"><main className="page-container"><CoursePage /></main></div>; }
export function Shop() { return <div className="market-shell"><main className="page-container"><ShopPage /></main></div>; }
