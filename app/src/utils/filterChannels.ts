import { normalizeLangKey } from '../constants/languages';
import type { ChannelItem, FilterState, MediaCategory, SortOption } from '../types/content';

export const SORT_LABELS: Record<SortOption, string> = {
  'name-asc': 'Nome (A-Z)',
  'name-desc': 'Nome (Z-A)',
  'beginner-first': 'Iniciantes primeiro',
  shortest: 'Episódios mais curtos',
  'favs-first': 'Favoritos primeiro',
};

export function getAvailableSortOptions(activeTab: MediaCategory, includeFavs = true): { value: SortOption; label: string }[] {
  const options: { value: SortOption; label: string }[] = [
    { value: 'name-asc', label: SORT_LABELS['name-asc'] },
    { value: 'name-desc', label: SORT_LABELS['name-desc'] },
  ];
  if (activeTab !== 'professores' && activeTab !== 'pronuncia') {
    options.push({ value: 'beginner-first', label: SORT_LABELS['beginner-first'] });
  }
  if (activeTab === 'podcasts') {
    options.push({ value: 'shortest', label: SORT_LABELS.shortest });
  }
  if (includeFavs) {
    options.push({ value: 'favs-first', label: SORT_LABELS['favs-first'] });
  }
  return options;
}

export function parseDurationMinutes(val?: string | null): number {
  if (!val) return Number.POSITIVE_INFINITY;
  const match = val.match(/\d+/);
  return match ? Number.parseInt(match[0], 10) : Number.POSITIVE_INFINITY;
}

export function isOriginalAudioItem(item: ChannelItem): boolean {
  const studyLang = normalizeLangKey(item.language, 'english');
  const origLang = normalizeLangKey(item.originalLanguage, studyLang);
  return origLang === studyLang;
}

export interface MatchOptions {
  ignoreTopics?: boolean;
  favorites?: string[];
}

export function matchesChannelFilters(
  item: ChannelItem,
  filters: FilterState,
  options: MatchOptions = {}
): boolean {
  const { ignoreTopics = false, favorites } = options;
  const q = filters.searchQuery.toLowerCase().trim();
  if (
    q &&
    !item.title.toLowerCase().includes(q) &&
    !item.description.toLowerCase().includes(q) &&
    !(item.platform && item.platform.toLowerCase().includes(q)) &&
    !item.topics.some((t) => t.toLowerCase().includes(q))
  ) {
    return false;
  }

  if (filters.filterBeginner && !item.beginnerFriendly) return false;

  if (filters.filterOriginalAudio && (item.category === 'series' || item.category === 'movies')) {
    if (!isOriginalAudioItem(item)) return false;
  }

  if (filters.filterSubs) {
    if (item.category === 'podcasts') {
      if (!item.transcriptUrl) return false;
    } else if (!item.subtitlesAvailable) {
      return false;
    }
  }

  if (filters.filterFavs && favorites && !favorites.includes(item.id)) return false;

  if (
    !ignoreTopics &&
    filters.selectedTopics?.length > 0 &&
    !filters.selectedTopics.some((selected) => item.topics?.includes(selected))
  ) {
    return false;
  }

  return true;
}

export function sortChannels(
  items: ChannelItem[],
  sortBy: SortOption,
  activeTab: MediaCategory,
  favorites: string[] = []
): ChannelItem[] {
  const effectiveSort: SortOption =
    (sortBy === 'shortest' && activeTab !== 'podcasts') ||
    (sortBy === 'beginner-first' && (activeTab === 'professores' || activeTab === 'pronuncia'))
      ? 'name-asc'
      : sortBy;

  return [...items].sort((a, b) => {
    if (effectiveSort === 'favs-first') {
      const aFav = favorites.includes(a.id) ? 1 : 0;
      const bFav = favorites.includes(b.id) ? 1 : 0;
      if (bFav !== aFav) return bFav - aFav;
    }

    if (effectiveSort === 'beginner-first') {
      const aBeg = a.beginnerFriendly ? 1 : 0;
      const bBeg = b.beginnerFriendly ? 1 : 0;
      if (bBeg !== aBeg) return bBeg - aBeg;
    }

    if (effectiveSort === 'shortest') {
      const diff = parseDurationMinutes(a.avgDuration) - parseDurationMinutes(b.avgDuration);
      if (diff !== 0) return diff;
    }

    if (activeTab === 'series' || activeTab === 'movies') {
      const aIsOrig = isOriginalAudioItem(a) ? 1 : 0;
      const bIsOrig = isOriginalAudioItem(b) ? 1 : 0;
      if (bIsOrig !== aIsOrig) return bIsOrig - aIsOrig;
    }

    if (effectiveSort === 'name-desc') return b.title.localeCompare(a.title);
    return a.title.localeCompare(b.title);
  });
}

export function countActiveFilters(filters: FilterState, activeTab: MediaCategory, includeFavs = true): number {
  return (
    (filters.filterBeginner && activeTab !== 'professores' && activeTab !== 'pronuncia' ? 1 : 0) +
    (filters.filterOriginalAudio && (activeTab === 'series' || activeTab === 'movies') ? 1 : 0) +
    (filters.filterSubs && activeTab !== 'sites' && activeTab !== 'pronuncia' ? 1 : 0) +
    (includeFavs && filters.filterFavs ? 1 : 0) +
    (filters.selectedTopics?.length || 0)
  );
}
