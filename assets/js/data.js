// 주식회사 메이어스자산운용 (MAIUS Asset Management) 검증된 공식 데이터
const MAIUS_DATA = {
  company: {
    nameKo: "(주)메이어스자산운용",
    nameFull: "주식회사 메이어스자산운용",
    nameEn: "MAIUS Asset Management Co., Ltd.",
    ceo: "이춘원",
    founded: "2022년 5월 6일",
    foundedShort: "2022.05",
    capital: "1,500,000,000원 (15억 원)",
    headcount: "총 9명 (기존 공식 회사개요 기준)",
    businessScope: "일반사모집합투자업 · 투자일임업 · 외국환업무 취급기관",
    licenses: [
      "일반사모집합투자업 (금융위원회 제2022-209호)",
      "투자일임업 (금융위원회 제2023-107호)",
      "외국환업무 취급기관 (기획재정부 제2023-21호)"
    ],
    address: "서울특별시 영등포구 국제금융로8길 11, 대영빌딩 1005호 (10층)",
    tel: "02-2070-6260",
    fax: "02-6949-6260",
    email: "maius@maiusam.co.kr",
    officialUrl: "https://maiusam.co.kr"
  },

  greeting: {
    title: "변동성을 이기는 운용 전문성으로 고객의 자산 증식에 기여합니다.",
    paragraphs: [
      "(주)메이어스자산운용을 찾아주신 고객님께 감사드립니다.",
      "(주)메이어스자산운용은 은행과 증권, 부동산 개발 분야에서 풍부한 경력을 가진 전문 인력들이 고객에게 안정적인 수익과 다양한 투자기회를 제공할 목적으로 2022년 5월에 설립하였습니다.",
      "변동성이 큰 자본시장에서 차별화된 자산운용 능력과 전문성을 바탕으로 투자자(Investor)의 자산 증식에 기여하고 고객(Client)에게 최적의 솔루션을 제공하는 자산운용사가 되겠습니다."
    ],
    etymologyTitle: "MAIUS & Maia — 5월, 봄과 성장의 여신",
    etymologyDesc:
      "Maius는 라틴어로 5월을 뜻하며, 로마 신화 속 봄과 성장의 여신인 마이아(Maia)에서 유래하였습니다. 변화하는 금융 환경 속에서도 고객 자산의 건강한 성장을 지향하는 당사의 철학을 담고 있습니다.",
    signoff: "(주)메이어스자산운용 임직원 일동 · 대표이사 이춘원"
  },

  principles: [
    {
      num: "01",
      title: "리서치 기반 투자 전략과 철저한 리스크 관리",
      summary:
        "리서치 기반의 투자 전략과 철저한 리스크 관리로 안정적인 수익을 추구합니다.",
      detail:
        "현장 중심 실사(Due Diligence)와 정밀 밸류에이션을 선행하고, 투자심의위원회 및 리스크관리위원회의 다층적 검증으로 하방 위험을 통제합니다."
    },
    {
      num: "02",
      title: "책임 있는 펀드 운용과 최적의 솔루션 제공",
      summary:
        "책임 있는 펀드 운용을 통해 투자자에게 최적의 솔루션을 제공합니다.",
      detail:
        "선관주의 의무와 준법감시 체계를 최우선으로 삼아, 고객과 운용역의 이해관계를 일치시키는 투명한 펀드 운용을 실천합니다."
    },
    {
      num: "03",
      title: "장기적인 성장과 협업 기반 차별화 기회 발굴",
      summary:
        "장기적인 성장과 협업을 바탕으로 차별화된 투자 기회를 발굴합니다.",
      detail:
        "주식·메자닌·IPO부터 글로벌 대체투자·실물 금융까지 전문 본부 간 협업을 통해 지속 가능한 알파(Alpha) 기회를 선제적으로 포착합니다."
    }
  ],

  divisions: [
    {
      id: "asset-management",
      badge: "PUBLIC & PRE-IPO MARKETS",
      name: "자산운용본부",
      sub: "주식 | 채권 | 메자닌 | 투자일임",
      image: "assets/images/strategy_public_equity.jpg",
      imageAlt: "여의도 금융빌딩의 유리 파사드에 비친 석양빛과 직선적 성장 구도",
      lead: "기업 성장 단계별 정밀 리서치를 기반으로 하방 경직성과 자본차익을 동시에 추구하는 정통·하이브리드 운용 부문입니다.",
      strategies: [
        {
          name: "IPO · 코스닥벤처펀드",
          desc: "메이어스 IPO 일반사모 제1호(2023.01) 및 코스닥벤처 제1호(2023.07) 설정 트랙레코드 기반 공모·벤처 투자"
        },
        {
          name: "상장 · 비상장 메자닌 (CB/BW/EB)",
          desc: "채권의 원금 방어 구조와 주식 전환권의 업사이드 수익을 결합한 비대칭 위험-수익 구조 설계"
        },
        {
          name: "장외주식 (Pre-IPO) 및 투자일임",
          desc: "상장 가시권 유망 혁신 기업 선별 투자 및 금융위 등록 투자일임업(제2023-107호) 기반 맞춤형 일임 운용"
        }
      ]
    },
    {
      id: "structured-products",
      badge: "STRUCTURED & GLOBAL ALTERNATIVES",
      name: "구조화상품본부",
      sub: "대체투자 | 자산유동화 | 부동산",
      image: "assets/images/strategy_structured_alt.jpg",
      imageAlt: "글로벌 실물 인프라와 금융 빌딩이 어우러진 황혼빛 수변 건축 전경",
      lead: "기획재정부 외국환업무 취급기관 등록 역량을 바탕으로 전통 자산과 상관관계가 낮은 글로벌 실물·구조화 자산을 발굴합니다.",
      strategies: [
        {
          name: "해외 대체투자 재간접 펀드",
          desc: "글로벌 세컨더리, 해외 메자닌, 산림(Timberland) 등 검증된 글로벌 파트너 네트워크 연계 재간접 포트폴리오"
        },
        {
          name: "자산유동화 · 항공기 및 선박금융",
          desc: "우량 기초자산 유동화 구조화 및 글로벌 운송 실물 자산 기반의 안정적 현금흐름 확보"
        },
        {
          name: "국내 및 해외 부동산",
          desc: "핵심 상업용 오피스·물류·개발 프로젝트의 선·중순위 구조화 금융 및 실물 투자"
        }
      ]
    }
  ],

  history: [
    { date: "2023.11.07", tag: "인가 확장", title: "투자일임업 등록 (금융위원회 제2023-107호)" },
    { date: "2023.07.19", tag: "외환 인가", title: "외국환업무 취급기관 등록 (기획재정부 제2023-21호)" },
    { date: "2023.07.05", tag: "펀드 설정", title: "메이어스 코스닥벤처 일반사모투자신탁 제1호 설정" },
    { date: "2023.01.04", tag: "펀드 설정", title: "메이어스 IPO 일반사모집합투자신탁 제1호 설정" },
    { date: "2022.10.25", tag: "사명 변경", title: "(주)메이어스자산운용으로 사명변경" },
    { date: "2022.10.17", tag: "본인가", title: "일반사모집합투자업 등록 (금융위원회 제2022-209호)" },
    { date: "2022.05.06", tag: "법인 설립", title: "(주)에이펙스코퍼레이션 설립" }
  ],

  disclosures: [
    {
      id: "new-56",
      category: "영업보고서",
      year: "2026",
      title: "2026년 3분기(반기/2026.9.30) 영업보고서 공시",
      date: "2026-11-12",
      attachment: "금융투자업자영업보고서_20260930_메이어스자산운용.pdf",
      body: "자본시장과 금융투자업에 관한 법률 제33조 2항 및 금융투자회사의 영업 및 업무에 관한 규정 제2-55조 1항에 의거, 2026년 3분기 영업보고서를 공시합니다.",
      url: "https://maiusam.co.kr/notice/management/new-56/",
      downloadUrl: "https://maiusam.co.kr/file_download/?id=27590&file=1"
    },
    {
      id: "new-55",
      category: "영업보고서",
      year: "2026",
      title: "2026년 2분기(2026.06.30) 영업보고서 공시",
      date: "2026-08-11",
      attachment: "2026년 2분기 영업보고서.pdf",
      body: "자본시장과 금융투자업에 관한 법률 및 관련 규정에 의거하여 2026년 2분기(2026.06.30 기준) 영업보고서를 공시합니다.",
      url: "https://maiusam.co.kr/notice/management/"
    },
    {
      id: "new-54",
      category: "주주총회/임원",
      year: "2026",
      title: "임시 주주총회 결과 공시",
      date: "2026-07-16",
      attachment: "임시 주주총회 결과 공시문.pdf",
      body: "당사 임시 주주총회 소집 및 의안 결의 결과를 자본시장법 관련 공시 기준에 따라 안내합니다.",
      url: "https://maiusam.co.kr/notice/management/"
    },
    {
      id: "new-53",
      category: "감사/경영사항",
      year: "2026",
      title: "[주요 경영사항 공시] 겸영 업무 보고 내역 공시",
      date: "2026-06-18",
      attachment: "겸영업무 보고 내역.pdf",
      body: "금융투자회사의 영업 및 업무에 관한 규정에 따라 당사의 겸영 업무 보고 내역을 공시합니다.",
      url: "https://maiusam.co.kr/notice/management/"
    },
    {
      id: "new-52",
      category: "주주총회/임원",
      year: "2026",
      title: "준법감시인 및 위험관리책임자 임면 공시",
      date: "2026-06-04",
      attachment: "준법감시인·위험관리책임자 임면 공시.pdf",
      body: "금융회사의 지배구조에 관한 법률에 따라 준법감시인 및 위험관리책임자 임면 사항을 공시합니다.",
      url: "https://maiusam.co.kr/notice/management/"
    },
    {
      id: "new-51",
      category: "주주총회/임원",
      year: "2026",
      title: "임원 선임 및 사임 공시",
      date: "2026-06-04",
      attachment: "임원 선임·사임 공시.pdf",
      body: "지배구조 관련 규정에 의거하여 임원 선임 및 사임 내역을 공시합니다.",
      url: "https://maiusam.co.kr/notice/management/"
    },
    {
      id: "new-50",
      category: "감사/경영사항",
      year: "2026",
      title: "제4기 재무제표에 대한 감사보고서 공시",
      date: "2026-05-18",
      attachment: "제4기 감사보고서.pdf",
      body: "외부감사인의 감사를 거친 제4기 재무제표 및 감사보고서를 공시합니다.",
      url: "https://maiusam.co.kr/notice/management/"
    },
    {
      id: "new-49",
      category: "주주총회/임원",
      year: "2026",
      title: "정기 주주총회 결과 공시",
      date: "2026-05-18",
      attachment: "정기 주주총회 결과 공시.pdf",
      body: "제4기 정기 주주총회 의안 승인 및 결의 결과를 공시합니다.",
      url: "https://maiusam.co.kr/notice/management/"
    },
    {
      id: "new-48",
      category: "영업보고서",
      year: "2026",
      title: "2026년 1분기 영업보고서 공시(제4기 결산)",
      date: "2026-05-13",
      attachment: "2026년 1분기 영업보고서.pdf",
      body: "2026년 1분기 및 제4기 결산 기준 영업보고서를 공시합니다.",
      url: "https://maiusam.co.kr/notice/management/"
    },
    {
      id: "new-47",
      category: "영업보고서",
      year: "2026",
      title: "2025년 4분기(2025.12.31) 영업보고서 공시",
      date: "2026-02-11",
      attachment: "2025년 4분기 영업보고서.pdf",
      body: "2025년 4분기(2025.12.31 기준) 금융투자업자 영업보고서를 공시합니다.",
      url: "https://maiusam.co.kr/notice/management/"
    },
    {
      id: "new-06",
      category: "감사/경영사항",
      year: "2022",
      title: "대주주 변경 공시 / 자본금 증자 공시 / 정관 주요사항 변경 공시",
      date: "2022-11-01",
      attachment: "주요 경영사항 공시(2022.11).pdf",
      body: "상호 변경((주)메이어스자산운용), 사업목적, 공고방법, 자본금 증자 및 대주주 변경 내역을 공시합니다.",
      url: "https://maiusam.co.kr/notice/management/?page=6"
    },
    {
      id: "new-01",
      category: "감사/경영사항",
      year: "2022",
      title: "수수료부과기준 및 절차에 관한 지침 · 사전자산배분기준 공시",
      date: "2022-10-18",
      attachment: "수수료·사전자산배분기준.pdf",
      body: "자본시장법 및 금융투자업 규정에 따른 수수료 부과 기준 및 사전자산배분 기준을 공시합니다.",
      url: "https://maiusam.co.kr/notice/management/?page=6"
    }
  ],

  regulators: [
    { name: "금융감독원 (FSS)", url: "https://www.fss.or.kr/fss/main/contents.do?menuNo=200000" },
    { name: "금융위원회 (FSC)", url: "https://www.fsc.go.kr/" },
    { name: "금융투자협회 (KOFIA)", url: "https://www.kofia.or.kr/" },
    { name: "DART 전자공시", url: "https://dart.fss.or.kr/" },
    { name: "금융소비자정보포털 파인 (FINE)", url: "https://fine.fss.or.kr/" }
  ]
};
