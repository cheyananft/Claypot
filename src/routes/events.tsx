import { createFileRoute, Link } from '@tanstack/react-router';
import { CalendarDays, ArrowUpRight, Flame } from 'lucide-react';
import { pageHead, useRestaurant } from '../lib/restaurant';
import { hosts } from '../lib/restaurant-content';
import { foodPhotos } from '../lib/food-photos';
import { Reveal } from '../components/reveal';
export const Route = createFileRoute('/events')({ head: () => pageHead('Events'), component: Events });
function Events() {
  const { text, search } = useRestaurant();
  return <section className="section-wrap">
    <div className="page-title"><div className="eyebrow">{text('MORE THAN A MEAL', 'お食事以上のひととき')}</div><h1>{text('Gather around', '集いの時間')}<em>.</em></h1><p>{text('Good food. Good company. Moments worth sharing.', 'おいしい料理と、素敵な仲間。分かち合いたい時間。')}</p></div>
    <Reveal><div className="events-empty"><CalendarDays size={48} /><h2>{text('Something delicious is on the way.', 'おいしいお知らせをお楽しみに。')}</h2><p>{text('Our upcoming events will be announced here. Until then, join us at our Fuji or Mishima kitchen.', '今後のイベント情報はこちらでお知らせします。富士店・三島店へぜひお越しください。')}</p><Link to="/contact" search={search} className="button primary">{text('Find our kitchens', '店舗を見る')}<ArrowUpRight size={18} /></Link></div></Reveal>
    <div className="section-heading events-heading"><div><Reveal><div className="eyebrow">{text('WHAT WE CAN HOST', '承れる集い')}</div><h2>{text('A table for every occasion.', 'すべての集いに、ふさわしい席を。')}</h2></Reveal></div><Link to="/contact" search={search} className="text-link">{text('Tell us your plan', 'ご希望をお聞かせください')}<ArrowUpRight size={18} /></Link></div>
    <div className="host-grid">{hosts.map((host, i) => <Reveal key={host.key} delay={i * 80}><Link to="/contact" search={search} className="host-card"><div className="host-image"><img src={foodPhotos[host.photo]} width={560} height={420} loading="lazy" alt={text(host.en, host.ja)} /><span>0{i + 1}</span></div><h3>{text(host.en, host.ja)}</h3><p>{text(host.copyEn, host.copyJa)}</p></Link></Reveal>)}</div>
    <Reveal><p className="events-note"><Flame size={14} />{text('Tell us your branch, your date and the number of guests, and we will confirm what is possible.', '店舗・日時・人数をお知らせください。可能な限りご案内いたします。')}<ArrowUpRight size={14} /></p></Reveal>
  </section>;
}
