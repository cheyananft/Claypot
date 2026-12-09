import { createFileRoute, Link } from '@tanstack/react-router';
import { z } from 'zod';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Flame, X, Utensils } from 'lucide-react';
import { pageHead, useRestaurant } from '../lib/restaurant';
import { categories, formatPrice, getMenu, type Dish } from '../lib/menu-data';
import { foodPhotos } from '../lib/food-photos';
import { BranchPicker } from '../components/branch-picker';
export const Route = createFileRoute('/menu')({ validateSearch: z.object({ category:z.string().optional() }),head:()=>pageHead('Our menu'),component:MenuPage });
function MenuPage() {
 const { branch,text,search } = useRestaurant();
 const { category } = Route.useSearch();
 const safeCategory = categories.some(c=>c.id===category) ? category ?? 'all' : 'all';
 const dishes = getMenu(branch,safeCategory);
 const [selected,setSelected] = useState<Dish|null>(null);
 useEffect(()=>setSelected(null),[branch,safeCategory]);
 return <section className="menu-page section-wrap"><div className="page-title"><div className="eyebrow">{text('OPEN A PAGE. DISCOVER A FLAVOUR.','ページをめくり、味に出会う。')}</div><h1>{text('Our menu','メニュー')}<em>.</em></h1><p>{text('A collection of traditions, served one delicious dish at a time.','伝統の味を、一皿ずつ心を込めて。')}</p><BranchPicker/></div><nav className="category-tabs" aria-label="Dish categories">{categories.map(c=><Link key={c.id} to="/menu" search={{...search,category:c.id}} className={safeCategory===c.id?'active':''}>{text(c.en,c.ja)}</Link>)}</nav><div className="menu-book" key={`${branch}-${safeCategory}`}><div className="menu-book-top"><span>THE CLAY POT KITCHEN</span><span>{branch.toUpperCase()} · {text('MENU','メニュー')}</span></div><div className="menu-intro"><h2>{text(categories.find(c=>c.id===safeCategory)?.en ?? 'All dishes',categories.find(c=>c.id===safeCategory)?.ja ?? 'すべて')}</h2><p><Flame size={14}/>{text('Mild · Medium · Hot — choose your spice','辛さをお選びください')}</p></div><div className="dish-list">{dishes.map((dish,i)=><button key={dish.id} className={`dish-card ${i%2===0?'left':'right'}`} onClick={()=>setSelected(dish)}><div className="dish-plate">{dish.photo !== null ? <img src={foodPhotos[dish.photo]} width={200} height={200} loading="lazy" alt=""/>:<Utensils size={32}/>}<div className="dish-lid"><span>♨</span><small>THE CLAY POT</small></div></div><div className="dish-copy"><span className="dish-number">{String(i+1).padStart(2,'0')}</span><h3>{text(dish.name,dish.ja)}</h3><span className="dish-price">{formatPrice(dish.price)}</span><span className="dish-open">{text('Lift the lid','ふたを開ける')}<ArrowUpRight size={14}/></span></div></button>)}</div><div className="menu-book-bottom"><span>{text('Made with tradition. Served with love.','伝統の味を、心を込めて。')}</span><span>✧</span></div></div><p className="menu-source-note">{text('Prices transcribed from your branch menus. Food photographs are representative; presentation may vary.','各店舗のメニューに記載された価格です。写真はイメージです。')}</p>{selected && <DishDialog dish={selected} onClose={()=>setSelected(null)}/>}</section>;
}
function DishDialog({dish,onClose}:{dish:Dish;onClose:()=>void}) {
 const {text,branch}=useRestaurant(); const dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{dialog.current?.showModal();},[]);
 return <dialog ref={dialog} className="dish-dialog" onCancel={onClose}><button className="dialog-close" aria-label={text('Close dish details','料理の詳細を閉じる')} onClick={onClose}><X/></button><div className="revealed-plate">{dish.photo!==null ? <img src={foodPhotos[dish.photo]} width={500} height={400} alt={text(dish.name,dish.ja)}/>:<div className="no-dish-photo"><Utensils size={64}/><span>{text('From our kitchen','私たちのキッチンから')}</span></div>}<div className="revealing-lid">♨</div></div><div className="dialog-content"><div className="eyebrow">{branch.toUpperCase()} · THE CLAY POT KITCHEN</div><h2>{text(dish.name,dish.ja)}</h2><strong>{formatPrice(dish.price)}</strong><p>{text(dish.description,dish.descriptionJa)}</p>{dish.category!=='drinks' && <div className="spice-note"><Flame size={18}/>{text('Ask our team for mild, medium or hot.','辛さはスタッフにお申し付けください。')}</div>}<small>{text('For allergen information, please ask our restaurant team before ordering.','アレルギー情報については、ご注文前にスタッフにお問い合わせください。')}</small></div></dialog>;
}
