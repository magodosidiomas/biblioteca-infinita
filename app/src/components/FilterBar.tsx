import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Search, Check, Heart, ChevronDown, ArrowUpDown, SlidersHorizontal, X } from 'lucide-react';
import { CategoryCombobox } from './CategoryCombobox';
import { MobileFilterSheet } from './MobileFilterSheet';
import { Sheet, SheetContent } from './ui/sheet';
import type { ChannelItem, FilterState, MediaCategory, SortOption } from '../types/content';
import {
  SORT_LABELS,
  countActiveFilters,
  getAvailableSortOptions,
} from '../utils/filterChannels';

interface FilterBarProps {
  filters: FilterState;
  activeTab: MediaCategory;
  categoryItems: ChannelItem[];
  availableTopics: string[];
  favorites?: string[];
  showFavoritesFilter?: boolean;
  onFilterChange: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  onApplyFilters?: (nextFilters: FilterState) => void;
  onResetFilters: () => void;
  onSearchFocus?: () => void;
  onSearchBlur?: () => void;
  stickyClassName?: string;
}

const PRONUNCIA_TYPE_FILTERS: { tag: string; label: string }[] = [
  { tag: 'Vídeo', label: 'Vídeos' },
  { tag: 'Artigo', label: 'Artigos' },
  { tag: 'Site', label: 'Sites' },
  { tag: 'App', label: 'Apps' },
];

interface ActiveChip {
  key: 'beginner' | 'originalAudio' | 'subs' | 'favs' | 'topic';
  label: string;
  value?: string;
  outlineClass: string;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  activeTab,
  categoryItems,
  availableTopics,
  favorites = [],
  showFavoritesFilter = true,
  onFilterChange,
  onApplyFilters,
  onResetFilters,
  onSearchFocus,
  onSearchBlur,
  stickyClassName = '',
}) => {
  const isPosterTab = activeTab === 'series' || activeTab === 'movies';
  const isPronunciaTab = activeTab === 'pronuncia';
  const [sortOpen, setSortOpen] = useState(false);
  const [sortSheetOpen, setSortSheetOpen] = useState(false);
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);
  const [filterSheetSession, setFilterSheetSession] = useState(0);
  const sortRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!sortOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSortOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [sortOpen]);

  const sortOptions = useMemo(
    () => getAvailableSortOptions(activeTab, showFavoritesFilter),
    [activeTab, showFavoritesFilter]
  );

  const effectiveSortBy: SortOption = sortOptions.some((o) => o.value === filters.sortBy)
    ? filters.sortBy
    : 'name-asc';

  const activeFilterCount = countActiveFilters(filters, activeTab, showFavoritesFilter);
  const isFiltering = Boolean(filters.searchQuery) || activeFilterCount > 0;
  const hasNonDefaultSort = effectiveSortBy !== 'name-asc';

  const togglePronunciaType = (tag: string) => {
    const current = filters.selectedTopics || [];
    const next = current.includes(tag)
      ? current.filter((t) => t !== tag)
      : [...current, tag];
    onFilterChange('selectedTopics', next);
  };

  const activeChips = useMemo<ActiveChip[]>(() => {
    const chips: ActiveChip[] = [];
    if (filters.filterBeginner && activeTab !== 'professores' && !isPronunciaTab) {
      chips.push({
        key: 'beginner',
        label: 'Iniciante',
        outlineClass: 'border-emerald-700/60 text-emerald-300',
      });
    }
    if (filters.filterOriginalAudio && isPosterTab) {
      chips.push({
        key: 'originalAudio',
        label: 'Áudio Original',
        outlineClass: 'border-emerald-700/60 text-emerald-300',
      });
    }
    if (filters.filterSubs && activeTab !== 'sites' && !isPronunciaTab) {
      chips.push({
        key: 'subs',
        label: activeTab === 'podcasts' ? 'Com transcrição' : 'Com legendas',
        outlineClass: 'border-purple-700/60 text-purple-200',
      });
    }
    if (showFavoritesFilter && filters.filterFavs) {
      chips.push({
        key: 'favs',
        label: 'Favoritos',
        outlineClass: 'border-rose-800/60 text-rose-200',
      });
    }
    for (const topic of filters.selectedTopics || []) {
      chips.push({
        key: 'topic',
        value: topic,
        label: topic,
        outlineClass: isPronunciaTab
          ? 'border-purple-700/60 text-purple-200'
          : 'border-zinc-700 text-zinc-200',
      });
    }
    return chips;
  }, [filters, activeTab, isPosterTab, isPronunciaTab, showFavoritesFilter]);

  const handleRemoveChip = (chip: ActiveChip) => {
    if (chip.key === 'beginner') onFilterChange('filterBeginner', false);
    else if (chip.key === 'originalAudio') onFilterChange('filterOriginalAudio', false);
    else if (chip.key === 'subs') onFilterChange('filterSubs', false);
    else if (chip.key === 'favs') onFilterChange('filterFavs', false);
    else if (chip.key === 'topic' && chip.value) {
      onFilterChange(
        'selectedTopics',
        (filters.selectedTopics || []).filter((t) => t !== chip.value)
      );
    }
  };

  const handleClearFilterChipsOnly = () => {
    const next: FilterState = {
      ...filters,
      filterBeginner: false,
      filterOriginalAudio: false,
      filterSubs: false,
      filterFavs: false,
      selectedTopics: [],
    };
    if (onApplyFilters) {
      onApplyFilters(next);
    } else {
      onResetFilters();
    }
  };

  const handleApplySheetFilters = (nextFilters: FilterState) => {
    if (onApplyFilters) {
      onApplyFilters(nextFilters);
    } else {
      onFilterChange('filterBeginner', nextFilters.filterBeginner);
      onFilterChange('filterOriginalAudio', nextFilters.filterOriginalAudio);
      onFilterChange('filterSubs', nextFilters.filterSubs);
      onFilterChange('filterFavs', nextFilters.filterFavs);
      onFilterChange('selectedTopics', nextFilters.selectedTopics);
    }
  };

  return (
    <section className={`bg-[#09090b] pt-4 pb-2 w-full max-w-full ${stickyClassName}`}>
      <div className="max-w-[1180px] mx-auto px-4 md:px-6 space-y-2.5 md:space-y-3 w-full min-w-0">
        {/* Busca Principal (16px no mobile contra auto-zoom iOS + botão Limpar ×) */}
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 pointer-events-none shrink-0" />
          <input
            ref={searchInputRef}
            type="search"
            enterKeyHint="search"
            value={filters.searchQuery}
            onFocus={onSearchFocus}
            onBlur={onSearchBlur}
            onChange={(e) => onFilterChange('searchQuery', e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') searchInputRef.current?.blur();
            }}
            placeholder={
              isPosterTab
                ? 'Buscar por título, gênero ou plataforma...'
                : isPronunciaTab
                ? 'Buscar em pronúncia...'
                : 'Buscar por canal, assunto ou palavra-chave...'
            }
            className="w-full pl-10 pr-10 h-10 bg-transparent border border-white/[0.08] focus:border-purple-500 rounded-lg text-base md:text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none transition-all"
          />
          {filters.searchQuery && (
            <button
              type="button"
              aria-label="Limpar busca"
              onClick={() => {
                onFilterChange('searchQuery', '');
                searchInputRef.current?.focus();
              }}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-zinc-400 hover:text-zinc-100 cursor-pointer"
            >
              <X className="w-4 h-4 shrink-0" />
            </button>
          )}
        </div>

        {/* MOBILE (< 768px): Barra Dupla 50/50 (Ordenar | Filtrar) + Chips Ativos Scrolláveis em Outline */}
        <div className="md:hidden space-y-2">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setSortSheetOpen(true)}
              aria-expanded={sortSheetOpen}
              aria-haspopup="listbox"
              className={`h-10 px-3 rounded-lg border text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                hasNonDefaultSort
                  ? 'border-purple-700/60 bg-purple-950/30 text-zinc-100'
                  : 'border-white/[0.08] bg-transparent text-zinc-300 hover:text-zinc-100'
              }`}
            >
              <ArrowUpDown className="w-4 h-4 text-zinc-400 shrink-0" />
              <span>Ordenar</span>
              {hasNonDefaultSort && <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0" />}
            </button>

            <button
              type="button"
              onClick={() => {
                setFilterSheetSession((s) => s + 1);
                setFilterSheetOpen(true);
              }}
              aria-expanded={filterSheetOpen}
              aria-haspopup="dialog"
              className={`h-10 px-3 rounded-lg border text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                activeFilterCount > 0
                  ? 'border-purple-700/60 bg-purple-950/30 text-zinc-100'
                  : 'border-white/[0.08] bg-transparent text-zinc-300 hover:text-zinc-100'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4 text-zinc-400 shrink-0" />
              <span>Filtrar</span>
              {activeFilterCount > 0 && (
                <span className="bg-purple-500/20 text-purple-300 text-xs font-semibold px-1.5 py-0.5 rounded-md leading-none">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>

          {activeChips.length > 0 && (
            <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap no-scrollbar py-0.5 -mx-4 px-4">
              {activeChips.map((chip) => (
                <button
                  key={`${chip.key}-${chip.value || ''}`}
                  type="button"
                  onClick={() => handleRemoveChip(chip)}
                  className={`h-8 px-2.5 rounded-lg bg-transparent border ${chip.outlineClass} text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer`}
                >
                  <span>{chip.label}</span>
                  <X className="w-3.5 h-3.5 shrink-0 opacity-80" />
                </button>
              ))}
              <button
                type="button"
                onClick={handleClearFilterChipsOnly}
                className="text-sm font-semibold text-purple-400 hover:text-purple-300 px-2 py-1 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Limpar
              </button>
            </div>
          )}
        </div>

        {/* DESKTOP (>= 768px): Linha Original de Controles Inline */}
        <div className="hidden md:flex items-center justify-between gap-2.5 flex-wrap overflow-visible">
          <div className="flex items-center gap-2.5 flex-wrap">
            {!isPronunciaTab && availableTopics.length > 0 && (
              <CategoryCombobox
                availableTopics={availableTopics}
                selectedTopics={filters.selectedTopics || []}
                onChange={(topics) => onFilterChange('selectedTopics', topics)}
              />
            )}

            {isPronunciaTab ? (
              <>
                {PRONUNCIA_TYPE_FILTERS.map(({ tag, label }) => {
                  const isActive = (filters.selectedTopics || []).includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => togglePronunciaType(tag)}
                      className={`h-9 px-3.5 rounded-lg border text-sm transition-all inline-flex items-center cursor-pointer ${
                        isActive
                          ? 'border-purple-700/60 bg-purple-950/40 text-purple-200 font-semibold'
                          : 'border-white/[0.08] bg-transparent text-zinc-300 hover:text-zinc-100 hover:bg-white/[0.03] font-medium'
                      }`}
                    >
                      {isActive ? `✓ ${label}` : label}
                    </button>
                  );
                })}
              </>
            ) : (
              <>
                {activeTab !== 'professores' && (
                  <button
                    type="button"
                    onClick={() => onFilterChange('filterBeginner', !filters.filterBeginner)}
                    className={`h-9 px-3.5 rounded-lg border text-sm transition-all inline-flex items-center cursor-pointer ${
                      filters.filterBeginner
                        ? 'border-emerald-700/60 bg-[#152319] text-emerald-300 font-semibold'
                        : 'border-white/[0.08] bg-transparent text-zinc-300 hover:text-zinc-100 hover:bg-white/[0.03] font-medium'
                    }`}
                  >
                    Para iniciantes
                  </button>
                )}

                {isPosterTab && (
                  <button
                    type="button"
                    onClick={() => onFilterChange('filterOriginalAudio', !filters.filterOriginalAudio)}
                    className={`h-9 px-3.5 rounded-lg border text-sm transition-all inline-flex items-center cursor-pointer ${
                      filters.filterOriginalAudio
                        ? 'border-emerald-700/60 bg-[#152319] text-emerald-300 font-semibold'
                        : 'border-white/[0.08] bg-transparent text-zinc-300 hover:text-zinc-100 hover:bg-white/[0.03] font-medium'
                    }`}
                  >
                    Apenas Áudio Original
                  </button>
                )}

                {activeTab !== 'sites' && (
                  <button
                    type="button"
                    onClick={() => onFilterChange('filterSubs', !filters.filterSubs)}
                    className={`h-9 px-3.5 rounded-lg border text-sm transition-all inline-flex items-center gap-2 cursor-pointer ${
                      filters.filterSubs
                        ? 'border-purple-700/60 bg-purple-950/40 text-purple-200 font-semibold'
                        : 'border-white/[0.08] bg-transparent text-zinc-300 hover:text-zinc-100 hover:bg-white/[0.03] font-medium'
                    }`}
                  >
                    <Check className="w-4 h-4 text-zinc-400 stroke-[2.5]" />
                    <span>{activeTab === 'podcasts' ? 'Com transcrição' : 'Legendas'}</span>
                  </button>
                )}
              </>
            )}

            {showFavoritesFilter && (
              <button
                type="button"
                onClick={() => onFilterChange('filterFavs', !filters.filterFavs)}
                className={`h-9 px-3.5 rounded-lg border text-sm transition-all inline-flex items-center gap-2 cursor-pointer ${
                  filters.filterFavs
                    ? 'border-rose-800/60 bg-rose-950/40 text-rose-200 font-semibold'
                    : 'border-white/[0.08] bg-transparent text-zinc-300 hover:text-zinc-100 hover:bg-white/[0.03] font-medium'
                }`}
              >
                <Heart className="w-4 h-4 text-rose-500 fill-current" />
                <span>Favoritos</span>
              </button>
            )}

            {isFiltering && (
              <button
                type="button"
                onClick={onResetFilters}
                className="h-9 px-3.5 text-sm font-semibold text-purple-400 hover:text-purple-300 transition-colors inline-flex items-center cursor-pointer"
              >
                Limpar filtros
              </button>
            )}
          </div>

          {/* Ordenação Desktop */}
          <div className="flex items-center gap-2.5 flex-shrink-0">
            <span className="text-sm font-medium text-zinc-400">Ordenar:</span>
            <div className="relative" ref={sortRef}>
              <button
                type="button"
                onClick={() => setSortOpen((prev) => !prev)}
                aria-expanded={sortOpen}
                aria-haspopup="listbox"
                className={`h-9 px-3.5 rounded-lg bg-[#111114] border text-sm font-medium text-zinc-200 inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                  sortOpen ? 'border-zinc-600 bg-[#16161a]' : 'border-white/[0.08] hover:border-zinc-700'
                }`}
              >
                <span>{SORT_LABELS[effectiveSortBy] || 'Nome (A-Z)'}</span>
                <ChevronDown
                  className={`w-4 h-4 text-zinc-400 transition-transform duration-150 ${
                    sortOpen ? 'rotate-180 text-zinc-200' : ''
                  }`}
                />
              </button>

              {sortOpen && (
                <div
                  role="listbox"
                  className="absolute right-0 mt-1.5 w-52 bg-[#121215] border border-zinc-800 rounded-xl p-1.5 shadow-2xl shadow-black/60 z-50 animate-in fade-in zoom-in-95 duration-100 space-y-1"
                >
                  {sortOptions.map(({ value, label }) => {
                    const isSelected = effectiveSortBy === value;
                    return (
                      <button
                        key={value}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          onFilterChange('sortBy', value);
                          setSortOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium cursor-pointer text-left transition-colors ${
                          isSelected
                            ? 'text-zinc-100 bg-zinc-800/80'
                            : 'text-zinc-300 hover:text-zinc-100 hover:bg-zinc-800/40'
                        }`}
                      >
                        <span>{label}</span>
                        {isSelected && <Check className="w-4 h-4 text-purple-400 flex-shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sheet de Ordenação Mobile (< 768px) */}
      <Sheet open={sortSheetOpen} onOpenChange={setSortSheetOpen}>
        <SheetContent className="p-5 pb-7 bg-[#121215] border-t border-zinc-800 rounded-t-[24px] flex flex-col">
          <div className="flex items-center justify-between px-1 mb-3">
            <h2 className="text-base font-bold text-zinc-100">Ordenar por</h2>
          </div>
          <div className="space-y-1" role="listbox" aria-label="Ordenar por">
            {sortOptions.map(({ value, label }) => {
              const isSelected = effectiveSortBy === value;
              return (
                <button
                  key={value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onFilterChange('sortBy', value);
                    setSortSheetOpen(false);
                  }}
                  className={`w-full min-h-[48px] flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium cursor-pointer text-left transition-colors ${
                    isSelected
                      ? 'text-zinc-100 bg-zinc-800/80'
                      : 'text-zinc-300 hover:text-zinc-100 hover:bg-zinc-800/40'
                  }`}
                >
                  <span>{label}</span>
                  {isSelected && <Check className="w-4 h-4 text-purple-400 flex-shrink-0" />}
                </button>
              );
            })}
          </div>
        </SheetContent>
      </Sheet>

      {/* Bottom Sheet Unificado de Filtros Mobile (< 768px) */}
      <MobileFilterSheet
        isOpen={filterSheetOpen}
        sessionKey={filterSheetSession}
        onClose={() => setFilterSheetOpen(false)}
        activeTab={activeTab}
        filters={filters}
        categoryItems={categoryItems}
        availableTopics={availableTopics}
        favorites={favorites}
        showFavoritesFilter={showFavoritesFilter}
        onApply={handleApplySheetFilters}
      />
    </section>
  );
};
