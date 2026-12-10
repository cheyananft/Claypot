import { describe, expect, it } from 'vitest';
import { categories } from '../lib/menu-data';
import { foodPhotos } from '../lib/food-photos';
import { faqs, hosts, method, story, tableCategories } from '../lib/restaurant-content';

// The new sections must never point at a menu page that does not exist or a photo
// that was never imported: both would show a visitor a broken card.
describe('Site content invariants', () => {
  it('links every table category to a real menu category', () => {
    for (const item of tableCategories) {
      expect(categories.some(c => c.id === item.category)).toBe(true);
    }
  });

  it('only uses photos that were imported', () => {
    for (const item of [...tableCategories, ...hosts]) {
      expect(item.photo).toBeGreaterThanOrEqual(0);
      expect(item.photo).toBeLessThan(foodPhotos.length);
    }
  });

  it('writes every line in both languages', () => {
    const pairs = [
      ...method.map(m => [m.en, m.ja, m.copyEn, m.copyJa] as const),
      ...tableCategories.map(t => [t.en, t.ja, t.copyEn, t.copyJa] as const),
      ...story.map(s => [s.en, s.ja, s.copyEn, s.copyJa, s.eyebrowEn, s.eyebrowJa] as const),
      ...hosts.map(h => [h.en, h.ja, h.copyEn, h.copyJa] as const),
      ...faqs.map(f => [f.en, f.ja, f.answerEn, f.answerJa] as const),
    ];
    for (const pair of pairs) {
      for (const line of pair) expect(line.trim().length).toBeGreaterThan(0);
    }
  });

  it('never leaves English sitting in a Japanese slot', () => {
    const japanese = [
      ...method.map(m => m.ja), ...method.map(m => m.copyJa),
      ...tableCategories.map(t => t.ja), ...tableCategories.map(t => t.copyJa),
      ...story.map(s => s.ja), ...story.map(s => s.copyJa), ...story.map(s => s.eyebrowJa),
      ...hosts.map(h => h.ja), ...hosts.map(h => h.copyJa),
      ...faqs.map(f => f.ja), ...faqs.map(f => f.answerJa),
    ];
    for (const line of japanese) expect(/[\u3040-\u30ff\u4e00-\u9faf]/.test(line)).toBe(true);
  });

  it('keeps the sections at the sizes the layout expects', () => {
    expect(method).toHaveLength(4);
    expect(tableCategories).toHaveLength(4);
    expect(hosts).toHaveLength(4);
    expect(story).toHaveLength(3);
    expect(faqs.length).toBeGreaterThanOrEqual(5);
  });
});
