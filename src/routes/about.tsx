import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight, Heart, Flame, Leaf } from 'lucide-react';
import { pageHead, useRestaurant } from '../lib/restaurant';
import { story, quote } from '../lib/restaurant-content';
import { Reveal } from '../components/reveal';
import photo from '../assets/food-38.jpg.asset.json';
import pot from '../assets/food-24.jpg.asset.json';
export const Route = createFileRoute('/about')({ head: () => pageHead('Our story'), component: About });
function About() {
  const { text, search } = useRestaurant();
  return <section className="section-wrap">
    <div className="page-title"><div className="eyebrow">{text('ROOTED IN TRADITION', '伝統を大切に')}</div><h1>{text('A kitchen with heart', '心を込めたキッチン')}<em>.</em></h1></div>
    <div className="about-layout"><img src={photo.url} width={650} height={700} fetchPriority="high" alt={text('Sri Lankan dishes from our kitchen', 'スリランカ料理')} /><div><div className="eyebrow">THE CLAY POT KITCHEN</div><h2>{text('Sri Lankan soul.\nA home in Japan.', 'スリランカの心。\n日本の我が家。')}</h2><p>{text('The Clay Pot Kitchen brings the flavours of Sri Lanka to Fuji and Mishima. Our menu celebrates comforting curries, fragrant rice dishes and the lively flavours of Sri Lankan cooking.', 'クレイポットキッチンは、富士と三島でスリランカの味をお届けします。心温まるカレー、香り豊かなご飯料理、スリランカ料理の多彩な味をお楽しみください。')}</p><p>{text('Choose your branch, find a favourite, and make yourself at home.', '店舗を選び、お気に入りの一皿を見つけ、ゆっくりおくつろぎください。')}</p><Link to="/menu" search={search} className="button primary">{text('Taste our story', 'メニューを見る')}<ArrowUpRight size={18} /></Link></div></div>
    <Reveal><div className="quote-panel"><span>♨</span><blockquote>{text(quote.en, quote.ja)}</blockquote><small>{text('— The Clay Pot Kitchen team', '— クレイポットキッチン スタッフ一同')}</small></div></Reveal>
    <div className="story-chapters">{story.map((chapter, i) => <Reveal key={chapter.en} delay={i * 90}><article><span>{String(i + 1).padStart(2, '0')}</span><div className="eyebrow">{text(chapter.eyebrowEn, chapter.eyebrowJa)}</div><h3>{text(chapter.en, chapter.ja)}</h3><p>{text(chapter.copyEn, chapter.copyJa)}</p></article></Reveal>)}</div>
    <div className="about-plate"><Reveal><img src={pot.url} width={900} height={520} loading="lazy" alt={text('A clay-pot curry served at our table', 'テーブルに並ぶ土鍋カレー')} /></Reveal><Reveal delay={120}><div><div className="eyebrow">{text('ON YOUR TABLE', 'あなたのテーブルに')}</div><h3>{text('One pot, many plates.', '一つの土鍋、たくさんの一皿。')}</h3><p>{text('Curry, rice, sambol and a little something extra — our dishes are made to be shared, so order a few and let the table decide.', 'カレー、ご飯、サンボル、そしてもう一品。私たちの料理は分かち合うためにあります。')}{' '}<Link to="/gallery" search={search} className="text-link">{text('See the gallery', 'ギャラリーを見る')}<ArrowUpRight size={16} /></Link></p></div></Reveal></div>
    <div className="about-values">{[{ icon: Heart, en: 'A warm welcome', ja: '温かいおもてなし' }, { icon: Flame, en: 'Flavours with soul', ja: '心を込めた味' }, { icon: Leaf, en: 'Tradition on your plate', ja: '一皿に込めた伝統' }].map(v => <div key={v.en}><v.icon /><h3>{text(v.en, v.ja)}</h3></div>)}</div>
  </section>;
}
