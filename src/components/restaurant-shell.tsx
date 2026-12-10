import { Link, useLocation } from '@tanstack/react-router';
import { useEffect, useState, type ReactNode } from 'react';
import { ArrowUpRight, ChevronDown, MapPin, Menu, X } from 'lucide-react';
import logo from '../assets/clay-pot-logo.png.asset.json';
import reveal from '../assets/clay-pot-reveal.mp4.asset.json';
import { useRestaurant } from '../lib/restaurant';
const pages = [ { to: '/', en: 'Home', ja: 'ホーム' }, { to: '/about', en: 'About Us', ja: '私たちについて' }, { to: '/menu', en: 'Menu', ja: 'メニュー' }, { to: '/gallery', en: 'Gallery', ja: 'ギャラリー' }, { to: '/events', en: 'Events', ja: 'イベント' }, { to: '/contact', en: 'Contact Us', ja: 'お問い合わせ' }] satisfies { to: '/' | '/about' | '/menu' | '/gallery' | '/events' | '/contact'; en: string; ja: string }[];
export function RestaurantShell({ children }: { children: ReactNode }) {
  const { text, branch, setBranch, setLanguage, japanese, search } = useRestaurant();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [intro, setIntro] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setIntro(true); }, []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { document.documentElement.lang = japanese ? 'ja' : 'en'; }, [japanese]);
  return <>
    {intro && <div className="intro"><video src={reveal.url} autoPlay muted playsInline onEnded={() => setIntro(false)} onError={() => setIntro(false)} aria-label="The Clay Pot Kitchen logo reveal" /><button className="intro-skip" onClick={() => setIntro(false)}>{text('Skip intro', 'スキップ')} <ArrowUpRight size={16}/></button></div>}
    <div className="topline"><span>{text('A little Sri Lanka. A lot of heart.', 'スリランカの味、心を込めて。')}</span><span><MapPin size={12}/> FUJI & MISHIMA, JAPAN</span></div>
    <header className={scrolled ? 'site-header scrolled' : 'site-header'}><Link to="/" search={search} className="brand" aria-label="The Clay Pot Kitchen home"><img src={logo.url} width={58} height={58} alt="The Clay Pot Kitchen logo"/><span>THE CLAY POT<small>K I T C H E N</small></span></Link>
      <nav className={mobileOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">{pages.map(p => <Link key={p.to} to={p.to} search={search} activeOptions={{ exact: true }} onClick={() => setMobileOpen(false)}>{text(p.en, p.ja)}</Link>)}</nav>
      <div className="header-actions"><button className="language" onClick={setLanguage} aria-label={japanese ? 'Switch to English' : 'Switch to Japanese'}><span className={!japanese ? 'selected' : ''}>EN</span><i>/</i><span className={japanese ? 'selected' : ''}>日本語</span></button><button className="mobile-toggle" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <Menu/>}</button></div>
    </header>
    <main key={location.pathname} className="page-turn">{children}</main>
    <footer className="site-footer"><div className="footer-brand"><img src={logo.url} width={48} height={48} alt=""/><div>THE CLAY POT KITCHEN<small>{text('From our kitchen, with love.', '心を込めて、私たちのキッチンから。')}</small></div></div><span>© 2026 The Clay Pot Kitchen</span><div className="footer-branch"><MapPin size={14}/><label className="sr-only" htmlFor="footer-branch">Restaurant branch</label><select id="footer-branch" value={branch} onChange={e => setBranch(e.target.value === 'mishima' ? 'mishima' : 'fuji')}><option value="fuji">Fuji</option><option value="mishima">Mishima</option></select><ChevronDown size={12}/></div></footer>
  </>;
}
