import { describe,it,expect } from 'vitest';
import { getMenu,formatPrice } from '../lib/menu-data';
describe('Branch menu rules',()=>{
 it('uses Fuji menu prices',()=>{expect(getMenu('fuji').find(d=>d.name==='Chicken Rice & Curry')?.price).toBe(1000)});
 it('uses Mishima menu prices',()=>{expect(getMenu('mishima').find(d=>d.name==='Chicken Rice & Curry')?.price).toBe(1500)});
 it('shows dishes for the chosen category only',()=>{const dishes=getMenu('mishima','kottu');expect(dishes.length).toBe(7);expect(dishes.every(d=>d.category==='kottu')).toBe(true)});
 it('keeps branch-only dishes out of the other branch',()=>{expect(getMenu('fuji').some(d=>d.name==='Small Shovel Rice (4 people)')).toBe(true);expect(getMenu('mishima').some(d=>d.name==='Small Shovel Rice (4 people)')).toBe(false)});
 it('formats Japanese yen without decimals',()=>{expect(formatPrice(1700)).toBe('¥1,700')});
});
