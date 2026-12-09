import React, { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CardSlider, type DeckCard } from '../ui/card-slider';

const deckCards: DeckCard[] = [
  {
    id: 'gov-leaflet',
    title: '미추홀구 도시농업 리플렛',
    location: '리플렛',
    tag: '관공서',
    imageSrc: '/images/portfolio/미추홀구_도시농업_리플렛.jpg',
  },
  {
    id: 'corp-brochure',
    title: '계양구가족센터 사업보고서',
    location: '사업보고서',
    tag: '기관',
    imageSrc: '/images/portfolio/계양구가족센터_사업보고서.jpg',
  },
  {
    id: 'event-poster',
    title: '우리동네 시청 현수막',
    location: '현수막',
    tag: '행사',
    imageSrc: '/images/portfolio/인천광역시_우리동네시청_현수막.jpg',
  },
  {
    id: 'brand-package',
    title: '인천소방본부 달력',
    location: '탁상달력',
    tag: '기관',
    imageSrc: '/images/portfolio/인천소방본부_2024_달력.jpg',
  },
  {
    id: 'business-cards',
    title: '인성여고 홍보책자',
    location: '홍보책자',
    tag: '학교',
    imageSrc: '/images/portfolio/인성여자고등학교_홍보책자.jpg',
  },
];

const capabilityRows = [
  {
    label: '책자 · 간행물',
    detail: '사업보고서, 백서, 전시 도록, 자료집, 교지 (무선 · 중철 · 스프링 제본)',
  },
  {
    label: '홍보 인쇄물',
    detail: '리플렛, 브로슈어, 포스터, 소식지',
  },
  {
    label: '서식 · 판촉물',
    detail: '탁상달력, 쇼핑백, 양식지, 명함 · 봉투',
  },
  {
    label: '실사출력',
    detail: '행사 현수막, 배너, 안내 보드',
  },
  {
    label: '행정 서류',
    detail: '견적서 · 비교견적서 · 승낙사항 · 전자세금계산서 · 중소기업확인서 · 나라장터',
  },
];

const Home: React.FC = () => {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const sloganRef = useRef<HTMLDivElement>(null);
  const promptRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const animFrameRef = useRef<number | null>(null);
  const lastSizeRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 });

  const drawTextWithTracking = (
    ctx: CanvasRenderingContext2D,
    text: string,
    centerX: number,
    y: number,
    tracking: number
  ) => {
    const chars = Array.from(text);
    const widths = chars.map((ch) => ctx.measureText(ch).width);
    const totalWidth = widths.reduce((acc, w) => acc + w, 0) + (chars.length - 1) * tracking;
    let curX = centerX - totalWidth / 2;

    for (let i = 0; i < chars.length; i++) {
      ctx.fillText(chars[i], curX, y);
      curX += widths[i] + tracking;
    }
  };

  const renderCanvas = (progress: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    const rawW = window.innerWidth;
    const rawH = window.innerHeight;

    // 모바일 주소창 숨김/표시에 따른 미세한 세로 리사이즈(<120px) 시 캔버스 깜빡임 방지
    const prev = lastSizeRef.current;
    const shouldResize =
      prev.w === 0 || prev.w !== rawW || Math.abs(prev.h - rawH) >= 120;

    const w = shouldResize ? rawW : prev.w;
    const h = shouldResize ? rawH : prev.h;

    if (shouldResize) {
      lastSizeRef.current = { w, h };
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    }

    const maskOpacity = Math.max(0, 1 - progress / 0.48) ** 1.6;
    canvas.style.opacity = String(maskOpacity);

    if (maskOpacity <= 0.005) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);

    const scale = 1 + Math.pow(progress, 0.75) * 14;
    const baseFontSize = Math.min(Math.max(w * 0.17, 56), 240);
    const fontSize = baseFontSize * scale;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = '#000000';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.font = `900 ${fontSize}px 'Montserrat', sans-serif`;

    const tracking = fontSize * -Math.min(0.2, 0.035 + (scale - 1) * 0.025);
    const lineHeight = fontSize * 0.78;
    const gap = lineHeight + fontSize * 0.08 + 12;
    const y1 = h / 2 + lineHeight / 2 - gap / 2;
    const y2 = y1 + gap;

    drawTextWithTracking(ctx, 'SONAMU', w / 2, y1, tracking);
    drawTextWithTracking(ctx, 'DESIGN', w / 2, y2, tracking);

    ctx.globalCompositeOperation = 'source-over';
    ctx.restore();
  };

  useEffect(() => {
    const handleScroll = () => {
      const hero = heroRef.current;
      if (!hero) return;

      const rect = hero.getBoundingClientRect();
      const maxScroll = hero.offsetHeight - window.innerHeight;
      if (maxScroll <= 0) return;

      const progress = Math.max(0, Math.min(1, -rect.top / maxScroll));

      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = requestAnimationFrame(() => {
        renderCanvas(progress);

        if (overlayRef.current) {
          const ov = 0.45 + Math.min(0.25, Math.max(0, (progress - 0.35) / 0.25) * 0.25);
          overlayRef.current.style.opacity = String(ov);
        }

        if (sloganRef.current) {
          let slOp = 0;
          if (progress >= 0.44 && progress <= 0.84) {
            slOp = Math.min(1, (progress - 0.44) / 0.16);
          } else if (progress > 0.84) {
            slOp = Math.max(0, 1 - (progress - 0.84) / 0.14);
          }
          const slY = (1 - Math.min(1, Math.max(0, (progress - 0.44) / 0.16))) * 30;
          sloganRef.current.style.opacity = String(slOp);
          sloganRef.current.style.transform = `translateY(${slY}px)`;
        }

        if (promptRef.current) {
          const promptOp = Math.max(0, 1 - progress / 0.06);
          promptRef.current.style.opacity = String(promptOp);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    handleScroll();
    document.fonts.ready.then(() => handleScroll());

    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => {});
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  return (
    <section id="home" className="tab-content active bg-white">
      {/* 1. Canvas Cutout Hero Track */}
      <div ref={heroRef} className="relative h-[320vh] bg-white">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-white">
          <div className="absolute inset-0 w-full h-full pointer-events-none">
            <video
              ref={videoRef}
              src="/videos/hero_main.mp4"
              poster="/images/hero.png"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="w-full h-full object-cover"
            />
          </div>

          <div
            ref={overlayRef}
            className="absolute inset-0 bg-zinc-950 pointer-events-none transition-opacity duration-150"
            style={{ opacity: 0.45 }}
          />

          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none z-10"
          />

          <div
            ref={sloganRef}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
            style={{ opacity: 0, transform: 'translateY(30px)' }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight tracking-tight mb-5 drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
              기획부터 디자인, 인쇄까지
            </h1>
            <p className="text-white/90 text-base sm:text-xl md:text-2xl font-medium tracking-wide max-w-2xl leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
              보고서 · 도록 · 리플렛 · 홍보물
            </p>
          </div>

          <div
            ref={promptRef}
            aria-hidden="true"
            className="absolute bottom-8 z-20 flex flex-col items-center pointer-events-none transition-opacity duration-150"
            style={{ opacity: 1 }}
          >
            <span className="material-symbols-outlined text-zinc-400 animate-bounce text-2xl">
              keyboard_arrow_down
            </span>
          </div>
        </div>
      </div>

      {/* 2. 포트폴리오 슬라이더 */}
      <div className="w-full bg-zinc-950 py-24 sm:py-28 overflow-hidden text-center">
        <div className="mb-12 px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-3">
            포트폴리오
          </h2>
          <p className="text-zinc-400 text-sm md:text-base max-w-xl mx-auto">
            관공서 · 기업 · 학교 작업물
          </p>
        </div>

        <div className="max-w-6xl mx-auto flex justify-center mb-12 px-4">
          <CardSlider
            cards={deckCards}
            label="포트폴리오"
            onActiveCardClick={() => navigate('/portfolio')}
          />
        </div>

        <Link
          to="/portfolio"
          className="px-7 py-3.5 bg-white hover:bg-zinc-100 text-zinc-950 rounded-full text-sm font-bold transition-colors inline-flex items-center gap-2 cursor-pointer"
        >
          <span>전체 보기</span>
          <span className="material-symbols-outlined text-base">arrow_forward</span>
        </Link>
      </div>

      {/* 3. 제작 품목 및 업무 안내 (편집형 구분선 레이아웃) */}
      <div className="w-full bg-[#FAF9F6] text-zinc-900 py-24 px-6 border-t border-zinc-200/80">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight mb-10">
            제작 안내
          </h2>

          <dl className="border-t border-zinc-900 divide-y divide-zinc-200">
            {capabilityRows.map((row) => (
              <div
                key={row.label}
                className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-6 items-baseline"
              >
                <dt className="sm:col-span-3 text-sm font-bold text-zinc-900">
                  {row.label}
                </dt>
                <dd className="sm:col-span-9 text-sm text-zinc-600 leading-relaxed">
                  {row.detail}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap items-center gap-3 sm:justify-end">
            <a
              href="tel:0324658195"
              className="px-6 py-3 bg-zinc-900 hover:bg-emerald-900 text-white rounded-lg text-sm font-semibold transition-colors tabular-nums"
            >
              전화 문의 032-465-8195
            </a>
            <Link
              to="/contact"
              className="px-6 py-3 border border-zinc-300 bg-white hover:border-zinc-900 text-zinc-800 rounded-lg text-sm font-semibold transition-colors"
            >
              오시는 길
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
