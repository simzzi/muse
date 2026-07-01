/* data/sample.js */

export const samplePlaces = [
  {
    id: 'place-001',
    name: '디뮤지엄',
    category: '전시',
    location: '성동구 성수동',
    rating: 4.7,
    description: '감각적인 현대 미술 전시. 조용히 나만의 시간을 보낼 수 있는 감성 공간이에요. 계절마다 새로운 아티스트의 작품으로 구성되어 방문할 때마다 새로운 경험을 선사합니다.',
    tags: ['#전시', '#성수', '#감성공간'],
    ai_points: [
      '조용한 공간에서 나만의 시간 보내기',
      '인스타그램 핫스팟 포함',
      '큐레이션 아트 감상 가능',
    ],
    ai_reason: '조용한 전시 공간에서 작품을 감상하며 깊은 여유와 영감을 얻기에 최적의 장소예요.',
    operating_hours: '화~일 10:00~19:00 (매주 월요일 휴관)\n마지막 입장 18:30',
    visit_tip: '평일 오전에 방문하면 한산하게 즐길 수 있어요. 인근 성수 카페 거리와 함께 코스로 짜면 좋아요.',
    emoji: '🎨',
    image: 'src/assets/images/museum.jpg',
    bgColor: 'linear-gradient(135deg, #C5D0DC 0%, #8FA5BD 100%)',
    duration: '1~2시간',
    budget: '5,000~10,000원',
  },
  {
    id: 'place-002',
    name: '오전트 커피',
    category: '감성 카페',
    location: '성동구 연무동',
    rating: 4.9,
    description: '통창으로 쏟아지는 자연광이 아름다운 감성 카페. 핸드드립 커피와 시그니처 디저트가 유명해요. 작업하기 좋은 조용한 분위기로 많은 크리에이터들이 즐겨 찾는 공간입니다.',
    tags: ['#감성카페', '#혼자가기좋은', '#핸드드립'],
    ai_points: [
      '자연광 가득한 통창 카페',
      '조용한 분위기로 작업하기 좋은 공간',
      '시그니처 디저트 추천',
    ],
    ai_reason: '여유로운 분위기에서 커피 한 잔과 함께 차분하게 시간을 보내기에 딱 맞는 공간이에요.',
    operating_hours: '매일 09:00~21:00\n브런치 메뉴 11:00~15:00',
    visit_tip: '자리가 협소해 평일 오전을 추천해요. 시그니처 핸드드립과 얼그레이 케이크가 특히 맛있어요.',
    emoji: '☕',
    image: 'src/assets/images/coffee.jpg',
    bgColor: 'linear-gradient(135deg, #E8D5BA 0%, #C9A97A 100%)',
    duration: '1~2시간',
    budget: '8,000~15,000원',
  },
  {
    id: 'place-003',
    name: '서울숲 산책로',
    category: '자연·산책',
    location: '성동구 성수동',
    rating: 4.8,
    description: '도심 속 자연. 저녁 노을이 아름다운 힐링 산책 코스예요. 사슴 방목지와 꽃밭, 습지 생태원까지 다양한 자연환경을 한 번에 즐길 수 있는 도심 속 오아시스입니다.',
    tags: ['#산책', '#자연', '#힐링'],
    ai_points: [
      '계절마다 새로운 풍경',
      '저녁 노을 명소',
      '도심 속 힐링 공간',
    ],
    ai_reason: '맑은 공기 속에서 자연을 느끼며 마음을 비울 수 있는, 지금 기분에 딱 맞는 힐링 코스예요.',
    operating_hours: '연중무휴 24시간 개방\n(일부 시설 09:00~18:00 운영)',
    visit_tip: '일몰 1시간 전이 가장 아름다워요. 자전거 대여(유료)를 이용하면 더 넓은 구역을 즐길 수 있어요.',
    emoji: '🌿',
    image: 'src/assets/images/seoulforest.jpg',
    bgColor: 'linear-gradient(135deg, #C5D9C5 0%, #85AE85 100%)',
    duration: '약 1시간',
    budget: '무료',
  },
  {
    id: 'place-004',
    name: '에그앤베이컨',
    category: '브런치',
    location: '마포구 연남동',
    rating: 4.6,
    description: '신선한 재료로 만드는 건강한 브런치. 여유로운 주말 아침을 완성해줄 공간이에요. 영국식 풀 브렉퍼스트를 베이스로 한 시그니처 메뉴가 많은 사랑을 받고 있습니다.',
    tags: ['#브런치', '#연남동', '#주말아침'],
    ai_points: [
      '신선한 재료로 만든 건강 브런치',
      '주말 여유로운 시간에 딱',
      '감성적인 인테리어',
    ],
    ai_reason: '느긋한 브런치 타임으로 하루를 여유롭게 시작하기에 완벽한, 아늑한 감성 공간이에요.',
    operating_hours: '월~금 09:00~17:00\n토·일 09:00~18:00\n브런치 주문 마감 15:00',
    visit_tip: '주말에는 웨이팅이 길어요. 오픈 직후 방문하거나 평일을 이용하는 걸 추천해요.',
    emoji: '🥐',
    image: 'src/assets/images/egg.jpg',
    bgColor: 'linear-gradient(135deg, #F0DFB8 0%, #D4B06E 100%)',
    duration: '약 1시간',
    budget: '15,000~25,000원',
  },
  {
    id: 'place-005',
    name: '한강 노들섬',
    category: '야외·복합문화',
    location: '용산구 이촌동',
    rating: 4.7,
    description: '도심 속 탁 트인 한강 뷰. 라이브 공연과 플리마켓이 열리는 복합 문화공간이에요. 잔디밭에서 피크닉을 즐기거나, 노들서가에서 책 한 권 읽기에도 좋은 다목적 공간입니다.',
    tags: ['#한강', '#야외', '#공연', '#활기참'],
    ai_points: [
      '탁 트인 한강 전망',
      '라이브 음악과 문화 이벤트',
      '산책과 피크닉 코스 추천',
    ],
    ai_reason: '활기찬 에너지로 가득한 공간에서 한강 뷰를 즐기며 즐거운 시간을 보내기에 최고예요.',
    operating_hours: '공원 24시간 개방\n문화시설 10:00~20:00 (매장별 상이)\n라이브 공연 주말 15:00~',
    visit_tip: '주말 저녁 라이브 공연 시간에 맞춰 방문하면 한강 야경과 함께 즐길 수 있어요. 돗자리 지참 추천!',
    emoji: '🌅',
    image: 'src/assets/images/nodeul.jpg',
    bgColor: 'linear-gradient(135deg, #B8D4E8 0%, #7FB3D3 100%)',
    duration: '2~3시간',
    budget: '무료',
  },
  {
    id: 'place-006',
    name: '소요책방',
    category: '독립서점',
    location: '은평구 불광동',
    rating: 4.8,
    description: '조용한 골목 안 작은 독립서점. 큐레이션된 책과 잔잔한 음악이 마음을 달래줘요. 선뜻 다가가기 어려웠던 독립 출판물들을 편안하게 만날 수 있는 아늑한 공간입니다.',
    tags: ['#독서', '#독립서점', '#차분함', '#소확행'],
    ai_points: [
      '큐레이션된 독립출판물 컬렉션',
      '조용한 공간에서 독서 가능',
      '감성 엽서와 굿즈 판매',
    ],
    ai_reason: '잔잔한 음악과 책 향기로 가득한 공간에서 일상의 소음을 내려놓고 온전히 쉬어갈 수 있어요.',
    operating_hours: '화~일 12:00~20:00\n(매주 월요일 휴무)',
    visit_tip: '구매 부담 없이 자유롭게 책을 살펴볼 수 있어요. 엽서와 소품 코너도 꼭 들러보세요.',
    emoji: '📚',
    image: 'src/assets/images/book.jpg',
    bgColor: 'linear-gradient(135deg, #E8DDD0 0%, #C9B8A0 100%)',
    duration: '1~2시간',
    budget: '무료~10,000원',
  },
];

const _placeMap = Object.fromEntries(samplePlaces.map(p => [p.id, p]));

export const MOOD_RECOMMENDATIONS = {
  '설렘': {
    title: 'Joy & Explore ✨',
    tags: ['#설렘', '#특별한하루', '#감성카페', '#전시', '#주말'],
    placeIds: ['place-001', 'place-002', 'place-005', 'place-004', 'place-003', 'place-006'],
    times:    ['10:00',     '12:30',     '15:00',     '18:00',     '20:00',     '21:30'],
  },
  '차분함': {
    title: 'Slow & Cozy ☁️',
    tags: ['#차분함', '#힐링타임', '#감성카페', '#산책', '#혼자'],
    placeIds: ['place-002', 'place-003', 'place-001', 'place-006', 'place-004', 'place-005'],
    times:    ['14:00',     '15:30',     '17:00',     '19:30',     '21:00',     '22:30'],
  },
  '활기참': {
    title: 'Active & Vibrant 🔥',
    tags: ['#활기참', '#에너지', '#야외', '#산책', '#탐험'],
    placeIds: ['place-005', 'place-003', 'place-004', 'place-002', 'place-001', 'place-006'],
    times:    ['09:00',     '11:30',     '14:00',     '17:00',     '19:00',     '21:30'],
  },
  '휴식이 필요함': {
    title: 'Rest & Recharge 🌿',
    tags: ['#힐링', '#휴식', '#편안함', '#감성카페', '#독서'],
    placeIds: ['place-002', 'place-006', 'place-001', 'place-003', 'place-004', 'place-005'],
    times:    ['13:00',     '15:00',     '17:30',     '20:00',     '21:30',     '23:00'],
  },
};

export function getRecommendation(params = {}) {
  const mood = params.mood || '차분함';
  const theme = MOOD_RECOMMENDATIONS[mood] ?? MOOD_RECOMMENDATIONS['차분함'];

  const places = theme.placeIds.map((id, i) => ({
    ..._placeMap[id],
    time: theme.times[i],
  }));

  return { title: theme.title, tags: theme.tags, places };
}

export const sampleSaved = [
  { id: 'saved-001', type: 'place', ...samplePlaces[1], saved_at: '2026-06-25' },
  { id: 'saved-002', type: 'place', ...samplePlaces[2], saved_at: '2026-06-24' },
  { id: 'saved-003', type: 'place', ...samplePlaces[0], saved_at: '2026-06-20' },
  { id: 'saved-004', type: 'place', ...samplePlaces[3], saved_at: '2026-06-18' },
];

export const sampleUser = {
  name: '뮤즈',
  bio: '감성적인 공간을 찾아 떠나는 걸 좋아해요 ☕',
  email: 'kimmuse@muse.ai',
  match_score: 87,
  stats: { saved: 24, recommended: 12, visited: 8, liked: 56 },
  interests: ['☕ 카페', '🎨 전시', '🌿 자연', '🍷 와인', '📚 독서', '🎵 음악'],
  dna: ['관심사', '공간 취향', '소비 성향', '여가 스타일', '콘텐츠 취향'],
};
