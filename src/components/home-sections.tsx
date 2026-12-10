import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Flame, MapPin } from 'lucide-react';
import { useRestaurant } from '../lib/restaurant';
import { method, tableCategories } from '../lib/restaurant-content';
import { foodPhotos } from '../lib/food-photos';
import { BranchPicker } from './branch-picker';
import { Reveal } from './reveal';
import pot from '../assets/food-38.jpg.asset.json';

export function MethodSection() {
  const { text } = useRestaurant();
  return <section className="method section-wrap">
    <div className="method-art">
      <div className="arch-frame"><img src={pot.url} width={700} height={900} loading="lazy" alt={text('Clay-pot curry from our kitchen', '私たちのキッチン土鍋カレー')} /><div className="image-shade" /><span className="photo-caption">SLOW COOKED IN CLAY</span></div>
      <div className="spice-scale"><span>{text('Mild', 'マイルド')}</span><i /><span>{text('Medium', 'ミディアム')}</span><i /><span>{text('Hot', 'ホット')}</span><Flame size={15} /></div>
    </div>
    <div className="method-copy">
      <Reveal><div className="eyebrow">{text('HOW WE COOK', '私たちの作り方')}</div><h2>{text('Patience, fire and a lid.', '火加減と、蓋と、忍耐。')}</h2></Reveal>
      <ol className="method-steps">{method.map((step, i) => <Reveal key={step.key} delay={i * 90}><li><span>{String(i + 1).padStart(2, '0')}</span><div><h3>{text(step.en, step.ja)}</h3><p>{text(step.copyEn, step.copyJa)}</p></div></li></Reveal>)}</ol>
    </div>
  </section>;
}

export function TableSection() {
  const { text, search } = useRestaurant();
  return <section className="on-table section-wrap">
    <div className="section-heading"><div><Reveal><div className="eyebrow">{text('WHAT’S ON THE TABLE', 'テーブルに並ぶもの')}</div><h2>{text('Find your way in.', 'お好みの一品を。')}</h2></Reveal></div><Reveal><Link to="/menu" search={search} className="text-link">{text('Open the full menu', '全メニューを見る')}<ArrowUpRight size={18} /></Link></Reveal></div>
    <div className="table-grid">{tableCategories.map((item, i) => <Reveal key={item.category} delay={i * 80}><Link to="/menu" search={{ ...search, category: item.category }} className="table-card"><div className="table-image"><img src={foodPhotos[item.photo]} width={520} height={620} loading="lazy" alt={text(item.en, item.ja)} /><span>0{i + 1}</span></div><h3>{text(item.en, item.ja)}</h3><p>{text(item.copyEn, item.copyJa)}</p><span className="table-go">{text('See this page of the menu', 'このページを開く')}<ArrowUpRight size={15} /></span></Link></Reveal>)}</div>
  </section>;
}

export function VisitSection() {
  const { text, branch, search } = useRestaurant();
  const name = branch === 'fuji' ? text('Fuji', '富士店') : text('Mishima', '三島店');
  return <section className="visit section-wrap">
    <Reveal><div className="visit-panel">
      <div className="visit-copy"><div className="eyebrow"><span />{text('TWO KITCHENS. ONE HEART.', '二つのキッチン、同じ想い。')}</div><h2>{text('Choose where you are eating tonight.', '今夜過ごす店舗をお選びください。')}</h2><p>{text('Each kitchen cooks its own menu. Switch the branch and the menu, the prices and the dishes all change with you.', '各店舗がそれぞれのメニューをご用意しています。店舗を切り替えると、料理と価格が一緒に変わります。')}</p><BranchPicker /></div>
      <div className="visit-card"><span className="eyebrow">{text('YOUR TABLE, YOUR BRANCH', 'あなたの店舗')}</span><h3>{name}</h3><p>{text('The menu shown across this site right now.', '今このページに表示されているメニュー。')}</p><Link to="/menu" search={search} className="button primary">{text('Open this kitchen’s menu', 'この店舗のメニューを開く')}<ArrowUpRight size={17} /></Link><small><MapPin size={13} />{text('Address and map link coming soon', '住所・地図は近日公開')}</small></div>
    </div></Reveal>
  </section>;
}
