import { useEffect } from 'react';
import toast from 'react-hot-toast';

const ADDRESS_TEXT = '인천광역시 미추홀구 인주대로 304 영인빌딩 4층 402호, 405호';

const Contact = () => {
  useEffect(() => {
    const initMap = async () => {
      try {
        // @ts-ignore
        const { Map } = await window.google.maps.importLibrary('maps');
        const position = { lat: 37.45174231, lng: 126.6701959 };

        const mapEl = document.getElementById('map');
        if (!mapEl) return;

        const map = new Map(mapEl, {
          zoom: 16,
          center: position,
        });

        // @ts-ignore
        new window.google.maps.Marker({
          map,
          position,
          title: '소나무디자인',
        });
      } catch (e) {
        console.error('Failed to initialize map:', e);
      }
    };
    initMap();
  }, []);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(ADDRESS_TEXT);
      toast.success('주소가 복사되었습니다.');
    } catch {
      toast.error('주소 복사에 실패했습니다.');
    }
  };

  return (
    <section id="contact" className="tab-content fade-enter bg-[#FAF9F6] py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight">
            오시는 길
          </h1>
          <p className="text-zinc-500 mt-2 text-sm sm:text-base">
            방문 전 연락 주시면 상담이 수월합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12 items-start">
          {/* Left: Editorial Hairline Info Table */}
          <div className="lg:col-span-2 flex flex-col">
            <dl className="border-t-2 border-zinc-900 divide-y divide-zinc-200/90 text-sm">
              <div className="py-5 grid grid-cols-12 gap-3 items-baseline">
                <dt className="col-span-3 font-bold text-zinc-900">주소</dt>
                <dd className="col-span-9 text-zinc-700 leading-relaxed">
                  <p>{ADDRESS_TEXT}</p>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:text-emerald-950 underline underline-offset-4 cursor-pointer"
                  >
                    주소 복사
                  </button>
                </dd>
              </div>

              <div className="py-5 grid grid-cols-12 gap-3 items-baseline">
                <dt className="col-span-3 font-bold text-zinc-900">주차</dt>
                <dd className="col-span-9 text-zinc-700 leading-relaxed">
                  지상 무료 주차 (8대)
                </dd>
              </div>

              <div className="py-5 grid grid-cols-12 gap-3 items-baseline">
                <dt className="col-span-3 font-bold text-zinc-900">대중교통</dt>
                <dd className="col-span-9 text-zinc-700 leading-relaxed space-y-1">
                  <p>석락아파트 정류장 도보 1분 · 용일사거리 정류장 도보 5분</p>
                  <p className="text-zinc-500">인천 2호선 시민공원역</p>
                </dd>
              </div>

              <div className="py-5 grid grid-cols-12 gap-3 items-baseline">
                <dt className="col-span-3 font-bold text-zinc-900">영업시간</dt>
                <dd className="col-span-9 text-zinc-700 leading-relaxed space-y-1">
                  <p className="tabular-nums">평일 09:00 – 18:00 (점심 12:00 – 13:00)</p>
                  <p className="text-zinc-500 text-xs">토 · 일 · 공휴일 휴무</p>
                </dd>
              </div>

              <div className="py-5 grid grid-cols-12 gap-3 items-baseline">
                <dt className="col-span-3 font-bold text-zinc-900">연락처</dt>
                <dd className="col-span-9 text-zinc-700 leading-relaxed space-y-1.5">
                  <p>
                    <a
                      href="tel:0324658195"
                      className="text-zinc-950 font-bold hover:text-emerald-800 transition-colors tabular-nums"
                    >
                      032-465-8195
                    </a>
                  </p>
                  <p className="break-all">
                    <a
                      href="mailto:jd0117108195@hanmail.net"
                      className="text-zinc-600 hover:text-emerald-800 hover:underline underline-offset-4 transition-colors"
                    >
                      jd0117108195@hanmail.net
                    </a>
                  </p>
                </dd>
              </div>
            </dl>

            {/* 외부 지도 바로가기 */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={`https://map.naver.com/p/search/${encodeURIComponent('인천 미추홀구 인주대로 304 영인빌딩')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center px-4 py-3 bg-zinc-900 hover:bg-emerald-900 text-white rounded-lg text-sm font-semibold transition-colors"
              >
                네이버 지도
              </a>
              <a
                href={`https://map.kakao.com/link/map/${encodeURIComponent('소나무디자인')},37.45174231,126.6701959`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center px-4 py-3 border border-zinc-300 bg-white hover:border-zinc-900 text-zinc-900 rounded-lg text-sm font-semibold transition-colors"
              >
                카카오맵
              </a>
            </div>
          </div>

          {/* Right: Google Map */}
          <div className="lg:col-span-3 min-h-[420px] sm:min-h-[500px] rounded-md overflow-hidden border border-zinc-200 bg-zinc-100">
            <div id="map" className="w-full h-full min-h-[420px] sm:min-h-[500px]" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
