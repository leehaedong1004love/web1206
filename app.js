'use strict';

// 1. Account Comparison Data (Page 1)
const accountData = [
  { name: '총 계', y26: 179311, y27: 193513, y26Label: '17조 9,311억', y27Label: '19조 3,513억', rate: '+7.9%', positive: true },
  { name: '일반회계', y26: 144046, y27: 155276, y26Label: '14조 4,046억', y27Label: '15조 5,276억', rate: '+7.8%', positive: true },
  { name: '특별회계', y26: 35265, y27: 38237, y26Label: '3조 5,265억', y27Label: '3조 8,237억', rate: '+8.4%', positive: true },
  { name: '└ 기타특별', y26: 26051, y27: 29296, y26Label: '2조 6,051억', y27Label: '2조 9,296억', rate: '+12.5%', positive: true },
  { name: '└ 공기업', y26: 9214, y27: 8941, y26Label: '9,214억', y27Label: '8,941억', rate: '-3.0%', positive: false }
];

// 2. Revenue Structure Data (Page 1) - Monochrome Crimson/Charcoal Palette
const revenueData = [
  { name: '국고보조금', amount: '7조 7,927억', share: 40.3, rate: '+10.1%', positive: true, color: '#B91817' },
  { name: '지방세', amount: '5조 3,845억', share: 27.8, rate: '+0.6%', positive: true, color: '#CF342B' },
  { name: '지방교부세', amount: '2조 4,137억', share: 12.5, rate: '+28.2%', positive: true, color: '#272222' },
  { name: '보전수입·내부거래', amount: '1조 7,769억', share: 9.2, rate: '+10.6%', positive: true, color: '#9F3932' },
  { name: '세외수입', amount: '1조 1,585억', share: 6.0, rate: '-4.6%', positive: false, color: '#D58D8C' },
  { name: '지방채', amount: '8,250억', share: 4.2, rate: '+3.7%', positive: true, color: '#D3CFCE' }
];

// 3. 4 Pillars Summary Data (Page 1)
const pillarSummaryData = [
  { id: '1', name: '① 세계를 연결하는 해양수도', y26: '7,716억', y27: '1조 89억', delta: '+2,373억', rate: '+30.7%', value: 10089 },
  { id: '2', name: '② 미래를 열어가는 혁신경제도시', y26: '8,030억', y27: '1조 32억', delta: '+2,002억', rate: '+24.9%', value: 10032 },
  { id: '3', name: '③ 어디나 살기좋은 균형성장도시', y26: '1조 5,534억', y27: '1조 7,519억', delta: '+1,985억', rate: '+12.8%', value: 17519 },
  { id: '4', name: '④ 모두가 건강한 시민행복도시', y26: '8조 946억', y27: '9조 540억', delta: '+9,594억', rate: '+11.9%', value: 90540 }
];

// 4. 16 Key Initiatives Data (Page 2)
const initiatives16 = [
  { rank: 9, pillar: '4', code: '④-1', title: '두터운 복지로 함께하는 상생도시', budget: '4조 3,438억', budgetNum: 43438, rate: 15.8, delta: '+5,928억', large: true, note: '부산형 통합돌봄(1.4만→2만명), 장애인연금 3급 단일 확대(1,212억), 우선드림 긴급복지 30만 원 신설' },
  { rank: 11, pillar: '4', code: '④-2', title: '활기찬 내일을 여는 행복도시', budget: '3조 332억', budgetNum: 30332, rate: 8.3, delta: '+2,317억', large: true, note: '기초연금 34.9만→38만 원 인상(2조 3,931억), 노인요양종사자 수당, 50+복합지원센터 및 보훈명예수당 인상' },
  { rank: 12, pillar: '4', code: '④-3', title: '따뜻한 가정을 지키는 돌봄도시', budget: '1조 3,847억', budgetNum: 13847, rate: 8.2, delta: '+1,053억', large: true, note: '아동수당 만10세 미만 확대(1,976억), 아이맞이지원금(최대 1,500만), 혼인지원금 100만 원, 아동기본수당 신설' },
  { rank: 14, pillar: '3', code: '③-4', title: '지속가능한 시민교통 체계', budget: '7,034억', budgetNum: 7034, rate: 6.0, delta: '+401억', large: false, note: '2027.5 부산형 통합패스(동백패스+K-패스), 2027.4 수정산터널 무료화, 중앙대로 확장·엄궁대교·양산선' },
  { rank: 6, pillar: '3', code: '③-3', title: '저탄소 그린·파크시티 조성', budget: '4,570억', budgetNum: 4570, rate: 28.0, delta: '+1,001억', large: false, note: '전기자동차 9,400대 보급(903억), 시민기후보험(8억), 동천본류 비점오염 여과시설(133억), 사상숲체험 교육관' },
  { rank: 8, pillar: '1', code: '①-3', title: '세계가 찾는 라이프스타일 관광', budget: '4,028억', budgetNum: 4028, rate: 18.0, delta: '+615억', large: false, note: '관광수용태세 개선(1억→120억), 노후숙박 1,000억 이차보전, 벡스코 제3전시장 착공(190억), 세계유산 포럼' },
  { rank: 15, pillar: '3', code: '③-1', title: '미래지향적 도시공간 혁신', budget: '3,906억', budgetNum: 3906, rate: 3.9, delta: '+146억', large: false, note: '2040 부산도시기본계획(5억), 도시재생 12곳 등 노후 주거환경 개선, 15분 우리동네 망미·부곡3지구(104억)' },
  { rank: 2, pillar: '2', code: '②-1', title: '민생경제 활력 제고', budget: '3,858억', budgetNum: 3858, rate: 58.2, delta: '+1,420억', large: false, note: '지역사랑상품권 1.5조 발행(1,200억), 소상공인·중기 이차보전 1,128억(신규 정책자금 1조 3,220억 공급)' },
  { rank: 16, pillar: '2', code: '②-3', title: '미래성장 인재·연구혁신', budget: '3,742억', budgetNum: 3742, rate: 1.1, delta: '+40억', large: false, note: '지역성장 인재양성체계 구축(1,440억), 동남권 공유대학(45억), 탄성소재연구소·중입자치료센터 개소' },
  { rank: 10, pillar: '4', code: '④-4', title: '건강한 삶 안심도시', budget: '2,923억', budgetNum: 2923, rate: 11.3, delta: '+296억', large: false, note: '해돋이 어린이병원 2곳, 24시 소아응급 1→2곳, 부산 어린이병원 착공(100억), 계약형 지역필수의사제 26명' },
  { rank: 4, pillar: '1', code: '①-1', title: '해양수도 부산 핵심 기반 구축', budget: '2,645억', budgetNum: 2645, rate: 49.8, delta: '+879억', large: false, note: '유치·투자 보조금 720억, 해운기업 이전 지원(20억), 북극항로 시범운항·연관산업, 함정 MRO 품질인증센터' },
  { rank: 5, pillar: '1', code: '①-4', title: '시민 체감 모두의 스포츠 도시', budget: '2,376억', budgetNum: 2376, rate: 28.1, delta: '+521억', large: false, note: '전국(장애인) 생활체육대축전(93억), 공공·동네체육시설 20개소, 반다비 체육센터(66억), 파크골프 통합예약' },
  { rank: 7, pillar: '3', code: '③-2', title: '현장중심 스마트 안전도시', budget: '2,009억', budgetNum: 2009, rate: 27.8, delta: '+437억', large: false, note: '민락1·반여1·영선3 재해정비(119억), 특수구급차 21대·소방차 16대·소방정 건조(93억), 공장·창고 화재실태조사' },
  { rank: 13, pillar: '2', code: '②-2', title: '지역산업 혁신생태계 조성', budget: '1,343억', budgetNum: 1343, rate: 7.6, delta: '+95억', large: false, note: '전력반도체 특화단지 테스트베드(151억), 해양수도 벤처펀드 조성(50억), 그린스타트업·글로벌창업허브(50억)' },
  { rank: 1, pillar: '2', code: '②-4', title: '청년이 모여드는 미래도시', budget: '1,089억', budgetNum: 1089, rate: 69.6, delta: '+447억', large: false, note: '증가율 1위! 첫경력 보장(261억), 자산형성 지원(187억), 청년 월세플러스(25억), 임차보증금 대출이자 확대' },
  { rank: 3, pillar: '1', code: '①-2', title: '해양 AI 대전환 선도도시', budget: '1,040억', budgetNum: 1040, rate: 52.5, delta: '+358억', large: false, note: 'K-해양 AI벨트 실행계획, 명지녹산 AX실증산단·엣지AI센터(47억), 중기·소상공인 AI 에이전트, 청년 AI 허브' }
];

// 5. 4 Pillars Deep Dive Data (Pages 3~6)
const pillarDetails = {
  '1': {
    title: '① 세계를 연결하는 해양수도',
    subtitle: '해양수도 기반·북극항로 물류거점·해양 AI 대전환·글로벌 관광 & 스포츠 도시 도약',
    budget: '1조 89억 원',
    growth: '전년 7,716억 대비 +30.7% (+2,373억)',
    subtasks: [
      { title: '1. 핵심 기반 구축', budget: '2,645억', growth: '+49.8% (+879억)' },
      { title: '2. 해양 AI 대전환', budget: '1,040억', growth: '+52.5% (+358억)' },
      { title: '3. 라이프스타일 관광', budget: '4,028억', growth: '+18.0% (+615억)' },
      { title: '4. 모두의 스포츠 도시', budget: '2,376억', growth: '+28.1% (+521억)' }
    ],
    specialType: 'valueChain',
    specialTitle: '해양수도 4대 전략 가치사슬 (Value Chain)',
    chains: [
      { name: '1. 해운·물류·방산 집적', items: ['해운기업 이전(1인 200만원)', '유치·투자 보조금(720억)', '북극항로 시범운항·연관산업', '함정 MRO·수산클러스터'] },
      { name: '2. 해양 AI 대전환', items: ['K-해양 AI벨트 실행계획', '명지녹산 AX·엣지 데이터센터', '중기·소상공인 AI 에이전트', '청년 AI 허브·교통신호 AI'] },
      { name: '3. 글로벌 관광·MICE', items: ['수용태세 개선(1억→120억)', '노후숙박 1,000억 이차보전', '벡스코 제3전시장 본공사', '크루즈·세계유산포럼·미술관'] },
      { name: '4. 모두의 스포츠 도시', items: ['공공·동네체육시설 20개소', '반다비·엄궁 국민체육센터', '양산~다대포 에코로드·파크골프', '전국생활체육대축전(2.2만명)'] }
    ],
    projects: [
      { name: '유치기업 보조금 (11개 기업)', val: 377, tag: '[확대]', note: "'26년 200억 → +177억" },
      { name: '지방투자촉진 보조금 (4개사)', val: 343, tag: '[확대]', note: "'26년 205억 → +138억" },
      { name: '수산식품산업 클러스터 (R&D)', val: 262, tag: '[확대]', note: "'26년 100억 → +162억" },
      { name: '암남동 방재호안 2단계 (L=500m)', val: 250, tag: '[확대]', note: "'26년 50억 → +200억" },
      { name: '벡스코 제3전시장 건립 (\'27.4 착공)', val: 190, tag: '[변경]', note: '연면적 58,510㎡' },
      { name: '부산문화재단 지원 (기초예술)', val: 179, tag: '[확대]', note: '기초예술 95→100억' },
      { name: '관광수용태세 개선사업 (구·군)', val: 120, tag: '[120배]', note: "'26년 1억 → 120억" },
      { name: '전국(장애인) 생활체육대축전', val: 93, tag: '[신규]', note: '54개 종목, 2.2만명' },
      { name: '공공용지 생활체육시설 (10개소)', val: 80, tag: '[확대]', note: "'26년 50억 → +30억" },
      { name: '부산 반다비 체육센터 (\'27.12 준공)', val: 66, tag: '[확대]', note: "'26년 45억 → +21억" },
      { name: '명지녹산 AX실증산단·엣지AI센터', val: 47, tag: '[계속/신규]', note: 'AX 26억 + 엣지AI 21억' },
      { name: '방산혁신클러스터 함정 MRO', val: 38, tag: '[신규]', note: '품질인증센터 구축' }
    ]
  },
  '2': {
    title: '② 미래를 열어가는 혁신경제도시',
    subtitle: '민생경제 회복·첨단산업 혁신생태계·R&D 인재양성·청년 생애주기 자립 지원',
    budget: '1조 32억 원',
    growth: '전년 8,030억 대비 +24.9% (+2,002억)',
    subtasks: [
      { title: '1. 민생경제 활력', budget: '3,858억', growth: '+58.2% (+1,420억)' },
      { title: '2. 지역산업 혁신', budget: '1,343억', growth: '+7.6% (+95억)' },
      { title: '3. 미래인재·연구', budget: '3,742억', growth: '+1.1% (+40억)' },
      { title: '4. 청년 미래도시', budget: '1,089억', growth: '+69.6% (+447억)' }
    ],
    specialType: 'leverage',
    specialTitle: '민생경제 재정 레버리지 효과 & 청년 3대 자립 패키지',
    chains: [
      { name: '지역사랑상품권 (연중 10% 캐시백)', items: ['1,200억 투입 → 총 1조 5,000억 발행', '12.5배 지역소비 촉진 (월 50만 한도)'] },
      { name: '소상공인·중기 이차보전', items: ['1,128억(663+465) → 신규 정책자금 1조 3,220억 공급', '11.7배 레버리지 · 1만원 임대료 빈점포(50개)'] },
      { name: '청년 일자리·자산형성', items: ['첫경력 1년(공공300+민간700명)', '근속장려 2년 최대 240만 원', '자산형성 6천→7천명(월 10만)'] },
      { name: '청년 주거비 부담 완화 2종', items: ['청년 월세플러스(신규 25억): 월 20만 원 지원', '임차보증금 대출이자 지원율 2~3% 상향(25억)'] }
    ],
    projects: [
      { name: '지역성장 인재양성체계 구축', val: 1440, tag: '[변경]', note: '글로컬대 국가직접전환' },
      { name: '지역사랑상품권 인센티브 보상금', val: 1200, tag: '[확대]', note: '1.5조 발행 (10% 캐시백)' },
      { name: '소상공인특별자금 이차보전', val: 663, tag: '[확대]', note: "'26년 236억 → +427억" },
      { name: '중소기업운전자금 이차보전', val: 465, tag: '[확대]', note: "'26년 230억 → +235억" },
      { name: '부산청년 첫경력 보장(공공+민간)', val: 261, tag: '[신규]', note: '공공 84억 + 민간 177억' },
      { name: '청년 자산형성 지원 (7천명)', val: 187, tag: '[확대]', note: '월 10만 원×최대 3년' },
      { name: '전력반도체 특화단지 테스트베드', val: 151, tag: '[확대]', note: "'26년 52억 → 기장 3층" },
      { name: '부산신용보증재단 출연 확대', val: 52, tag: '[확대]', note: "'26년 22억 → +30억" },
      { name: '해양수도 벤처펀드 조성 (모펀드)', val: 50, tag: '[신규]', note: '창업·벤처기업 육성' },
      { name: '그린스타트업·글로벌창업허브', val: 50, tag: '[마무리]', note: '그린 30억 + 허브 20억' },
      { name: '동남권 공유대학 (부산대 지원)', val: 45, tag: '[신규]', note: '거점국립대 공동교육' },
      { name: '중소기업 청년 근속장려 지원', val: 35, tag: '[확대]', note: '2년 최대 240만 원' }
    ]
  },
  '3': {
    title: '③ 어디나 살기좋은 균형성장도시',
    subtitle: '미래형 도시공간·현장중심 스마트 안전·저탄소 그린파크·통합 시민교통 체계 구축',
    budget: '1조 7,519억 원',
    growth: '전년 1조 5,534억 대비 +12.8% (+1,985억)',
    subtasks: [
      { title: '1. 도시공간 혁신', budget: '3,906억', growth: '+3.9% (+146억)' },
      { title: '2. 스마트 안전도시', budget: '2,009억', growth: '+27.8% (+437억)' },
      { title: '3. 저탄소 그린·파크', budget: '4,570억', growth: '+28.0% (+1,001억)' },
      { title: '4. 시민교통 체계', budget: '7,034억', growth: '+6.0% (+401억)' }
    ],
    specialType: 'timeline',
    specialTitle: '2027년 주요 SOC 개통·준공·교통제도 전환 타임라인',
    timeline: [
      { date: '2027.01', title: '도시철도 양산선', desc: '본격 운영·2호선 연결(38억)' },
      { date: '2027.04', title: '수정산터널 무료화', desc: '민자기간 종료 통행료 폐지(186억)' },
      { date: '2027.05', title: '부산형 통합패스', desc: '동백패스+K-패스 일원화' },
      { date: '2027.06', title: '중앙대로 확장 준공', desc: 'L=3.3km, B=35→50m(558억)' },
      { date: '2027.하반기', title: '사상숲체험 교육관', desc: '도심형 거점 숲체험 준공(33억)' },
      { date: '2027.12', title: '동천본류 비점오염', desc: '여과시설 10,000㎥ 준공(133억)' }
    ],
    projects: [
      { name: '전기자동차 구매지원 (9,400대)', val: 903, tag: '[확대]', note: "'26년 794억(9,096대)" },
      { name: '중앙대로 확장공사 (\'27.6 준공)', val: 558, tag: '[마무리]', note: 'L=3.3km, B=35→50m' },
      { name: '대중교통비 환급(K-패스) 지원', val: 555, tag: '[확대]', note: '5.5만원 초과분 환급' },
      { name: '엄궁대교 건설 (L=2.91km, 6차로)', val: 530, tag: '[확대]', note: "'26년 385억 → +145억" },
      { name: '승학터널 민간투자사업 (7.69km)', val: 286, tag: '[확대]', note: "'26년 127억 → +159억" },
      { name: '대중교통 통합할인제(동백패스)', val: 200, tag: '[마무리]', note: "'27.5 통합패스 전환" },
      { name: '수정산터널 재정지원 (\'27.4 무료)', val: 186, tag: '[확대]', note: '민자운영 종료 무료화' },
      { name: '동천본류 비점오염 저감(\'27.12)', val: 133, tag: '[마무리]', note: "'26년 80억 → 1만㎥ 여과" },
      { name: '민락1·반여1·영선3 재해정비', val: 119, tag: '[마무리]', note: '자연재해·풍수해·붕괴' },
      { name: '15분 우리동네 망미 + 부곡3지구', val: 104, tag: '[마무리/확대]', note: '망미 69억 + 부곡 35억' },
      { name: '구급차(21대)·소방차(16대)·건조', val: 93, tag: '[확대]', note: '구급 38억 + 소방차 55억' },
      { name: '도시철도 양산선·2호선 연결', val: 38, tag: '[신규]', note: "'27.1 본격 운영 지원" }
    ]
  },
  '4': {
    title: '④ 모두가 건강한 시민행복도시',
    subtitle: '촘촘한 복지안전망·노후소득 보장·결혼/출산/보육 생애전주기 돌봄·공공 필수의료 확충',
    budget: '9조 540억 원',
    growth: '전년 8조 946억 대비 +11.9% (+9,594억)',
    subtasks: [
      { title: '1. 상생도시 (복지)', budget: '4조 3,438억', growth: '+15.8% (+5,928억)' },
      { title: '2. 행복도시 (노후)', budget: '3조 332억', growth: '+8.3% (+2,317억)' },
      { title: '3. 돌봄도시 (가정)', budget: '1조 3,847억', growth: '+8.2% (+1,053억)' },
      { title: '4. 안심도시 (건강)', budget: '2,923억', growth: '+11.3% (+296억)' }
    ],
    specialType: 'lifecycle',
    specialTitle: '전 생애주기 맞춤형 복지·돌봄·의료 통합 여정 (Life-Cycle Support) · 기초연금 2조 3,931억 원(34.9→38만원) 별도',
    lifecycle: [
      { stage: '결혼·출산', items: ['혼인지원금 100만원(118억)', '아이맞이: 첫째1천·둘째1.2천·셋째1.5천(330억)', '산모신생아 1.1만명(171억)'] },
      { stage: '영유아·보육', items: ['0세 1:2 / 1세 1:4(341억)', '2세 행사비 월1만(196억)', '아동기본수당 월20만+가정보육 30만(133억)'] },
      { stage: '아동·청소년', items: ['아동수당 만10세 미만 확대(1,976억)', '연제 청소년문화의집(30억)', '공공생리대 비치(22억)'] },
      { stage: '소아·응급의료', items: ['해돋이 어린이병원 2곳', '24시 소아응급 1→2곳', '부산어린이병원 착공(100억)', '필수의사 26명·순차진료'] },
      { stage: '위기·취약계층', items: ['통합돌봄 1.4→2만명(160억)', '우선드림 30만 선지급', '장애인연금 3급단일(1,212억)', '전세피해 월세 3년 연장'] },
      { stage: '신중년·노후', items: ['기초연금 34.9→38만원(2조 3,931억)', '50+센터·커리어링크', '보훈명예수당 5→6만원'] }
    ],
    projects: [
      { name: '아동수당 지급 (만 10세 미만)', val: 1976, tag: '[확대]', note: "'26년 1,772억 → +204억" },
      { name: '장애인연금 지급 (3급 단일 확대)', val: 1212, tag: '[확대]', note: "'26년 988억 → +224억" },
      { name: '한부모가족자녀 양육비 (66%완화)', val: 524, tag: '[확대]', note: '중위소득 65%→66%' },
      { name: '긴급복지 (우선드림 30만원 신설)', val: 372, tag: '[확대]', note: "'26년 349억 → +23억" },
      { name: '어린이집 영아반 교사대아동비율', val: 341, tag: '[신규]', note: '0세 1:2 / 1세 1:4 개선' },
      { name: '아이맞이지원금 (출산 1~1.5천만)', val: 330, tag: '[신규]', note: '첫째1천·둘째1.2·셋째1.5' },
      { name: '어린이집 필요경비 (2세 행사비)', val: 196, tag: '[변경]', note: '2세 부모부담 월 1만원' },
      { name: '산모신생아 건강관리 (1.1만명)', val: 171, tag: '[확대]', note: "'26년 93억(7,500명)" },
      { name: '부산형 통합돌봄 (1.4만→2만명)', val: 160, tag: '[확대]', note: "'26년 78억 → 2배+" },
      { name: '아동기본수당 (월20만+가정30만)', val: 133, tag: '[신규]', note: '가정보육 추가 지원' },
      { name: '혼인지원금 (신혼가구 100만원)', val: 118, tag: '[신규]', note: '결혼 생애단계 지원' },
      { name: '부산 어린이병원 건립 (\'27 착공)', val: 100, tag: '[확대]', note: "'26년 24억 → 8,340㎡" }
    ]
  }
};

// Render Account Comparison
function renderAccountChart() {
  const container = document.getElementById('accountChart');
  const maxVal = 193513;
  container.innerHTML = accountData.map((d) => {
    const w26 = (d.y26 / maxVal) * 100;
    const w27 = (d.y27 / maxVal) * 100;
    return `
      <div class="bar-row">
        <div class="bar-row-head">
          <span>${d.name}</span>
          <span class="delta-tag ${d.positive ? '' : 'neg'}">${d.y27Label} (${d.rate})</span>
        </div>
        <div class="bar-track-pair">
          <div class="bar-track"><div class="bar-fill-26" style="width:${w26.toFixed(1)}%"></div></div>
          <div class="bar-track"><div class="bar-fill-27" style="width:${w27.toFixed(1)}%"></div></div>
        </div>
        <div class="bar-sub-labels">
          <span>2026 당초: ${d.y26Label}</span>
          <span>2027 예산안: ${d.y27Label}</span>
        </div>
      </div>
    `;
  }).join('');
}

// Render Revenue Donut Chart
function renderRevenueDonut() {
  const svg = document.getElementById('revenueDonut');
  const legend = document.getElementById('revenueLegend');
  const centerVal = document.getElementById('donutCenterValue');
  const centerSub = document.getElementById('donutCenterSub');

  const r = 74;
  const circumference = 2 * Math.PI * r;
  let offset = 0;

  svg.innerHTML = revenueData.map((item, idx) => {
    const dash = (item.share / 100) * circumference;
    const circle = `
      <circle
        class="donut-segment"
        data-idx="${idx}"
        cx="110"
        cy="110"
        r="${r}"
        fill="none"
        stroke="${item.color}"
        stroke-width="28"
        stroke-dasharray="${dash} ${circumference - dash}"
        stroke-dashoffset="${-offset}"
      />
    `;
    offset += dash;
    return circle;
  }).join('');

  legend.innerHTML = revenueData.map((item, idx) => `
    <li class="legend-item" data-idx="${idx}">
      <span class="legend-swatch" style="background:${item.color}"></span>
      <span>${item.name} (${item.share}%)</span>
      <span class="legend-amount">${item.amount}</span>
      <span class="legend-rate ${item.positive ? '' : 'neg'}">${item.rate}</span>
    </li>
  `).join('');

  function highlightRevenue(idx) {
    const item = revenueData[idx];
    svg.querySelectorAll('.donut-segment').forEach((el, i) => el.classList.toggle('active', i === idx));
    legend.querySelectorAll('.legend-item').forEach((el, i) => el.classList.toggle('active', i === idx));
    centerVal.textContent = item.amount;
    centerSub.textContent = `${item.name} ${item.share}% (${item.rate})`;
  }

  svg.querySelectorAll('.donut-segment').forEach((el) => {
    el.addEventListener('mouseenter', () => highlightRevenue(Number(el.dataset.idx)));
    el.addEventListener('click', () => highlightRevenue(Number(el.dataset.idx)));
  });

  legend.querySelectorAll('.legend-item').forEach((el) => {
    el.addEventListener('mouseenter', () => highlightRevenue(Number(el.dataset.idx)));
    el.addEventListener('click', () => highlightRevenue(Number(el.dataset.idx)));
  });
}

// Render 4 Pillars Summary Bars
function renderPillarSummary() {
  const container = document.getElementById('pillarSummaryList');
  const maxVal = 90540;
  container.innerHTML = pillarSummaryData.map((p) => {
    const widthPct = Math.max(14, (p.value / maxVal) * 100);
    return `
      <div class="pillar-summary-row">
        <div class="pillar-summary-name">
          <strong>${p.name}</strong>
          <span>2026: ${p.y26} → 2027: ${p.y27} (${p.delta})</span>
        </div>
        <div class="pillar-bar-wrap">
          <div class="pillar-bar-fill" style="width:${widthPct.toFixed(1)}%">${p.y27}</div>
        </div>
        <div class="pillar-growth-badge">${p.rate}</div>
      </div>
    `;
  }).join('');
}

// Video Player Controls
function initVideoControls() {
  const video = document.getElementById('promoVideo');
  const toggleBtn = document.getElementById('togglePlayBtn');
  const restartBtn = document.getElementById('restartVideoBtn');
  const statusEl = document.getElementById('videoStatus');

  if (!video) return;

  const updateStatus = (text) => {
    statusEl.textContent = text;
  };

  video.addEventListener('loadedmetadata', () => {
    const sec = Math.round(video.duration || 0);
    updateStatus(`재생 준비 완료 (${sec}초)`);
  });

  video.addEventListener('play', () => updateStatus('재생 중'));
  video.addEventListener('pause', () => updateStatus('일시정지'));
  video.addEventListener('ended', () => updateStatus('재생 완료'));

  toggleBtn.addEventListener('click', () => {
    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  });

  restartBtn.addEventListener('click', () => {
    video.currentTime = 0;
    video.play();
  });
}

// 16 Key Initiatives Map & Inspector
let currentMapView = 'treemap';
let currentPillarFilter = 'all';
let selectedCode = initiatives16[0].code;

function selectInitiative(code) {
  selectedCode = code;
  const item = initiatives16.find((x) => x.code === code) || initiatives16[0];
  document.getElementById('inspectorTitle').textContent = `${item.code} ${item.title}`;
  document.getElementById('inspectorMeta').textContent = item.note;
  document.getElementById('inspectorStats').innerHTML = `
    <div class="stat-box"><span>2027년 예산 규모</span><strong>${item.budget}</strong></div>
    <div class="stat-box"><span>전년 대비 증가율</span><strong>+${item.rate}%</strong></div>
    <div class="stat-box"><span>증액 규모</span><strong>${item.delta}</strong></div>
    <div class="stat-box"><span>증가율 전체 순위</span><strong>${item.rank}위 / 16개 과제</strong></div>
  `;

  document.querySelectorAll('.treemap-tile, .lollipop-row').forEach((el) => {
    el.classList.toggle('selected', el.dataset.code === code);
  });
}

function renderBudgetMap() {
  const filtered = currentPillarFilter === 'all'
    ? initiatives16
    : initiatives16.filter((x) => x.pillar === currentPillarFilter);

  const treemapEl = document.getElementById('treemapView');
  const lollipopEl = document.getElementById('lollipopView');

  treemapEl.innerHTML = filtered.map((item) => `
    <div class="treemap-tile ${item.large ? 'tile-large' : ''} ${item.code === selectedCode ? 'selected' : ''}" data-code="${item.code}">
      <div>
        <div class="tile-code">${item.code} · 증가율 ${item.rank}위</div>
        <div class="tile-title">${item.title}</div>
      </div>
      <div class="tile-bottom">
        <span class="tile-budget">${item.budget}</span>
        <span class="tile-growth">+${item.rate}%</span>
      </div>
    </div>
  `).join('');

  const sortedByRank = [...filtered].sort((a, b) => a.rank - b.rank);
  lollipopEl.innerHTML = sortedByRank.map((item) => {
    const pct = Math.max(4, (item.rate / 70) * 100);
    return `
      <div class="lollipop-row ${item.code === selectedCode ? 'selected' : ''}" data-code="${item.code}">
        <div class="lollipop-name">${String(item.rank).padStart(2, '0')}. ${item.code} ${item.title}</div>
        <div class="lollipop-track">
          <div class="lollipop-stem" style="width:${pct.toFixed(1)}%"></div>
          <div class="lollipop-dot"></div>
        </div>
        <div class="lollipop-val">+${item.rate}% (${item.delta})</div>
      </div>
    `;
  }).join('');

  treemapEl.classList.toggle('hidden', currentMapView !== 'treemap');
  lollipopEl.classList.toggle('hidden', currentMapView !== 'lollipop');

  document.querySelectorAll('.treemap-tile, .lollipop-row').forEach((el) => {
    el.addEventListener('click', () => selectInitiative(el.dataset.code));
  });
}

function initBudgetMapControls() {
  document.querySelectorAll('[data-map-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentMapView = btn.dataset.mapView;
      document.querySelectorAll('[data-map-view]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderBudgetMap();
    });
  });

  document.querySelectorAll('[data-pillar-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentPillarFilter = btn.dataset.pillarFilter;
      document.querySelectorAll('[data-pillar-filter]').forEach((b) => b.classList.toggle('active', b === btn));
      renderBudgetMap();
    });
  });

  renderBudgetMap();
  selectInitiative(initiatives16[0].code);
}

// Render 4 Pillars Deep Dive
function renderPillarDetail(pillarId) {
  const data = pillarDetails[pillarId];
  const container = document.getElementById('pillarDetailContainer');
  const maxProjectVal = Math.max(...data.projects.map((p) => p.val));

  let specialHtml = '';
  if (data.specialType === 'valueChain' || data.specialType === 'leverage') {
    specialHtml = `
      <div class="pillar-special-box">
        <h4 class="pillar-special-title">${data.specialTitle}</h4>
        <div class="chain-grid">
          ${data.chains.map((c) => `
            <div class="chain-step">
              <h5>${c.name}</h5>
              <ul>${c.items.map((it) => `<li>${it}</li>`).join('')}</ul>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else if (data.specialType === 'timeline') {
    specialHtml = `
      <div class="pillar-special-box">
        <h4 class="pillar-special-title">${data.specialTitle}</h4>
        <div class="timeline-grid">
          ${data.timeline.map((t) => `
            <div class="timeline-item">
              <div class="timeline-date">${t.date}</div>
              <strong>${t.title}</strong>
              <span>${t.desc}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else if (data.specialType === 'lifecycle') {
    specialHtml = `
      <div class="pillar-special-box">
        <h4 class="pillar-special-title">${data.specialTitle}</h4>
        <div class="lifecycle-grid">
          ${data.lifecycle.map((l) => `
            <div class="lifecycle-step">
              <span class="lifecycle-badge">${l.stage}</span>
              <ul>${l.items.map((it) => `<li>${it}</li>`).join('')}</ul>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="pillar-banner">
      <div>
        <h3>${data.title}</h3>
        <p>${data.subtitle}</p>
      </div>
      <div class="pillar-banner-figure">
        <strong>${data.budget}</strong>
        <span>${data.growth}</span>
      </div>
    </div>

    <div class="subtask-4col">
      ${data.subtasks.map((s) => `
        <div class="subtask-card">
          <h4>${s.title}</h4>
          <div class="sub-budget">${s.budget}</div>
          <div class="sub-growth">${s.growth}</div>
        </div>
      `).join('')}
    </div>

    ${specialHtml}

    <div class="panel">
      <div class="panel-header">
        <div>
          <span class="kicker-text">KEY PROJECTS</span>
          <h3 class="section-title">주요 핵심사업 예산 규모 비교</h3>
        </div>
        <span class="unit-note">단위: 억 원</span>
      </div>
      <div class="project-bars">
        ${data.projects.map((p) => {
          const pct = Math.max(6, (p.val / maxProjectVal) * 100);
          return `
            <div class="project-bar-row">
              <strong>${p.name}</strong>
              <div class="project-bar-track">
                <div class="project-bar-fill" style="width:${pct.toFixed(1)}%"></div>
              </div>
              <div class="project-bar-meta"><strong>${p.val.toLocaleString()}억</strong> ${p.tag} ${p.note}</div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function initPillarTabs() {
  document.querySelectorAll('#pillarTabs .pillar-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('#pillarTabs .pillar-tab').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderPillarDetail(tab.dataset.pillar);
    });
  });
  renderPillarDetail('1');
}

// Initialize all modules
document.addEventListener('DOMContentLoaded', () => {
  renderAccountChart();
  renderRevenueDonut();
  renderPillarSummary();
  initVideoControls();
  initBudgetMapControls();
  initPillarTabs();
});
