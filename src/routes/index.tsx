import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, Flame, Leaf, Utensils, Sparkles } from 'lucide-react';
import { useRestaurant, pageHead } from '../lib/restaurant';
import { BranchPicker } from '../components/branch-picker';
import { MethodSection, TableSection, VisitSection } from '../components/home-sections';
import { Reveal } from '../components/reveal';
import hero from '../assets/food-24.jpg.asset.json';
import curry from '../assets/food-38.jpg.asset.json';
import rice from '../assets/food-10.jpg.asset.json';
import kottu from '../assets/food-6.jpg.asset.json';
export const Route = createFileRoute('/')({ head: () => pageHead('A taste of Sri Lanka'), component: Home });
function Home() {
 const { text, search } = useRestaurant();
 return <><section className="home-hero"><div className="hero-copy"><div className="eyebrow"><span/> {text('SRI LANKAN SOUL. JAPANESE HOME.', 'スリランカの心を、日本で。')}</div><h1>{text('A little spice.', 'ひとさじのスパイス。')}<br/>{text('A little soul.', 'あふれる想い。')}<br/><em>{text('A taste of home.', '故郷の味。')}</em></h1><p>{text('Slow-cooked in clay. Rich in tradition. Discover the warmth of authentic Sri Lankan flavours, right here in Japan.', '土鍋でじっくり、伝統を大切に。日本で楽しむ、本格スリランカ料理の温もり。')}</p><BranchPicker/><div className="hero-buttons"><Link to="/menu" search={search} className="button primary">{text('Explore the menu', 'メニューを見る')}<ArrowUpRight size={18}/></Link><Link to="/about" search={search} className="story-link">{text('Our story', '私たちの物語')}<ArrowRight size={17}/></Link></div><div className="hero-note"><span className="mini-pot">♨</span><span>{text('Made with tradition. Served with love.', '伝統の味を、心を込めて。')}</span></div></div>
 <div className="hero-art"><div className="arch-frame"><img src={hero.url} width={900} height={1200} fetchPriority="high" alt={text('Sri Lankan curry feast from The Clay Pot Kitchen', 'クレイポットキッチンのスリランカカレー')}/><div className="image-shade"/><span className="photo-caption">THE TASTE OF TRADITION</span></div><div className="round-seal">AUTHENTIC<br/><span>♨</span><br/>SRI LANKAN</div><div className="hero-photo-label"><span>01 /</span> {text('A feast for the soul', '心満たされるごちそう')}</div><span className="art-line">SLOW COOKED · FULL OF SOUL</span></div></section>
 <div className="values-strip"><span><Utensils/>{text('Authentic Sri Lankan recipes', '本格スリランカのレシピ')}</span><i>✧</i><span><Leaf/>{text('Fresh ingredients, always', 'いつも新鮮な食材')}</span><i>✧</i><span><Flame/>{text('Your spice, your way', 'お好みの辛さで')}</span><i>✧</i><span><Sparkles/>{text('Two branches. One heart.', '二つの店舗、一つの想い')}</span></div>
 <MethodSection/>
 <section className="favourites section-wrap"><div className="section-heading"><div><Reveal><div className="eyebrow">{text('FROM OUR KITCHEN', '私たちのキッチンから')}</div><h2>{text('A few reasons to fall in love.', 'きっと好きになる一皿。')}</h2></Reveal></div><Link to="/menu" search={search} className="text-link">{text('Discover our dishes', '料理を見る')}<ArrowUpRight size={18}/></Link></div><div className="favourite-grid">{[{img:curry, en:'Comfort in every clay pot',ja:'土鍋に詰めた温もり',sub:'Rich curries & fragrant spices',jsub:'豊かなカレーと香り高いスパイス'}, {img:rice,en:'A plate full of colour',ja:'彩り豊かな一皿',sub:'Rice, flavour & a little fire',jsub:'ご飯、旨み、スパイス'}, {img:kottu,en:'The rhythm of Sri Lanka',ja:'スリランカのリズム',sub:'Street-food soul, kitchen-made',jsub:'ストリートフードの心を込めて'}].map((item,i) => <Reveal key={item.en} delay={i * 90}><Link to="/menu" search={search} className="favourite-card"><div className="favourite-image"><img src={item.img.url} alt={text(item.en,item.ja)} width={600} height={440} loading="lazy"/><span>0{i+1}</span></div><div><h3>{text(item.en,item.ja)}</h3><ArrowUpRight size={20}/></div><p>{text(item.sub,item.jsub)}</p></Link></Reveal>)}</div></section>
 <TableSection/>
 <VisitSection/>
 <section className="home-invitation"><span>✧</span><div className="eyebrow">{text('GOOD FOOD BRINGS US TOGETHER', 'おいしい料理で、つながる。')}</div><h2>{text('Come hungry. Leave happy.', 'お腹も、心も、満たされる。')}</h2><p>{text('Find your little corner of Sri Lanka in Fuji or Mishima.', '富士と三島で、スリランカの味に出会う。')}</p><Link to="/contact" search={search} className="button primary">{text('Find our kitchens', '店舗を見る')}<ArrowUpRight size={18}/></Link></section></>;
}
