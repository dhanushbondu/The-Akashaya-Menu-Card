import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { menuSections } from "./menu";
import "./style.css";

const STORAGE_KEY = "akshaya-menu-v1";
const isAdmin = window.location.pathname.replace(/\/+$/, "") === "/admin";

function readMenu() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : menuSections;
  } catch (error) {
    console.error("Could not load the saved menu:", error);
    return menuSections;
  }
}

function formatPrice(prices) {
  return prices.length ? prices.map((price) => `₹${price}`).join(" / ") : "Ask the Price";
}

function Header({ admin }) {
  return (
    <header className="topbar">
      <a className="brand" href="/" aria-label="The Akshaya home">
        <span className="brand-mark">A</span>
        <span><strong>THE AKSHAYA</strong><small>TAJA TAJA TANDOOR SE</small></span>
      </a>
      {/* <a className="nav-link" href={admin ? "/" : "/admin"}> */}
        {/* {admin ? "View menu" : "Menu manager"} */}
      {/* </a>  */}
    </header>
  );
}

function Price({ prices }) {
  return <span className="price">{formatPrice(prices)}</span>;
}

function MenuPage({ sections }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("All");
  const categories = sections.map((section) => section.category);
  const dishCount = sections.reduce((total, section) => total + section.items.length, 0);
  const filtered = useMemo(() => sections
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => item.name.toLowerCase().includes(query.trim().toLowerCase())),
    }))
    .filter((section) => (active === "All" || section.category === active) && section.items.length), [sections, query, active]);

  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-mark" /> GOOD FOOD, GOOD MOOD</div>
            <h1>Gather around<br />something <em>delicious.</em></h1>
            <p>From the tandoor to the handi, find a new favourite at The Akshaya.</p>
            <a className="hero-cta" href="#menu">Explore the menu <span aria-hidden="true">↓</span></a>
            <div className="hero-note"><span className="note-star">✳</span> Made for sharing, remembered for the flavour</div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-glow" />
            <div className="plate">
              <div className="plate-rim">
                <div className="plate-food">
                  <span className="food-leaf leaf-one" />
                  <span className="food-leaf leaf-two" />
                  <span className="food-pepper pepper-one" />
                  <span className="food-pepper pepper-two" />
                  <span className="food-spice spice-one" />
                  <span className="food-spice spice-two" />
                  <span className="food-spice spice-three" />
                </div>
              </div>
            </div>
            <div className="art-label"><span>THE AKSHAYA</span><small>EST. WITH LOVE</small></div>
            <span className="art-spark spark-one">✳</span>
            <span className="art-spark spark-two">✦</span>
          </div>
          <div className="hero-stats">
            <div><strong>{categories.length}</strong><span>menu chapters</span></div>
            <span className="stats-divider" />
            <div><strong>{dishCount}</strong><span>ways to savour</span></div>
            <span className="stats-divider" />
            <div><strong>Fresh</strong><span>from our kitchen</span></div>
          </div>
        </section>
        <section className="menu-area" id="menu">
          <div className="menu-tools">
            <div className="menu-heading"><span className="eyebrow">A LITTLE SOMETHING FOR EVERYONE</span><h2>Find your <em>favourite.</em></h2><p>Take your time. There’s a lot to love.</p></div>
            <label className="search-box">
              <span aria-hidden="true">⌕</span>
              <input aria-label="Search menu" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search dishes..." />
              {query && <button className="clear-search" type="button" onClick={() => setQuery("")} aria-label="Clear search">×</button>}
            </label>
          </div>
          <div className="filters" aria-label="Menu sections">
            {["All", ...categories].map((category) => (
              <button key={category} className={active === category ? "filter active" : "filter"} onClick={() => setActive(category)}>
                {category}
              </button>
            ))}
          </div>
          <div className="results-note"><span className="results-dot" /> Showing {filtered.reduce((total, section) => total + section.items.length, 0)} dishes <span>·</span> made for good company</div>
          <div className="menu-grid">
            {filtered.map((section) => (
              <section className="menu-card" key={section.category}>
                <div className="menu-card-heading"><h3>{section.category}</h3><span>{section.items.length} dishes</span></div>
                <ul>
                  {section.items.map((item) => (
                    <li key={item.id}><span className="dish-name">{item.name}</span><span className="dish-leader" /><Price prices={item.prices} /></li>
                  ))}
                </ul>
              </section>
            ))}
            {!filtered.length && <div className="empty-state"><span>✳</span><h3>No dishes found just yet</h3><p>Try another search or choose a different menu chapter.</p><button type="button" onClick={() => { setQuery(""); setActive("All"); }}>Show the full menu</button></div>}
          </div>
        </section>
        <footer><span className="footer-mark">A</span><span>THE AKSHAYA</span><i>GOOD FOOD, GOOD MOOD</i><small>Made with warmth. Served with love.</small></footer>
      </main>
    </>
  );
}

function AdminPage({ sections, setSections }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState(sections[0]?.category ?? "");
  const [priceInput, setPriceInput] = useState("");
  const [message, setMessage] = useState("");

  function updatePrice(sectionIndex, itemIndex, priceIndex, amount) {
    setSections((current) => current.map((section, si) => si !== sectionIndex ? section : ({
      ...section,
      items: section.items.map((item, ii) => ii !== itemIndex ? item : ({
        ...item,
        prices: item.prices.map((price, pi) => pi !== priceIndex ? price : Math.max(0, price + amount)),
      })),
    })));
  }

  function setFirstPrice(sectionIndex, itemIndex) {
    const entered = window.prompt("Enter the price in rupees:");
    if (entered === null || entered.trim() === "") return;
    const price = Number(entered);
    if (!Number.isInteger(price) || price < 0) {
      setMessage("Enter a valid whole-number price.");
      return;
    }
    setSections((current) => current.map((section, si) => si !== sectionIndex ? section : ({
      ...section,
      items: section.items.map((item, ii) => ii !== itemIndex ? item : ({ ...item, prices: [price] })),
    })));
    setMessage("Price updated.");
  }

  function removeItem(sectionIndex, itemIndex) {
    const item = sections[sectionIndex].items[itemIndex];
    if (!window.confirm(`Remove "${item.name}" from the menu?`)) return;
    setSections((current) => current.map((section, si) => si !== sectionIndex ? section : ({
      ...section,
      items: section.items.filter((_, ii) => ii !== itemIndex),
    })));
    setMessage(`${item.name} removed.`);
  }

  function addItem(event) {
    event.preventDefault();
    const cleanedName = name.trim();
    const price = priceInput.trim() === "" ? [] : priceInput.split(/[,/]/).map((part) => Number(part.trim()));
    if (!cleanedName || (price.length && price.some((value) => !Number.isInteger(value) || value < 0))) {
      setMessage("Enter a dish name and valid whole-number prices.");
      return;
    }
    const sectionIndex = sections.findIndex((section) => section.category === category);
    if (sectionIndex < 0) {
      setMessage("Choose a menu section.");
      return;
    }
    const item = {
      id: `${Date.now()}-${cleanedName}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      name: cleanedName,
      prices: price,
    };
    setSections((current) => current.map((section, index) => index !== sectionIndex
      ? section
      : { ...section, items: [...section.items, item] }));
    setName("");
    setPriceInput("");
    setMessage(`${cleanedName} added.`);
  }

  return (
    <>
      <Header admin />
      <main className="admin-main">
        <div className="admin-heading">
          <div><span className="eyebrow">STAFF AREA</span><h1>Menu manager</h1></div>
          <a className="button-link" href="/">Open customer menu ↗</a>
        </div>
        <div className="notice"><strong>Browser-only storage</strong><span>Changes are saved on this device. Without a backend, other devices and customers won’t see your edits.</span></div>
        <form className="add-form" onSubmit={addItem}>
          <h2>Add a dish</h2>
          <div className="form-grid">
            <label>Dish name<input value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Akshaya Special" required /></label>
            <label>Menu section<select value={category} onChange={(event) => setCategory(event.target.value)}>{sections.map((section) => <option key={section.category}>{section.category}</option>)}</select></label>
            <label>Price(s) in ₹<input inputMode="numeric" value={priceInput} onChange={(event) => setPriceInput(event.target.value)} placeholder="e.g. 199 or 199, 299" /></label>
            <button className="primary-button" type="submit">＋ Add item</button>
          </div>
          <p className="hint">Leave price blank for “Ask the Price”. Enter multiple prices separated by commas.</p>
          {message && <p className="status" role="status">{message}</p>}
        </form>
        <div className="admin-list">
          {sections.map((section, sectionIndex) => section.items.length > 0 && (
            <section className="admin-section" key={section.category}>
              <h2>{section.category}<span>{section.items.length} items</span></h2>
              {section.items.map((item, itemIndex) => (
                <div className="admin-row" key={item.id}>
                  <span className="admin-item-name">{item.name}</span>
                  <div className="price-controls">
                    {item.prices.length
                      ? item.prices.map((price, priceIndex) => (
                        <span className="price-control" key={priceIndex}>
                          <button aria-label={`Decrease ${item.name} price`} onClick={() => updatePrice(sectionIndex, itemIndex, priceIndex, -10)} type="button">−</button>
                          <span>₹{price}</span>
                          <button aria-label={`Increase ${item.name} price`} onClick={() => updatePrice(sectionIndex, itemIndex, priceIndex, 10)} type="button">＋</button>
                        </span>
                      ))
                      : <><span className="ask-price">Ask the Price</span><button className="remove-button" onClick={() => setFirstPrice(sectionIndex, itemIndex)} type="button">Set price</button></>}
                    <button className="remove-button" onClick={() => removeItem(sectionIndex, itemIndex)} type="button">Remove</button>
                  </div>
                </div>
              ))}
            </section>
          ))}
        </div>
      </main>
    </>
  );
}

function App() {
  const [sections, setSections] = useState(readMenu);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sections));
    } catch (error) {
      console.error("Could not save the menu:", error);
    }
  }, [sections]);

  return isAdmin ? <AdminPage sections={sections} setSections={setSections} /> : <MenuPage sections={sections} />;
}

createRoot(document.getElementById("root")).render(<App />);
