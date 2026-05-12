const placeCatalog = {
  keywords: ["친구", "데이트", "가족", "혼밥", "회식", "바다뷰"],
  places: [
    {
      id: "market-food",
      page: "popular-restaurants",
      classification: "맛집",
      name: "강릉중앙시장 먹거리 라인",
      description: "친구나 가족과 여러 메뉴를 나눠 먹기 좋은 시장 중심 먹거리 구역입니다.",
      rating: 4.7,
      reviewsCount: 1284,
      keywords: ["친구", "가족", "회식"],
      reviews: [
        { name: "민지", rating: 4.8, text: "친구들이랑 이것저것 나눠 먹기 좋아서 첫 코스로 딱이었어요. 메뉴가 다양해서 누구 하나 심심해하지 않았습니다." },
        { name: "도윤", rating: 4.7, text: "가족이랑 가도 취향 맞추기 쉬운 곳이에요. 좌판마다 고를 게 많아서 같이 움직이는 재미가 있었습니다." },
        { name: "서현", rating: 4.6, text: "회식처럼 여러 명이 가도 자연스럽게 흩어졌다가 다시 모이기 좋아요. 북적이는 분위기가 오히려 활기 있게 느껴졌습니다." },
        { name: "지훈", rating: 4.8, text: "단체로 가도 음식 고르는 시간이 즐거운 곳이었어요. 한 자리에서 강릉 분위기를 빠르게 느끼기 좋았습니다." }
      ]
    },
    {
      id: "local-dishes",
      page: "popular-restaurants",
      classification: "맛집",
      name: "강릉 로컬 식당 골목",
      description: "혼밥도 편하고 가족 식사도 자연스러운 강릉 대표 로컬 식당 흐름입니다.",
      rating: 4.8,
      reviewsCount: 963,
      keywords: ["혼밥", "가족", "친구"],
      reviews: [
        { name: "예린", rating: 4.9, text: "혼자 들어가도 전혀 어색하지 않아서 편했어요. 초당순두부 한 그릇이 깔끔해서 아침 식사로 특히 좋았습니다." },
        { name: "현우", rating: 4.8, text: "가족이랑 가도 메뉴가 어렵지 않아 다 같이 만족하기 좋았어요. 담백한 음식이 많아서 부모님도 좋아하셨습니다." },
        { name: "수아", rating: 4.7, text: "친구랑 강릉다운 메뉴를 찾을 때 가장 실패 확률이 낮은 구역 같아요. 분위기도 과하지 않고 편안했습니다." },
        { name: "준호", rating: 4.8, text: "혼밥 기준으로는 좌석 간격과 주문 흐름이 편해서 아주 좋았어요. 관광지 느낌보다 동네 식당 리듬이 살아 있습니다." }
      ]
    },
    {
      id: "quick-snacks",
      page: "popular-restaurants",
      classification: "맛집",
      name: "시장 간식 스폿",
      description: "친구와 가볍게 들르거나 혼자 빠르게 먹기 좋은 시장 간식 중심 구역입니다.",
      rating: 4.6,
      reviewsCount: 742,
      keywords: ["친구", "혼밥"],
      reviews: [
        { name: "하린", rating: 4.6, text: "친구랑 하나씩 사서 반씩 나눠 먹기 너무 좋았어요. 짧게 들러도 만족감이 큰 코스였습니다." },
        { name: "태민", rating: 4.5, text: "혼자 가도 한입 메뉴가 많아서 부담 없었어요. 줄이 길지 않아 빠르게 먹고 이동하기 좋았습니다." },
        { name: "소율", rating: 4.7, text: "친구들끼리 여러 간식 비교하면서 걷기 딱 좋아요. 분위기가 가볍고 발걸음도 계속 이어집니다." }
      ]
    },
    {
      id: "ocean-view-cafes",
      page: "popular-cafes",
      classification: "카페",
      name: "안목 오션뷰 카페 라인",
      description: "데이트와 바다뷰 감성을 함께 챙기기 좋은 대표 오션뷰 카페 구역입니다.",
      rating: 4.8,
      reviewsCount: 1542,
      keywords: ["데이트", "친구", "바다뷰"],
      reviews: [
        { name: "혜원", rating: 4.9, text: "데이트로 갔는데 창가에서 바다가 길게 보여서 분위기가 정말 좋아졌어요. 말없이 앉아 있어도 감성이 충분했습니다." },
        { name: "지안", rating: 4.8, text: "친구랑 가도 사진 찍기 좋고 바다뷰가 시원해서 오래 머물게 돼요. 카페마다 톤이 달라 고르는 재미도 있었습니다." },
        { name: "시우", rating: 4.7, text: "바다를 보며 천천히 걷다가 들어가기 좋은 위치라 산책 느낌이 자연스럽게 이어졌어요. 전망 하나만으로도 추천할 만합니다." },
        { name: "가은", rating: 4.8, text: "데이트 카페 찾는다면 실패하기 어려운 라인이에요. 음악이랑 창밖 풍경이 잘 어울려서 감성적인 시간이 됐습니다." }
      ]
    },
    {
      id: "walk-and-cafe",
      page: "popular-cafes",
      classification: "카페",
      name: "해변 산책 후 들르기 좋은 카페 코스",
      description: "바다뷰 산책과 데이트 감성이 부드럽게 이어지는 카페 중심 코스입니다.",
      rating: 4.7,
      reviewsCount: 886,
      keywords: ["데이트", "친구", "바다뷰"],
      reviews: [
        { name: "유나", rating: 4.7, text: "데이트할 때 걷고 쉬는 리듬이 자연스러워서 좋았어요. 카페가 쉼표처럼 들어가 감성이 끊기지 않았습니다." },
        { name: "정우", rating: 4.6, text: "친구랑 바다 보면서 걷다가 들어가기 좋아요. 산책 후 바로 앉아 쉴 수 있는 흐름이 편했습니다." },
        { name: "채린", rating: 4.8, text: "바다뷰가 과장되지 않고 실제로 산책 분위기랑 잘 이어져요. 해 질 무렵엔 데이트 코스로 특히 예뻤습니다." }
      ]
    },
    {
      id: "coffee-street",
      page: "popular-cafes",
      classification: "카페",
      name: "안목 커피거리",
      description: "친구와 돌아다니기 좋고 데이트 감성도 강한 강릉 대표 카페 거리입니다.",
      rating: 4.8,
      reviewsCount: 2317,
      keywords: ["데이트", "친구", "가족", "바다뷰"],
      reviews: [
        { name: "성민", rating: 4.8, text: "친구들이랑 천천히 돌기만 해도 재밌는 거리예요. 바다뷰와 카페 분위기가 한 번에 들어와서 강릉다운 느낌이 강했습니다." },
        { name: "보민", rating: 4.9, text: "데이트로 가면 거리 전체가 하나의 감성처럼 이어져서 좋아요. 카페를 골라 들어가는 과정도 분위기 있습니다." },
        { name: "아린", rating: 4.7, text: "가족이랑 가도 부담 없이 걷기 좋았어요. 바다 보면서 쉬었다가 다시 움직이기 편한 동선이 강점입니다." },
        { name: "지후", rating: 4.8, text: "해 질 무렵 바다뷰가 특히 예뻐서 산책 자체가 여행처럼 느껴졌어요. 감성과 전망 둘 다 챙기기 좋습니다." }
      ]
    },
    {
      id: "gyeongpodae",
      page: "popular-attractions",
      classification: "관광지",
      name: "경포대",
      description: "가족과 데이트 모두 잘 어울리고 바다뷰가 시원한 강릉 대표 전망 명소입니다.",
      rating: 4.8,
      reviewsCount: 2019,
      keywords: ["가족", "데이트", "바다뷰"],
      reviews: [
        { name: "은호", rating: 4.8, text: "가족이랑 올라가도 이동이 어렵지 않고 풍경이 확실해서 만족도가 높았어요. 한 번에 시야가 열리는 느낌이 좋았습니다." },
        { name: "다인", rating: 4.7, text: "데이트로 가면 바람이랑 전망이 분위기를 다 만들어줘요. 사진보다 실제 바다뷰가 더 시원합니다." },
        { name: "서윤", rating: 4.9, text: "전망대에서 내려다보는 장면이 정말 강릉답다고 느꼈어요. 산책하듯 둘러보기에도 리듬이 좋았습니다." }
      ]
    },
    {
      id: "gyeongpo-beach",
      page: "popular-attractions",
      classification: "관광지",
      name: "경포해변",
      description: "데이트, 가족 나들이, 친구 여행에 모두 잘 맞는 넓은 바다뷰 해변입니다.",
      rating: 4.8,
      reviewsCount: 2744,
      keywords: ["데이트", "가족", "친구", "바다뷰"],
      reviews: [
        { name: "재원", rating: 4.9, text: "친구들이랑 걸어도 좋고 바다뷰가 넓게 열려 있어서 계속 사진을 찍게 돼요. 산책 느낌이 아주 시원합니다." },
        { name: "나연", rating: 4.8, text: "데이트로 가면 해변 자체가 분위기를 다 만들어줘요. 모래사장 따라 걷는 시간이 자연스럽게 길어졌습니다." },
        { name: "도아", rating: 4.7, text: "가족이랑 가도 공간이 넓어서 답답하지 않았어요. 쉬었다가 다시 걷기 좋은 볼거리와 편의성이 같이 있습니다." },
        { name: "태윤", rating: 4.8, text: "바다뷰가 시원하게 이어져서 그냥 걷기만 해도 만족도가 높아요. 강릉에서 해변 산책 느낌을 가장 크게 받았습니다." }
      ]
    },
    {
      id: "ojukheon",
      page: "popular-attractions",
      classification: "관광지",
      name: "오죽헌",
      description: "가족과 데이트 모두 잘 어울리는 차분한 볼거리 중심 문화 공간입니다.",
      rating: 4.7,
      reviewsCount: 1186,
      keywords: ["가족", "데이트"],
      reviews: [
        { name: "예준", rating: 4.7, text: "가족이랑 천천히 둘러보기 좋았어요. 설명도 어렵지 않고 공간이 단정해서 부모님도 편하게 보셨습니다." },
        { name: "수민", rating: 4.8, text: "데이트 코스로 넣으면 조용한 분위기가 생겨서 좋아요. 한옥과 나무가 주는 감성이 은근하게 오래 남습니다." },
        { name: "민석", rating: 4.6, text: "볼거리가 과하지 않아서 오히려 집중해서 보기 좋았어요. 강릉 여행 중 템포를 잠시 낮추기에 잘 맞습니다." }
      ]
    },
    {
      id: "anmok-course",
      page: "date-course",
      classification: "데이트코스",
      name: "안목해변 산책 → 카페거리 코스",
      description: "데이트 감성과 바다뷰 산책을 가장 자연스럽게 묶은 강릉 대표 코스입니다.",
      rating: 4.8,
      reviewsCount: 931,
      keywords: ["데이트", "친구", "바다뷰"],
      reviews: [
        { name: "하윤", rating: 4.8, text: "데이트로 가면 바다 따라 걷는 순간부터 분위기가 바로 살아나요. 카페까지 이어지는 감성이 자연스럽습니다." },
        { name: "지성", rating: 4.7, text: "친구랑 가도 산책하다가 카페 들어가는 흐름이 편해서 부담이 없어요. 바다뷰 덕분에 계속 걷고 싶어졌습니다." },
        { name: "라희", rating: 4.9, text: "해 질 무렵 바다 색이 바뀌는 걸 보다가 카페로 들어가면 정말 예뻐요. 강릉 데이트 코스로 가장 먼저 추천하고 싶습니다." }
      ]
    },
    {
      id: "gyeongpo-course",
      page: "date-course",
      classification: "데이트코스",
      name: "경포대 → 경포해변 산책 코스",
      description: "가족도 함께 걷기 좋고 데이트 분위기도 살아나는 넓은 바다뷰 코스입니다.",
      rating: 4.7,
      reviewsCount: 807,
      keywords: ["데이트", "가족", "바다뷰"],
      reviews: [
        { name: "유진", rating: 4.7, text: "데이트로 걸으면 시야가 크게 열리는 장면이 많아 분위기가 정말 좋았어요. 해변으로 내려가는 흐름도 자연스러웠습니다." },
        { name: "건우", rating: 4.6, text: "가족이랑 가도 걷는 길이 답답하지 않고 풍경 보는 재미가 커요. 바다뷰 중심으로 여유 있게 움직일 수 있습니다." },
        { name: "채원", rating: 4.8, text: "산책 느낌이 잘 살아 있는 코스라 너무 힘들지 않고 좋았어요. 바람 좋은 날엔 만족도가 더 높아집니다." }
      ]
    },
    {
      id: "hanok-course",
      page: "date-course",
      classification: "데이트코스",
      name: "오죽헌 → 한옥 분위기 코스",
      description: "가족과 함께 걸어도 좋고 조용한 데이트 감성이 살아나는 차분한 코스입니다.",
      rating: 4.6,
      reviewsCount: 522,
      keywords: ["데이트", "가족"],
      reviews: [
        { name: "서아", rating: 4.6, text: "데이트할 때 대화가 잘 이어지는 코스였어요. 차분한 분위기가 오래 남아 감성적인 시간이 됐습니다." },
        { name: "민호", rating: 4.5, text: "가족이랑 가도 부담 없고 조용히 둘러보기 좋아요. 한옥 분위기가 과하지 않게 이어져 편안했습니다." },
        { name: "다희", rating: 4.7, text: "북적이지 않아서 좋았어요. 화려하진 않아도 데이트 코스로는 오히려 더 기억에 남는 스타일입니다." }
      ]
    },
    {
      id: "jungang-market",
      page: "nearby-stores",
      classification: "상권",
      name: "강릉중앙시장",
      description: "친구, 가족, 회식처럼 여러 명이 움직이기 좋은 편의성과 접근성이 강한 상권입니다.",
      rating: 4.7,
      reviewsCount: 1738,
      keywords: ["친구", "가족", "회식"],
      reviews: [
        { name: "현정", rating: 4.7, text: "가족이랑 움직여도 필요한 걸 한 번에 해결하기 좋아서 편했어요. 상점이 촘촘해도 동선이 자연스럽습니다." },
        { name: "진우", rating: 4.8, text: "친구들끼리 모이면 먹거리부터 생활형 가게까지 금방 둘러볼 수 있어요. 접근성이 좋아서 약속 장소로도 편했습니다." },
        { name: "아영", rating: 4.6, text: "회식처럼 여러 명이 움직일 때도 큰 무리 없이 분산됐다 다시 모일 수 있어요. 시장 특유의 활기가 좋아요." }
      ]
    },
    {
      id: "anmok-area",
      page: "nearby-stores",
      classification: "상권",
      name: "안목해변 주변 상권",
      description: "데이트와 친구 여행에 어울리고 바다뷰 산책까지 자연스럽게 이어지는 해변 상권입니다.",
      rating: 4.6,
      reviewsCount: 967,
      keywords: ["데이트", "친구", "바다뷰"],
      reviews: [
        { name: "동하", rating: 4.6, text: "데이트 중간에 잠깐 들르기 좋을 만큼 동선이 부드러워요. 바다뷰를 보며 걷다가 상점으로 들어가는 흐름이 예쁩니다." },
        { name: "은채", rating: 4.7, text: "친구랑 가볍게 돌아다니기에도 좋아요. 해변 가까이라 접근성이 좋고 산책 느낌이 계속 이어집니다." },
        { name: "주원", rating: 4.5, text: "바다 보면서 쉬었다가 다시 움직이기 편한 상권이었어요. 너무 복잡하지 않아 오히려 보기 좋았습니다." }
      ]
    },
    {
      id: "gyeongpo-area",
      page: "nearby-stores",
      classification: "상권",
      name: "경포 주변 상권",
      description: "가족 이동이 편하고 데이트 동선에도 잘 붙는 바다뷰 인접 상권입니다.",
      rating: 4.5,
      reviewsCount: 843,
      keywords: ["가족", "데이트", "바다뷰"],
      reviews: [
        { name: "서진", rating: 4.5, text: "가족이랑 이동할 때 숙소와 해변 사이에서 쉬어가기 좋았어요. 필요한 편의시설이 가까워서 동선이 편합니다." },
        { name: "태희", rating: 4.6, text: "데이트 중간에 카페나 간단한 들름을 넣기 좋아요. 바다뷰 동선과 자연스럽게 이어지는 점이 장점입니다." },
        { name: "민재", rating: 4.4, text: "해변 근처라 산책하고 다시 들어오기 좋았어요. 상권 밀도가 적당해서 정신없지 않은 편입니다." }
      ]
    },
    {
      id: "currency-market",
      page: "local-currency",
      classification: "상권",
      name: "강릉중앙시장 주변 지역화폐 사용처",
      description: "가족, 친구, 회식 상황에서 지역화폐를 쓰기 좋은 시장 중심 사용처 구역입니다.",
      rating: 4.7,
      reviewsCount: 689,
      keywords: ["가족", "친구", "회식"],
      reviews: [
        { name: "채민", rating: 4.7, text: "가족이랑 시장 볼 때 지역화폐 쓰기 편해서 좋았어요. 여러 가게에서 자연스럽게 결제가 이어졌습니다." },
        { name: "성현", rating: 4.6, text: "친구들이랑 같이 돌아다녀도 사용처가 많아 활용도가 높았어요. 먹거리와 생활형 매장이 같이 있어 편했습니다." },
        { name: "보경", rating: 4.8, text: "회식처럼 여러 명이 움직일 때도 결제 동선이 어렵지 않았어요. 시장 분위기와 잘 맞는 실용적인 구역입니다." }
      ]
    },
    {
      id: "currency-downtown",
      page: "local-currency",
      classification: "상권",
      name: "시내 상권 지역화폐 사용처",
      description: "혼밥부터 친구 약속, 가족 이동까지 두루 편한 기본형 지역화폐 사용 구역입니다.",
      rating: 4.6,
      reviewsCount: 511,
      keywords: ["혼밥", "친구", "가족"],
      reviews: [
        { name: "지민", rating: 4.6, text: "혼자 밥 먹고 필요한 걸 사기까지 한 동선에서 해결돼서 정말 편했어요. 시내라 접근성도 좋았습니다." },
        { name: "유찬", rating: 4.5, text: "친구랑 만나기에도 위치가 좋아서 약속 잡기 쉬웠어요. 지역화폐 사용처가 흩어지지 않아 이동이 단순합니다." },
        { name: "소연", rating: 4.7, text: "가족이랑 움직일 때도 길이 복잡하지 않아 좋았어요. 익숙한 시내 리듬 안에서 쓰기 편한 구역입니다." }
      ]
    },
    {
      id: "currency-tour-area",
      page: "local-currency",
      classification: "상권",
      name: "관광지 주변 지역화폐 사용처",
      description: "데이트와 가족 나들이 중 바다뷰 동선에 맞춰 가볍게 쓰기 좋은 관광지 주변 구역입니다.",
      rating: 4.4,
      reviewsCount: 403,
      keywords: ["데이트", "가족", "바다뷰"],
      reviews: [
        { name: "도현", rating: 4.4, text: "데이트 동선 안에서 지역화폐를 쓸 수 있는 곳을 미리 알고 가니 훨씬 편했어요. 바다 산책 중간에 들르기 좋았습니다." },
        { name: "하은", rating: 4.5, text: "가족이랑 관광지 돌다가 잠깐 이용하기 좋은 사용처가 생각보다 많았어요. 접근성이 좋아서 부담이 적었습니다." },
        { name: "연우", rating: 4.3, text: "바다뷰 쪽으로 걷다가 들어갈 수 있는 점포가 있어서 산책 느낌이 끊기지 않았어요. 관광지 주변치고 꽤 실용적입니다." }
      ]
    }
  ]
};

const venueCatalog = {
  "market-food": [
    { name: "중앙닭강정마당", description: "시장 초입에서 바로 들르기 좋은 닭강정집", rating: 4.8, reviewsCount: 632 },
    { name: "바삭감자전집", description: "따끈한 감자전과 막걸리 분위기가 잘 붙는 노포", rating: 4.7, reviewsCount: 418 },
    { name: "오징어순대골목집", description: "강릉식 시장 안주를 가볍게 즐기기 좋은 집", rating: 4.6, reviewsCount: 356 },
    { name: "즉석어묵상회", description: "국물 하나로 발걸음을 멈추게 하는 간단한 먹거리집", rating: 4.5, reviewsCount: 284 },
    { name: "해물빈대떡마당", description: "여럿이 나눠 먹기 좋은 빈대떡 중심 가게", rating: 4.7, reviewsCount: 391 }
  ],
  "local-dishes": [
    { name: "초당손두부집", description: "부드러운 순두부 한 상이 편하게 나오는 식당", rating: 4.8, reviewsCount: 721 },
    { name: "강릉장칼국수관", description: "칼칼한 국물로 한 끼를 든든하게 마무리하는 집", rating: 4.7, reviewsCount: 654 },
    { name: "주문진생선구이집", description: "담백한 생선구이를 차분하게 즐기기 좋은 식당", rating: 4.6, reviewsCount: 438 },
    { name: "경포정식식당", description: "부모님과 함께 가도 부담 없는 정식집", rating: 4.7, reviewsCount: 512 },
    { name: "사천바다국밥", description: "혼자 들어가도 편한 바다 재료 국밥집", rating: 4.6, reviewsCount: 347 }
  ],
  "quick-snacks": [
    { name: "씨앗호떡포차", description: "걸으면서 바로 먹기 좋은 달콤한 시장 간식집", rating: 4.6, reviewsCount: 295 },
    { name: "감자고로케점", description: "바삭한 식감 덕분에 친구와 나눠 먹기 좋은 가게", rating: 4.5, reviewsCount: 248 },
    { name: "새우튀김바", description: "주문 후 바로 튀겨내 회전이 빠른 간식집", rating: 4.6, reviewsCount: 274 },
    { name: "옥수수찐빵집", description: "부담 없는 가격과 포장 동선이 좋은 노점", rating: 4.4, reviewsCount: 189 },
    { name: "꽈배기연구소", description: "달지 않게 마무리돼 자꾸 손이 가는 시장 꽈배기집", rating: 4.7, reviewsCount: 322 }
  ],
  "ocean-view-cafes": [
    { name: "파도끝카페", description: "창가 자리에 앉으면 수평선이 길게 열리는 카페", rating: 4.9, reviewsCount: 864 },
    { name: "유리창바다", description: "통창과 잔잔한 음악이 잘 어울리는 오션뷰 카페", rating: 4.8, reviewsCount: 741 },
    { name: "블루스텝커피", description: "테라스에 앉아 바다 바람을 오래 느끼기 좋은 곳", rating: 4.7, reviewsCount: 623 },
    { name: "안목서프라운지", description: "친구들과 여유롭게 머물기 좋은 넓은 좌석의 카페", rating: 4.7, reviewsCount: 518 },
    { name: "모래빛로스터리", description: "조용한 톤으로 바다뷰 감성을 살린 로스터리 카페", rating: 4.8, reviewsCount: 556 }
  ],
  "walk-and-cafe": [
    { name: "해변쉼표카페", description: "산책 뒤 바로 들어가기 좋은 해변 입구 카페", rating: 4.7, reviewsCount: 433 },
    { name: "워크앤브루", description: "걸어온 분위기가 그대로 이어지는 가벼운 브루 카페", rating: 4.6, reviewsCount: 312 },
    { name: "비치테이블", description: "테이블 간격이 넓어 대화하기 편한 바다 앞 카페", rating: 4.7, reviewsCount: 401 },
    { name: "산책끝에커피", description: "노을 시간에 특히 예쁜 산책 동선형 카페", rating: 4.8, reviewsCount: 468 },
    { name: "파도산책로스터스", description: "짧은 휴식 뒤 다시 걷기 좋은 리듬의 카페", rating: 4.6, reviewsCount: 287 }
  ],
  "coffee-street": [
    { name: "안목클래식커피", description: "거리 중심부에서 안정적인 분위기를 잡아주는 카페", rating: 4.8, reviewsCount: 690 },
    { name: "커피거리하우스", description: "친구와 돌아다니다가 들어가기 좋은 메인 스트리트 카페", rating: 4.7, reviewsCount: 544 },
    { name: "씨글라스카페", description: "소품과 창가 톤이 감성적으로 정리된 카페", rating: 4.8, reviewsCount: 608 },
    { name: "오션라인브루", description: "바다와 테라스 감각이 분명한 넓은 카페", rating: 4.7, reviewsCount: 493 },
    { name: "테라스파도점", description: "가족 단위로도 무리 없이 앉기 좋은 테라스형 카페", rating: 4.6, reviewsCount: 381 }
  ],
  gyeongpodae: [
    { name: "경포대 전망마루", description: "위쪽 시야가 가장 시원하게 열리는 대표 전망 포인트", rating: 4.9, reviewsCount: 912 },
    { name: "호수옆 산책길", description: "경포호를 함께 느끼며 천천히 걷기 좋은 구간", rating: 4.7, reviewsCount: 604 },
    { name: "소나무 포토포인트", description: "풍경과 나무 결이 함께 잡히는 사진 명소", rating: 4.6, reviewsCount: 451 },
    { name: "경포정자 쉼터", description: "잠시 쉬며 바람을 느끼기 좋은 정자 주변 공간", rating: 4.7, reviewsCount: 389 },
    { name: "야경뷰 포인트", description: "저녁 시간대 분위기가 특히 좋아지는 전망 자리", rating: 4.8, reviewsCount: 522 }
  ],
  "gyeongpo-beach": [
    { name: "북쪽 산책보드워크", description: "바다를 길게 보며 걷기 좋은 보드워크 구간", rating: 4.8, reviewsCount: 812 },
    { name: "중앙 모래사장 포인트", description: "해변 중심의 개방감을 가장 크게 느끼는 장소", rating: 4.8, reviewsCount: 903 },
    { name: "일출뷰 스폿", description: "아침 시간대 색감이 특히 예쁜 해변 포인트", rating: 4.9, reviewsCount: 667 },
    { name: "바다바람 벤치존", description: "가볍게 쉬며 파도 소리를 듣기 좋은 자리", rating: 4.6, reviewsCount: 411 },
    { name: "해변 포토라인", description: "친구나 가족 사진을 남기기 좋은 열린 구간", rating: 4.7, reviewsCount: 578 }
  ],
  ojukheon: [
    { name: "오죽헌 대문길", description: "입구부터 분위기가 정리돼 있는 고즈넉한 길", rating: 4.7, reviewsCount: 395 },
    { name: "율곡관 앞마당", description: "한옥의 비례감이 가장 잘 보이는 마당 공간", rating: 4.8, reviewsCount: 422 },
    { name: "매화나무 산책로", description: "계절감이 은근하게 느껴지는 조용한 산책 구간", rating: 4.6, reviewsCount: 284 },
    { name: "한옥마루 포인트", description: "차분하게 머물며 공간의 결을 느끼기 좋은 자리", rating: 4.7, reviewsCount: 337 },
    { name: "문성사 주변길", description: "짧지만 깊이 있게 둘러보기 좋은 전통 동선", rating: 4.6, reviewsCount: 241 }
  ],
  "anmok-course": [
    { name: "안목해변 입구 산책로", description: "데이트 시작점으로 잡기 좋은 가벼운 해변 동선", rating: 4.8, reviewsCount: 511 },
    { name: "파도전망 데크", description: "바다를 멈춰 서서 보기 좋은 전망 데크", rating: 4.7, reviewsCount: 428 },
    { name: "커피거리 메인스트리트", description: "걷는 감성과 카페 탐색이 자연스럽게 이어지는 거리", rating: 4.9, reviewsCount: 694 },
    { name: "테라스 카페존", description: "잠시 앉아 쉬며 바다 분위기를 이어가기 좋은 구역", rating: 4.7, reviewsCount: 362 },
    { name: "해질녘 포토스폿", description: "노을 시간대에 감정선이 가장 예쁘게 올라오는 포인트", rating: 4.8, reviewsCount: 455 }
  ],
  "gyeongpo-course": [
    { name: "경포대 입구 전망길", description: "첫 장면부터 시야가 크게 열리는 시작 구간", rating: 4.7, reviewsCount: 403 },
    { name: "호수 따라 걷는 길", description: "대화하며 걷기 좋은 잔잔한 리듬의 산책길", rating: 4.6, reviewsCount: 297 },
    { name: "경포해변 연결데크", description: "전망에서 해변으로 자연스럽게 이어지는 보행 동선", rating: 4.8, reviewsCount: 468 },
    { name: "소나무 쉼터", description: "잠깐 멈춰 앉기 좋은 그늘진 공간", rating: 4.5, reviewsCount: 214 },
    { name: "해변 끝 노을포인트", description: "하루 마무리 장면으로 넣기 좋은 감성 포인트", rating: 4.8, reviewsCount: 351 }
  ],
  "hanok-course": [
    { name: "오죽헌 입구길", description: "차분한 시작 분위기를 만들어주는 진입 동선", rating: 4.6, reviewsCount: 276 },
    { name: "전통정원 산책로", description: "걸음이 천천히 느려지는 정원 중심 구간", rating: 4.7, reviewsCount: 318 },
    { name: "한옥 골목 포인트", description: "사진과 대화 모두 잘 어울리는 담백한 골목", rating: 4.6, reviewsCount: 253 },
    { name: "조용한 차집 거리", description: "짧게 쉬어가기 좋은 정적인 무드의 거리", rating: 4.5, reviewsCount: 189 },
    { name: "저녁빛 담장길", description: "빛이 낮아질수록 분위기가 살아나는 마무리 구간", rating: 4.7, reviewsCount: 244 }
  ],
  "jungang-market": [
    { name: "시장 메인통로", description: "먹거리와 잡화가 한눈에 이어지는 중심 통로", rating: 4.8, reviewsCount: 613 },
    { name: "생필품 상점줄", description: "생활형 가게가 몰려 있어 빠르게 둘러보기 좋은 라인", rating: 4.6, reviewsCount: 328 },
    { name: "반찬가게 골목", description: "로컬 리듬을 가장 진하게 느끼는 골목 구간", rating: 4.7, reviewsCount: 365 },
    { name: "로컬잡화 라인", description: "가볍게 들고 갈 만한 물건이 많은 상점 구역", rating: 4.5, reviewsCount: 241 },
    { name: "늦은밤 편의구역", description: "저녁 이후에도 비교적 편하게 이용 가능한 구역", rating: 4.6, reviewsCount: 284 }
  ],
  "anmok-area": [
    { name: "해변카페 라인", description: "바다를 보며 바로 들어가기 좋은 카페 상권", rating: 4.7, reviewsCount: 521 },
    { name: "베이커리 골목", description: "가볍게 들러 간식이나 빵을 사기 좋은 구간", rating: 4.5, reviewsCount: 247 },
    { name: "소품숍 거리", description: "친구와 천천히 둘러보기 좋은 감성 상점 구역", rating: 4.6, reviewsCount: 302 },
    { name: "산책 연결 편의점존", description: "해변 동선 중간에 쉬어가기 좋은 편의 구역", rating: 4.4, reviewsCount: 188 },
    { name: "주차장 인근 상점라인", description: "이동 전후로 짧게 들르기 편한 접근성 좋은 라인", rating: 4.5, reviewsCount: 224 }
  ],
  "gyeongpo-area": [
    { name: "숙소 앞 편의구역", description: "숙소와 해변 사이에서 가장 먼저 들르기 좋은 구간", rating: 4.5, reviewsCount: 214 },
    { name: "해변 연결 상가길", description: "경포해변에서 자연스럽게 이어지는 상가 라인", rating: 4.6, reviewsCount: 286 },
    { name: "브런치 상점존", description: "낮 시간대에 가볍게 머물기 좋은 식음 공간", rating: 4.6, reviewsCount: 255 },
    { name: "늦은밤 편의점 라인", description: "밤 시간에도 필요한 것을 해결하기 좋은 구역", rating: 4.4, reviewsCount: 198 },
    { name: "자전거 대여 주변 상권", description: "이동 수단과 간단한 들름을 함께 해결하는 라인", rating: 4.5, reviewsCount: 203 }
  ],
  "currency-market": [
    { name: "중앙시장 식재료존", description: "전통시장 안에서 지역화폐 사용감이 좋은 구역", rating: 4.7, reviewsCount: 271 },
    { name: "시장 먹거리 사용처", description: "먹거리와 결제를 한 흐름으로 이어가기 좋은 라인", rating: 4.6, reviewsCount: 249 },
    { name: "생활잡화 결제라인", description: "작은 점포에서도 결제가 비교적 잘 되는 구역", rating: 4.5, reviewsCount: 198 },
    { name: "분식골목 사용처", description: "친구와 가볍게 쓰기 좋은 분식 중심 라인", rating: 4.6, reviewsCount: 214 },
    { name: "소규모 카페 사용처", description: "시장 주변 짧은 휴식 동선에 넣기 좋은 카페 구역", rating: 4.5, reviewsCount: 167 }
  ],
  "currency-downtown": [
    { name: "시청 앞 점심존", description: "직장인과 여행객이 함께 섞이는 점심 상권", rating: 4.6, reviewsCount: 236 },
    { name: "중앙로 생활상권", description: "기본적인 생활 매장이 고르게 모인 시내 라인", rating: 4.5, reviewsCount: 209 },
    { name: "혼밥 식당 라인", description: "혼자 먹고 이동하기 편한 식당이 모인 구역", rating: 4.6, reviewsCount: 225 },
    { name: "소상공인 카페거리", description: "짧은 미팅과 쉬어가기 모두 무난한 카페 구역", rating: 4.5, reviewsCount: 183 },
    { name: "버스터미널 근처 사용처", description: "도착이나 출발 전후로 이용하기 편한 구역", rating: 4.4, reviewsCount: 152 }
  ],
  "currency-tour-area": [
    { name: "경포해변 사용처", description: "관광 동선 안에서 지역화폐를 시도하기 좋은 구역", rating: 4.4, reviewsCount: 164 },
    { name: "안목해변 사용처", description: "바다 산책과 함께 가볍게 결제 흐름을 이어가는 라인", rating: 4.5, reviewsCount: 177 },
    { name: "관광지 주변 로컬카페", description: "짧게 쉬며 지역화폐를 쓰기 좋은 카페 구역", rating: 4.4, reviewsCount: 148 },
    { name: "산책길 편의상점", description: "걷다가 필요한 물건을 해결하기 좋은 소규모 상점 라인", rating: 4.3, reviewsCount: 132 },
    { name: "노을시간대 들르기 좋은 매장", description: "해 질 무렵 바다뷰 동선에 넣기 좋은 매장 구역", rating: 4.5, reviewsCount: 156 }
  ]
};

const venueKeywordCatalog = {
  "market-food": [
    ["친구", "가족", "회식"],
    ["친구", "회식"],
    ["친구", "회식"],
    ["혼밥", "친구"],
    ["가족", "회식"]
  ],
  "local-dishes": [
    ["가족", "혼밥"],
    ["혼밥", "친구"],
    ["가족", "데이트"],
    ["가족", "친구"],
    ["혼밥", "바다뷰"]
  ],
  "quick-snacks": [
    ["친구", "혼밥"],
    ["친구", "혼밥"],
    ["친구", "혼밥"],
    ["혼밥", "친구"],
    ["친구", "혼밥"]
  ],
  "ocean-view-cafes": [
    ["데이트", "바다뷰"],
    ["데이트", "바다뷰"],
    ["친구", "바다뷰"],
    ["친구", "데이트", "바다뷰"],
    ["데이트", "바다뷰"]
  ],
  "walk-and-cafe": [
    ["데이트", "바다뷰"],
    ["친구", "바다뷰"],
    ["데이트", "친구", "바다뷰"],
    ["데이트", "바다뷰"],
    ["친구", "바다뷰"]
  ],
  "coffee-street": [
    ["데이트", "친구"],
    ["친구", "데이트"],
    ["데이트", "바다뷰"],
    ["데이트", "친구", "바다뷰"],
    ["가족", "바다뷰"]
  ],
  gyeongpodae: [
    ["가족", "데이트", "바다뷰"],
    ["데이트", "가족"],
    ["친구", "데이트"],
    ["가족", "데이트"],
    ["데이트", "바다뷰"]
  ],
  "gyeongpo-beach": [
    ["친구", "바다뷰"],
    ["가족", "친구", "바다뷰"],
    ["데이트", "바다뷰"],
    ["가족", "바다뷰"],
    ["친구", "가족"]
  ],
  ojukheon: [
    ["가족", "데이트"],
    ["가족", "데이트"],
    ["데이트", "가족"],
    ["데이트", "가족"],
    ["가족", "데이트"]
  ],
  "anmok-course": [
    ["데이트", "바다뷰"],
    ["데이트", "바다뷰"],
    ["친구", "데이트", "바다뷰"],
    ["데이트", "바다뷰"],
    ["데이트", "바다뷰"]
  ],
  "gyeongpo-course": [
    ["데이트", "가족"],
    ["데이트", "가족"],
    ["데이트", "바다뷰"],
    ["가족", "데이트"],
    ["데이트", "바다뷰"]
  ],
  "hanok-course": [
    ["데이트", "가족"],
    ["데이트", "가족"],
    ["데이트", "가족"],
    ["데이트", "가족"],
    ["데이트", "가족"]
  ],
  "jungang-market": [
    ["친구", "가족", "회식"],
    ["가족", "친구"],
    ["가족", "친구"],
    ["친구", "가족"],
    ["친구", "회식"]
  ],
  "anmok-area": [
    ["데이트", "바다뷰"],
    ["친구", "데이트"],
    ["친구", "데이트"],
    ["가족", "바다뷰"],
    ["가족", "친구"]
  ],
  "gyeongpo-area": [
    ["가족", "바다뷰"],
    ["데이트", "바다뷰"],
    ["데이트", "가족"],
    ["가족", "친구"],
    ["친구", "바다뷰"]
  ],
  "currency-market": [
    ["가족", "회식"],
    ["친구", "가족"],
    ["가족", "친구"],
    ["친구", "혼밥"],
    ["친구", "데이트"]
  ],
  "currency-downtown": [
    ["혼밥", "친구"],
    ["가족", "친구"],
    ["혼밥", "친구"],
    ["친구", "데이트"],
    ["혼밥", "가족"]
  ],
  "currency-tour-area": [
    ["데이트", "바다뷰"],
    ["데이트", "바다뷰"],
    ["데이트", "바다뷰"],
    ["가족", "바다뷰"],
    ["데이트", "바다뷰"]
  ]
};

const venueRealNameCatalog = {
  "market-food": [
    { name: "중앙닭강정", mapQuery: "중앙닭강정 강릉", menus: ["닭날개강정 한상자 · 29,000원", "닭날개강정 반상자 · 15,000원", "닭강정 한상자 · 22,000원", "닭강정 반상자 · 13,000원", "컵닭강정 · 5,000원"] },
    { name: "황금 오징어 순대", mapQuery: "황금 오징어 순대 강릉", menus: ["강릉원조 누룽지오징어순대 · 16,000원", "오징어순대 (계란부침) · 16,000원", "치즈 누룽지오징어순대 · 17,000원", "황금 오징어 세트 · 22,000원", "오징어 후라이드 · 6,000원"] },
    { name: "중화짬뽕빵", mapQuery: "중화짬뽕빵 강릉", menus: ["감사이벤트 박스포장 선물용(빵6개) · 25,000원", "불짬뽕빵 · 4,500원", "크림짬뽕빵 · 4,500원", "고추잡채소보루 · 4,500원", "대파마라빵 · 4,500원"] },
    { name: "티각태각대게고로케", mapQuery: "티각태각대게고로케 강릉", menus: ["고로케 · 2,500원"] },
    { name: "모자 호떡", mapQuery: "모자 호떡 강릉", menus: ["감자아이스크림호떡(커피) · 6,000원", "감자아이스크림호떡(흑임자) · 6,000원", "인절미감자아이스크림호떡(바닐라) · 5,000원", "(땡초)뿌링클 감자치즈호떡 · 5,500원", "뿌링클치즈호떡 · 4,000원"] }
  ],
  "local-dishes": [
    { name: "9남매두부집", mapQuery: "9남매두부집 강릉", menus: ["순두부전골(2인분) · 20,000원", "두부전골(2인분) · 20,000원", "청국장(2인분) · 20,000원", "순두부백반 · 10,000원", "모두부 · 10,000원"] },
    { name: "금천 칼국수", mapQuery: "금천 칼국수 강릉", menus: ["서리태콩국수 · 10,000원", "장칼국수 · 9,000원", "장칼국수옹심이 · 10,000원", "어린이를 위한 영양주먹밥 · 3,000원"] },
    { name: "고향 산천 초당 순두부", mapQuery: "고향 산천 초당 순두부 강릉", menus: ["초당순두부 · 11,000원", "초당모두부 · 10,000원", "두부밥상 · 15,000원", "차돌밥상 · 16,000원", "순두부전골 · 13,000원"] },
    { name: "초당 본가", mapQuery: "초당 본가 강릉", menus: ["차돌 짬뽕순두부 · 15,000원", "짬뽕순두부 · 13,000원", "순두부백반 · 11,000원", "떡갈비스테이크 · 11,000원", "모두부 · 8,000원"] },
    { name: "토박이 할머니", mapQuery: "토박이 할머니 강릉", menus: ["순두부전골 · 13,000원", "초두부 · 10,000원", "두부전골 · 14,000원", "두부조림 · 14,000원", "모두부 · 6,000원"] }
  ],
  "quick-snacks": [
    { name: "달떡볶이 강릉점", mapQuery: "달떡볶이 강릉점", menus: ["2인세트 · 18,000원", "달세트 · 27,500원", "가족세트 · 36,500원", "떡볶이 · 5,500원", "모듬튀김 · 5,000원"] },
    { name: "여고시절 카레떡볶이", mapQuery: "여고시절 카레떡볶이 강릉", menus: ["떡/오뎅/순대/계란 1인분 · 4,000원", "튀김 1개 · 800원", "떡/오뎅/순대/계란 1개 · 800원", "만두 1개 · 100원"] },
    { name: "강릉 길감자", mapQuery: "강릉 길감자", menus: ["컵 길감자 · 3,100원", "소세지길감자 · 4,200원"] },
    { name: "배니닭강정", mapQuery: "배니닭강정 강릉", menus: ["닭강정 한마리(순한맛) · 20,000원", "닭강정 한마리(매운맛) · 20,000원", "닭강정 한마리(순한맛+매운맛) · 22,000원", "후라이드 한마리(뼈/순살) · 20,000원"] },
    { name: "강릉 사임당 오징어순대", mapQuery: "강릉 사임당 오징어순대", menus: ["오징어순대 비조리 · 17,000원", "누룽지 오징어순대 · 17,000원", "오순카츠 · 19,000원", "새우모듬튀김(12마리) · 12,000원", "오징어+아바이 반반세트 · 18,000원"] }
  ],
  "ocean-view-cafes": [
    { name: "테라로사 커피공장 강릉본점", mapQuery: "테라로사 커피공장 강릉본점" },
    { name: "보헤미안 박이추커피 본점", mapQuery: "보헤미안 박이추커피 본점 강릉" },
    { name: "보사노바 커피 로스터스 안목 점", mapQuery: "보사노바 커피 로스터스 안목 점" },
    { name: "키크러스 커피", mapQuery: "키크러스 커피 강릉" },
    { name: "산토리니 커피", mapQuery: "산토리니 커피 강릉" }
  ],
  "walk-and-cafe": [
    { name: "로지 커피", mapQuery: "로지 커피 강릉 안목" },
    { name: "키크러스 커피", mapQuery: "키크러스 커피 강릉" },
    { name: "커피 씨엘", mapQuery: "커피 씨엘 강릉" },
    { name: "하슬라 가배", mapQuery: "하슬라 가배 강릉" },
    { name: "미르마르 커피 로스터리", mapQuery: "미르마르 커피 로스터리 강릉" }
  ],
  "coffee-street": [
    { name: "순두부 젤라또 2호점", mapQuery: "순두부 젤라또 2호점 강릉" },
    { name: "스타벅스 안목항 점", mapQuery: "스타벅스 안목항 점" },
    { name: "에이엠 브레드 앤 커피", mapQuery: "에이엠 브레드 앤 커피 강릉" },
    { name: "로지 커피", mapQuery: "로지 커피 강릉 안목" },
    { name: "보사노바 커피 로스터스 안목 점", mapQuery: "보사노바 커피 로스터스 안목 점" }
  ],
  gyeongpodae: [
    { name: "경포대", mapQuery: "경포대 강릉" },
    { name: "경포호", mapQuery: "경포호 강릉" },
    { name: "참소리축음기&에디슨과학박물관", mapQuery: "참소리축음기 에디슨과학박물관 강릉" },
    { name: "경포 아쿠아리움", mapQuery: "경포 아쿠아리움 강릉" },
    { name: "아르떼뮤지엄 강릉", mapQuery: "아르떼뮤지엄 강릉" }
  ],
  "gyeongpo-beach": [
    { name: "경포 해변", mapQuery: "경포 해변 강릉" },
    { name: "강문해변", mapQuery: "강문해변 강릉" },
    { name: "허균허난설헌기념공원", mapQuery: "허균허난설헌기념공원 강릉" },
    { name: "경포가시연습지", mapQuery: "경포가시연습지 강릉" },
    { name: "강문솟대다리", mapQuery: "강문솟대다리 강릉" }
  ],
  ojukheon: [
    { name: "오죽헌", mapQuery: "오죽헌 강릉" },
    { name: "강릉시립박물관", mapQuery: "강릉시립박물관" },
    { name: "강릉선교장", mapQuery: "강릉선교장" },
    { name: "강릉대도호부관아", mapQuery: "강릉대도호부관아" },
    { name: "명주예술마당", mapQuery: "명주예술마당 강릉" }
  ],
  "anmok-course": [
    { name: "안목해변", mapQuery: "안목해변 강릉" },
    { name: "강릉 커피 거리", mapQuery: "강릉 커피 거리" },
    { name: "보사노바 커피 로스터스 안목 점", mapQuery: "보사노바 커피 로스터스 안목 점" },
    { name: "순두부 젤라또 2호점", mapQuery: "순두부 젤라또 2호점 강릉" },
    { name: "송정해변", mapQuery: "송정해변 강릉" }
  ],
  "gyeongpo-course": [
    { name: "경포대", mapQuery: "경포대 강릉" },
    { name: "경포호", mapQuery: "경포호 강릉" },
    { name: "경포 해변", mapQuery: "경포 해변 강릉" },
    { name: "강문해변", mapQuery: "강문해변 강릉" },
    { name: "테라로사 경포호 점", mapQuery: "테라로사 경포호 점" }
  ],
  "hanok-course": [
    { name: "오죽헌", mapQuery: "오죽헌 강릉" },
    { name: "강릉선교장", mapQuery: "강릉선교장" },
    { name: "강릉대도호부관아", mapQuery: "강릉대도호부관아" },
    { name: "명주예술마당", mapQuery: "명주예술마당 강릉" },
    { name: "강릉시립미술관", mapQuery: "강릉시립미술관" }
  ],
  "jungang-market": [
    { name: "강릉중앙시장", mapQuery: "강릉중앙시장" },
    { name: "월화거리", mapQuery: "월화거리 강릉" },
    { name: "광덕식당 본점", mapQuery: "광덕식당 본점 강릉" },
    { name: "엄지네포장마차", mapQuery: "엄지네포장마차 강릉" },
    { name: "강릉 커피 명주가", mapQuery: "강릉 커피 명주가" }
  ],
  "anmok-area": [
    { name: "보사노바 커피 로스터스 안목 점", mapQuery: "보사노바 커피 로스터스 안목 점" },
    { name: "산토리니 커피", mapQuery: "산토리니 커피 강릉" },
    { name: "커피 씨엘", mapQuery: "커피 씨엘 강릉" },
    { name: "미르마르 커피 로스터리", mapQuery: "미르마르 커피 로스터리 강릉" },
    { name: "만석 닭강정 안목 해변 점", mapQuery: "만석 닭강정 안목 해변 점" }
  ],
  "gyeongpo-area": [
    { name: "폴앤메리", mapQuery: "폴앤메리 강릉" },
    { name: "메종 고니", mapQuery: "메종 고니 강릉" },
    { name: "유리알유희", mapQuery: "유리알유희 강릉" },
    { name: "강릉경포정육회마트", mapQuery: "강릉경포정육회마트" },
    { name: "테라로사 경포호 점", mapQuery: "테라로사 경포호 점" }
  ],
  "currency-market": [
    { name: "중앙닭강정", mapQuery: "중앙닭강정 강릉" },
    { name: "중화짬뽕빵", mapQuery: "중화짬뽕빵 강릉" },
    { name: "달떡볶이 강릉점", mapQuery: "달떡볶이 강릉점" },
    { name: "여고시절 카레떡볶이", mapQuery: "여고시절 카레떡볶이 강릉" },
    { name: "모자 호떡", mapQuery: "모자 호떡 강릉" }
  ],
  "currency-downtown": [
    { name: "광덕식당 본점", mapQuery: "광덕식당 본점 강릉" },
    { name: "강릉불고기 본점", mapQuery: "강릉불고기 본점" },
    { name: "엄지네포장마차", mapQuery: "엄지네포장마차 강릉" },
    { name: "이마트 강릉점", mapQuery: "이마트 강릉점" },
    { name: "홈플러스 강릉점", mapQuery: "홈플러스 강릉점" }
  ],
  "currency-tour-area": [
    { name: "보사노바 커피 로스터스 안목 점", mapQuery: "보사노바 커피 로스터스 안목 점" },
    { name: "스타벅스 안목항 점", mapQuery: "스타벅스 안목항 점" },
    { name: "폴앤메리", mapQuery: "폴앤메리 강릉" },
    { name: "테라로사 경포호 점", mapQuery: "테라로사 경포호 점" },
    { name: "강릉경포정육회마트", mapQuery: "강릉경포정육회마트" }
  ]
};

const venueMenuCatalog = {
  "중앙닭강정 강릉": ["닭날개강정 한상자 · 29,000원", "닭날개강정 반상자 · 15,000원", "닭강정 한상자 · 22,000원", "닭강정 반상자 · 13,000원", "컵닭강정 · 5,000원"],
  "황금 오징어 순대 강릉": ["강릉원조 누룽지오징어순대 · 16,000원", "오징어순대 (계란부침) · 16,000원", "치즈 누룽지오징어순대 · 17,000원", "황금 오징어 세트 · 22,000원", "고추 누룽지오징어순대 · 17,000원"],
  "중화짬뽕빵 강릉": ["감사이벤트 박스포장 선물용(빵6개) · 25,000원", "불짬뽕빵 · 4,500원", "크림짬뽕빵 · 4,500원", "고추잡채소보루 · 4,500원", "대파마라빵 · 4,500원"],
  "티각태각대게고로케 강릉": ["고로케 · 2,500원"],
  "모자 호떡 강릉": ["감자아이스크림호떡(커피) · 6,000원", "감자아이스크림호떡(흑임자) · 6,000원", "인절미감자아이스크림호떡(바닐라) · 5,000원", "인절미감자아이스크림호떡(커피) · 6,500원", "인절미감자아이스크림호떡(흑임자) · 6,500원"],
  "9남매두부집 강릉": ["순두부전골(2인분) · 20,000원", "두부전골(2인분) · 20,000원", "청국장(2인분) · 20,000원", "순두부백반 · 10,000원", "모두부 · 10,000원"],
  "금천 칼국수 강릉": ["서리태콩국수 · 10,000원", "장칼국수 · 9,000원", "장칼국수옹심이 · 10,000원", "어린이를 위한 영양주먹밥 · 3,000원"],
  "고향 산천 초당 순두부 강릉": ["초당순두부 · 11,000원", "초당모두부 · 10,000원", "두부밥상 · 15,000원", "차돌밥상 · 16,000원", "두부전골 · 13,000원"],
  "초당 본가 강릉": ["차돌 짬뽕순두부 · 15,000원", "짬뽕순두부 · 13,000원", "순두부백반 · 11,000원", "떡갈비스테이크 · 11,000원", "모두부 · 8,000원"],
  "토박이 할머니 강릉": ["순두부전골 · 13,000원", "두부조림 · 14,000원", "초두부 · 10,000원", "두부전골 · 14,000원", "청국장 · 13,000원"],
  "달떡볶이 강릉점": ["2인세트 · 18,000원", "달세트 · 27,500원", "가족세트 · 36,500원", "떡볶이 · 5,500원", "눈꽃치즈떡볶이 · 8,000원"],
  "여고시절 카레떡볶이 강릉": ["떡/오뎅/순대/계란 1인분 · 4,000원", "튀김 1개 · 800원", "떡/오뎅/순대/계란 1개 · 800원", "만두 1개 · 100원"],
  "강릉 길감자": ["컵 길감자 · 3,100원", "소세지길감자 · 4,200원"],
  "배니닭강정 강릉": ["닭강정 한마리(순한맛) · 20,000원", "닭강정 한마리(순한맛+매운맛) · 22,000원", "닭강정 한마리(매운맛) · 20,000원", "후라이드 한마리(뼈/순살) · 20,000원"],
  "강릉 사임당 오징어순대": ["오징어순대 비조리 · 17,000원", "누룽지 오징어순대 · 17,000원", "오순카츠 · 19,000원", "새우모듬튀김(12마리) · 12,000원", "오징어+아바이 반반세트 · 18,000원"],
  "테라로사 커피공장 강릉본점": ["에스프레소 마키아토 · 6,000원", "아메리카노 · 5,500원", "아메리카노 ICE · 6,000원", "카페라테 · 6,000원", "카푸치노 · 6,000원"],
  "보헤미안 박이추커피 본점 강릉": ["보헤미안 하우스 블랜드 · 5,000원", "파나마 게이샤 커피 · 10,000원", "커피 프로트 · 7,800원", "볼리비아 게이샤 무나스퀘차이 · 7,000원", "[오늘의커피]프렌치 라오스 · 6,000원"],
  "보사노바 커피 로스터스 안목 점": ["아메리카노 · 5,500원", "카페라떼 · 5,800원", "자몽피치아이스티 · 6,000원", "에스프레소 · 5,500원", "카푸치노 · 5,800원"],
  "키크러스 커피 강릉": ["키크러스커피 · 6,900원", "갈릭 베이컨 피자 · 22,000원", "콰트로치즈피자 · 22,000원", "버섯엔쵸비피자 · 22,000원", "바질피자 · 22,000원"],
  "산토리니 커피 강릉": ["산토리니 블랜딩 · 6,500원", "아메리카노 · 5,300원", "카페라떼/카푸치노 · 5,800원", "판매용 더치커피 (병) · 12,000원", "콜롬비아 벨라 비스타 · 7,500원"],
  "로지 커피 강릉 안목": ["로지라떼 · 6,000원", "디카페인 · 700원", "에스프레소 도피오 · 4,500원", "아메리카노 · 5,000원", "카페라떼 · 5,800원"],
  "커피 씨엘 강릉": ["아메리카노 · 4,500원"],
  "하슬라 가배 강릉": ["버터떡 · 6,000원", "바다라떼 · 7,000원", "사이폰커피 · 6,000원", "벌꿀 수플레 · 18,000원", "망고 빙수 · 20,000원"],
  "미르마르 커피 로스터리 강릉": ["구름 속에 딸기 · 6,900원", "막걸리크림 라떼 · 6,900원", "황치즈 돌체슈페너 · 6,900원", "쇼콜라 누아르 · 6,900원", "수제 냥들렌 (얼굴) · 4,000원"],
  "순두부 젤라또 2호점 강릉": ["순두부젤라또 · 5,000원", "흑임자젤라또 · 5,000원", "인절미젤라또 · 5,000원", "누텔라젤라또 · 5,000원", "초코젤라또 · 5,000원"],
  "스타벅스 안목항 점": ["카페 아메리카노 · 4,700원", "카페 라떼 · 5,200원", "스타벅스 돌체 라떼 · 6,100원", "카라멜 마키아또 · 6,100원", "카푸치노 · 5,200원"],
  "에이엠 브레드 앤 커피 강릉": ["썬라이즈(오렌지 커피) · 6,800원", "콜드브루 · 6,800원", "말차슈페너 · 6,800원", "아메리카노 · 5,500원", "헤즐넛 · 6,000원"],
  "테라로사 경포호 점": ["아메리카노 · 5,500원", "아메리카노 ICE · 6,000원", "카페라테 · 6,000원"],
  "광덕식당 본점 강릉": ["소순이 · 12,000원", "소머리국밥 · 11,000원", "닭국밥 · 11,000원", "순대국밥 · 10,000원", "내장국밥 · 11,000원"],
  "엄지네포장마차 강릉": ["꼬막무침비빔밥 · 37,000원", "육사시미 · 30,000원", "꼬막무침 · 35,000원", "전복무침비빔밥 · 39,000원", "전복무침 · 37,000원"],
  "강릉 커피 명주가": ["아메리카노 · 4,500원", "카페라떼 · 5,000원", "핸드드립HOT · 6,500원", "핸드드립ICE · 7,000원", "명주가밀크티 · 6,500원"],
  "만석 닭강정 안목 해변 점": ["닭강정 보통맛 순살 · 20,000원", "닭강정 핫끈한맛 순살 · 21,000원", "후라이드 순살 · 18,000원", "닭강정 보통맛 뼈 · 19,000원", "닭강정 핫끈한맛 뼈 · 20,000원"],
  "폴앤메리 강릉": ["폴버거 · 8,500원", "에그버거 · 9,500원", "체다딥치즈버거 · 9,000원", "모짜렐라치즈버거 · 10,000원", "베이컨버거 · 9,500원"],
  "강릉경포정육회마트": ["모듬조개구이(2인)+돼지모듬 · 92,000원", "모듬조개구이(3~4인)+돼지모듬 · 122,000원", "모듬조개찜2인+돼지모듬 · 102,000원", "모듬조개찜3~4인+돼지모듬 · 132,000원", "한우등심 · 36,000원"],
  "강릉불고기 본점": ["한우 옛날 산더미 파불고기 · 20,000원", "엄마표된장찌개 · 2,000원", "모두부 · 5,000원", "찰강냉이범벅 · 5,000원"]
};

const naverPlaceUrlCatalog = {
  "9남매두부집 강릉": "https://map.naver.com/p/entry/place/13070504",
  "강릉 길감자": "https://map.naver.com/p/entry/place/1085464055",
  "강릉 사임당 오징어순대": "https://map.naver.com/p/entry/place/1946538455",
  "강릉 커피 거리": "https://map.naver.com/p/entry/place/20947876",
  "강릉 커피 명주가": "https://map.naver.com/p/entry/place/1705201434",
  "강릉경포정육회마트": "https://map.naver.com/p/entry/place/12993736",
  "강릉대도호부관아": "https://map.naver.com/p/entry/place/15685783",
  "강릉불고기 본점": "https://map.naver.com/p/entry/place/15368219",
  "강릉선교장": "https://map.naver.com/p/entry/place/11687693",
  "강릉시립미술관": "https://map.naver.com/p/entry/place/12762639",
  "강릉시립박물관": "https://map.naver.com/p/entry/place/182348264",
  "강릉중앙시장": "https://map.naver.com/p/entry/place/15297075",
  "강문솟대다리 강릉": "https://map.naver.com/p/entry/place/1940124735",
  "강문해변 강릉": "https://map.naver.com/p/entry/place/13491183",
  "경포 아쿠아리움 강릉": "https://map.naver.com/p/entry/place/37434460",
  "경포 해변 강릉": "https://map.naver.com/p/entry/place/12079976",
  "경포가시연습지 강릉": "https://map.naver.com/p/entry/place/31044854",
  "경포대 강릉": "https://map.naver.com/p/entry/place/15328634",
  "경포호 강릉": "https://map.naver.com/p/entry/place/13491109",
  "고향 산천 초당 순두부 강릉": "https://map.naver.com/p/entry/place/15327157",
  "광덕식당 본점 강릉": "https://map.naver.com/p/entry/place/1216081294",
  "금천 칼국수 강릉": "https://map.naver.com/p/entry/place/15315308",
  "달떡볶이 강릉점": "https://map.naver.com/p/entry/place/1508958502",
  "만석 닭강정 안목 해변 점": "https://map.naver.com/p/entry/place/1131801693",
  "메종 고니 강릉": "https://map.naver.com/p/entry/place/1557546931",
  "명주예술마당 강릉": "https://map.naver.com/p/entry/place/1377000093",
  "모자 호떡 강릉": "https://map.naver.com/p/entry/place/37033355",
  "미르마르 커피 로스터리 강릉": "https://map.naver.com/p/entry/place/1933690279",
  "보사노바 커피 로스터스 안목 점": "https://map.naver.com/p/entry/place/37093035",
  "보헤미안 박이추커피 본점 강릉": "https://map.naver.com/p/entry/place/11682971",
  "로지 커피 강릉 안목": "https://map.naver.com/p/entry/place/1894965701",
  "산토리니 커피 강릉": "https://map.naver.com/p/entry/place/19823055",
  "송정해변 강릉": "https://map.naver.com/p/entry/place/20065935",
  "순두부 젤라또 2호점 강릉": "https://map.naver.com/p/entry/place/1838483274",
  "스타벅스 안목항 점": "https://map.naver.com/p/entry/place/33021650",
  "아르떼뮤지엄 강릉": "https://map.naver.com/p/entry/place/1090555407",
  "안목해변 강릉": "https://map.naver.com/p/entry/place/1425096858",
  "엄지네포장마차 강릉": "https://map.naver.com/p/entry/place/15305467",
  "에이엠 브레드 앤 커피 강릉": "https://map.naver.com/p/entry/place/34203501",
  "여고시절 카레떡볶이 강릉": "https://map.naver.com/p/entry/place/20601583",
  "오죽헌 강릉": "https://map.naver.com/p/entry/place/13553344",
  "월화거리 강릉": "https://map.naver.com/p/entry/place/1287320440",
  "유리알유희 강릉": "https://map.naver.com/p/entry/place/1522105529",
  "이마트 강릉점": "https://map.naver.com/p/entry/place/11604996",
  "중앙닭강정 강릉": "https://map.naver.com/p/entry/place/21642898",
  "중화짬뽕빵 강릉": "https://map.naver.com/p/entry/place/1246478918",
  "참소리축음기 에디슨과학박물관 강릉": "https://map.naver.com/p/entry/place/12409858",
  "초당 본가 강릉": "https://map.naver.com/p/entry/place/1966143636",
  "커피 씨엘 강릉": "https://map.naver.com/p/entry/place/15331732",
  "키크러스 커피 강릉": "https://map.naver.com/p/entry/place/36399670",
  "테라로사 경포호 점": "https://map.naver.com/p/entry/place/1097742719",
  "테라로사 커피공장 강릉본점": "https://map.naver.com/p/entry/place/10968214",
  "테라로사 경포호수점": "https://map.naver.com/p/entry/place/1097742719",
  "토박이 할머니 강릉": "https://map.naver.com/p/entry/place/33152153",
  "티각태각대게고로케 강릉": "https://map.naver.com/p/entry/place/1485501035",
  "폴앤메리 강릉": "https://map.naver.com/p/entry/place/20471728",
  "하슬라 가배 강릉": "https://map.naver.com/p/entry/place/1536161656",
  "허균허난설헌기념공원 강릉": "https://map.naver.com/p/entry/place/1875003262",
  "홈플러스 강릉점": "https://map.naver.com/p/entry/place/13435832",
  "황금 오징어 순대 강릉": "https://map.naver.com/p/entry/place/1437985473",
  "배니닭강정 강릉": "https://map.naver.com/p/entry/place/34438090"
};

const placeLookup = new Map(placeCatalog.places.map((place) => [place.id, place]));
const revealItems = document.querySelectorAll(".reveal-on-scroll");
const legacyCards = document.querySelectorAll(".service-card, .action-card");
const recommendButtons = document.querySelectorAll(".recommend-keyword-button");
const recommendResults = document.querySelector("#recommend-results");
const routeButtonGroup = document.querySelector("#route-button-group");
const routeMapElement = document.querySelector("#route-map");
const routeMapWrap = document.querySelector("#route-map-wrap");
const routeSummaryElement = document.querySelector("#route-summary");
const routeAutoButton = document.querySelector("#route-auto-button");
const routeAutoStatus = document.querySelector("#route-auto-status");
const routeZoomButtons = document.querySelectorAll(".route-map-zoom-button");
const routeZoomLabel = document.querySelector("#route-map-zoom-label");
const reviewerNames = ["민서", "지후", "서연", "도윤", "하은", "준호", "지민", "나윤", "태오", "수빈", "가은", "현우"];
let activeRouteId = "";
let routeMapZoom = 1;
const defaultRouteOrigin = {
  label: "강릉중앙시장 기준",
  lat: 37.7547,
  lng: 128.8995,
};

const routeCatalog = [
  {
    id: "market-culture-cafe",
    title: "중앙시장 도보 코스",
    summary: "중앙시장 먹거리, 월화거리 산책, 명주동 카페를 약 0.7km 안에서 이어 걷습니다.",
    stops: [
      {
        kind: "식당",
        name: "중앙닭강정",
        description: "강릉중앙시장 안쪽에서 가볍게 시작하기 좋은 닭강정 매장",
        lat: 37.754725,
        lng: 128.899486,
        url: naverPlaceUrlCatalog["중앙닭강정 강릉"],
      },
      {
        kind: "관광지",
        name: "월화거리",
        description: "시장 바로 옆에서 골목과 산책 동선을 이어가기 좋은 거리",
        lat: 37.75595,
        lng: 128.8967,
        url: naverPlaceUrlCatalog["월화거리 강릉"],
      },
      {
        kind: "카페",
        name: "강릉 커피 명주가",
        description: "명주동 골목 분위기 안에서 쉬어가기 좋은 카페",
        lat: 37.75285,
        lng: 128.8925,
        url: naverPlaceUrlCatalog["강릉 커피 명주가"],
      },
    ],
  },
  {
    id: "chodang-gyeongpo",
    title: "초당 산책 코스",
    summary: "초당 순두부 골목 안에서 식사, 기념공원, 디저트를 약 0.4km 안에서 연결합니다.",
    stops: [
      {
        kind: "식당",
        name: "9남매두부집",
        description: "초당 순두부 골목에서 든든하게 출발하기 좋은 식당",
        lat: 37.79022,
        lng: 128.91404,
        url: naverPlaceUrlCatalog["9남매두부집 강릉"],
      },
      {
        kind: "관광지",
        name: "허균허난설헌기념공원",
        description: "초당 골목에서 이어지는 조용한 산책형 관광지",
        lat: 37.7914,
        lng: 128.9126,
        url: naverPlaceUrlCatalog["허균허난설헌기념공원 강릉"],
      },
      {
        kind: "카페",
        name: "순두부 젤라또 2호점",
        description: "초당 산책 뒤 디저트로 마무리하기 좋은 카페형 스폿",
        lat: 37.79085,
        lng: 128.91492,
        url: naverPlaceUrlCatalog["순두부 젤라또 2호점 강릉"],
      },
    ],
  },
  {
    id: "gangmun-anmok",
    title: "강문 해변 도보 코스",
    summary: "강문해변 근처에서 식사, 바다 산책, 카페까지 약 0.2km 안에서 짧게 이어 걷습니다.",
    stops: [
      {
        kind: "식당",
        name: "폴앤메리",
        description: "강문해변 바로 근처에서 식사를 시작하기 좋은 수제버거 매장",
        lat: 37.7952,
        lng: 128.91818,
        url: naverPlaceUrlCatalog["폴앤메리 강릉"],
      },
      {
        kind: "관광지",
        name: "강문해변",
        description: "바다 산책과 사진 포인트를 자연스럽게 넣기 좋은 해변",
        lat: 37.79464,
        lng: 128.91845,
        url: naverPlaceUrlCatalog["강문해변 강릉"],
      },
      {
        kind: "카페",
        name: "커피 씨엘",
        description: "해변 산책 뒤 가까운 거리에서 쉬어가기 좋은 카페",
        lat: 37.79415,
        lng: 128.91935,
        url: naverPlaceUrlCatalog["커피 씨엘 강릉"],
      },
    ],
  },
];

const routeMapContexts = {
  "market-culture-cafe": {
    regions: [
      {
        name: "교동",
        points: [
          [37.7626, 128.8875],
          [37.7621, 128.8982],
          [37.7571, 128.8981],
          [37.7574, 128.8872],
        ],
      },
      {
        name: "중앙동",
        points: [
          [37.7583, 128.8974],
          [37.7578, 128.9032],
          [37.7523, 128.9028],
          [37.7527, 128.8972],
        ],
      },
      {
        name: "명주동",
        points: [
          [37.7568, 128.8891],
          [37.7561, 128.8973],
          [37.7505, 128.8961],
          [37.7511, 128.8888],
        ],
      },
    ],
    roads: [
      {
        name: "경강로",
        type: "major",
        points: [
          [37.7564, 128.8892],
          [37.7559, 128.8952],
          [37.7553, 128.9002],
          [37.7548, 128.9044],
        ],
      },
      {
        name: "중앙시장길",
        type: "local",
        points: [
          [37.7575, 128.8991],
          [37.7554, 128.8994],
          [37.7524, 128.8994],
        ],
      },
      {
        name: "월화거리",
        type: "walk",
        points: [
          [37.757, 128.8973],
          [37.7559, 128.8967],
          [37.7545, 128.8963],
          [37.7535, 128.8955],
        ],
      },
      {
        name: "명주동 골목길",
        type: "walk",
        points: [
          [37.7552, 128.8907],
          [37.7536, 128.8922],
          [37.7526, 128.8951],
        ],
      },
    ],
    water: [
      {
        name: "남대천",
        points: [
          [37.7503, 128.8887],
          [37.7499, 128.8955],
          [37.7498, 128.9045],
        ],
      },
    ],
    landmarks: [
      { name: "강릉중앙시장", lat: 37.7547, lng: 128.8995 },
      { name: "월화거리", lat: 37.75595, lng: 128.8967 },
      { name: "명주동", lat: 37.7532, lng: 128.8927 },
    ],
  },
  "chodang-gyeongpo": {
    regions: [
      {
        name: "경포동",
        points: [
          [37.795, 128.8995],
          [37.7952, 128.9102],
          [37.787, 128.9102],
          [37.787, 128.8993],
        ],
      },
      {
        name: "초당동",
        points: [
          [37.7948, 128.9101],
          [37.7946, 128.9182],
          [37.7875, 128.9185],
          [37.7872, 128.9101],
        ],
      },
      {
        name: "강문",
        points: [
          [37.7954, 128.918],
          [37.7951, 128.9238],
          [37.789, 128.9238],
          [37.789, 128.9181],
        ],
      },
    ],
    roads: [
      {
        name: "초당순두부길",
        type: "local",
        points: [
          [37.7924, 128.9112],
          [37.7907, 128.9136],
          [37.7897, 128.9165],
        ],
      },
      {
        name: "난설헌로",
        type: "major",
        points: [
          [37.7939, 128.9095],
          [37.7913, 128.9125],
          [37.7884, 128.9152],
        ],
      },
      {
        name: "경포로",
        type: "major",
        points: [
          [37.7894, 128.902],
          [37.7907, 128.908],
          [37.7922, 128.9135],
        ],
      },
      {
        name: "공원 산책로",
        type: "walk",
        points: [
          [37.7918, 128.9115],
          [37.7914, 128.9126],
          [37.7906, 128.9138],
        ],
      },
    ],
    water: [
      {
        name: "경포호 방향",
        points: [
          [37.7944, 128.901],
          [37.7925, 128.904],
          [37.7895, 128.9048],
        ],
      },
    ],
    landmarks: [
      { name: "초당순두부마을", lat: 37.7904, lng: 128.9138 },
      { name: "허균허난설헌공원", lat: 37.7914, lng: 128.9126 },
      { name: "경포호 방향", lat: 37.7914, lng: 128.9045 },
    ],
  },
  "gangmun-anmok": {
    regions: [
      {
        name: "초당동",
        points: [
          [37.798, 128.913],
          [37.7978, 128.9175],
          [37.7915, 128.9174],
          [37.7914, 128.9129],
        ],
      },
      {
        name: "강문",
        points: [
          [37.7978, 128.9174],
          [37.7975, 128.9226],
          [37.7918, 128.9228],
          [37.7916, 128.9174],
        ],
      },
      {
        name: "경포해변",
        points: [
          [37.8005, 128.9168],
          [37.8002, 128.9228],
          [37.7976, 128.9228],
          [37.7976, 128.9169],
        ],
      },
    ],
    roads: [
      {
        name: "창해로",
        type: "major",
        points: [
          [37.7988, 128.918],
          [37.796, 128.9184],
          [37.7932, 128.9187],
          [37.7918, 128.919],
        ],
      },
      {
        name: "강문해변길",
        type: "walk",
        points: [
          [37.797, 128.9193],
          [37.7948, 128.9187],
          [37.7925, 128.9192],
        ],
      },
      {
        name: "강문교",
        type: "local",
        points: [
          [37.7941, 128.9164],
          [37.7947, 128.9184],
          [37.7951, 128.9205],
        ],
      },
    ],
    water: [
      {
        name: "동해",
        area: [
          [37.801, 128.9206],
          [37.801, 128.9245],
          [37.791, 128.9245],
          [37.791, 128.9208],
        ],
      },
    ],
    landmarks: [
      { name: "강문해변", lat: 37.79464, lng: 128.91845 },
      { name: "강문교", lat: 37.7947, lng: 128.9187 },
      { name: "해변 산책로", lat: 37.7955, lng: 128.9194 },
    ],
  },
};
function hasBatchim(text) {
  const lastChar = [...String(text)].pop();
  if (!lastChar) return false;
  const code = lastChar.charCodeAt(0) - 44032;
  return code >= 0 && code <= 11171 && code % 28 !== 0;
}

function topicLabel(text) {
  return `${text}${hasBatchim(text) ? "은" : "는"}`;
}

function reasonLabel(text) {
  return `${text}${hasBatchim(text) ? "이라서" : "라서"}`;
}

function createNaverMapUrl(query) {
  return `https://map.naver.com/p/search/${encodeURIComponent(query)}?searchType=place`;
}

function makeVenueId(placeId, venueIndex) {
  return `${placeId}--${venueIndex}`;
}

function getVenueListing(place, venue, venueIndex) {
  const listing = venueRealNameCatalog[place.id]?.[venueIndex];
  const name = listing?.name || venue.name;
  const mapQuery = listing?.mapQuery || `${name} 강릉`;
  return {
    name,
    mapQuery,
    placeUrl: naverPlaceUrlCatalog[mapQuery] || "",
    menus: venueMenuCatalog[mapQuery] || listing?.menus || [],
  };
}

function getVenueKeywords(place, venue, venueIndex) {
  if (venue.keywords?.length) {
    return [...venue.keywords];
  }

  const mappedKeywords = venueKeywordCatalog[place.id]?.[venueIndex];
  if (mappedKeywords?.length) {
    return [...mappedKeywords];
  }

  return [...place.keywords];
}

function getReviewKeywords(place, venue, venueIndex, limit = 2) {
  const baseKeywords = venue.keywords?.length ? venue.keywords : place.keywords;
  if (baseKeywords.length <= limit) {
    const fallbackKeywords = place.keywords.filter((keyword) => !baseKeywords.includes(keyword));
    return [...baseKeywords, ...fallbackKeywords].slice(0, limit);
  }

  return Array.from({ length: limit }, (_, offset) => {
    const index = (venueIndex + offset) % baseKeywords.length;
    return baseKeywords[index];
  });
}

const keywordReviewTemplates = {
  친구: [
    (venue) => `${topicLabel(venue.name)} 친구들이랑 가면 동선을 맞추기 편해서 금방 분위기가 풀려요. ${reasonLabel(venue.description)} 같이 둘러보기 좋았습니다.`,
    (venue) => `친구들과 가볍게 얘기 나누며 머물기 좋은 곳이에요. ${reasonLabel(venue.description)} 오래 있어도 지루하지 않았습니다.`,
    (venue) => `친구랑 같이 보면 더 재미가 살아나는 장소였어요. ${reasonLabel(venue.description)} 사진이랑 대화 포인트가 둘 다 좋았습니다.`
  ],
  데이트: [
    (venue) => `${topicLabel(venue.name)} 데이트로 가면 분위기가 과하지 않게 살아나요. ${reasonLabel(venue.description)} 감성이 자연스럽게 이어졌습니다.`,
    (venue) => `데이트 동선에 넣기 좋을 만큼 자리와 시야가 정돈돼 있었어요. ${reasonLabel(venue.description)} 오래 머물러도 무드가 좋았습니다.`,
    (venue) => `${topicLabel(venue.name)} 말수 적은 시간도 어색하지 않게 만들어주는 곳이었어요. ${reasonLabel(venue.description)} 데이트 감성이 잘 붙습니다.`
  ],
  가족: [
    (venue) => `${topicLabel(venue.name)} 가족이 같이 움직이기 편한 구성이라 좋았어요. ${reasonLabel(venue.description)} 어른들이랑 가도 부담이 적었습니다.`,
    (venue) => `가족 나들이로 넣기 좋은 장소였어요. ${reasonLabel(venue.description)} 아이부터 부모님까지 무난하게 즐기기 좋았습니다.`,
    (venue) => `${topicLabel(venue.name)} 가족끼리 천천히 둘러보기 좋은 리듬이 있어요. ${reasonLabel(venue.description)} 이동이 거칠지 않아 편했습니다.`
  ],
  혼밥: [
    (venue) => `${topicLabel(venue.name)} 혼자 가도 시선 부담이 적어서 편했어요. ${reasonLabel(venue.description)} 혼밥 동선으로 꽤 괜찮았습니다.`,
    (venue) => `혼자 들어가도 주문이나 자리 잡는 흐름이 간단한 편이에요. ${reasonLabel(venue.description)} 짧게 들르기 좋았습니다.`,
    (venue) => `${topicLabel(venue.name)} 혼자 움직일 때 리듬이 끊기지 않아 좋았어요. ${reasonLabel(venue.description)} 조용히 머물기에도 괜찮았습니다.`
  ],
  회식: [
    (venue) => `${topicLabel(venue.name)} 회식이나 모임처럼 여러 명이 움직일 때도 흐름이 좋았어요. ${reasonLabel(venue.description)} 같이 맞추기 편했습니다.`,
    (venue) => `단체로 가도 자리와 동선을 정리하기 쉬운 곳이었어요. ${reasonLabel(venue.description)} 모임 분위기를 살리기 좋았습니다.`,
    (venue) => `${topicLabel(venue.name)} 여럿이 가도 어수선하지 않게 즐기기 좋아요. ${reasonLabel(venue.description)} 회식 후반까지 분위기가 잘 이어졌습니다.`
  ],
  바다뷰: [
    (venue) => `${topicLabel(venue.name)} 바다뷰가 열리거나 산책 동선이 이어져서 오래 머물게 됐어요. ${reasonLabel(venue.description)} 걷는 느낌까지 좋아졌습니다.`,
    (venue) => `창밖이나 앞쪽으로 시야가 탁 트여 있어서 바다 산책 나온 기분이 계속 이어졌어요. ${reasonLabel(venue.description)} 전망이 정말 좋았습니다.`,
    (venue) => `${topicLabel(venue.name)} 바다 가까운 공기가 그대로 느껴지는 곳이에요. ${reasonLabel(venue.description)} 노을 시간대 산책 감성까지 잘 살아납니다.`
  ]
};
const classificationReviewTemplates = {
  맛집: [
    (venue) => `${topicLabel(venue.name)} 음식 템포와 분위기가 안정적이라 다시 들르고 싶었어요. ${reasonLabel(venue.description)} 한 끼 만족감이 분명했습니다.`,
    (venue) => `먹는 흐름이 복잡하지 않아 좋았어요. ${reasonLabel(venue.description)} 강릉다운 한 끼를 찾을 때 잘 맞습니다.`,
    (venue) => `${topicLabel(venue.name)} 메뉴 선택이 어렵지 않고 완성도도 안정적이었어요. ${reasonLabel(venue.description)} 재방문 의사가 생기는 곳입니다.`
  ],
  카페: [
    (venue) => `${topicLabel(venue.name)} 커피 한 잔 오래 두고 앉아 있기 좋은 템포였어요. ${reasonLabel(venue.description)} 감성적인 시간이 잘 만들어졌습니다.`,
    (venue) => `좌석과 음악이 과하지 않아 오래 머물기 좋았어요. ${reasonLabel(venue.description)} 사진보다 실제 분위기가 더 좋았습니다.`,
    (venue) => `${topicLabel(venue.name)} 음료보다 공간감이 먼저 기억나는 카페였어요. ${reasonLabel(venue.description)} 쉬어 가기 딱 좋았습니다.`
  ],
  관광지: [
    (venue) => `${topicLabel(venue.name)} 짧게 머물러도 볼거리가 분명해서 기억에 남았어요. ${reasonLabel(venue.description)} 강릉 느낌을 빠르게 잡기 좋았습니다.`,
    (venue) => `시야와 동선이 좋아서 사진보다 직접 보는 만족감이 컸어요. ${reasonLabel(venue.description)} 한 번쯤 꼭 들를 만합니다.`,
    (venue) => `${topicLabel(venue.name)} 풍경과 머무는 시간이 같이 살아나는 장소였어요. ${reasonLabel(venue.description)} 여행 템포가 좋아졌습니다.`
  ],
  상권: [
    (venue) => `${topicLabel(venue.name)} 접근성이 좋아서 필요한 걸 해결하고 다시 이동하기 편했어요. ${reasonLabel(venue.description)} 실용성이 확실합니다.`,
    (venue) => `짧게 들러도 효율이 좋은 구역이었어요. ${reasonLabel(venue.description)} 여행 중간에 넣기 알맞았습니다.`,
    (venue) => `${topicLabel(venue.name)} 동선이 단순해서 헤매지 않고 보기 좋았어요. ${reasonLabel(venue.description)} 편의성이 확실하게 느껴졌습니다.`
  ],
  데이트코스: [
    (venue) => `${topicLabel(venue.name)} 걷고 쉬고 사진 찍는 흐름이 자연스러워 코스로 완성도가 높았어요. ${reasonLabel(venue.description)} 감정선이 매끄럽게 이어졌습니다.`,
    (venue) => `한 장소만 튀지 않고 전체 리듬이 좋아서 데이트 코스로 만족스러웠어요. ${reasonLabel(venue.description)} 분위기가 오래 남습니다.`,
    (venue) => `${topicLabel(venue.name)} 과하게 붐비지 않아 코스 중간 포인트로 딱 좋았어요. ${reasonLabel(venue.description)} 천천히 머물기 편했습니다.`
  ]
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatPlaceMeta(place) {
  return `${place.classification} · 별점 ${place.rating.toFixed(1)} · 리뷰 ${place.reviewsCount.toLocaleString("ko-KR")}개`;
}

function formatVenueMeta(venue) {
  return `${venue.classification} · ${venue.placeName} · 별점 ${venue.rating.toFixed(1)} · 리뷰 ${venue.reviewsCount.toLocaleString("ko-KR")}개`;
}

function getDetailScope(target) {
  return target.closest(".sub-section, .home-recommend");
}

function getDetailElements(scope) {
  if (!scope) return null;

  return {
    box: scope.querySelector(".detail-box"),
    title: scope.querySelector(".detail-box-title"),
    meta: scope.querySelector(".detail-box-meta"),
    reviewList: scope.querySelector(".detail-review-list"),
  };
}

function buildVenueReviews(place, venue, venueIndex) {
  const keywords = getReviewKeywords(place, venue, venueIndex);
  const texts = [];

  keywords.slice(0, 2).forEach((keyword, idx) => {
    const templates = keywordReviewTemplates[keyword] || [];
    if (templates.length) {
      texts.push(templates[(venueIndex + idx) % templates.length](venue, place));
    }
  });

  const classificationTemplates = classificationReviewTemplates[place.classification] || [];
  if (classificationTemplates.length) {
    texts.push(classificationTemplates[venueIndex % classificationTemplates.length](venue, place));
  }

  return texts.slice(0, 3).map((text, index) => ({
    name: reviewerNames[(venueIndex * 3 + index) % reviewerNames.length],
    rating: Number(Math.max(4.2, Math.min(5, venue.rating - 0.1 + index * 0.1)).toFixed(1)),
    text,
  }));
}

function createVenueRecord(place, venue, venueIndex) {
  const listing = getVenueListing(place, venue, venueIndex);
  const keywords = getVenueKeywords(place, venue, venueIndex);
  const venueRecord = {
    ...venue,
    name: listing.name,
    venueId: makeVenueId(place.id, venueIndex),
    placeId: place.id,
    placeName: place.name,
    page: place.page,
    classification: place.classification,
    keywords,
    mapQuery: listing.mapQuery,
    mapUrl: listing.placeUrl || createNaverMapUrl(listing.mapQuery),
    menus: listing.menus || [],
  };

  return {
    ...venueRecord,
    reviews: buildVenueReviews(place, venueRecord, venueIndex),
  };
}

function renderVenueCards(venues, highlightedVenueId = "") {
  return venues
    .map(
      (venue) => `
        <article class="detail-venue-card${venue.venueId === highlightedVenueId ? " is-selected" : ""}">
          <div class="detail-venue-head">
            <div class="detail-venue-copy-block">
              <h4 class="detail-venue-title">${escapeHtml(venue.name)}</h4>
              <p class="detail-venue-copy">${escapeHtml(venue.description)}</p>
            </div>
            <p class="detail-venue-meta">★ ${venue.rating.toFixed(1)} · 리뷰 ${venue.reviewsCount.toLocaleString("ko-KR")}개</p>
          </div>
          <div class="detail-venue-tags">
            ${venue.keywords
              .map((tag) => `<span class="recommend-card-tag">${escapeHtml(tag)}</span>`)
              .join("")}
          </div>
          <div class="detail-venue-actions">
            ${
              venue.menus.length
                ? `<button class="menu-toggle-button" type="button" data-menu-toggle="${escapeHtml(venue.venueId)}" aria-expanded="false">메뉴</button>`
                : ""
            }
            <a class="map-link-button" href="${escapeHtml(venue.mapUrl)}" target="_blank" rel="noreferrer noopener">주소 보기</a>
          </div>
          ${
            venue.menus.length
              ? `
                <div class="venue-menu-panel" data-menu-panel="${escapeHtml(venue.venueId)}" hidden>
                  <p class="venue-menu-label">대표 메뉴</p>
                  <ul class="venue-menu-list">
                    ${venue.menus.map((menu) => `<li>${escapeHtml(menu)}</li>`).join("")}
                  </ul>
                </div>
              `
              : ""
          }
          <div class="detail-venue-reviews">
            ${venue.reviews
              .map(
                (review) => `
                  <article class="detail-venue-review">
                    <div class="detail-venue-review-head">
                      <strong class="detail-review-name">${escapeHtml(review.name)}</strong>
                      <span class="detail-review-rating">★ ${review.rating.toFixed(1)}</span>
                    </div>
                    <p class="detail-review-text">${escapeHtml(review.text)}</p>
                  </article>
                `
              )
              .join("")}
          </div>
        </article>
      `
    )
    .join("");
}

function getDetailVenues(place, highlightedVenueId = "") {
  const venues = venueCatalog[place.id] || [];
  return [...venues]
    .map((venue, index) => createVenueRecord(place, venue, index))
    .sort((a, b) => {
      if (highlightedVenueId) {
        if (a.venueId === highlightedVenueId) return -1;
        if (b.venueId === highlightedVenueId) return 1;
      }

      return b.rating - a.rating || b.reviewsCount - a.reviewsCount;
    });
}

function renderDetailBox(place, scope) {
  const elements = getDetailElements(scope);
  if (!place || !elements?.box || !elements.title || !elements.meta || !elements.reviewList) {
    return;
  }

  const venues = getDetailVenues(place);
  elements.title.textContent = place.name;
  elements.meta.textContent = `${formatPlaceMeta(place)} · 추천 장소 ${venues.length}곳 · 키워드 ${place.keywords.join(", ")}`;
  elements.reviewList.innerHTML = renderVenueCards(venues);

  elements.box.hidden = false;
  elements.box.scrollIntoView({ behavior: "smooth", block: "start" });
}

const recommendVenueList = placeCatalog.places.flatMap((place) =>
  (venueCatalog[place.id] || []).map((venue, index) => createVenueRecord(place, venue, index))
);
const recommendVenueLookup = new Map(recommendVenueList.map((venue) => [venue.venueId, venue]));
const recommendationResultLimits = {
  친구: 8,
  데이트: 8,
  가족: 8,
  혼밥: 6,
  회식: 6,
  바다뷰: 8,
};

function renderVenueDetailBox(venue, scope) {
  const elements = getDetailElements(scope);
  const place = venue ? placeLookup.get(venue.placeId) : null;
  if (!place || !elements?.box || !elements.title || !elements.meta || !elements.reviewList) {
    return;
  }

  const venues = getDetailVenues(place, venue.venueId);
  elements.title.textContent = venue.name;
  elements.meta.textContent = `${formatVenueMeta(venue)} · 관련 추천 ${venues.length}곳 · 키워드 ${venue.keywords.join(", ")}`;
  elements.reviewList.innerHTML = renderVenueCards(venues, venue.venueId);
  elements.box.hidden = false;
  elements.box.scrollIntoView({ behavior: "smooth", block: "start" });
}

function sortVenuesByKeyword(keyword) {
  return [...recommendVenueList]
    .filter((venue) => venue.keywords.includes(keyword))
    .sort(
      (a, b) =>
        b.keywords.length - a.keywords.length ||
        b.rating - a.rating ||
        b.reviewsCount - a.reviewsCount
    );
}

function renderRecommendResults(keyword) {
  if (!recommendResults) return;

  const venues = sortVenuesByKeyword(keyword).slice(0, recommendationResultLimits[keyword] || 8);
  const homeDetailBox = document.querySelector(".home-detail-box");
  if (homeDetailBox) {
    homeDetailBox.hidden = true;
  }

  if (!venues.length) {
    recommendResults.innerHTML = `
      <article class="recommend-card-item">
        <p class="recommend-card-category">추천 결과</p>
        <h3>아직 맞는 장소가 없습니다.</h3>
        <p class="recommend-card-copy">다른 카테고리를 누르면 바로 다시 추천해드립니다.</p>
      </article>
    `;
    return;
  }

  recommendResults.innerHTML = venues
    .map(
      (venue) => `
        <article class="recommend-card-item">
          <p class="recommend-card-category">${escapeHtml(venue.classification)} · ${escapeHtml(venue.placeName)}</p>
          <h3>${escapeHtml(venue.name)}</h3>
          <p class="recommend-card-copy">${escapeHtml(venue.description)}</p>
          <p class="recommend-card-meta">★ ${venue.rating.toFixed(1)} · 리뷰 ${venue.reviewsCount.toLocaleString("ko-KR")}개</p>
          <div class="recommend-card-tags">
            ${venue.keywords
              .map((tag) => `<span class="recommend-card-tag">${escapeHtml(tag)}</span>`)
              .join("")}
          </div>
          <div class="recommend-card-actions">
            <button class="detail-trigger" type="button" data-venue-id="${escapeHtml(venue.venueId)}">자세히 보기</button>
            ${
              venue.menus.length
                ? `<button class="menu-toggle-button" type="button" data-menu-toggle="${escapeHtml(venue.venueId)}" aria-expanded="false">메뉴</button>`
                : ""
            }
            <a class="map-link-button" href="${escapeHtml(venue.mapUrl)}" target="_blank" rel="noreferrer noopener">주소 보기</a>
          </div>
          ${
            venue.menus.length
              ? `
                <div class="venue-menu-panel" data-menu-panel="${escapeHtml(venue.venueId)}" hidden>
                  <p class="venue-menu-label">대표 메뉴</p>
                  <ul class="venue-menu-list">
                    ${venue.menus.map((menu) => `<li>${escapeHtml(menu)}</li>`).join("")}
                  </ul>
                </div>
              `
              : ""
          }
        </article>
      `
    )
    .join("");
}

function getRouteById(routeId) {
  return routeCatalog.find((route) => route.id === routeId) || routeCatalog[0];
}

function getDistanceKm(pointA, pointB) {
  const earthRadiusKm = 6371;
  const toRadians = (value) => (value * Math.PI) / 180;
  const latDistance = toRadians(pointB.lat - pointA.lat);
  const lngDistance = toRadians(pointB.lng - pointA.lng);
  const latA = toRadians(pointA.lat);
  const latB = toRadians(pointB.lat);
  const angle =
    Math.sin(latDistance / 2) ** 2 +
    Math.cos(latA) * Math.cos(latB) * Math.sin(lngDistance / 2) ** 2;

  return 2 * earthRadiusKm * Math.asin(Math.sqrt(angle));
}

function getRouteWalkingDistanceKm(route) {
  return route.stops.slice(1).reduce((total, stop, index) => {
    const previousStop = route.stops[index];
    return total + getDistanceKm(previousStop, stop);
  }, 0);
}

function getRouteRecommendations(origin) {
  return [...routeCatalog]
    .map((route) => {
      const firstStopDistance = getDistanceKm(origin, route.stops[0]);
      const nearestStopDistance = Math.min(
        ...route.stops.map((stop) => getDistanceKm(origin, stop))
      );
      const walkingDistance = getRouteWalkingDistanceKm(route);

      return {
        route,
        firstStopDistance,
        walkingDistance,
        score: nearestStopDistance + firstStopDistance * 0.35 + walkingDistance * 0.2,
      };
    })
    .sort((a, b) => a.score - b.score);
}

function getRouteRecommendation(origin) {
  return getRouteRecommendations(origin)[0];
}

function updateRouteAutoStatus(message) {
  if (routeAutoStatus) {
    routeAutoStatus.textContent = message;
  }
}

function applyRouteRecommendation(origin, originLabel = "현재 위치") {
  const recommendations = getRouteRecommendations(origin);
  const recommendation = recommendations[0];
  if (!recommendation) return;

  renderRouteOptions(recommendations, recommendation.route.id);
  activateRoute(recommendation.route.id);
  updateRouteAutoStatus(
    `${originLabel}에서 가장 가까운 ${recommendation.route.title}를 추천했습니다. 시작 지점까지 약 ${recommendation.firstStopDistance.toFixed(1)}km, 코스 내부 이동은 약 ${recommendation.walkingDistance.toFixed(1)}km입니다.`
  );
}

function recommendRouteFromCurrentLocation() {
  if (!routeAutoButton) return;

  routeAutoButton.disabled = true;
  updateRouteAutoStatus("현재 위치를 확인하는 중입니다.");

  if (!navigator.geolocation) {
    applyRouteRecommendation(defaultRouteOrigin, defaultRouteOrigin.label);
    routeAutoButton.disabled = false;
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      applyRouteRecommendation(
        {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        },
        "현재 위치"
      );
      routeAutoButton.disabled = false;
    },
    () => {
      applyRouteRecommendation(defaultRouteOrigin, defaultRouteOrigin.label);
      updateRouteAutoStatus(
        "위치 권한을 사용할 수 없어 강릉중앙시장 기준으로 가까운 도보 코스를 추천했습니다."
      );
      routeAutoButton.disabled = false;
    },
    {
      enableHighAccuracy: true,
      maximumAge: 60000,
      timeout: 7000,
    }
  );
}

function renderRouteSummary(route) {
  if (!routeSummaryElement || !route) return;

  routeSummaryElement.classList.remove("is-empty");
  routeSummaryElement.innerHTML = `
    <h3>${escapeHtml(route.title)}</h3>
    <p class="route-summary-copy">${escapeHtml(route.summary)}</p>
    <ol class="route-stop-list">
      ${route.stops
        .map(
          (stop, index) => `
            <li class="route-stop-item">
              <span class="route-stop-order">${index + 1}</span>
              <div>
                <p class="route-stop-kind">${escapeHtml(stop.kind)}</p>
                <h4 class="route-stop-name">${escapeHtml(stop.name)}</h4>
                <p class="route-stop-copy">${escapeHtml(stop.description)}</p>
                <a class="route-stop-link" href="${escapeHtml(stop.url || createNaverMapUrl(`${stop.name} 강릉`))}" target="_blank" rel="noreferrer noopener">네이버 지도</a>
              </div>
            </li>
          `
        )
        .join("")}
    </ol>
  `;
}

function renderRouteOptions(recommendations, activeRouteId) {
  if (!routeButtonGroup) return;

  routeButtonGroup.classList.remove("is-empty");
  routeButtonGroup.innerHTML = recommendations
    .map(
      ({ route, firstStopDistance }, index) => `
        <button
          class="route-option-button${route.id === activeRouteId ? " is-active" : ""}"
          type="button"
          data-route-id="${escapeHtml(route.id)}"
        >
          <span>${index + 1}순위</span>
          ${escapeHtml(route.title)}
          <small>시작점까지 약 ${firstStopDistance.toFixed(1)}km</small>
        </button>
      `
    )
    .join("");

  routeButtonGroup.querySelectorAll(".route-option-button").forEach((button) => {
    button.addEventListener("click", () => {
      const route = getRouteById(button.dataset.routeId);
      activateRoute(route.id);
      updateRouteAutoStatus(`${route.title}를 선택했습니다.`);
    });
  });
}

function getRouteContext(route) {
  return routeMapContexts[route.id] || {};
}

function getRouteContextCoordinates(context) {
  return [
    ...(context.regions || []).flatMap((region) =>
      region.points.map(([lat, lng]) => ({ lat, lng }))
    ),
    ...(context.roads || []).flatMap((road) =>
      road.points.map(([lat, lng]) => ({ lat, lng }))
    ),
    ...(context.water || []).flatMap((water) =>
      (water.points || water.area || []).map(([lat, lng]) => ({ lat, lng }))
    ),
    ...(context.landmarks || []),
  ];
}

function getRouteBounds(route, context) {
  const coordinates = [...route.stops, ...getRouteContextCoordinates(context)];
  const lats = coordinates.map((point) => point.lat);
  const lngs = coordinates.map((point) => point.lng);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);
  const latPadding = Math.max((maxLat - minLat) * 0.16, 0.0018);
  const lngPadding = Math.max((maxLng - minLng) * 0.14, 0.0022);

  return {
    north: maxLat + latPadding,
    south: minLat - latPadding,
    east: maxLng + lngPadding,
    west: minLng - lngPadding,
  };
}

function projectMapPoint(point, bounds, inset = 0) {
  const x = ((point.lng - bounds.west) / (bounds.east - bounds.west)) * 100;
  const y = ((bounds.north - point.lat) / (bounds.north - bounds.south)) * 100;

  return {
    x: Number(Math.max(inset, Math.min(100 - inset, x)).toFixed(2)),
    y: Number(Math.max(inset, Math.min(100 - inset, y)).toFixed(2)),
  };
}

function projectCoordinatePair([lat, lng], bounds, inset = 0) {
  return projectMapPoint({ lat, lng }, bounds, inset);
}

function getPolygonCentroid(points) {
  const total = points.reduce(
    (sum, point) => ({
      x: sum.x + point.x,
      y: sum.y + point.y,
    }),
    { x: 0, y: 0 }
  );

  return {
    x: total.x / points.length,
    y: total.y / points.length,
  };
}

function getPolylineLabelPoint(points) {
  return points[Math.max(0, Math.floor(points.length / 2))];
}

function formatSvgPoints(points) {
  return points.map((point) => `${point.x},${point.y}`).join(" ");
}

function getGoogleMapEmbedUrl(route, bounds) {
  const centerLat = (bounds.north + bounds.south) / 2;
  const centerLng = (bounds.east + bounds.west) / 2;
  const zoom = route.id === "gangmun-anmok" ? 17 : 16;
  const coordinates = route.stops.map((stop) => `${stop.lat},${stop.lng}`);
  const destination = coordinates.slice(1).join("+to:");

  return `https://maps.google.com/maps?saddr=${coordinates[0]}&daddr=${destination}&dirflg=w&hl=ko&ll=${centerLat.toFixed(6)},${centerLng.toFixed(6)}&z=${zoom}&output=embed`;
}

function getGoogleMapDirectionsUrl(route) {
  const [origin, waypoint, destination] = route.stops.map((stop) => `${stop.lat},${stop.lng}`);

  return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&waypoints=${waypoint}&travelmode=walking`;
}

function getRouteMapLabel(name) {
  return name
    .replace("보사노바 커피 로스터스 안목 점", "보사노바 안목")
    .replace("테라로사 경포호수점", "테라로사 경포")
    .replace("경포 아쿠아리움", "경포아쿠아리움")
    .replace("허균허난설헌기념공원", "허균허난설헌")
    .replace("순두부 젤라또 2호점", "순두부젤라또")
    .replace("강릉 커피 명주가", "커피 명주가")
    .replace("엄지네포장마차", "엄지네")
    .replace("키크러스 커피", "키크러스");
}

function getRouteLabelPosition(point, index) {
  const nearRight = point.x > 78;
  const nearLeft = point.x < 22;
  const nearBottom = point.y > 78;
  const nearTop = point.y < 18;
  const offsets = [
    { x: -5.8, y: 8.2, anchor: "end" },
    { x: -5.8, y: -6.2, anchor: "end" },
    { x: 5.8, y: 8.2, anchor: "start" },
  ];
  const offset = offsets[index] || { x: 0, y: 8.4, anchor: "middle" };

  return {
    x: nearRight ? point.x - 5.5 : nearLeft ? point.x + 5.5 : point.x + offset.x,
    y: nearBottom ? point.y - 6.8 : nearTop ? point.y + 9.5 : point.y + offset.y,
    anchor: nearRight ? "end" : nearLeft ? "start" : offset.anchor,
  };
}

function renderRouteMap(route) {
  if (!routeMapElement || !route) return;

  const context = getRouteContext(route);
  const bounds = getRouteBounds(route, context);

  routeMapWrap?.classList.remove("is-waiting");
  routeMapElement.classList.remove("route-map-empty");
  routeMapElement.innerHTML = `
    <iframe
      class="route-map-frame"
      title="${escapeHtml(route.title)} 실제 지도"
      src="${escapeHtml(getGoogleMapEmbedUrl(route, bounds))}"
      loading="lazy"
      referrerpolicy="no-referrer-when-downgrade"
    ></iframe>
    <a class="route-map-open-link" href="${escapeHtml(getGoogleMapDirectionsUrl(route))}" target="_blank" rel="noreferrer noopener">Google 지도에서 열기</a>
  `;
}

function setRouteMapZoom(nextZoom) {
  routeMapZoom = Math.max(0.78, Math.min(1.65, Number(nextZoom.toFixed(2))));
  if (routeMapElement) {
    routeMapElement.style.setProperty("--route-map-zoom", routeMapZoom);
  }
  if (routeZoomLabel) {
    routeZoomLabel.textContent = `${Math.round(routeMapZoom * 100)}%`;
  }
}

function changeRouteMapZoom(action) {
  if (action === "reset") {
    setRouteMapZoom(1);
    return;
  }

  setRouteMapZoom(routeMapZoom + (action === "in" ? 0.16 : -0.16));
}

function activateRoute(routeId) {
  const route = getRouteById(routeId);
  activeRouteId = route.id;
  routeButtonGroup?.querySelectorAll(".route-option-button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.routeId === route.id);
  });
  renderRouteSummary(route);
  renderRouteMap(route);
}

if (revealItems.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.2,
      rootMargin: "0px 0px -10% 0px",
    }
  );

  revealItems.forEach((item) => observer.observe(item));
}

legacyCards.forEach((card) => card.classList.add("reveal-card"));

if (routeAutoButton) {
  routeAutoButton.addEventListener("click", recommendRouteFromCurrentLocation);
}

routeZoomButtons.forEach((button) => {
  button.addEventListener("click", () => {
    changeRouteMapZoom(button.dataset.routeZoom);
  });
});

if (routeMapElement) {
  setRouteMapZoom(routeMapZoom);
}

recommendButtons.forEach((button) => {
  button.addEventListener("click", () => {
    recommendButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    renderRecommendResults(button.dataset.keyword);
  });
});

if (recommendResults && recommendButtons.length) {
  renderRecommendResults(recommendButtons[0].dataset.keyword);
}

document.addEventListener("click", (event) => {
  const trigger = event.target.closest(".detail-trigger");
  if (trigger) {
    const venueId = trigger.dataset.venueId;
    if (venueId) {
      const venue = recommendVenueLookup.get(venueId);
      renderVenueDetailBox(venue, getDetailScope(trigger));
      return;
    }

    const place = placeLookup.get(trigger.dataset.placeId);
    renderDetailBox(place, getDetailScope(trigger));
  }

  const menuButton = event.target.closest(".menu-toggle-button");
  if (menuButton) {
    const card = menuButton.closest(".detail-venue-card, .recommend-card-item");
    const menuPanel = card?.querySelector(`[data-menu-panel="${menuButton.dataset.menuToggle}"]`);
    if (!menuPanel) return;

    const isOpen = !menuPanel.hidden;
    menuPanel.hidden = isOpen;
    menuButton.setAttribute("aria-expanded", String(!isOpen));
  }

  const closeButton = event.target.closest(".detail-close");
  if (closeButton) {
    const detailBox = closeButton.closest(".detail-box");
    if (detailBox) detailBox.hidden = true;
  }
});
