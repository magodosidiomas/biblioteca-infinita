import React, { useMemo, useRef, useState } from 'react';
import { Check, Search, X } from 'lucide-react';
import { Sheet, SheetContent } from './ui/sheet';
import type { ChannelItem, FilterState, MediaCategory } from '../types/content';
import { countActiveFilters, matchesChannelFilters } from '../utils/filterChannels';

interface MobileFilterSheetProps {
  isOpen: boolean;
  sessionKey: number;
  onClose: () => void;
  activeTab: MediaCategory;
  filters: FilterState;
  categoryItems: ChannelItem[];
  availableTopics: string[];
  favorites?: string[];
  showFavoritesFilter?: boolean;
  onApply: (nextFilters: FilterState) => void;
}

const PRONUNCIA_TYPE_FILTERS: { tag: string; label: string }[] = [
  { tag: 'Vídeo', label: 'Vídeos' },
  { tag: 'Artigo', label: 'Artigos' },
  { tag: 'Site', label: 'Sites' },
  { tag: 'App', label: 'Apps' },
];

function getUnitLabels(activeTab: MediaCategory): { singular: string; plural: string } {
  if (activeTab === 'series' || activeTab === 'movies') return { singular: 'título', plural: 'títulos' };
  if (activeTab === 'podcasts') return { singular: 'podcast', plural: 'podcasts' };
  if (activeTab === 'pronuncia') return { singular: 'item', plural: 'itens' };
  if (activeTab === 'sites') return { singular: 'site', plural: 'sites' };
  if (activeTab === 'professores') return { singular: 'professor', plural: 'professores' };
  return { singular: 'canal', plural: 'canais' };
}

export const MobileFilterSheet: React.FC<MobileFilterSheetProps> = ({
  isOpen,
  sessionKey,
  onClose,
  activeTab,
  filters,
  categoryItems,
  availableTopics,
  favorites,
  showFavoritesFilter = true,
  onApply,
}) => {
  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="!h-[85dvh] min-h-[70dvh] max-h-[88dvh] p-5 bg-[#121215] border-t border-zinc-800 rounded-t-[24px] flex flex-col">
        <MobileFilterSheetBody
          key={sessionKey}
          onClose={onClose}
          activeTab={activeTab}
          filters={filters}
          categoryItems={categoryItems}
          availableTopics={availableTopics}
          favorites={favorites}
          showFavoritesFilter={showFavoritesFilter}
          onApply={onApply}
        />
      </SheetContent>
    </Sheet>
  );
};

type MobileFilterSheetBodyProps = Omit<MobileFilterSheetProps, 'isOpen' | 'sessionKey'>;

const MobileFilterSheetBody: React.FC<MobileFilterSheetBodyProps> = ({
  onClose,
  activeTab,
  filters,
  categoryItems,
  availableTopics,
  favorites,
  showFavoritesFilter = true,
  onApply,
}) => {
  const [draft, setDraft] = useState<FilterState>(() => ({
    ...filters,
    selectedTopics: [...(filters.selectedTopics || [])],
  }));
  const [topicSearch, setTopicSearch] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  const isPosterTab = activeTab === 'series' || activeTab === 'movies';
  const isPronunciaTab = activeTab === 'pronuncia';

  const handleClearDraft = () => {
    setDraft((prev) => ({
      ...prev,
      filterBeginner: false,
      filterOriginalAudio: false,
      filterSubs: false,
      filterFavs: false,
      selectedTopics: [],
    }));
  };

  const toggleTopic = (topic: string) => {
    setDraft((prev) => {
      const current = prev.selectedTopics || [];
      const next = current.includes(topic)
        ? current.filter((t) => t !== topic)
        : [...current, topic];
      return { ...prev, selectedTopics: next };
    });
  };

  const draftWithLiveQuery = useMemo(
    () => ({ ...draft, searchQuery: filters.searchQuery }),
    [draft, filters.searchQuery]
  );

  const topicCounts = useMemo(() => {
    const baseItems = categoryItems.filter((item) =>
      matchesChannelFilters(item, draftWithLiveQuery, { ignoreTopics: true, favorites })
    );
    const counts: Record<string, number> = {};
    for (const topic of availableTopics) {
      counts[topic] = 0;
    }
    for (const item of baseItems) {
      for (const topic of item.topics || []) {
        if (counts[topic] !== undefined) counts[topic]++;
      }
    }
    return counts;
  }, [categoryItems, availableTopics, draftWithLiveQuery, favorites]);

  const filteredTopics = useMemo(() => {
    const q = topicSearch.toLowerCase().trim();
    const list = q
      ? availableTopics.filter((t) => t.toLowerCase().includes(q))
      : availableTopics;
    return [...list].sort((a, b) => {
      const aHas = (topicCounts[a] || 0) > 0 ? 1 : 0;
      const bHas = (topicCounts[b] || 0) > 0 ? 1 : 0;
      if (bHas !== aHas) return bHas - aHas;
      return a.localeCompare(b);
    });
  }, [availableTopics, topicSearch, topicCounts]);

  const draftMatchCount = useMemo(
    () =>
      categoryItems.filter((item) =>
        matchesChannelFilters(item, draftWithLiveQuery, { favorites })
      ).length,
    [categoryItems, draftWithLiveQuery, favorites]
  );

  const hasDraftFilters = countActiveFilters(draft, activeTab, showFavoritesFilter) > 0;
  const units = getUnitLabels(activeTab);

  const handlePrimaryAction = () => {
    if (draftMatchCount === 0) {
      handleClearDraft();
      return;
    }
    onApply(draftWithLiveQuery);
    onClose();
  };

  return (
    <>
      <div className="flex items-center justify-between px-1 mb-4 shrink-0">
        <h2 className="text-base font-bold text-zinc-100">Filtros</h2>
        {hasDraftFilters && (
          <button
            type="button"
            onClick={handleClearDraft}
            className="text-sm font-medium text-zinc-400 hover:text-zinc-200 transition-colors whitespace-nowrap cursor-pointer px-2 py-1"
          >
            Limpar
          </button>
        )}
      </div>

      <div data-vaul-no-drag className="flex-1 min-h-0 overflow-y-auto custom-scroll pr-1 space-y-5">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2.5 px-1">
            {isPronunciaTab ? 'Formato' : 'Filtros rápidos'}
          </div>
          <div className="flex flex-wrap gap-2">
            {isPronunciaTab ? (
              PRONUNCIA_TYPE_FILTERS.map(({ tag, label }) => {
                const active = (draft.selectedTopics || []).includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTopic(tag)}
                    className={`h-9 px-3.5 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-purple-700/60 bg-purple-950/40 text-purple-200 font-semibold'
                        : 'border-white/[0.08] bg-transparent text-zinc-300 hover:text-zinc-100'
                    }`}
                  >
                    {label}
                  </button>
                );
              })
            ) : (
              <>
                {activeTab !== 'professores' && (
                  <button
                    type="button"
                    onClick={() => setDraft((prev) => ({ ...prev, filterBeginner: !prev.filterBeginner }))}
                    className={`h-9 px-3.5 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                      draft.filterBeginner
                        ? 'border-emerald-700/60 bg-[#152319] text-emerald-300 font-semibold'
                        : 'border-white/[0.08] bg-transparent text-zinc-300 hover:text-zinc-100'
                    }`}
                  >
                    Para iniciantes
                  </button>
                )}

                {isPosterTab && (
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((prev) => ({ ...prev, filterOriginalAudio: !prev.filterOriginalAudio }))
                    }
                    className={`h-9 px-3.5 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                      draft.filterOriginalAudio
                        ? 'border-emerald-700/60 bg-[#152319] text-emerald-300 font-semibold'
                        : 'border-white/[0.08] bg-transparent text-zinc-300 hover:text-zinc-100'
                    }`}
                  >
                    Apenas Áudio Original
                  </button>
                )}

                {activeTab !== 'sites' && (
                  <button
                    type="button"
                    onClick={() => setDraft((prev) => ({ ...prev, filterSubs: !prev.filterSubs }))}
                    className={`h-9 px-3.5 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                      draft.filterSubs
                        ? 'border-purple-700/60 bg-purple-950/40 text-purple-200 font-semibold'
                        : 'border-white/[0.08] bg-transparent text-zinc-300 hover:text-zinc-100'
                    }`}
                  >
                    {activeTab === 'podcasts' ? 'Com transcrição' : 'Com legendas'}
                  </button>
                )}
              </>
            )}

            {showFavoritesFilter && (
              <button
                type="button"
                onClick={() => setDraft((prev) => ({ ...prev, filterFavs: !prev.filterFavs }))}
                className={`h-9 px-3.5 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                  draft.filterFavs
                    ? 'border-rose-800/60 bg-rose-950/40 text-rose-200 font-semibold'
                    : 'border-white/[0.08] bg-transparent text-zinc-300 hover:text-zinc-100'
                }`}
              >
                Favoritos
              </button>
            )}
          </div>
        </div>

        {!isPronunciaTab && availableTopics.length > 0 && (
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2.5 px-1">
              Categorias
            </div>
            <div className="relative mb-2.5">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none shrink-0" />
              <input
                ref={searchInputRef}
                type="search"
                enterKeyHint="search"
                value={topicSearch}
                onChange={(e) => setTopicSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') searchInputRef.current?.blur();
                }}
                placeholder="Buscar categoria..."
                className="w-full h-10 pl-9 pr-9 bg-transparent border border-white/[0.08] focus:border-purple-500 rounded-lg text-base text-zinc-200 placeholder-zinc-500 focus:outline-none transition-colors"
              />
              {topicSearch && (
                <button
                  type="button"
                  aria-label="Limpar busca de categoria"
                  onClick={() => {
                    setTopicSearch('');
                    searchInputRef.current?.focus();
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg flex items-center justify-center text-zinc-400 hover:text-zinc-200 cursor-pointer"
                >
                  <X className="w-4 h-4 shrink-0" />
                </button>
              )}
            </div>

            <div className="space-y-1 py-1">
              {filteredTopics.length === 0 ? (
                <div className="py-6 text-center text-sm text-zinc-400">
                  Nenhuma categoria encontrada
                </div>
              ) : (
                filteredTopics.map((topic) => {
                  const isSelected = (draft.selectedTopics || []).includes(topic);
                  const count = topicCounts[topic] || 0;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => toggleTopic(topic)}
                      className={`w-full min-h-[44px] px-3.5 py-2 rounded-xl text-left text-sm font-medium flex items-center justify-between transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-zinc-800/70 text-zinc-100 font-semibold'
                          : 'bg-transparent hover:bg-white/[0.04] text-zinc-300 hover:text-zinc-100'
                      } ${count === 0 && !isSelected ? 'opacity-40' : ''}`}
                    >
                      <span>
                        {topic}{' '}
                        <span className="text-zinc-400 font-normal">({count})</span>
                      </span>
                      {isSelected ? (
                        <Check className="w-4 h-4 text-purple-400 shrink-0" />
                      ) : (
                        <span className="w-4 h-4 shrink-0" />
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>

      <div className="pt-3 mt-auto shrink-0">
        <button
          type="button"
          onClick={handlePrimaryAction}
          className="w-full h-11 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition-colors cursor-pointer flex items-center justify-center shadow-lg shadow-purple-950/40"
        >
          {draftMatchCount === 0
            ? 'Nenhum resultado — Limpar filtros'
            : `Ver ${draftMatchCount} ${draftMatchCount === 1 ? units.singular : units.plural}`}
        </button>
      </div>
    </>
  );
};
