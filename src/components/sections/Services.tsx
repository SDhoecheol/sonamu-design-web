import { Link } from 'react-router-dom';

interface ServiceItem {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  items: string[];
  specs: { label: string; value: string }[];
}

const serviceList: ServiceItem[] = [
  {
    id: 'editorial',
    category: '도서 · 책자 · 간행물',
    title: '보고서 · 백서 · 도록 인쇄',
    description:
      '공공기관 사업보고서, 연구백서, 전시 도록, 세미나 자료집 등 책자를 기획·조판하여 사내 설비로 직접 인쇄·제본합니다.',
    image: '/images/portfolio/계양구가족센터_사업보고서.jpg',
    items: ['사업보고서 · 연구백서', '전시 도록 · 자료집', '사규집 · 업무 매뉴얼', '학교 교지 · 문집'],
    specs: [
      { label: '제본 방식', value: '무선제본, 중철제본, 트윈와이어/스프링' },
      { label: '주요 용지', value: '모조지(백색/미색), 스노우, 랑데뷰, 아르떼' },
      { label: '표지 후가공', value: '무광/유광 코팅, 부분 UV 에폭시, 박가공, 날개' },
    ],
  },
  {
    id: 'leaflet',
    category: '리플렛 · 브로슈어 · 홍보물',
    title: '리플렛 · 팜플렛 · 브로슈어',
    description:
      '정책 안내 리플렛과 기관·기업 브로슈어를 용도에 맞게 편집하고, 두꺼운 종이도 접힘선이 터지지 않도록 오시 가공 후 마감합니다.',
    image: '/images/portfolio/미추홀구_도시농업_리플렛.jpg',
    items: ['2단 · 3단 · 4단 접지 리플렛', '기관 · 기업 브로슈어', '사업 안내 팜플렛', '정기 소식지'],
    specs: [
      { label: '접지 가공', value: '정밀 오시, N접지, 대문접지, 병풍접지' },
      { label: '주요 용지', value: '랑데뷰 160~240g, 스노우 150~250g, FSC 친환경지' },
      { label: '인쇄 특성', value: '사내 디지털 프레스 교정 출력 및 색감 확인' },
    ],
  },
  {
    id: 'stationery',
    category: '서식 · 판촉물 · 기념품',
    title: '탁상달력 · 쇼핑백 · 서식류',
    description:
      '기관·기업 맞춤 탁상달력과 행사용 쇼핑백, 행정 서식류를 일정에 맞춰 제작합니다.',
    image: '/images/portfolio/인천소방본부_2024_달력.jpg',
    items: ['기관 · 기업 탁상달력', '행사용 맞춤 쇼핑백', '양식지 · 서식 · NCR 전표', '행정 봉투 · 바인더'],
    specs: [
      { label: '달력 사양', value: '삼각대 레더지/싸바리, 트윈링 제본, 박가공' },
      { label: '쇼핑백 사양', value: '아트/스노우지, 바닥 보강, 브레이드 끈' },
      { label: '서식 사양', value: '상철/좌철 풀제본, 미싱선 가공, 넘버링' },
    ],
  },
  {
    id: 'signage',
    category: '실사출력 · 현수막 · 배너',
    title: '대형 현수막 · X배너 · 실사출력',
    description:
      '행사장 대형 현수막, 실내외 배너, 폼보드·포맥스 안내판을 사내 대형 플로터로 출력하고 마감 가공합니다.',
    image: '/images/portfolio/인천광역시_우리동네시청_현수막.jpg',
    items: ['실내외 행사 현수막', 'X배너 · 롤업배너', '유포지 · 캘지 · 유리창 랩핑', '폼보드 · 포맥스 안내판'],
    specs: [
      { label: '현수막 마감', value: '열재단, 아일렛(타공 링), 각목/로프, 큐텍' },
      { label: '배너 사양', value: '페트(PET) 무광코팅, 거치대 세트 공급' },
      { label: '출력 설비', value: '대형 실사 플로터 직접 출력' },
    ],
  },
];

const steps = [
  {
    num: '01',
    title: '견적 및 사양 협의',
    desc: '규격, 수량, 용지, 제본 방식을 확인해 견적서와 비교견적서를 전달합니다.',
  },
  {
    num: '02',
    title: '편집 디자인 · 교정',
    desc: '원고 수령 후 조판 작업을 진행하며, PDF 교정으로 오탈자를 최종 확인합니다.',
  },
  {
    num: '03',
    title: '사내 직접 인쇄',
    desc: '사내 디지털 프레스와 실사 플로터로 색감을 확인하며 직접 출력합니다.',
  },
  {
    num: '04',
    title: '후가공 · 납품',
    desc: '코팅, 접지, 제본, 재단 검수 후 인천 및 수도권 지역에 납품합니다.',
  },
];

const documents = [
  { name: '사업자등록증', detail: '인천세무서 등록' },
  { name: '통장사본', detail: '법인/기업 결제계좌' },
  { name: '견적서 · 비교견적서', detail: '행정 규격 양식' },
  { name: '전자세금계산서', detail: '홈택스 즉시 발행' },
  { name: '승낙사항 · 납품확인서', detail: '관공서 지출 품의용' },
  { name: '중소기업확인서', detail: '공공기관 우선구매 대상' },
];

const Services = () => {
  return (
    <div className="bg-[#FAF9F6] text-zinc-800">
      {/* 1. Page Header */}
      <section className="bg-white border-b border-zinc-200 py-16 sm:py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight">
            제작 안내
          </h1>
          <p className="text-zinc-500 text-sm sm:text-base mt-3 max-w-2xl leading-relaxed">
            편집 디자인부터 사내 직접 인쇄, 후가공, 납품까지 한곳에서 진행합니다.
          </p>
        </div>
      </section>

      {/* 2. 4 Major Product Lines */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {serviceList.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-md border border-zinc-200 overflow-hidden flex flex-col"
            >
              <div className="relative h-56 sm:h-64 bg-zinc-100 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 bg-zinc-950/80 text-white text-xs font-medium px-2.5 py-1 rounded">
                  {service.category}
                </div>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-bold text-zinc-950 tracking-tight">
                    {service.title}
                  </h2>
                  <p className="text-zinc-600 text-sm mt-2.5 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-zinc-100">
                    <span className="text-xs font-bold text-zinc-500 block mb-2">제작 품목</span>
                    <div className="flex flex-wrap gap-1.5">
                      {service.items.map((item, idx) => (
                        <span
                          key={idx}
                          className="bg-zinc-100 text-zinc-700 text-xs px-2.5 py-1 rounded font-medium"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-zinc-100 space-y-2">
                    <span className="text-xs font-bold text-zinc-500 block mb-1">제작 사양</span>
                    {service.specs.map((spec, idx) => (
                      <div key={idx} className="flex text-xs leading-relaxed">
                        <span className="w-20 font-semibold text-zinc-500 shrink-0">{spec.label}</span>
                        <span className="text-zinc-800 font-medium">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-100">
                  <Link
                    to="/portfolio"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-950 transition-colors"
                  >
                    포트폴리오 보기
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Production Process */}
      <section className="bg-white border-y border-zinc-200 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight mb-10">
            진행 절차
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step) => (
              <div
                key={step.num}
                className="border-t-2 border-zinc-900 pt-5"
              >
                <span className="text-sm font-bold font-mont text-emerald-800 tabular-nums">
                  {step.num}
                </span>
                <h3 className="text-base font-bold text-zinc-950 mt-2 mb-2">
                  {step.title}
                </h3>
                <p className="text-zinc-600 text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Public Administration Documents Support */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="bg-zinc-950 text-white rounded-md p-8 sm:p-12">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              관공서 · 공공기관 행정 서류
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 leading-relaxed">
              지출 품의와 정산에 필요한 증빙 서류를 함께 발행합니다.
            </p>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 divide-y sm:divide-y-0 border-t border-zinc-800 mt-8 pt-6">
            {documents.map((doc, idx) => (
              <div key={idx} className="py-3.5 sm:py-3 border-b border-zinc-800/80">
                <dt className="font-semibold text-sm text-white">{doc.name}</dt>
                <dd className="text-xs text-zinc-400 mt-0.5">{doc.detail}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 pt-6 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-400">
            <span>결제: 법인카드 · 전자세금계산서 청구/영수 후불 정산</span>
            <span>나라장터 견적 및 계약 대응</span>
          </div>
        </div>
      </section>

      {/* 5. Contact / Inquiry Information */}
      <section className="bg-white border-t border-zinc-200 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-lg font-bold text-zinc-950">견적 문의</h3>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-2 text-sm text-zinc-600">
              <span>
                전화:{' '}
                <a href="tel:0324658195" className="font-bold text-zinc-950 hover:text-emerald-800 tabular-nums">
                  032-465-8195
                </a>
              </span>
              <span>
                이메일:{' '}
                <a href="mailto:jd0117108195@hanmail.net" className="font-bold text-zinc-950 hover:text-emerald-800">
                  jd0117108195@hanmail.net
                </a>
              </span>
              <span className="tabular-nums">평일 09:00 – 18:00</span>
            </div>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-emerald-900 text-white px-6 py-3 rounded-lg font-semibold text-sm transition-colors shrink-0"
          >
            오시는 길
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
