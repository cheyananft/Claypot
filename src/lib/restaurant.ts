import { getRouteApi, useNavigate, type RegisteredRouter } from '@tanstack/react-router';
import type { FileRouteTypes } from '../routeTree.gen';
export type Branch = 'fuji' | 'mishima';
// Every page the site has, straight from the generated route tree, so a new page
// is allowed here without touching this file.
type RouteTo = FileRouteTypes['to'];
export function useRestaurant() {
  const api = getRouteApi('__root__');
  const search = api.useSearch();
  // A search-only navigate with no `from` keeps the visitor on the page they are reading.
  // Instantiating the hook with the real route paths is what lets the search reducer
  // accept the update instead of resolving to the root route's "/".
  const navigate = useNavigate<RegisteredRouter, RouteTo>();
  const branch: Branch = search.branch === 'mishima' ? 'mishima' : 'fuji';
  const japanese = search.lang === 'ja';
  const text = (en: string, ja: string) => japanese ? ja : en;
  const setBranch = (value: Branch) => navigate({ search: prev => ({ ...prev, branch: value }) });
  const setLanguage = () => navigate({ search: prev => ({ ...prev, lang: japanese ? 'en' : 'ja' }) });
  return { branch, japanese, text, setBranch, setLanguage, search };
}
export function pageHead(title: string, description = 'Discover authentic Sri Lankan food at The Clay Pot Kitchen in Fuji and Mishima, Japan.') {
  return { meta: [{ title: `${title} | The Clay Pot Kitchen` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} | The Clay Pot Kitchen` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}
