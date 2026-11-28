// 주식회사 메이어스자산운용 (MAIUS Asset Management) 공식 데이터 및 인스티튜셔널 에디토리얼 콘텐츠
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

  heroSlides: [
    {
      id: "vision",
      badge: "FSC REGISTERED ASSET MANAGER · 일반사모 · 투자일임 · 외국환업무",
      eyebrow: "MAIUS ASSET MANAGEMENT · YEOUIDO, SEOUL",
      tabKicker: "01 · INSTITUTIONAL VISION",
      tabTitle: "자본의 본질을 꿰뚫는 통찰",
      titleLine1: "시장의 소음 너머,",
      titleAccent: "흔들리지 않는 알파",
      titleLine2: "를 설계하다",
      description:
        "은행·증권·부동산 개발 현장에서 검증된 전문가들이 2022년 5월 여의도에 설립한 금융위원회 등록 자산운용사. 정밀 리서치에 기반한 IPO·메자닌 전략과 국경을 넘는 글로벌 구조화 대체투자로 기관과 적격투자자의 자본을 견실하게 성장시킵니다.",
      primaryCta: { label: "운용전략 살펴보기", href: "#capabilities" },
      secondaryCta: { label: "MAIUS Perspectives", href: "#perspectives" },
      image: "assets/images/hero_yeouido_daylight.jpg",
      imageAlt: "맑은 아침 햇살 아래 빛나는 서울 여의도 금융지구 스카이라인과 한강"
    },
    {
      id: "capital-markets",
      badge: "PUBLIC EQUITY · KOSDAQ VENTURE · MEZZANINE & PRE-IPO",
      eyebrow: "CAPITAL MARKETS · RESEARCH-DRIVEN ALPHA",
      tabKicker: "02 · CAPITAL MARKETS",
      tabTitle: "비대칭 수익 구조의 정밀 운용",
      titleLine1: "변동성을 기회로 전환하는",
      titleAccent: "IPO · 메자닌",
      titleLine2: " 스페셜리스트",
      description:
        "메이어스 IPO 제1호와 코스닥벤처 제1호로 축적한 트랙레코드 위에 상장·비상장 메자닌(CB·BW·EB), Pre-IPO 지분투자 및 맞춤형 투자일임 역량을 결합했습니다. 하방 경직성을 우선 확보한 뒤 기업의 성장 과실을 공유하는 비대칭 수익 구조를 구현합니다.",
      primaryCta: { label: "자산운용본부 전략", href: "#capabilities", division: "asset-management" },
      secondaryCta: { label: "투자철학 보기", href: "#philosophy" },
      image: "assets/images/hero_boardroom_sunlit.jpg",
      imageAlt: "자연 채광이 가득한 여의도 고층 빌딩 내 메이어스자산운용 투자심의 회의실"
    },
    {
      id: "global-structured",
      badge: "MOEF LICENSED FX INSTITUTION · GLOBAL STRUCTURED ALTERNATIVES",
      eyebrow: "GLOBAL ALTERNATIVES · CROSS-BORDER STRUCTURING",
      tabKicker: "03 · GLOBAL STRUCTURED",
      tabTitle: "국경을 넘는 실물 · 구조화 솔루션",
      titleLine1: "외환 인가 역량으로 확장하는",
      titleAccent: "글로벌 실물 · 대체투자",
      titleLine2: " 플랫폼",
      description:
        "기획재정부 외국환업무 취급기관 인가(제2023-21호)를 기반으로 해외 사모 세컨더리, 글로벌 메자닌, 산림(Timberland), 항공기·선박금융 및 국내외 핵심 상업용 부동산까지 전통 자산과 상관관계가 낮은 현금흐름 포트폴리오를 구축합니다.",
      primaryCta: { label: "구조화상품본부 전략", href: "#capabilities", division: "structured-products" },
      secondaryCta: { label: "기관투자자 문의", href: "#contact" },
      image: "assets/images/strategy_structured_alt_daylight.jpg",
      imageAlt: "맑은 낮 하늘 아래 수변 금융 빌딩과 현대적인 사장교가 어우러진 전경"
    }
  ],

  credentials: [
    {
      icon: "building",
      kicker: "ESTABLISHED IN YEOUIDO",
      value: "2022.05",
      label: "설립 및 여의도 본점",
      detail: "은행·증권·부동산 개발 분야 시니어 전문가 집단이 설립한 정통 사모자산운용사"
    },
    {
      icon: "capital",
      kicker: "PAID-IN CAPITAL",
      value: "₩15억",
      label: "납입 자본금 (1,500,000,000원)",
      detail: "금융투자업 규정에 부합하는 건전한 자기자본 및 고유재산 관리 체계"
    },
    {
      icon: "license",
      kicker: "REGULATORY LICENSES",
      value: "3대 인가",
      label: "금융위 · 기재부 공식 등록",
      detail: "일반사모집합투자업(제2022-209호) · 투자일임업(제2023-107호) · 외국환업무(제2023-21호)"
    },
    {
      icon: "governance",
      kicker: "INSTITUTIONAL GOVERNANCE",
      value: "4단계",
      label: "독립 내부통제 거버넌스",
      detail: "이사회 · 준법감시인 · 투자심의위원회 · 리스크관리위원회의 다층적 사전·사후 검증"
    }
  ],

  greeting: {
    title: "자본의 온도와 리스크의 무게를 동시에 읽는 운용사",
    quote:
      "금융시장은 언제나 예측을 벗어나는 파고를 동반합니다. 주식회사 메이어스자산운용은 단기적 유행이 아닌 철저한 현장 실사, 보수적인 원금 보호 장치, 그리고 본부 간 유기적 통찰의 결합을 통해 변동성 속에서도 투자자(Investor)의 자산이 흔들림 없이 자라나는 구조를 설계합니다.",
    paragraphs: [
      "(주)메이어스자산운용을 찾아주신 고객과 기관 파트너 여러분께 깊은 감사를 드립니다.",
      "당사는 은행, 증권, 부동산 개발 분야에서 풍부한 실무 경력을 축적한 전문 인력들이 뜻을 모아 2022년 5월 여의도에 설립한 금융위원회 등록 자산운용사입니다.",
      "자본시장의 본질인 리서치와 구조화 역량을 바탕으로 투자자(Investor)의 자산 증식에 실질적으로 기여하고, 고객(Client)의 목표와 호흡을 같이하는 신뢰할 수 있는 투자 파트너가 되겠습니다."
    ],
    etymologyTitle: "The Etymology of MAIUS — 봄과 성장의 여신, Maia",
    etymologyDesc:
      "Maius는 라틴어로 만물이 소생하는 5월을 의미하며, 로마 신화 속 봄과 성장의 여신 마이아(Maia)에서 비롯되었습니다. 긴 겨울을 지나 대지가 풍요를 틔우는 5월처럼, 불확실한 금융 환경 속에서도 고객의 자본이 단단한 뿌리를 내리고 지속적으로 성장하는 토대를 세우겠다는 메이어스의 약속을 담고 있습니다.",
    signoffRole: "주식회사 메이어스자산운용 대표이사",
    signoffName: "이춘원"
  },

  principles: [
    {
      num: "01",
      kicker: "RESEARCH & DOWNSIDE DISCIPLINE",
      title: "리서치 기반 투자 전략과 타협 없는 리스크 관리",
      summary: "리서치 기반의 투자 전략과 철저한 리스크 관리로 안정적인 수익을 추구합니다.",
      detail:
        "모든 투자는 현장 중심의 정밀 실사(Due Diligence)와 현금흐름 검증에서 출발합니다. 투자심의위원회와 리스크관리위원회의 다층적 검증을 통과한 구조만을 집행하여 하방 위험을 원천적으로 통제합니다."
    },
    {
      num: "02",
      kicker: "FIDUCIARY STEWARDSHIP",
      title: "수탁자 책임에 입각한 투명한 펀드 운용과 맞춤 솔루션",
      summary: "책임 있는 펀드 운용을 통해 투자자에게 최적의 솔루션을 제공합니다.",
      detail:
        "선관주의 의무와 독립된 준법감시 체계를 최우선 가치로 삼습니다. 고객의 투자 목적·유동성 제약·위험 감내 수준에 정교하게 부합하는 사모펀드 및 맞춤형 일임 포트폴리오를 설계합니다."
    },
    {
      num: "03",
      kicker: "CROSS-BORDER SYNERGY",
      title: "장기적 안목과 본부 간 협업을 통한 차별화 알파 발굴",
      summary: "장기적인 성장과 협업을 바탕으로 차별화된 투자 기회를 발굴합니다.",
      detail:
        "자산운용본부의 자본시장 감각과 구조화상품본부의 글로벌 대체투자 네트워크를 결합하여 단일 전략으로는 포착하기 어려운 입체적 알파(Alpha)와 분산 투자 기회를 선제적으로 제공합니다."
    }
  ],

  processSteps: [
    {
      step: "01",
      code: "DEAL SOURCING",
      title: "독점적 딜 발굴 및 매크로 스크리닝",
      desc: "여의도 자본시장 및 글로벌 파트너 네트워크를 통해 산업 사이클과 자금 수급이 교차하는 우량 투자 기회를 선별합니다."
    },
    {
      step: "02",
      code: "FIELD DUE DILIGENCE",
      title: "현장 실사 및 구조화 스트레스 테스트",
      desc: "재무제표 너머의 사업 본질, 담보 가치, 법적 권리관계 및 금리·환율 변동 시나리오를 면밀히 검증합니다."
    },
    {
      step: "03",
      code: "IC & RISK APPROVAL",
      title: "독립 위원회 다층 심의 및 준법 승인",
      desc: "운용역과 분리된 준법감시인·투자심의위원회·리스크관리위원회가 투자 적정성과 위험 한도를 최종 승인합니다."
    },
    {
      step: "04",
      code: "ACTIVE STEWARDSHIP",
      title: "사후 상시 모니터링 및 책임 회수",
      desc: "투자 이후에도 재무 약정(Covenant), 시장 유동성 및 환헤지 상태를 상시 점검하여 계획된 회수(Exit)를 완수합니다."
    }
  ],

  divisions: [
    {
      id: "asset-management",
      badge: "PUBLIC & PRE-IPO MARKETS",
      name: "자산운용본부",
      sub: "주식 · 채권 · 메자닌 · Pre-IPO · 투자일임",
      image: "assets/images/strategy_public_equity_daylight.jpg",
      imageAlt: "맑은 아침 하늘을 향해 곧게 뻗은 유리 금융 빌딩들의 상승 구도",
      lead: "기업 성장 단계별 정밀 리서치와 구조 설계를 통해 채권형 하방 방어력과 지분형 자본차익을 동시에 추구하는 자본시장 핵심 운용 부문입니다.",
      highlights: ["메이어스 IPO 제1호 (2023.01)", "코스닥벤처 제1호 (2023.07)", "투자일임업 등록 (제2023-107호)"],
      strategies: [
        {
          name: "IPO · 코스닥벤처 펀드",
          desc: "공모시장 수급 분석과 기술·성장성 기업 밸류에이션 역량을 결합해 공모주 우선배정 및 벤처 세제·수익 기회를 정교하게 포착합니다."
        },
        {
          name: "상장 · 비상장 메자닌 (CB · BW · EB)",
          desc: "발행사 신용도와 풋옵션·리픽싱 등 하방 보호 조항을 철저히 검증하여 원금 안정성과 주가 상승 참여를 동시에 설계합니다."
        },
        {
          name: "장외주식 (Pre-IPO) 및 맞춤형 투자일임",
          desc: "상장 가시권의 혁신 성장기업 선별 투자와 함께 법인·기관 고객의 자금 성격에 맞춘 1:1 전담 투자일임 계약을 운용합니다."
        }
      ]
    },
    {
      id: "structured-products",
      badge: "STRUCTURED & GLOBAL ALTERNATIVES",
      name: "구조화상품본부",
      sub: "글로벌 대체 재간접 · 자산유동화 · 실물 · 부동산",
      image: "assets/images/strategy_structured_alt_daylight.jpg",
      imageAlt: "맑은 낮 하늘 아래 수변 금융 타워와 현대적인 사장교가 어우러진 건축 전경",
      lead: "기획재정부 외국환업무 취급기관 인가 역량을 바탕으로, 국내외 실물자산과 글로벌 사모펀드에서 전통 주식·채권과 상관관계가 낮은 안정적 현금흐름을 구축합니다.",
      highlights: ["외국환업무 취급기관 (제2023-21호)", "글로벌 세컨더리 · 산림 실물", "항공기 · 선박 · 상업용 부동산"],
      strategies: [
        {
          name: "해외 대체투자 재간접 펀드",
          desc: "글로벌 사모 세컨더리, 해외 메자닌, 산림(Timberland) 등 J-커브 완화와 인플레이션 헤지가 가능한 우량 해외 운용사 전략을 선별 편입합니다."
        },
        {
          name: "자산유동화 · 항공기 및 선박금융",
          desc: "우량 기초자산 유동화(ABS/ABCP) 및 글로벌 운송 실물자산의 장기 리스 현금흐름을 구조화하여 예측 가능한 인컴 수익을 추구합니다."
        },
        {
          name: "국내 및 해외 부동산 구조화 금융",
          desc: "핵심 권역 상업용 오피스, 물류센터 및 선별적 개발 프로젝트에 대해 선·중순위 담보 구조와 철저한 Exit 시나리오를 기반으로 투자합니다."
        }
      ]
    }
  ],

  capabilities: [
    {
      num: "01",
      divisionId: "asset-management",
      divisionLabel: "자산운용본부",
      category: "IPO & VENTURE",
      title: "IPO · 코스닥벤처 펀드 운용",
      summary: "기업공개(IPO) 밸류에이션 분석과 코스닥 혁신기업 리서치를 결합한 공모·벤처 하이브리드 전략",
      details: [
        "2023년 설정된 메이어스 IPO 일반사모 제1호 및 코스닥벤처 일반사모 제1호 운용 경험 기반의 검증된 프로세스",
        "공모가 밴드 적정성, 기관 수요예측 경쟁률, 상장 후 유통물량(Overhang) 분석을 통한 정밀 청약 및 매도 전략",
        "벤처기업 신주·메자닌과 공모주 우선배정 메커니즘을 결합한 위험 대비 초과수익 추구"
      ],
      target: "적격 사모펀드 투자자 · 법인",
      riskControl: "종목별 편입 한도 관리 · 상장 직후 유동성 및 락업 해제 일정 상시 추적"
    },
    {
      num: "02",
      divisionId: "asset-management",
      divisionLabel: "자산운용본부",
      category: "HYBRID CREDIT",
      title: "상장 · 비상장 메자닌 (CB · BW · EB)",
      summary: "채권의 원금 방어 특성과 전환권의 자본차익 업사이드를 결합한 비대칭 위험-수익 구조 설계",
      details: [
        "현금성 자산, 영업현금흐름, 담보 및 보증 여력에 대한 철저한 크레딧 실사 우선 수행",
        "조기상환청구권(Put Option), 전환가액 조정(Refixing) 및 대주주 보호 약정 등 계약 조건 직접 구조화",
        "전환 구간 진입 시 델타 헤지 또는 단계적 분할 실현을 통한 수익 변동성 제어"
      ],
      target: "기관투자자 · 일반법인 · 고액 적격투자자",
      riskControl: "발행사 신용 리스크 스트레스 테스트 · 투자심의위 사전 약정 심의"
    },
    {
      num: "03",
      divisionId: "asset-management",
      divisionLabel: "자산운용본부",
      category: "GROWTH EQUITY",
      title: "장외주식 (Pre-IPO) 및 스페셜 시츄에이션",
      summary: "상장 가시권에 진입한 핵심 기술·성장 기업을 선별하여 상장 전 가치 재평가 구간에 선제 참여",
      details: [
        "상장 주관사 선정, 기술특례·실적 요건 충족도, 동종 상장사 멀티플 비교를 통한 엄격한 진입 가격 산정",
        "구주 세컨더리 및 신주 투자를 병행하며 주주간계약(SHA)상 우선매수권·동반매도권 등 보호 조항 확보",
        "산업 전문가 및 리서치 네트워크와의 교차 검증을 통한 성장 지속 가능성 점검"
      ],
      target: "장기 성장 자본 · 전문투자자",
      riskControl: "상장 지연 시나리오 대비 상환·전환 조건 및 Exit 대안 사전 검토"
    },
    {
      num: "04",
      divisionId: "asset-management",
      divisionLabel: "자산운용본부",
      category: "BESPOKE MANDATE",
      title: "기관 · 법인 맞춤형 투자일임 (Discretionary)",
      summary: "금융위원회 등록 투자일임업(제2023-107호) 기반 고객별 목적·유동성·리스크 한도에 맞춘 전담 포트폴리오",
      details: [
        "법인 여유자금의 안정적 현금관리부터 주식·채권·메자닌 혼합형 알파 전략까지 고객 맞춤형 IPS(투자정책서) 수립",
        "정기 리포팅과 시장 국면별 자산배분 리밸런싱을 통한 투명한 일임 계좌 운용",
        "단독 계좌 구조를 통한 신속한 의사결정 및 세무·회계 요건 고려 운용"
      ],
      target: "일반법인 · 금융기관 · 재단 · 고액자산가",
      riskControl: "고객별 로스컷·변동성 가이드라인 준수 및 일일 포지션 모니터링"
    },
    {
      num: "05",
      divisionId: "structured-products",
      divisionLabel: "구조화상품본부",
      category: "GLOBAL ALTERNATIVES",
      title: "해외 대체투자 재간접 · 항공기 · 선박 · 산림 실물금융",
      summary: "외국환업무 취급기관 인가를 바탕으로 글로벌 세컨더리, 실물 운송 및 자연자본 자산에 분산 투자",
      details: [
        "글로벌 사모 세컨더리 펀드 편입을 통해 기존 사모펀드 투자 대비 J-커브 단축 및 조기 현금회수 도모",
        "항공기·선박 등 글로벌 핵심 운송 자산의 장기 용선·리스 계약을 기초로 한 구조화 금융 및 자산유동화",
        "실물 산림(Timberland) 등 인플레이션 방어력과 생물학적 성장 수익을 겸비한 글로벌 대체 자산군 연계"
      ],
      target: "연기금 · 공제회 · 보험사 · 금융기관",
      riskControl: "글로벌 탑티어 파트너 검증 · 환헤지(FX) 및 거래상대방 신용도 관리"
    },
    {
      num: "06",
      divisionId: "structured-products",
      divisionLabel: "구조화상품본부",
      category: "REAL ESTATE STRUCTURING",
      title: "국내 및 해외 상업용 부동산 구조화 투자",
      summary: "오피스·물류·개발 프로젝트의 자본구조상 최적 트란쉐(선·중순위)를 선별하는 실물·채권 융합 전략",
      details: [
        "입지 경쟁력, 임차인 신용도, 임대차 구조(WALE) 및 대체 공급 물량에 대한 보수적 현장 실사",
        "LTV·DSCR 등 엄격한 재무 약정과 현금흐름 우선 배분(Waterfall) 설계를 통한 원금 방어력 제고",
        "국내 핵심 업무권역(CBD·GBD·YBD) 및 해외 주요 게이트웨이 도시의 선별적 딜 소싱"
      ],
      target: "기관투자자 · 신탁사 · 프로젝트 금융 파트너",
      riskControl: "담보가치 민감도 분석 · 리파이낸싱 및 매각 Exit 다중 시나리오 검증"
    }
  ],

  perspectives: {
    disclaimer:
      "본 콘텐츠는 시장 구조와 투자 원칙에 대한 이해를 돕기 위해 작성된 주식회사 메이어스자산운용의 하우스 뷰(House View)이며, 특정 금융투자상품의 청약 권유나 투자 자문을 목적으로 하지 않습니다.",
    featured: {
      id: "house-view-2026",
      tag: "HOUSE VIEW · 2026 OUTLOOK",
      category: "Mezzanine & IPO",
      readTime: "6 MIN READ",
      date: "2026.11",
      author: "자산운용본부 리서치 팀",
      image: "assets/images/philosophy_research_daylight.jpg",
      imageAlt: "밝은 자연광이 들어오는 고층 리서치 데스크와 도심 스카이라인 전경",
      title: "금리 전환기의 한국 메자닌·Pre-IPO 시장: 비대칭 위험-수익 구조를 재설계하다",
      summary:
        "금리 정상화 국면에서 기업의 자금 조달 수요와 기관투자자의 하방 방어 요구가 교차하는 지점을 분석합니다. 담보와 현금흐름에 기반한 크레딧 실사, 정교한 전환 조건 설계가 어떻게 변동성 장세의 핵심 알파로 작동하는지 살펴봅니다.",
      keyTakeaways: [
        "단순 주가 모멘텀 추종에서 발행사 현금창출력과 상환 재원 검증 중심의 크레딧 프레임워크로의 전환",
        "조기상환청구권(Put) 및 전환가액 조정 조항의 정밀한 구조화를 통한 하방 경직성 확보",
        "상장 가시성이 높은 Pre-IPO 기업과의 결합을 통한 중위험·중수익 이상 포트폴리오 구축"
      ],
      body: [
        "글로벌 통화정책의 전환기와 산업 구조 재편이 맞물리는 환경에서, 단일 자산군에 의존하는 전통적 포트폴리오는 예기치 못한 금리 및 밸류에이션 변동성에 노출되기 쉽습니다. 이러한 국면일수록 채권의 안정성과 주식의 성장성을 구조적으로 결합한 메자닌(CB·BW·EB) 및 선별적 Pre-IPO 전략의 전략적 가치가 부각됩니다.",
        "메이어스자산운용 자산운용본부는 메자닌 투자의 성패가 '전환 이후의 기대수익'보다 '전환되지 않았을 때의 원금 회수 가능성'에서 결정된다고 봅니다. 당사는 발행사의 영업현금흐름, 보유 유동성, 담보 가치 및 대주주 지배구조를 현장 실사로 검증한 뒤, 리스크관리위원회의 독립 심의를 거쳐 투자 구조를 확정합니다.",
        "앞으로도 당사는 무분별한 딜 확장이 아닌 철저한 선별(Selectivity)과 계약상 투자자 보호 장치의 정교화를 통해, 변동성이 높은 한국 자본시장에서도 투자자에게 예측 가능하고 균형 잡힌 위험조정수익 기회를 제시하고자 합니다."
      ]
    },
    articles: [
      {
        id: "global-secondary-2026",
        tag: "GLOBAL ALTERNATIVES",
        category: "Global Alternatives",
        readTime: "5 MIN READ",
        date: "2026.11",
        author: "구조화상품본부 글로벌 대체팀",
        image: "assets/images/strategy_structured_alt_daylight.jpg",
        imageAlt: "맑은 낮 하늘 아래 수변 금융 타워와 현대적인 사장교가 어우러진 건축 전경",
        title: "글로벌 사모 세컨더리 시장의 유동성 프리미엄과 국내 기관투자자의 전략적 배분",
        summary:
          "글로벌 사모시장의 회수 지연 국면 속에서 할인 매입과 조기 현금흐름을 동시에 겨냥하는 사모 세컨더리 재간접 전략의 구조적 이점을 짚어봅니다.",
        keyTakeaways: [
          "블라인드 펀드 초기의 J-커브 부담을 완화하고 기투자된 우량 포트폴리오 자산을 투명하게 평가",
          "유동성 공급자(LP/GP-led) 역할 수행을 통한 협상력 및 진입 할인율 확보",
          "기획재정부 외국환업무 취급기관 인가를 활용한 체계적인 크로스보더 환리스크 관리"
        ],
        body: [
          "글로벌 사모펀드(PE/PD) 시장은 M&A 및 IPO 회수 사이클의 변화에 따라 기존 출자자(LP)들의 유동성 재조정 수요가 꾸준히 확대되고 있습니다. 이 과정에서 검증된 빈티지(Vintage)의 자산을 할인된 가격에 승계하는 세컨더리 시장은 글로벌 기관투자자들의 핵심 배분 영역으로 자리 잡았습니다.",
          "세컨더리 재간접 전략의 가장 큰 강점은 '블라인드 리스크의 축소'입니다. 이미 포트폴리오 내 기업들의 실적 궤적과 현금흐름이 가시화된 상태에서 자산을 검토할 수 있으며, 투자 초기부터 분배금이 유입되어 자본 회수 기간을 단축하는 효과를 기대할 수 있습니다.",
          "메이어스자산운용 구조화상품본부는 외국환업무 취급기관 인가 역량을 바탕으로, 글로벌 운용사와의 긴밀한 실사 협업을 통해 국내 기관투자자들이 접근하기 어려운 해외 우량 세컨더리 및 메자닌 기회를 정교하게 구조화하여 제공합니다."
        ]
      },
      {
        id: "kosdaq-ipo-2026",
        tag: "IPO & VENTURE",
        category: "Mezzanine & IPO",
        readTime: "4 MIN READ",
        date: "2026.10",
        author: "자산운용본부 공모·벤처팀",
        image: "assets/images/strategy_public_equity_daylight.jpg",
        imageAlt: "맑은 아침 하늘을 향해 곧게 뻗은 유리 금융 빌딩들의 상승 구도",
        title: "코스닥벤처·공모주 시장의 옥석 가리기: 펀더멘털 중심 밸류에이션의 귀환",
        summary:
          "단기 수급 쏠림을 넘어 기업의 실질 기술력과 현금창출력을 기준으로 공모주 및 코스닥벤처 포트폴리오를 운용하는 당사의 분석 체계를 소개합니다.",
        keyTakeaways: [
          "상장 당일 변동성 대응을 넘어 피어 그룹(Peer Group) 대비 내재가치 괴리 분석 강화",
          "코스닥벤처 펀드 내 벤처 신주·메자닌과 공모주 우선배정의 최적 비중 균형",
          "메이어스 IPO 제1호 및 코스닥벤처 제1호 운용 과정에서 축적된 실무 노하우 반영"
        ],
        body: [
          "한국 IPO 및 코스닥벤처 시장은 규제 변화와 기관 투자심리에 따라 상장 초입의 가격 발견 기능이 빠르게 변동하는 특성을 지닙니다. 단순히 배정 물량을 확보하는 전략만으로는 시장 국면 변화에 따른 수익률 편차를 통제하기 어렵습니다.",
          "당사 자산운용본부는 수요예측 이전 단계부터 기업의 산업 내 경쟁우위, 전방 시장 성장성, 실제 수주 잔고와 원가 구조를 점검하여 자체 적정 기업가치를 산출합니다. 이를 통해 과열 국면에서는 규율 있는 회수 전략을, 저평가 국면에서는 중기 보유 전략을 유연하게 구사합니다.",
          "코스닥벤처 펀드 영역에서도 의무 편입 자산인 벤처기업 신주·메자닌의 크레딧 안정성을 최우선으로 심사하여, 포트폴리오 전체의 하방 리스크를 억제하면서 공모주 배정 프리미엄을 극대화하는 데 주력하고 있습니다."
        ]
      },
      {
        id: "real-assets-2026",
        tag: "REAL ASSETS",
        category: "Real Assets",
        readTime: "5 MIN READ",
        date: "2026.09",
        author: "구조화상품본부 실물금융팀",
        image: "assets/images/philosophy_growth_maia_daylight.jpg",
        imageAlt: "따스한 아침 햇살과 푸른 봄 녹음이 어우러진 대리석 아트리움 공간",
        title: "항공기·선박 및 산림 실물자산: 전통 포트폴리오의 상관관계를 낮추는 구조화 해법",
        summary:
          "전통 주식·채권 시장과의 동조화 위험을 낮추고 실물 기초자산의 장기 현금흐름을 확보하는 실물·부동산 구조화 접근법을 조망합니다.",
        keyTakeaways: [
          "장기 리스 및 용선 계약 기반의 안정적 현금흐름을 통한 포트폴리오 변동성 완화",
          "산림(Timberland) 등 인플레이션 연동 실물자산과 핵심 상업용 부동산 선·중순위 투자 병행",
          "LTV·DSCR 및 담보권 실행 구조에 대한 다층적 법률·재무 실사"
        ],
        body: [
          "거시경제의 불확실성과 인플레이션 압력이 상존하는 시기에는 주식과 채권이 동반 조정을 받는 현상이 잦아집니다. 이에 따라 기관투자자들은 전통 금융시장과 수익률 동조화(Correlation)가 낮은 실물·인프라 및 구조화 자산으로 눈을 돌리고 있습니다.",
          "항공기·선박금융과 자산유동화(ABS)는 글로벌 물류·여객 수요와 우량 운용사·항공사의 장기 계약에 기반해 예측 가능한 현금흐름을 창출합니다. 또한 산림 자산은 목재 수확 시점을 시장 가격에 맞추어 탄력적으로 조절할 수 있어 자연적 가치 축적과 인플레이션 방어 효과를 동시에 지닙니다.",
          "메이어스자산운용은 실물자산 고유의 운영 변수와 잔존가치 리스크를 보수적으로 가정한 스트레스 테스트를 통과한 거래만을 구조화하여, 기관 고객의 장기 포트폴리오에 견고한 인컴 기반을 더합니다."
        ]
      }
    ]
  },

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
