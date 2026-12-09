import { MapPin, Check } from 'lucide-react';
import { useRestaurant } from '../lib/restaurant';
export function BranchPicker() {
 const { branch, setBranch, text } = useRestaurant();
 return <div className="branch-picker"><span><MapPin size={16}/>{text('YOUR TABLE, YOUR BRANCH', 'ご希望の店舗を選択')}</span><div>{(['fuji', 'mishima'] as const).map(b => <button key={b} onClick={() => setBranch(b)} aria-pressed={branch === b}>{text(b === 'fuji' ? 'Fuji' : 'Mishima', b === 'fuji' ? '富士店' : '三島店')}{branch === b && <Check size={14}/>}</button>)}</div></div>;
}
