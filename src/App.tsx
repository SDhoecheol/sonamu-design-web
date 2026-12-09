import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import { supabase } from './lib/supabase';

function App() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    const routeMeta: Record<string, { title: string; description: string; canonical: string }> = {
      '/': {
        title: '소나무디자인 | 인천 공공기관·기업 인쇄 및 보고서·백서 제작',
        description: '인천 미추홀구 소나무디자인. 보고서, 백서, 도록, 리플렛, 홍보물 기획·편집 디자인 및 사내 직접 인쇄.',
        canonical: 'https://www.sonamudesign.com/',
      },
      '/portfolio': {
        title: '포트폴리오 | 소나무디자인 - 공공기관·기업 인쇄 작업물',
        description: '관공서 사업보고서, 전시 도록, 리플렛, 현수막, 탁상달력 등 소나무디자인 인쇄 작업물.',
        canonical: 'https://www.sonamudesign.com/portfolio',
      },
      '/services': {
        title: '제작 안내 | 소나무디자인 - 인쇄·편집·공공기관 행정 서류',
        description: '도서·간행물, 리플렛, 탁상달력, 대형 실사출력 제작 사양 및 공공기관 행정 서류 안내.',
        canonical: 'https://www.sonamudesign.com/services',
      },
      '/contact': {
        title: '오시는 길 | 소나무디자인 - 인천 미추홀구 인쇄·디자인',
        description: '인천광역시 미추홀구 인주대로 304 영인빌딩 4층 소나무디자인 오시는 길 및 무료 주차 안내 (032-465-8195).',
        canonical: 'https://www.sonamudesign.com/contact',
      },
    };

    const meta = routeMeta[location.pathname] || {
      title: '소나무디자인 | 인천 공공기관·기업 인쇄 및 보고서·백서 제작',
      description: '인천 미추홀구 소나무디자인. 보고서, 백서, 도록, 리플렛, 홍보물 기획·편집 디자인 및 사내 직접 인쇄.',
      canonical: `https://www.sonamudesign.com${location.pathname === '/' ? '/' : location.pathname}`,
    };

    document.title = meta.title;

    const setMeta = (selector: string, attr: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('link[rel="canonical"]', 'href', meta.canonical);
    setMeta('meta[property="og:url"]', 'content', meta.canonical);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[name="twitter:title"]', 'content', meta.title);
    setMeta('meta[name="twitter:description"]', 'content', meta.description);
  }, [location.pathname]);

  useEffect(() => {
    const trackVisit = async () => {
      const now = new Date();
      const kstOffset = 9 * 60 * 60 * 1000;
      const kstDate = new Date(now.getTime() + kstOffset);
      const today = kstDate.toISOString().split('T')[0];

      const sessionKey = `visited_${today}`;

      if (!sessionStorage.getItem(sessionKey)) {
        try {
          await supabase.rpc('increment_daily_visit', { v_date: today });
          sessionStorage.setItem(sessionKey, 'true');
        } catch (e) {
          console.error('Visit tracking failed:', e);
        }
      }
    };

    trackVisit();
  }, []);

  const isHome = location.pathname === '/';

  return (
    <>
      <Header />
      <main className={isHome ? 'w-full' : 'w-full pt-20'}>
        <Outlet />
      </main>

      <footer className="w-full bg-zinc-950 text-zinc-400 py-12 px-6 text-center text-xs leading-relaxed border-t border-zinc-800/80">
        <div className="max-w-4xl mx-auto space-y-2">
          <p className="text-zinc-200 font-bold text-sm">소나무디자인</p>
          <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span>인천광역시 미추홀구 인주대로 304 영인빌딩 4층 402호, 405호</span>
            <span className="text-zinc-700 hidden sm:inline">|</span>
            <span>
              전화:{' '}
              <a href="tel:0324658195" className="text-zinc-300 hover:text-white transition-colors tabular-nums">
                032-465-8195
              </a>
            </span>
            <span className="text-zinc-700 hidden sm:inline">|</span>
            <span>
              이메일:{' '}
              <a href="mailto:jd0117108195@hanmail.net" className="text-zinc-300 hover:text-white transition-colors">
                jd0117108195@hanmail.net
              </a>
            </span>
          </p>
          <p className="text-[11px] text-zinc-500 pt-2 font-mont tracking-wider">
            © {new Date().getFullYear()} SONAMU DESIGN. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
