import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import Icon from './Icon';
import AuthModal from './AuthModal';
import { useStore } from '../context/StoreContext';
import { NAV } from '../data/navigation';

// Pages whose top is a dark photo banner — the header starts transparent on these.
export const HERO_PAGES = ['/', '/donate', '/contact', '/events', '/events/', '/campaigns', '/campaigns/', '/donation-success/'];
export const isHeroPage = (path) => HERO_PAGES.some((p) => (p.endsWith('/') && p !== '/' ? path.startsWith(p) : path === p));

// Hash links (e.g. /about#contact) use a plain Link so they never show as "active".
function MenuLink({ to, children, className = '' }) {
  return to.includes('#')
    ? <Link to={to} className={className}>{children}</Link>
    : <NavLink to={to} className={className}>{children}</NavLink>;
}

const ItemText = ({ item }) => (
  <>
    <span>{item.label}</span>
    {item.badge && <small className="nav-badge">{item.badge}</small>}
  </>
);

// Dropdown list; items with children open a side panel (hover/focus on desktop, always open on mobile).
function SubMenu({ items, level = 1, onPick }) {
  // Which nested group is expanded (used by the mobile drawer; desktop opens on hover).
  const [openKid, setOpenKid] = useState(null);
  return (
    <ul className={`nav-sub ${level > 1 ? 'nav-sub-side' : ''}`}>
      {items.map((c) => (
        <li key={c.label} className={`${c.children.length ? 'has-kids' : ''} ${openKid === c.label ? 'kid-open' : ''}`}>
          {c.children.length ? (
            <button
              type="button"
              className="nav-sub-link"
              aria-haspopup="true"
              aria-expanded={openKid === c.label}
              onClick={() => setOpenKid((k) => (k === c.label ? null : c.label))}
            >
              <ItemText item={c} />
              <span className="nav-sub-arrow" aria-hidden="true" />
              <Icon name="chevronDown" size={14} strokeWidth={2.4} className="nav-sub-chev" />
            </button>
          ) : (
            <Link to={c.to} className="nav-sub-link" onClick={onPick}><ItemText item={c} /></Link>
          )}
          {c.children.length > 0 && <SubMenu items={c.children} level={level + 1} onPick={onPick} />}
        </li>
      ))}
    </ul>
  );
}

export default function Navbar({ variant }) {
  const { account, isOn } = useStore();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const closeAuth = useCallback(() => setAuthOpen(false), []);
  const [q, setQ] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const [sub, setSub] = useState(null);
  // After picking a dropdown option, hide the dropdowns until the mouse leaves the menu
  // (otherwise a hover-opened dropdown stays open when the link points to the current page).
  const [hideSubs, setHideSubs] = useState(false);
  const closeMenus = () => {
    setSub(null);
    setOpen(false);
    setHideSubs(true);
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  };
  const menuRef = useRef(null);
  // Drop switched-off modules at every level; a group left with no children disappears too.
  const prune = (list) =>
    list
      .filter((i) => !i.module || isOn(i.module))
      .map((i) => ({ ...i, children: prune(i.children || []) }))
      .filter((i) => i.to || i.children.length);
  const items = prune(NAV);

  useEffect(() => {
    setOpen(false);
    setSearchOpen(false);
    setSub(null);
  }, [location.pathname, location.search, location.hash]);

  // Close an opened dropdown when clicking anywhere outside the menu.
  useEffect(() => {
    if (!sub) return undefined;
    const close = (e) => {
      if (!menuRef.current?.contains(e.target)) setSub(null);
    };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [sub]);

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  // Mobile drawer: lock page scroll and close on Escape while open.
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Search pill: close on outside click or Escape.
  const searchRef = useRef(null);
  useEffect(() => {
    if (!searchOpen) return undefined;
    const onDown = (e) => {
      if (!searchRef.current?.contains(e.target)) setSearchOpen(false);
    };
    const onKey = (e) => e.key === 'Escape' && setSearchOpen(false);
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [searchOpen]);

  // × clears the text first; a second press (or empty box) closes the search.
  const clearSearch = () => {
    if (q) {
      setQ('');
      inputRef.current?.focus();
    } else {
      setSearchOpen(false);
    }
  };

  // On the home page the bar sits transparently over the hero. Once the page scrolls past the
  // top bar, the header sticks with the light "stuck" style on every page.
  // Pages whose top is a dark photo banner: the header starts transparent on these.
  const onHero = isHeroPage(location.pathname);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const solid = !onHero || scrolled || open;

  const submit = (e) => {
    e.preventDefault();
    navigate(q.trim() ? `/shop?q=${encodeURIComponent(q.trim())}` : '/shop');
  };

  return (
    <header className={`nav pattern-dark ${onHero ? 'on-hero' : ''} ${solid ? '' : 'clear'} ${scrolled ? 'stuck' : ''} ${open ? 'menu-open' : ''} ${variant ? `nav-${variant}` : ''}`}>
      <div className="container nav-inner">
        <Link to="/" className="nav-brand" aria-label="Central Mosque home">
          <span className="nav-brand-mark" lang="ar" aria-hidden="true">مسجد</span>
          <span className="nav-brand-text">
            <b><span>Central</span> <em>Mosque</em></b>
            <small>Masjid &amp; Islamic Shop</small>
          </span>
        </Link>

        <nav className={`nav-links ${open ? 'open' : ''} ${hideSubs ? 'subs-hidden' : ''}`}
          onMouseLeave={() => setHideSubs(false)} aria-label="Main" ref={menuRef}>
          <div className="drawer-head">
            <button type="button" className="drawer-close" onClick={() => setOpen(false)} aria-label="Close menu">
              <Icon name="x" size={14} strokeWidth={3} />
            </button>
            <Link to="/" className="nav-brand" aria-label="Central Mosque home">
              <span className="nav-brand-mark" lang="ar" aria-hidden="true">مسجد</span>
              <span className="nav-brand-text">
                <b><span>Central</span> <em>Mosque</em></b>
                <small>Masjid &amp; Islamic Shop</small>
              </span>
            </Link>
          </div>
          {items.map((item) =>
            item.children.length ? (
              <div key={item.label} className={`nav-item ${sub === item.label ? 'sub-open' : ''}`}>
                <div className="nav-item-row">
                  {item.to ? (
                    <MenuLink to={item.to}>{item.label}</MenuLink>
                  ) : (
                    <button
                      type="button"
                      className="nav-top-label"
                      onClick={() => setSub((s) => (s === item.label ? null : item.label))}
                    >
                      {item.label}
                    </button>
                  )}
                  <button
                    type="button"
                    className="nav-caret"
                    aria-label={`${item.label} menu`}
                    aria-expanded={sub === item.label}
                    onClick={() => setSub((s) => (s === item.label ? null : item.label))}
                  >
                    <Icon name="chevronDown" size={14} strokeWidth={2.4} />
                  </button>
                </div>
                <SubMenu items={item.children} onPick={closeMenus} />
              </div>
            ) : (
              <MenuLink key={item.label} to={item.to} className="nav-item-link">{item.label}</MenuLink>
            )
          )}
        </nav>

        <div className="nav-icons">
          {isOn('shop') && (
            <div className="nav-search" ref={searchRef}>
              <button
                type="button"
                className="nav-search-btn"
                onClick={() => setSearchOpen((s) => !s)}
                aria-label="Search"
                aria-expanded={searchOpen}
              >
                <Icon name="search" size={22} />
              </button>
              {searchOpen && (
                <form className="nav-search-pop" onSubmit={submit} role="search">
                  <Icon name="search" size={18} />
                  <input
                    ref={inputRef}
                    type="text"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search…"
                    aria-label="Search products"
                    enterKeyHint="search"
                  />
                  <button type="button" onClick={clearSearch} aria-label={q ? 'Clear search' : 'Close search'}>
                    <Icon name="x" size={16} strokeWidth={2} />
                  </button>
                </form>
              )}
            </div>
          )}
          {isOn('shop') && <span className="nav-sep" aria-hidden="true" />}
          <button
            onClick={() => setAuthOpen(true)}
            aria-label={account ? 'My account' : 'Log in or sign up'}
            aria-haspopup="dialog"
          >
            <Icon name="user" size={22} />
          </button>
          {/* On the Donate page the button reads "Make Donation" and scrolls down to the form */}
          {location.pathname === '/donate' ? (
            <a
              href="#donation-form"
              className="nav-donate"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('donation-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              Make Donation
            </a>
          ) : (
            isOn('home') && <Link to="/donate" className="nav-donate">Donate Zakat</Link>
          )}
          <button className="burger" onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}>
            <Icon name="menu" />
          </button>
        </div>
      </div>

      {open && <div className="drawer-backdrop" onClick={() => setOpen(false)} aria-hidden="true" />}
      {authOpen && <AuthModal onClose={closeAuth} />}
    </header>
  );
}
