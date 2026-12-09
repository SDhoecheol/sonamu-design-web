import { useState, useMemo, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { supabase } from '../../lib/supabase';

const categories: Record<string, { name: string; sub: string[] }> = {
  book: { name: '도서/출판', sub: ['일반 책자', '도록', '보고서', '세미나 교재', '세무회계자료'] },
  leaflet: { name: '리플렛/포스터', sub: ['리플렛', '포스터'] },
  etc: { name: '기타 인쇄물', sub: ['서식', '명함', '봉투', '상장', '스티커'] },
  promo: { name: '판촉물', sub: ['쇼핑백', '달력', '물티슈'] },
  large: { name: '실사출력', sub: ['현수막/배너', '사인물', '부착물'] },
  package: { name: '패키지', sub: [] },
};

interface PortfolioItem {
  id: string;
  main: string;
  sub: string;
  title: string;
  image: string;
}

const Portfolio = () => {
  const [allItems, setAllItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadedIds, setLoadedIds] = useState<Record<string, boolean>>({});
  const [activeMain, setActiveMain] = useState('all');
  const [activeSub, setActiveSub] = useState('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const lastIndexRef = useRef<number>(0);
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const fetchPortfolios = async () => {
      try {
        const { data } = await supabase
          .from('portfolios')
          .select('*')
          .order('created_at', { ascending: false });

        if (data) {
          const items = data.map((d: any) => ({
            id: d.id,
            main: d.category,
            sub: d.sub_category || '',
            title: d.title,
            image: d.image_url,
          }));
          setAllItems(items);
        }
      } catch (e) {
        console.error('Failed to fetch portfolios:', e);
      } finally {
        setLoading(false);
      }
    };
    fetchPortfolios();
  }, []);

  // 기본 소분류 + DB에 실제 등록된 소분류를 자동 병합 (누락 방지)
  const activeSubList = useMemo(() => {
    if (activeMain === 'all') return [];
    const baseSubs = categories[activeMain]?.sub || [];
    const dbSubs = allItems
      .filter((item) => item.main === activeMain && item.sub.trim() !== '')
      .map((item) => item.sub.trim());
    return Array.from(new Set([...baseSubs, ...dbSubs]));
  }, [activeMain, allItems]);

  const filteredItems = useMemo(() => {
    return allItems.filter((item) => {
      if (activeMain !== 'all' && item.main !== activeMain) return false;
      if (activeSub !== 'all' && item.sub !== activeSub) return false;
      return true;
    });
  }, [activeMain, activeSub, allItems]);

  if (selectedIndex !== null) {
    lastIndexRef.current = selectedIndex;
  }

  const displayIndex = selectedIndex !== null ? selectedIndex : lastIndexRef.current;
  const displayItem = filteredItems[displayIndex];

  useEffect(() => {
    if (selectedIndex !== null && filteredItems[selectedIndex]) {
      const item = filteredItems[selectedIndex];
      if (item.id) {
        const trackView = async () => {
          const sessionKey = `viewed_portfolio_${item.id}`;
          if (!sessionStorage.getItem(sessionKey)) {
            try {
              await supabase.rpc('increment_portfolio_views', { p_id: item.id });
              sessionStorage.setItem(sessionKey, 'true');
            } catch (e) {
              console.error('Failed to track portfolio view', e);
            }
          }
        };
        trackView();
      }
    }
  }, [selectedIndex, filteredItems]);

  // 라이트박스 열림 시 배경 스크롤 잠금
  useEffect(() => {
    if (selectedIndex !== null) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [selectedIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowLeft')
        setSelectedIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : filteredItems.length - 1));
      if (e.key === 'ArrowRight')
        setSelectedIndex((prev) => (prev !== null && prev < filteredItems.length - 1 ? prev + 1 : 0));
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, filteredItems]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || filteredItems.length <= 1) return;
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(dx) < 40) return;
    if (dx > 0) {
      setSelectedIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : filteredItems.length - 1));
    } else {
      setSelectedIndex((prev) => (prev !== null && prev < filteredItems.length - 1 ? prev + 1 : 0));
    }
  };

  return (
    <section id="portfolio" className="tab-content active fade-enter px-5 sm:px-6 py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="sr-only">소나무디자인 포트폴리오</h1>

        {/* 대분류 탭 */}
        <div className="flex flex-wrap justify-center gap-1 sm:gap-2 mb-4 border-b border-zinc-200 pb-3">
          <button
            type="button"
            className={`px-4 py-2 text-sm font-bold transition-colors border-b-2 -mb-[13px] ${
              activeMain === 'all'
                ? 'border-emerald-800 text-zinc-950'
                : 'border-transparent text-zinc-500 hover:text-zinc-900'
            }`}
            onClick={() => {
              setActiveMain('all');
              setActiveSub('all');
              setSelectedIndex(null);
            }}
          >
            전체
          </button>
          {Object.entries(categories).map(([key, cat]) => (
            <button
              type="button"
              key={key}
              className={`px-4 py-2 text-sm font-bold transition-colors border-b-2 -mb-[13px] ${
                activeMain === key
                  ? 'border-emerald-800 text-zinc-950'
                  : 'border-transparent text-zinc-500 hover:text-zinc-900'
              }`}
              onClick={() => {
                setActiveMain(key);
                setActiveSub('all');
                setSelectedIndex(null);
              }}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* 소분류 필터 */}
        {activeSubList.length > 0 && (
          <div className="flex justify-center flex-wrap gap-2 mt-5 fade-enter">
            <button
              type="button"
              className={`px-3.5 py-1.5 border rounded-md text-xs transition-colors ${
                activeSub === 'all'
                  ? 'border-zinc-900 bg-zinc-900 text-white font-semibold'
                  : 'border-zinc-200 text-zinc-600 hover:border-zinc-400'
              }`}
              onClick={() => {
                setActiveSub('all');
                setSelectedIndex(null);
              }}
            >
              전체
            </button>
            {activeSubList.map((sub) => (
              <button
                type="button"
                key={sub}
                className={`px-3.5 py-1.5 border rounded-md text-xs transition-colors ${
                  activeSub === sub
                    ? 'border-zinc-900 bg-zinc-900 text-white font-semibold'
                    : 'border-zinc-200 text-zinc-600 hover:border-zinc-400'
                }`}
                onClick={() => {
                  setActiveSub(sub);
                  setSelectedIndex(null);
                }}
              >
                {sub}
              </button>
            ))}
          </div>
        )}

        {/* 로딩 스켈레톤 / 빈 상태 / 포트폴리오 그리드 */}
        {loading ? (
          <div className="columns-2 md:columns-3 gap-6 lg:gap-10 mt-12 space-y-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="break-inside-avoid mb-8 text-left">
                <div
                  className={`w-full rounded-md bg-zinc-100 animate-pulse mb-3 ${
                    idx % 2 === 0 ? 'h-64' : 'h-52'
                  }`}
                />
                <div className="h-3 w-20 bg-zinc-100 rounded animate-pulse mb-2" />
                <div className="h-4 w-3/4 bg-zinc-100 rounded animate-pulse" />
              </div>
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="py-24 text-zinc-400 text-center text-sm">
            <p>등록된 작업물이 없습니다.</p>
          </div>
        ) : (
          <div className="columns-2 md:columns-3 gap-6 lg:gap-10 mt-12 sm:mt-14 space-y-8">
            {filteredItems.map((item, idx) => {
              const itemKey = item.id || `${item.main}-${item.title}`;
              const isLoaded = Boolean(loadedIds[itemKey]);
              const categoryLabel = categories[item.main]?.name || item.main;

              return (
                <div
                  key={itemKey}
                  onClick={() => setSelectedIndex(idx)}
                  className="break-inside-avoid fade-enter flex flex-col group/card cursor-pointer text-left mb-8"
                >
                  <div
                    className={`bg-zinc-100 rounded-md mb-3 overflow-hidden border border-zinc-200/70 transition-colors group-hover/card:border-zinc-300 relative ${
                      isLoaded ? '' : 'min-h-[180px]'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      onLoad={() =>
                        setLoadedIds((prev) => (prev[itemKey] ? prev : { ...prev, [itemKey]: true }))
                      }
                      className="w-full h-auto object-cover group-hover/card:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                  <p className="text-xs font-medium text-zinc-500 mb-1">
                    {categoryLabel}
                    {item.sub ? ` · ${item.sub}` : ''}
                  </p>
                  <h2 className="font-bold text-sm sm:text-[15px] text-zinc-900 group-hover/card:text-emerald-800 transition-colors leading-snug">
                    {item.title}
                  </h2>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox / Modal */}
      {typeof document !== 'undefined'
        ? createPortal(
            <AnimatePresence>
              {selectedIndex !== null && displayItem && (
                <div
                  className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-12"
                  style={{ position: 'fixed' }}
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                >
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/95 cursor-pointer"
                    onClick={() => setSelectedIndex(null)}
                  />

                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.2 }}
                    className="relative z-10 max-w-6xl w-full h-full flex flex-col items-center justify-center pointer-events-none"
                  >
                    <img
                      src={displayItem.image}
                      alt={displayItem.title}
                      className="max-h-[78vh] max-w-full object-contain pointer-events-auto shadow-2xl rounded-md"
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-5 text-center pointer-events-auto px-4"
                    >
                      <p className="text-zinc-400 text-xs sm:text-sm mb-1.5">
                        {categories[displayItem.main]?.name || displayItem.main}
                        {displayItem.sub ? ` · ${displayItem.sub}` : ''}
                      </p>
                      <h3 className="text-white text-lg sm:text-2xl font-bold">{displayItem.title}</h3>
                    </motion.div>
                  </motion.div>

                  {/* Navigation arrows */}
                  {filteredItems.length > 1 && (
                    <>
                      <div className="absolute inset-y-0 left-2 md:left-8 flex items-center z-20">
                        <button
                          type="button"
                          aria-label="이전 포트폴리오 보기"
                          className="p-2 md:p-3.5 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md transition-colors cursor-pointer border border-white/10"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedIndex((prev) =>
                              prev !== null && prev > 0 ? prev - 1 : filteredItems.length - 1
                            );
                          }}
                        >
                          <span className="material-symbols-outlined text-2xl md:text-3xl block leading-none">
                            chevron_left
                          </span>
                        </button>
                      </div>
                      <div className="absolute inset-y-0 right-2 md:right-8 flex items-center z-20">
                        <button
                          type="button"
                          aria-label="다음 포트폴리오 보기"
                          className="p-2 md:p-3.5 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md transition-colors cursor-pointer border border-white/10"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedIndex((prev) =>
                              prev !== null && prev < filteredItems.length - 1 ? prev + 1 : 0
                            );
                          }}
                        >
                          <span className="material-symbols-outlined text-2xl md:text-3xl block leading-none">
                            chevron_right
                          </span>
                        </button>
                      </div>
                    </>
                  )}

                  {/* Close button */}
                  <button
                    type="button"
                    aria-label="포트폴리오 상세 닫기"
                    className="absolute top-4 right-4 md:top-8 md:right-8 z-20 p-2 md:p-3 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md transition-colors cursor-pointer border border-white/10"
                    onClick={() => setSelectedIndex(null)}
                  >
                    <span className="material-symbols-outlined text-2xl block leading-none">close</span>
                  </button>
                </div>
              )}
            </AnimatePresence>,
            document.body
          )
        : null}
    </section>
  );
};

export default Portfolio;
