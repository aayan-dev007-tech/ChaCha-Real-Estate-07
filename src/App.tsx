import {
  Fragment, useEffect, useMemo, useRef, useState,
  type CSSProperties, type FormEvent, type MouseEvent,
} from 'react';
import {
  ArrowDown, ArrowUpRight, BedDouble, Building2, Check, ChevronDown,
  MapPin, Menu, Phone, Search, ShieldCheck, SlidersHorizontal, X, Mail, Heart,
} from 'lucide-react';

type Category = 'Houses' | 'Mountains' | 'Plots' | 'Rentals';
type Property = {
  id: number; title: string; category: Category; location: string; price: number;
  priceUnit: string; area: string; beds: string; baths: string; badge: string;
  image: string; description: string;
};

const properties: Property[] = [
  { id: 1, title: 'The Grand Bhatti Villa', category: 'Houses', location: 'Faisalabad / Islamabad Executive Enclave', price: 45, priceUnit: 'Crore', area: '4 Kanal', beds: '8 Beds', baths: '9 Baths', badge: 'Flagship Bhatti Estate', image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85', description: 'The crown jewel of ChaCha Real Estate. Featuring neoclassical white marble architecture, private landscaped lawns, double-height reception halls, and royal Bhatti craftsmanship.' },
  { id: 2, title: 'Emerald Peak Mountain Range', category: 'Mountains', location: 'Northern Areas / Mansehra Valley', price: 120, priceUnit: 'Crore', area: '500 Kanal', beds: 'Private Peak', baths: '2 Chalets', badge: 'Entire Mountain Parcel', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85', description: 'Own an entire private mountain ridge with panoramic snow-capped views, natural freshwater springs, and direct road access. Ready for immediate title transfer.' },
  { id: 3, title: 'Royal Alpine Mansion', category: 'Houses', location: 'Swiss Alps / Global Luxury Division', price: 85, priceUnit: 'Crore', area: '6 Kanal', beds: '7 Beds', baths: '8 Baths', badge: 'Global Division', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=85', description: "An ultra-private international estate offered through ChaCha Real Estate's global network. Floor-to-ceiling alpine vistas, heated indoor pool, and executive helipad access." },
  { id: 4, title: 'Faisalabad Clock Tower Commercial Plot', category: 'Plots', location: 'Faisalabad Central Business District', price: 18, priceUnit: 'Crore', area: '2 Kanal', beds: 'Corner Plot', baths: 'Commercial', badge: 'Faisalabad Prime', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85', description: 'High-footfall corner commercial plot in the heart of Faisalabad. Ideal for flagship plazas or corporate headquarters. Eligible for special Faisalabadi buyer pricing.' },
  { id: 5, title: 'Skyline Executive Penthouse Rental', category: 'Rentals', location: 'Islamabad / Dubai Marina Tower', price: 8.5, priceUnit: 'Lakh / mo', area: '1 Kanal', beds: '4 Beds', baths: '5 Baths', badge: 'Ready to Move', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85', description: 'Full-floor executive penthouse available for immediate corporate or diplomatic lease. Private elevator lobby, panoramic terrace, and 24/7 concierge security.' },
  { id: 6, title: 'Karakoram Summit Retreat & Mountain', category: 'Mountains', location: 'Gilgit-Baltistan High Valley', price: 65, priceUnit: 'Crore', area: '200 Kanal', beds: 'Mountain Estate', baths: 'Stone Lodge', badge: '100-Yr Verified Title', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1400&q=85', description: '200 Kanal of untouched mountain terrain in Gilgit-Baltistan with crystal-clear glacial streams and verified century-grade ownership documentation.' },
];
const categories: Array<'All' | Category> = ['All', 'Houses', 'Mountains', 'Plots', 'Rentals'];
const money = (n: number) => `PKR ${Number.isInteger(n) ? n : n.toFixed(2)} Crore`;

const interestOptions = [
  'Houses / The Grand Bhatti Villa',
  'Private Mountains & Ranges',
  'Commercial / Residential Plots',
  'Luxury Rentals',
];
const interestForCategory: Record<Category, string> = {
  Houses: interestOptions[0],
  Mountains: interestOptions[1],
  Plots: interestOptions[2],
  Rentals: interestOptions[3],
};

/* ------------------------------------------------------------------ */
/*  Editions — an art-directed alternative to a plain dark/light swap   */
/* ------------------------------------------------------------------ */
type Edition = 'daylight' | 'midnight' | 'heritage';
const editions: Array<{ id: Edition; label: string; swatch: [string, string]; themeColor: string }> = [
  { id: 'daylight', label: 'Daylight', swatch: ['#ffffff', '#c91f3a'], themeColor: '#ffffff' },
  { id: 'midnight', label: 'Midnight', swatch: ['#101216', '#e02b49'], themeColor: '#101216' },
  { id: 'heritage', label: 'Heritage', swatch: ['#f6f0e4', '#9a6520'], themeColor: '#f6f0e4' },
];

function readEdition(): Edition {
  try {
    const stored = window.localStorage.getItem('chacha-edition');
    if (stored === 'daylight' || stored === 'midnight' || stored === 'heritage') return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'midnight' : 'daylight';
  } catch {
    return 'daylight';
  }
}

/* --------------------------- kinetic type --------------------------- */
function SplitWords({ text, baseDelay = 0 }: { text: string; baseDelay?: number }) {
  const words = text.split(' ');
  return <>
    {words.map((word, i) => (
      <Fragment key={`${word}-${i}`}>
        {i > 0 && ' '}
        <span className="split-word" style={{ animationDelay: `${baseDelay + i * 60}ms` }}>{word}</span>
      </Fragment>
    ))}
  </>;
}

function SplitChars({ text, baseDelay = 0 }: { text: string; baseDelay?: number }) {
  return (
    <span className="split-chars">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {Array.from(text).map((char, i) => (
          <span
            key={`${char}-${i}`}
            className="split-char"
            style={{ animationDelay: `${baseDelay + i * 24}ms` }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    </span>
  );
}

function Brand({ inverse = false }: { inverse?: boolean }) {
  return <a href="#home" className={`brand ${inverse ? 'brand-inverse' : ''}`} aria-label="ChaCha Real Estate home">
    <span className="brand-mark">C<span>R</span></span>
    <span className="brand-copy"><strong>ChaCha <i>Real Estate</i></strong><small>EST. 1926 · THE ART OF PROPERTY</small></span>
  </a>;
}

function App() {
  const [edition, setEdition] = useState<Edition>(readEdition);
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState<'All' | Category>('All');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');
  const [saved, setSaved] = useState<number[]>([]);
  const [showSaved, setShowSaved] = useState(false);
  const [discount, setDiscount] = useState(false);
  const [propertyValue, setPropertyValue] = useState(45);
  const [propertyType, setPropertyType] = useState('House / Bhatti Villa');
  const [selected, setSelected] = useState<Property | null>(null);
  const [slide, setSlide] = useState(0);
  const [interest, setInterest] = useState(interestOptions[0]);
  const [inquiryMessage, setInquiryMessage] = useState('');

  const modalRef = useRef<HTMLDivElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const result = properties.filter((p) => (category === 'All' || p.category === category)
      && (!q || `${p.title} ${p.location} ${p.category} ${p.description}`.toLowerCase().includes(q))
      && (!showSaved || saved.includes(p.id)));
    if (sort === 'price-low') result.sort((a, b) => a.price - b.price);
    if (sort === 'price-high') result.sort((a, b) => b.price - a.price);
    if (sort === 'name') result.sort((a, b) => a.title.localeCompare(b.title));
    return result;
  }, [category, search, sort, showSaved, saved]);

  const netPrice = propertyValue * (discount ? 0.9 : 1);
  const toggleSaved = (id: number) => setSaved((prev) => prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]);
  const navItems = [['Properties', '#listings'], ['Our legacy', '#heritage'], ['VIP privilege', '#calculator'], ['Leadership', '#team'], ['Contact', '#contact']];
  const editionMeta = editions.find((e) => e.id === edition) ?? editions[0];

  /* Persist the chosen edition and keep the browser chrome in step. */
  useEffect(() => {
    try { window.localStorage.setItem('chacha-edition', edition); } catch { /* private mode */ }
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute('content', editions.find((e) => e.id === edition)?.themeColor ?? '#ffffff');
  }, [edition]);

  /* Scroll-reveal for headings and major blocks. */
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('in-view'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px' });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  /* Escape closes the mobile menu. */
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  /* Modal: scroll lock, Escape to close, focus trap and focus restore. */
  useEffect(() => {
    if (!selected) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const node = modalRef.current;
    node?.querySelector<HTMLElement>('.modal-close')?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setSelected(null); return; }
      if (event.key !== 'Tab' || !node) return;
      const focusable = Array.from(node.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )).filter((el) => !el.hasAttribute('disabled'));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      lastFocusRef.current?.focus?.();
    };
  }, [selected]);

  function openProperty(property: Property) {
    lastFocusRef.current = document.activeElement as HTMLElement | null;
    setSelected(property);
  }

  function inquireAboutProperty(property: Property) {
    setInterest(interestForCategory[property.category]);
    setInquiryMessage(
      `I'm interested in ${property.title} (${property.location}) listed at ${money(property.price).replace('Crore', property.priceUnit)}. Please share availability, documentation and next steps.`,
    );
    setSelected(null);
  }

  /* Circular "lens wipe" between editions, with a graceful fallback. */
  function changeEdition(next: Edition, event: MouseEvent<HTMLElement>) {
    if (next === edition) return;
    const apply = () => setEdition(next);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const doc = document as Document & {
      startViewTransition?: (callback: () => void) => { ready: Promise<void> };
    };
    if (!doc.startViewTransition || reduceMotion) { apply(); return; }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = doc.startViewTransition(apply);
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          duration: 640,
          easing: 'cubic-bezier(.22,1,.36,1)',
          pseudoElement: '::view-transition-new(root)',
        },
      );
    }).catch(() => { /* transition already committed */ });
  }

  function submitInquiry(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const message = [
      'Assalam-o-Alaikum ChaCha Real Estate,', '', 'I would like to make a property inquiry.',
      `Name: ${String(data.get('name') || '')}`, `Phone: ${String(data.get('phone') || '')}`,
      `Interest: ${String(data.get('interest') || '')}`, `City / Country: ${String(data.get('city') || '')}`,
      `Faisalabadi discount: ${data.get('fsd') ? 'Requested' : 'Not requested'}`,
      `Message: ${String(data.get('message') || '')}`,
      '', 'Sent from the ChaCha Real Estate website.',
    ].join('\n');
    window.open(`https://wa.me/923001926100?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  }

  const heroSlides = [
    { image: properties[0].image, kicker: 'A century of property', title: 'Global real estate.', accent: 'Direct by legacy.', note: 'The Grand Bhatti Villa · Faisalabad / Islamabad', price: 'PKR 45 Crore' },
    { image: properties[1].image, kicker: 'Beyond the ordinary', title: 'Private mountain', accent: 'estates.', note: 'Emerald Peak Mountain Range · Northern Areas', price: 'PKR 120 Crore' },
    { image: properties[2].image, kicker: 'The global collection', title: 'A different class', accent: 'of address.', note: 'Royal Alpine Mansion · Swiss Alps', price: 'PKR 85 Crore' },
  ];
  const currentSlide = heroSlides[slide];

  return <div className="site" data-edition={edition}>
    <div className="announcement"><span>✦</span> SPECIAL PRIVILEGE · 10% DISCOUNT FOR FAISALABADI CUSTOMERS <a href="#calculator">Discover your rate <ArrowUpRight size={13}/></a></div>
    <header className="header">
      <div className="header-inner"><Brand />
        <nav className={`nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main">
          {navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <a className="header-phone" href="tel:+923001926100"><Phone size={14}/> +92 300 1926 100</a>
          <div
            className="edition-switch"
            role="radiogroup"
            aria-label="House edition"
            style={{ '--edition-index': editions.findIndex((e) => e.id === edition) } as CSSProperties}
          >
            {editions.map((option) => (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={edition === option.id}
                className="edition-swatch"
                onClick={(event) => changeEdition(option.id, event)}
                title={`${option.label} edition`}
              >
                <i style={{ background: `linear-gradient(135deg, ${option.swatch[0]} 0 52%, ${option.swatch[1]} 52% 100%)` }} />
                <span className="sr-only">{option.label} edition</span>
              </button>
            ))}
          </div>
          <span className="edition-name" aria-live="polite">{editionMeta.label}</span>
          <a href="#contact" className="button button-small button-primary header-cta">Inquire now <ArrowUpRight size={15}/></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </div>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-image" style={{ backgroundImage: `url('${currentSlide.image}')` }} key={currentSlide.image}/>
        <div className="hero-overlay"/>
        <div className="hero-content wrap" key={slide}>
          <div className="eyebrow eyebrow-light"><span/> {currentSlide.kicker} <span className="eyebrow-line"/></div>
          <h1><SplitWords text={currentSlide.title}/><br/><em><SplitWords text={currentSlide.accent} baseDelay={160}/></em></h1>
          <p className="hero-motto"><SplitChars text="“Bhatti da maal, sab to mast.”" baseDelay={420}/></p>
          <p className="hero-description">From private mountain ranges and royal mansions to prime commercial plots and rentals across the globe — we don't do fluff or middleman drama. <strong>We just sell it.</strong></p>
          <div className="hero-meta"><span><MapPin size={15}/>{currentSlide.note}</span><b>{currentSlide.price}</b></div>
          <div className="hero-actions"><a className="button button-primary" href="#listings">Explore properties <ArrowUpRight size={16}/></a><a className="button button-outline" href="#heritage">Our 100-year story</a></div>
        </div>
        <div className="hero-bottom wrap"><div className="hero-dots">{heroSlides.map((s, i) => <button key={s.kicker} onClick={() => setSlide(i)} className={slide === i ? 'active' : ''} aria-label={`Show slide ${i + 1}`} aria-current={slide === i}><span>0{i + 1}</span><i/></button>)}</div><a href="#listings" className="scroll-cue">SCROLL TO DISCOVER <ArrowDown size={14}/></a><div className="hero-count">{String(slide + 1).padStart(2, '0')} <span>/ 03</span></div></div>
      </section>

      <section className="stats-strip"><div className="wrap stats-grid">
        <div><span className="stat-label">HERITAGE</span><strong>1926</strong><small>100 years in service</small></div>
        <div><span className="stat-label">NATIONAL VOLUME</span><strong>PKR 6B+</strong><small>Property sales across Pakistan</small></div>
        <div><span className="stat-label">GLOBAL REACH</span><strong>PKR 100B+</strong><small>Real estate closed worldwide</small></div>
        <div className="stat-honour"><span className="stat-label">HISTORIC HONOUR</span><strong>Muzammil Bhatti</strong><small>Proud historic sellers of Quaid's House plot</small></div>
      </div></section>

      <section className="section listings-section" id="listings"><div className="wrap">
        <div className="section-heading" data-reveal><div><div className="eyebrow"><span/> CURATED PORTFOLIO · PRICES IN PKR</div><h2>Featured properties<span className="red-dot">.</span></h2><p>Browse our active inventory of private mountains, luxury mansions, commercial plots, and executive rentals.</p></div><div className="heading-side"><span>06</span><small>SELECTED<br/>PROPERTIES</small></div></div>
        <div className="listing-toolbar"><div className="category-tabs">{categories.map((c) => <button key={c} onClick={() => {setCategory(c);setShowSaved(false)}} className={category === c && !showSaved ? 'active' : ''}>{c === 'All' ? 'All properties' : c}</button>)}</div><div className="listing-tools"><label className="search-box"><Search size={16}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search properties..." aria-label="Search properties"/>{search && <button onClick={() => setSearch('')} aria-label="Clear search"><X size={14}/></button>}</label><select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort properties"><option value="featured">Featured first</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name: A–Z</option></select><button className={`saved-filter ${showSaved ? 'active' : ''}`} onClick={() => setShowSaved(!showSaved)} aria-pressed={showSaved} aria-label={`Show saved properties (${saved.length})`}><Heart size={15} fill={showSaved ? 'currentColor' : 'none'}/>{saved.length}</button></div></div>
        <p className="sr-only" role="status" aria-live="polite">Showing {filtered.length} of 6 properties.</p>
        {discount && <div className="discount-notice"><Check size={16}/> Faisalabadi customer pricing is active — eligible listings show 10% off.</div>}
        {filtered.length ? <div className="property-grid">{filtered.map((p, i) => <article className="property-card" key={p.id} style={{ animationDelay: `${i * 70}ms` }}>
          <button className={`save-button ${saved.includes(p.id) ? 'saved' : ''}`} onClick={() => toggleSaved(p.id)} aria-label={saved.includes(p.id) ? 'Remove saved property' : 'Save property'}><Heart size={17} fill={saved.includes(p.id) ? 'currentColor' : 'none'}/></button>
          <button className="property-image" onClick={() => openProperty(p)} aria-label={`View ${p.title}`}><img src={p.image} alt={p.title} loading="lazy"/><span className="property-badge">{p.badge}</span><span className="image-arrow"><ArrowUpRight size={18}/></span></button>
          <div className="property-info"><div className="property-topline"><span>{p.category}</span><small>{p.area}</small></div><h3><button onClick={() => openProperty(p)}>{p.title}</button></h3><p className="property-location"><MapPin size={13}/>{p.location}</p><div className="property-facts"><span><BedDouble size={14}/>{p.beds}</span><span><Building2 size={14}/>{p.baths}</span></div><div className="property-bottom"><div><small>ASKING PRICE</small><strong>{discount && p.category !== 'Rentals' ? money(p.price * .9) : money(p.price).replace('Crore', p.priceUnit)}</strong>{discount && p.category !== 'Rentals' && <del>{money(p.price)}</del>}</div><button onClick={() => openProperty(p)} aria-label={`Details for ${p.title}`}><ArrowUpRight size={18}/></button></div></div>
        </article>)}</div> : <div className="empty-state"><Search size={28}/><h3>No matching properties found</h3><p>Try clearing your search keyword or switching property categories.</p><button className="button button-dark" onClick={() => {setCategory('All');setSearch('');setShowSaved(false)}}>Reset all filters</button></div>}
        <div className="listing-foot"><span>SHOWING {filtered.length.toString().padStart(2, '0')} OF 06 PROPERTIES</span><span>DIRECT OWNERSHIP · DIRECT SALES</span></div>
      </div></section>

      <section className="heritage-section" id="heritage"><div className="wrap heritage-grid"><div className="heritage-copy" data-reveal><div className="eyebrow eyebrow-light"><span/> A CENTURY OF TRUST · 1926—2026</div><h2>100 years of closing deals.<br/><em>We just sell it.</em></h2><p>Founded in <strong>1926</strong>, ChaCha Real Estate has stood the test of a full century. While other agencies complicate real estate with endless consultancy layers, we keep our philosophy crystal clear: <strong>pure, direct property sales.</strong></p><p>Our proudest historical milestone remains facilitating the historic sale of the plot for <strong>Quaid's House</strong>. Today, with over <strong>PKR 6 Billion</strong> sold across Pakistan and <strong>PKR 100 Billion+</strong> worldwide, our slogan holds truer than ever.</p><div className="heritage-motto">“Bhatti da maal, sab to mast.”</div><div className="heritage-points"><span><Check size={15}/> No unnecessary management retainers</span><span><Check size={15}/> Direct buyer-to-seller closing</span><span><Check size={15}/> Faisalabad loyalty pricing</span></div><a className="button button-light" href="#contact">Speak to our team <ArrowUpRight size={16}/></a></div>
        <div className="timeline-card" data-reveal><div className="timeline-top"><span>THE CHACHA HERITAGE</span><strong>100<small> YEARS</small></strong></div><div className="timeline"><div><i/><small>1926 — FOUNDATION</small><h3>ChaCha Real Estate Founded</h3><p>Established with a commitment to honest, straightforward land and estate transactions.</p></div><div><i/><small>HISTORIC MILESTONE</small><h3>Quaid's House Plot</h3><p>Trusted with the landmark transaction of the plot for Quaid's House, cementing our national legacy.</p></div><div><i/><small>NATIONAL EXPANSION</small><h3>PKR 6B+ Across Pakistan</h3><p>Expanded from Faisalabad & Islamabad into mountain ranges, luxury villas, and prime plots.</p></div><div><i/><small>2026 — GLOBAL REACH</small><h3>PKR 100B+ Worldwide</h3><p>Led by Muzammil Bhatti & Ibraham Bhatti, closing premier mansions and mountain estates worldwide.</p></div></div></div>
      </div></section>

      <section className="calculator-section section" id="calculator"><div className="wrap"><div className="section-heading" data-reveal><div><div className="eyebrow"><span/> INSTANT PKR ESTIMATOR</div><h2>Faisalabadi privilege<span className="red-dot">.</span></h2><p>A special 10% discount for customers from Faisalabad or with a Faisalabad domicile / connection.</p></div><div className="vip-seal"><span>CHAChA</span><strong>VIP</strong><small>10% PRIVILEGE</small></div></div>
        <div className="calculator-card" data-reveal><div className="calc-controls"><div className="calc-intro"><span className="calc-icon"><SlidersHorizontal size={20}/></span><div><h3>Calculate your price</h3><p>Adjust the property value and activate your customer privilege.</p></div></div><label className="field-label">PROPERTY VALUE <strong>{money(propertyValue)}</strong></label><input className="range" type="range" min="1" max="150" step="0.5" value={propertyValue} onChange={(e) => setPropertyValue(Number(e.target.value))} aria-label="Property value in crore"/><div className="range-labels"><span>PKR 1 Crore</span><span>PKR 150 Crore</span></div><label className="field-label" htmlFor="property-type">PROPERTY TYPE</label><div className="select-wrap"><select id="property-type" value={propertyType} onChange={(e) => setPropertyType(e.target.value)}><option>House / Bhatti Villa</option><option>Mountain Range</option><option>Commercial / Residential Plot</option><option>Luxury Rental (Annual)</option></select><ChevronDown size={16}/></div><button className={`vip-toggle ${discount ? 'enabled' : ''}`} onClick={() => setDiscount(!discount)} aria-pressed={discount}><span className="toggle-switch"><i/></span><span><strong>I'm a Faisalabadi customer</strong><small>Unlocks 10% instant discount</small></span><span className="vip-status">{discount ? 'ACTIVE' : 'OFF'}</span></button></div>
          <div className="calc-result"><div className="result-label">CHACHA OFFICIAL QUOTE</div><div className="result-head"><span>Estimated property price</span><span className="result-chip">{discount ? 'VIP PRIVILEGE APPLIED' : 'STANDARD RATE'}</span></div><div className="price-line"><span>Standard market price</span><strong>{money(propertyValue)}</strong></div><div className="price-line savings"><span>Faisalabadi special savings (10%)</span><strong>{discount ? `− ${money(propertyValue * .1)}` : '—'}</strong></div><div className="final-price"><small>YOUR CHACHA NET PRICE</small><strong>{money(netPrice)}</strong><span>{propertyType}</span></div><p className="direct-note"><ShieldCheck size={15}/> Direct sale price. Zero hidden brokerage fees.</p><a className="button button-primary result-button" href="#contact">Lock in this price <ArrowUpRight size={16}/></a></div></div>
      </div></section>

      <section className="team-section section" id="team"><div className="wrap"><div className="section-heading" data-reveal><div><div className="eyebrow"><span/> THE PEOPLE BEHIND THE EMPIRE</div><h2>Meet the leadership<span className="red-dot">.</span></h2><p>A dedicated team combining visionary global leadership, Faisalabadi hospitality, and operational pride.</p></div></div><div className="team-grid">
        <article className="team-card team-featured" data-reveal><div className="team-photo"><img src="/muzammil-bhatti.webp" alt="Muzammil Bhatti"/><span>LEADERSHIP</span><b>MB</b></div><div className="team-info"><small>FOUNDER & CEO</small><h3>Muzammil Bhatti</h3><p>Chief architect of ChaCha Real Estate’s modern global expansion. Leading PKR 100B+ in international transactions while upholding our 1926 legacy and signature motto.</p><div className="team-tags"><span>Global Strategy</span><span>Est. 1926 Heritage</span></div></div></article>
        <article className="team-card" data-reveal><div className="team-initials">IB<span>CO-FOUNDER</span></div><div className="team-info"><small>CO-FOUNDER</small><h3>Ibraham Bhatti</h3><p>Head of Mountain Acquisitions, Luxury Estates, and Faisalabad VIP Relations. Ensures every client receives authentic “Bhatti da maal, sab to mast” quality.</p><div className="team-tags"><span>Mountain Deals</span><span>Faisalabad VIP</span></div></div></article>
        <article className="team-card" data-reveal><div className="team-photo team-photo-compact"><img src="/abdul-rehman.jpg" alt="Abdul Rehman"/><span>CORE TEAM</span><b>AR</b></div><div className="team-info"><small>SWEEPER</small><h3>Abdul Rehman</h3><p>The backbone of office presentation. Ensures every ChaCha Real Estate floor, showroom, and executive desk shines as brilliantly as our PKR 100B+ portfolio.</p><div className="team-tags"><span>Spotless Standards</span><span>Core Team</span></div></div></article>
      </div></div></section>

      <div className="kinetic-strip" aria-hidden="true">
        <div className="kinetic-track">
          {[0, 1].map((row) => <div className="kinetic-row" key={row}>
            {['Private mountain ranges', 'Royal mansions', 'Prime commercial plots', 'Global executive rentals', 'Since 1926'].map((item) => <span key={item}>{item}<i>✦</i></span>)}
          </div>)}
        </div>
      </div>

      <section className="contact-section section" id="contact"><div className="wrap contact-grid"><div className="contact-copy" data-reveal><div className="eyebrow eyebrow-light"><span/> DIRECT PROPERTY DESK</div><h2>Ready to buy?<br/><em>We just sell it.</em></h2><p>Reach out directly to our sales desk for plots, rentals, luxury houses, or entire mountain ranges anywhere in the world.</p><div className="contact-details"><div><span><MapPin size={17}/></span><section><small>GLOBAL & PAKISTAN HEADQUARTERS</small><strong>Clock Tower Executive Square, Faisalabad · Blue Area, Islamabad · London · Dubai</strong></section></div><div><span><Phone size={17}/></span><section><small>DIRECT SALES HOTLINE</small><a href="tel:+923001926100">+92 300 1926 100</a></section></div><div><span><Mail size={17}/></span><section><small>OFFICIAL EMAIL</small><a href="mailto:sales@chacharealestate.com">sales@chacharealestate.com</a></section></div></div><div className="contact-quote">“Bhatti da maal, sab to mast.”<small>— CHACHA REAL ESTATE PROMISE SINCE 1926</small></div></div>
        <form className="inquiry-form" onSubmit={submitInquiry} data-reveal><div className="form-heading"><span>01 / DIRECT INQUIRY</span><h3>Tell us what you're looking for.</h3><p>Your details will be prepared in a WhatsApp message for the sales desk.</p></div><div className="form-grid"><label>FULL NAME *<input name="name" required placeholder="Your full name"/></label><label>PHONE / WHATSAPP *<input name="phone" required type="tel" placeholder="+92 3XX XXXXXXX"/></label><label className="full-field">INTEREST CATEGORY<select name="interest" value={interest} onChange={(e) => setInterest(e.target.value)}>{interestOptions.map((option) => <option key={option}>{option}</option>)}</select></label><label className="full-field">CITY / COUNTRY<input name="city" placeholder="Your city or country"/></label><label className="form-check full-field"><input name="fsd" type="checkbox"/><span>I'm from Faisalabad — claim special customer discount</span></label><label className="full-field">MESSAGE / SPECIFIC PROPERTY<textarea name="message" rows={3} value={inquiryMessage} onChange={(e) => setInquiryMessage(e.target.value)} placeholder="Tell us a little about the property you have in mind..."/></label></div><button className="button button-primary form-submit" type="submit">Prepare WhatsApp inquiry <ArrowUpRight size={16}/></button><small className="form-privacy">Your message opens in WhatsApp. Review it and press send to contact our team.</small></form>
      </div></section>
    </main>

    <footer className="footer"><div className="wrap footer-main"><div className="footer-brand"><Brand inverse/><p>In service since 1926. Historic sellers of Quaid's House plot. Over PKR 6B+ sold in Pakistan and PKR 100B+ globally.</p><strong>“Bhatti da maal, sab to mast.”</strong></div><div><small>INVENTORY</small><a href="#listings">The Grand Bhatti Villa & Mansions</a><a href="#listings">Private Mountain Ranges</a><a href="#listings">Commercial & Residential Plots</a><a href="#listings">Executive Global Rentals</a></div><div><small>COMPANY</small><a href="#heritage">100-Year Legacy (Since 1926)</a><a href="#team">Muzammil Bhatti — Founder & CEO</a><a href="#team">Ibraham Bhatti — Co-Founder</a><a href="#team">Abdul Rehman — Core Team</a></div><div><small>GLOBAL PRESENCE</small><p>Faisalabad · Islamabad · Lahore · Karachi · Gilgit-Baltistan · Dubai · London · Zurich</p><a className="footer-discount" href="#calculator">Special discounts for Faisalabadi customers <ArrowUpRight size={14}/></a></div></div><div className="wrap footer-bottom"><span>© 1926 – 2026 ChaCha Real Estate. All rights reserved. We just sell it.</span><span>PKR CURRENCY STANDARD · WORLDWIDE OPERATIONS</span><a href="#home">BACK TO TOP ↑</a></div></footer>

    <a className="floating-contact" href="https://wa.me/923001926100" target="_blank" rel="noreferrer" aria-label="Contact ChaCha Real Estate on WhatsApp"><Phone size={20}/></a>

    {selected && <div className="modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setSelected(null); }}><div className="property-modal" ref={modalRef} role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close details"><X/></button><img src={selected.image} alt={selected.title}/><div className="modal-content"><div className="eyebrow"><span/> {selected.category} · {selected.badge}</div><h2 id="modal-title">{selected.title}</h2><p className="property-location"><MapPin size={14}/>{selected.location}</p><p>{selected.description}</p><div className="modal-specs"><span>{selected.area}</span><span>{selected.beds}</span><span>{selected.baths}</span></div><strong className="modal-price">{money(selected.price).replace('Crore', selected.priceUnit)}</strong><button className="button button-primary" onClick={() => inquireAboutProperty(selected)}>Inquire about this property <ArrowUpRight size={16}/></button></div></div></div>}
  </div>;
}

export default App;
