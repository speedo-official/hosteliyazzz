import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Search, MapPin, ArrowUpRight, MessageCircle, ChevronLeft, Image as ImageIcon, Play, X, Sparkles, Menu } from "lucide-react";
import { providers } from "./providers";
import "./style.css";

const categories = ["All services", ...new Set(providers.map((p) => p.category))];

function whatsappLink(number, name) {
  const digits = String(number || "").replace(/\D/g, "");
  const message = encodeURIComponent(`Hello ${name}, I found your profile on Hosteliyaz. I would like to know more about your services.`);
  return digits ? `https://wa.me/${digits}?text=${message}` : "#";
}

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All services");
  const [selected, setSelected] = useState(null);
  const [activeMedia, setActiveMedia] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  const filtered = useMemo(() => providers.filter((p) => {
    const term = search.trim().toLowerCase();
    const matchesText = !term || [p.name, p.service, p.category, p.location].some((v) => String(v).toLowerCase().includes(term));
    return matchesText && (category === "All services" || p.category === category);
  }), [search, category]);

  const openProvider = (provider) => {
    setSelected(provider);
    setActiveMedia(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" onClick={(e) => { e.preventDefault(); setSelected(null); }}>
          <span className="brand-mark">H</span>
          <span>hosteli<span>yaz</span><small>PEOPLE. SERVICES. STORIES.</small></span>
        </a>
        <button className="menu-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu"><Menu size={21}/></button>
        <nav className={mobileMenu ? "nav-links show" : "nav-links"}>
          <a href="#discover" onClick={() => { setSelected(null); setMobileMenu(false); }}>Discover</a>
          <a href="#how-it-works" onClick={() => setMobileMenu(false)}>How it works</a>
          <a className="nav-cta" href="#discover" onClick={() => { setSelected(null); setMobileMenu(false); }}>Explore providers <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      {selected ? (
        <main className="profile-page">
          <button className="back-link" onClick={() => { setSelected(null); setActiveMedia(null); }}><ChevronLeft size={18}/> Back to all providers</button>
          <section className="profile-hero">
            <img src={selected.cover} alt={selected.name} className="profile-avatar" />
            <div className="profile-intro">
              <span className="eyebrow"><span className="live-dot"/> SERVICE PROVIDER</span>
              <h1>{selected.name}</h1>
              <p className="profile-service">{selected.service}</p>
              <p className="profile-description">{selected.description}</p>
              <div className="profile-meta"><span><MapPin size={16}/>{selected.location}</span><span className="price">{selected.rate} <small>{selected.rateUnit}</small></span></div>
              <a className="whatsapp-btn" href={whatsappLink(selected.whatsapp, selected.name)} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Contact on WhatsApp</a>
            </div>
          </section>
          <div className="section-heading gallery-heading">
            <div><span className="eyebrow">THEIR WORK</span><h2>Library<span>.</span></h2><p>Explore photos and videos from {selected.name}.</p></div>
            <span className="media-count"><ImageIcon size={16}/>{selected.gallery.length} items</span>
          </div>
          <section className="gallery-grid">
            {selected.gallery.map((item, index) => (
              <button className="gallery-item" key={`${item.src}-${index}`} onClick={() => setActiveMedia(item)}>
                {item.type === "video" ? <><img src={item.poster || selected.cover} alt={item.caption || "Video"} /><span className="play-icon"><Play fill="currentColor" size={22}/></span><span className="media-tag">VIDEO</span></> : <img src={item.src} alt={item.caption || "Portfolio work"} />}
                <span className="gallery-caption">{item.caption || "Portfolio image"}</span>
              </button>
            ))}
            {selected.gallery.length === 0 && <p className="empty-state">No portfolio items have been added yet.</p>}
          </section>
        </main>
      ) : (
        <main>
          <section className="hero">
            <div className="hero-copy">
              <span className="eyebrow"><Sparkles size={15}/> FIND YOUR PEOPLE</span>
              <h1>Full Night <br/>Booking <em>Available.</em></h1>
              <p>Meet talented people, explore what they do and see their work — all in one place.</p>
              <a href="#discover" className="hero-btn">Explore Jhatus <ArrowUpRight size={17}/></a>
              <div className="hero-note"><span className="note-line"/> A curated space for people who do great work.</div>
            </div>
            <div className="hero-art">
              <div className="art-blob"/>
              <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000&auto=format&fit=crop&q=85" alt="Creative professionals collaborating"/>
              <div className="floating-card"><span className="floating-icon"><Sparkles size={17}/></span><div><b>Discover talent</b><small>Explore real portfolios</small></div></div>
              <div className="hero-stamp">YOUR NEXT<br/>FAVOURITE<br/><b>PRO</b></div>
            </div>
          </section>

          <section className="discover-section" id="discover">
            <div className="section-heading">
              <div><span className="eyebrow">THE DIRECTORY</span><h2>Meet the Jhatus<span>.</span></h2><p>Find the right service and explore their Services.</p></div>
              <span className="provider-count">{filtered.length.toString().padStart(2, "0")} PROVIDERS</span>
            </div>
            <div className="toolbar">
              <label className="search-box"><Search size={19}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, service or location..." /></label>
              <div className="category-list">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={category === item ? "category-chip active" : "category-chip"}>{item}</button>)}</div>
            </div>
            <div className="provider-grid">
              {filtered.map((p) => <article className="provider-card" key={p.id}>
                <button className="card-image-button" onClick={() => openProvider(p)} aria-label={`View ${p.name}'s portfolio`}><img src={p.cover} alt={p.name}/><span className="view-label">VIEW PORTFOLIO <ArrowUpRight size={14}/></span></button>
                <div className="card-content">
                  <div className="card-topline"><span className="service-tag">{p.category}</span><span className="card-price">{p.rate}<small> / {p.rateUnit}</small></span></div>
                  <button className="provider-name" onClick={() => openProvider(p)}>{p.name}<ArrowUpRight size={17}/></button>
                  <p className="provider-service">{p.service}</p>
                  <p className="provider-location"><MapPin size={14}/>{p.location}</p>
                  <div className="card-footer"><button className="portfolio-link" onClick={() => openProvider(p)}>Explore library <ArrowUpRight size={15}/></button><a className="mini-whatsapp" href={whatsappLink(p.whatsapp, p.name)} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${p.name}`}><MessageCircle size={17}/></a></div>
                </div>
              </article>)}
              {filtered.length === 0 && <div className="no-results"><Search size={28}/><h3>No providers found</h3><p>Try another name or choose a different category.</p><button onClick={() => { setSearch(""); setCategory("All services"); }}>Clear filters</button></div>}
            </div>
          </section>

          <section className="how-section" id="how-it-works">
            <span className="eyebrow">SIMPLE BY DESIGN</span><h2>Find. Explore. Connect<span>.</span></h2>
            <div className="steps"><div><b>01</b><h3>Discover</h3><p>Browse service providers and find someone who fits your needs.</p></div><div><b>02</b><h3>Explore</h3><p>Open their library to view photos, videos, services and rates.</p></div><div><b>03</b><h3>Connect</h3><p>Reach out directly through WhatsApp to discuss your requirements.</p></div></div>
          </section>
        </main>
      )}

      <footer className="footer"><a className="brand footer-brand" href="#" onClick={(e) => { e.preventDefault(); setSelected(null); }}><span className="brand-mark">H</span><span>hosteli<span>yaz</span><small>PEOPLE. SERVICES. STORIES.</small></span></a><p>Discover great people and the work they do.</p><span>© {new Date().getFullYear()} Hosteliyaz</span></footer>

      {activeMedia && <div className="lightbox" onClick={() => setActiveMedia(null)}><button className="lightbox-close" onClick={() => setActiveMedia(null)}><X size={24}/></button><div className="lightbox-content" onClick={(e) => e.stopPropagation()}>{activeMedia.type === "video" ? <video src={activeMedia.src} poster={activeMedia.poster} controls autoPlay /> : <img src={activeMedia.src} alt={activeMedia.caption || "Portfolio"} />}<p>{activeMedia.caption}</p></div></div>}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
