// 창업 분야 (15개)
export const startupServices = [
  {
    name: "청년창업 지원금",
    description: "만 39세 이하 예비창업자 및 3년 이내 창업자 지원",
    eligibility: {
      ageGroup: ["20대", "30대"],
      occupation: ["무직", "자영업"]
    },
    applicationDeadline: "2025-10-31",
    applicationLink: "https://www.k-startup.go.kr",
    benefits: ["최대 1억원 지원", "멘토링 제공", "사무공간 지원"],
    category: "창업",
    department: "중소벤처기업부",
    isActive: true
  },
  {
    name: "여성창업 특별지원",
    description: "여성 예비창업자 및 창업 초기기업 지원",
    eligibility: {
      gender: ["여성"],
      occupation: ["무직", "자영업"]
    },
    applicationDeadline: "2025-09-30",
    applicationLink: "https://www.kosmes.or.kr",
    benefits: ["창업자금 지원", "교육프로그램", "네트워킹 지원"],
    category: "창업",
    department: "여성가족부",
    isActive: true
  },
  {
    name: "시니어창업 지원사업",
    description: "50세 이상 중장년층의 창업 지원",
    eligibility: {
      ageGroup: ["50대", "60대 이상"],
      occupation: ["무직", "은퇴"]
    },
    applicationDeadline: "2025-08-31",
    applicationLink: "https://www.semas.or.kr",
    benefits: ["창업자금", "멘토링", "시장조사 지원"],
    category: "창업",
    department: "중소벤처기업부",
    isActive: true
  },
  {
    name: "대학생 창업유망팀 300",
    description: "대학생 창업팀 발굴 및 육성 지원",
    eligibility: {
      occupation: ["학생"],
      ageGroup: ["20대", "30대"]
    },
    applicationDeadline: "2025-06-30",
    applicationLink: "https://www.k-startup.go.kr",
    benefits: ["팀당 최대 1천만원", "창업교육", "투자연계"],
    category: "창업",
    department: "중소벤처기업부",
    isActive: true
  },
  {
    name: "소상공인 창업지원",
    description: "소상공인 예비창업자 창업자금 및 교육 지원",
    eligibility: {
      occupation: ["무직", "자영업"],
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.semas.or.kr",
    benefits: ["창업자금 대출", "창업교육", "경영컨설팅"],
    category: "창업",
    department: "소상공인시장진흥공단",
    isActive: true
  },
  {
    name: "기술창업 NEST 프로그램",
    description: "기술기반 창업기업 집중 육성",
    eligibility: {
      occupation: ["자영업"],
      education: ["대학교 졸업", "대학원 졸업"]
    },
    applicationDeadline: "2025-07-31",
    applicationLink: "https://www.kibo.or.kr",
    benefits: ["R&D 지원", "사업화 자금", "글로벌 진출"],
    category: "창업",
    department: "중소벤처기업부",
    isActive: true
  },
  {
    name: "창업도약패키지",
    description: "창업 3~7년차 기업의 도약 지원",
    eligibility: {
      occupation: ["자영업"]
    },
    applicationDeadline: "2025-05-31",
    applicationLink: "https://www.k-startup.go.kr",
    benefits: ["최대 10억원", "해외진출", "투자유치"],
    category: "창업",
    department: "중소벤처기업부",
    isActive: true
  },
  {
    name: "예비창업패키지",
    description: "사업화 가능성이 높은 예비창업자 지원",
    eligibility: {
      occupation: ["무직"],
      ageGroup: ["20대", "30대", "40대"]
    },
    applicationDeadline: "2025-04-30",
    applicationLink: "https://www.k-startup.go.kr",
    benefits: ["최대 1억원", "창업교육", "멘토링"],
    category: "창업",
    department: "중소벤처기업부",
    isActive: true
  },
  {
    name: "농촌융복합산업 창업지원",
    description: "농촌지역 6차산업 창업 지원",
    eligibility: {
      region: ["강원도", "충청북도", "충청남도", "전라북도", "전라남도", "경상북도", "경상남도"],
      occupation: ["무직", "자영업"]
    },
    applicationDeadline: "2025-11-30",
    applicationLink: "https://www.mafra.go.kr",
    benefits: ["창업자금", "시설지원", "판로개척"],
    category: "창업",
    department: "농림축산식품부",
    isActive: true
  },
  {
    name: "청년 푸드테크 창업",
    description: "푸드테크 분야 청년 창업 지원",
    eligibility: {
      ageGroup: ["20대", "30대"],
      occupation: ["무직", "자영업"]
    },
    applicationDeadline: "2025-09-30",
    applicationLink: "https://www.foodtech.or.kr",
    benefits: ["기술개발비", "시제품 제작", "판로지원"],
    category: "창업",
    department: "농림축산식품부",
    isActive: true
  },
  {
    name: "소셜벤처 창업지원",
    description: "사회문제 해결형 창업기업 지원",
    eligibility: {
      occupation: ["무직", "자영업"]
    },
    applicationDeadline: "2025-08-31",
    applicationLink: "https://www.socialventure.or.kr",
    benefits: ["사업개발비", "멘토링", "네트워크"],
    category: "창업",
    department: "고용노동부",
    isActive: true
  },
  {
    name: "문화콘텐츠 창업지원",
    description: "문화콘텐츠 분야 창업기업 지원",
    eligibility: {
      occupation: ["무직", "자영업", "프리랜서"]
    },
    applicationDeadline: "2025-07-31",
    applicationLink: "https://www.kocca.kr",
    benefits: ["콘텐츠 제작비", "유통지원", "해외진출"],
    category: "창업",
    department: "문화체육관광부",
    isActive: true
  },
  {
    name: "지역특화 창업지원",
    description: "지역별 특화산업 창업 지원",
    eligibility: {
      occupation: ["무직", "자영업"]
    },
    applicationDeadline: "2025-10-31",
    applicationLink: "https://www.sba.kr",
    benefits: ["지역맞춤 지원", "네트워킹", "판로개척"],
    category: "창업",
    department: "중소벤처기업부",
    isActive: true
  },
  {
    name: "1인 창조기업 지원",
    description: "1인 창조기업 창업 및 성장 지원",
    eligibility: {
      occupation: ["무직", "프리랜서"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.1in.go.kr",
    benefits: ["사업공간", "교육프로그램", "판로지원"],
    category: "창업",
    department: "중소벤처기업부",
    isActive: true
  },
  {
    name: "장애인 창업지원",
    description: "장애인의 창업 및 자립 지원",
    eligibility: {
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하"],
      occupation: ["무직"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.koddi.or.kr",
    benefits: ["창업자금", "경영컨설팅", "시설개선"],
    category: "창업",
    department: "보건복지부",
    isActive: true
  }
];

// 의료 분야 (14개)
export const medicalServices = [
  {
    name: "의료급여",
    description: "저소득층의 의료비 부담 완화를 위한 의료보장제도",
    eligibility: {
      incomeLevel: ["기초생활수급자", "차상위계층"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.bokjiro.go.kr",
    benefits: ["의료비 본인부담금 면제", "약값 할인", "건강검진 무료"],
    category: "의료",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "긴급의료비 지원",
    description: "응급상황 발생시 의료비 지원",
    eligibility: {
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.mohw.go.kr",
    benefits: ["응급의료비", "최대 3천만원", "사후지원 가능"],
    category: "의료",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "희귀질환 의료비 지원",
    description: "희귀질환자 의료비 지원 사업",
    eligibility: {
      incomeLevel: ["중위소득 120% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.kdca.go.kr",
    benefits: ["진료비 지원", "약제비 지원", "검사비 지원"],
    category: "의료",
    department: "질병관리청",
    isActive: true
  },
  {
    name: "암환자 의료비 지원",
    description: "암환자의 치료비 부담 경감",
    eligibility: {
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.ncc.re.kr",
    benefits: ["항암치료비", "방사선치료비", "수술비 지원"],
    category: "의료",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "정신건강 의료비 지원",
    description: "정신질환자 치료비 지원",
    eligibility: {
      incomeLevel: ["중위소득 80% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.mohw.go.kr",
    benefits: ["상담치료비", "약물치료비", "입원비 지원"],
    category: "의료",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "치매환자 의료비 지원",
    description: "치매환자 및 가족의 의료비 지원",
    eligibility: {
      ageGroup: ["60대 이상"],
      incomeLevel: ["중위소득 120% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.nid.or.kr",
    benefits: ["진단비 지원", "치료비 지원", "간병비 지원"],
    category: "의료",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "산모 신생아 건강관리 지원",
    description: "출산 가정의 산모·신생아 건강관리 지원",
    eligibility: {
      hasChildren: true,
      marriageStatus: ["기혼"],
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하", "중위소득 100% 이하"]
    },
    applicationDeadline: "출산 예정일 40일 전~출산 후 30일",
    applicationLink: "https://www.mohw.go.kr",
    benefits: ["산모관리", "신생아관리", "가사서비스"],
    category: "의료",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "미숙아 및 선천성이상아 의료비 지원",
    description: "미숙아·선천성이상아 의료비 지원",
    eligibility: {
      hasChildren: true,
      incomeLevel: ["중위소득 180% 이하"]
    },
    applicationDeadline: "퇴원일로부터 6개월 이내",
    applicationLink: "https://www.mohw.go.kr",
    benefits: ["의료비 지원", "최대 1천만원", "외래진료비"],
    category: "의료",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "장애인 의료비 지원",
    description: "장애인의 의료접근성 향상을 위한 의료비 지원",
    eligibility: {
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.mohw.go.kr",
    benefits: ["재활치료비", "보장구 지원", "건강검진"],
    category: "의료",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "중증환자 의료비 지원",
    description: "중증질환자 의료비 지원",
    eligibility: {
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.mohw.go.kr",
    benefits: ["본인부담금 면제", "간병비 지원", "교통비 지원"],
    category: "의료",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "심장질환 의료비 지원",
    description: "선천성 심장질환 아동 의료비 지원",
    eligibility: {
      ageGroup: ["10대"],
      incomeLevel: ["중위소득 120% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.mohw.go.kr",
    benefits: ["수술비 지원", "최대 1천만원", "검사비 지원"],
    category: "의료",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "결핵환자 의료비 지원",
    description: "결핵환자 치료비 및 생활지원",
    eligibility: {
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.kdca.go.kr",
    benefits: ["치료비 전액", "입원비 지원", "생활지원금"],
    category: "의료",
    department: "질병관리청",
    isActive: true
  },
  {
    name: "응급의료 미수금 지원",
    description: "응급의료 미수금 대지급 지원",
    eligibility: {
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하"]
    },
    applicationDeadline: "응급처치 후 6개월 이내",
    applicationLink: "https://www.mohw.go.kr",
    benefits: ["응급의료비 대지급", "최대 2천만원", "분할상환"],
    category: "의료",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "한방 의료서비스 지원",
    description: "저소득층 한의학 의료서비스 지원",
    eligibility: {
      incomeLevel: ["기초생활수급자", "차상위계층"],
      ageGroup: ["50대", "60대 이상"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.mohw.go.kr",
    benefits: ["한방진료비", "침·뜸치료", "한약비 지원"],
    category: "의료",
    department: "보건복지부",
    isActive: true
  }
];

// 육아 분야 (16개)
export const childcareServices = [
  {
    name: "아동수당",
    description: "만 8세 미만 아동 양육비 지원",
    eligibility: {
      hasChildren: true
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.bokjiro.go.kr",
    benefits: ["월 10만원 지급", "소득 무관 전계층 지원", "8세 생일달까지"],
    category: "육아",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "영아수당",
    description: "만 2세 미만 영아 양육비 지원",
    eligibility: {
      hasChildren: true
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.bokjiro.go.kr",
    benefits: ["월 30만원", "어린이집 미이용시", "가정양육 지원"],
    category: "육아",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "첫만남이용권",
    description: "출생아 양육비 일시 지원",
    eligibility: {
      hasChildren: true
    },
    applicationDeadline: "출생신고일로부터 60일 이내",
    applicationLink: "https://www.bokjiro.go.kr",
    benefits: ["200만원 바우처", "육아용품 구매", "의료비 사용"],
    category: "육아",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "보육료 지원",
    description: "어린이집 이용 아동의 보육료 지원",
    eligibility: {
      hasChildren: true
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.childcare.go.kr",
    benefits: ["연령별 차등지원", "만 5세까지", "기본보육료 지원"],
    category: "육아",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "유치원 누리과정 지원",
    description: "유치원 교육비 및 방과후 과정비 지원",
    eligibility: {
      hasChildren: true,
      ageGroup: ["30대", "40대"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.moe.go.kr",
    benefits: ["교육비 지원", "방과후 과정비", "급식비 지원"],
    category: "육아",
    department: "교육부",
    isActive: true
  },
  {
    name: "다문화가족 자녀 언어발달 지원",
    description: "다문화가족 자녀의 언어발달 지원",
    eligibility: {
      hasChildren: true
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.mogef.go.kr",
    benefits: ["언어평가", "언어교육", "교재지원"],
    category: "육아",
    department: "여성가족부",
    isActive: true
  },
  {
    name: "한부모가족 아동양육비",
    description: "한부모가족의 아동양육비 지원",
    eligibility: {
      hasChildren: true,
      marriageStatus: ["이혼", "사별"],
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.mogef.go.kr",
    benefits: ["월 20만원", "추가아동양육비", "학용품비"],
    category: "육아",
    department: "여성가족부",
    isActive: true
  },
  {
    name: "아이돌봄 서비스",
    description: "맞벌이 가정 등의 아이돌봄 서비스 지원",
    eligibility: {
      hasChildren: true,
      incomeLevel: ["중위소득 150% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.idolbom.go.kr",
    benefits: ["시간당 돌봄", "소득수준별 차등지원", "긴급돌봄"],
    category: "육아",
    department: "여성가족부",
    isActive: true
  },
  {
    name: "공동육아나눔터 운영",
    description: "지역공동체 육아나눔 공간 및 프로그램 제공",
    eligibility: {
      hasChildren: true
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.mogef.go.kr",
    benefits: ["무료 이용", "부모교육", "육아정보 제공"],
    category: "육아",
    department: "여성가족부",
    isActive: true
  },
  {
    name: "출산지원금",
    description: "출산 가정에 대한 경제적 지원",
    eligibility: {
      hasChildren: true,
      marriageStatus: ["기혼"]
    },
    applicationDeadline: "출생신고 후 1년 이내",
    applicationLink: "https://www.bokjiro.go.kr",
    benefits: ["첫째 200만원", "둘째 300만원", "셋째 이상 500만원"],
    category: "육아",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "육아휴직 급여",
    description: "육아휴직자에 대한 급여 지원",
    eligibility: {
      hasChildren: true,
      occupation: ["직장인"]
    },
    applicationDeadline: "육아휴직 개시 후 12개월 이내",
    applicationLink: "https://www.work.go.kr",
    benefits: ["월 최대 150만원", "최대 15개월", "3개월 특례"],
    category: "육아",
    department: "고용노동부",
    isActive: true
  },
  {
    name: "임신출산진료비 지원",
    description: "임신·출산 관련 진료비 지원",
    eligibility: {
      hasChildren: true,
      gender: ["여성"]
    },
    applicationDeadline: "임신확인일로부터 60일 이내",
    applicationLink: "https://www.nhis.or.kr",
    benefits: ["100만원 바우처", "산전검사", "분만비 지원"],
    category: "육아",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "어린이집 확충 사업",
    description: "국공립어린이집 설치 및 운영 지원",
    eligibility: {
      hasChildren: true
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.childcare.go.kr",
    benefits: ["국공립 어린이집", "저렴한 보육료", "질 높은 보육"],
    category: "육아",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "가정양육수당",
    description: "어린이집·유치원을 이용하지 않는 아동 지원",
    eligibility: {
      hasChildren: true
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.bokjiro.go.kr",
    benefits: ["월 10~20만원", "연령별 차등", "가정양육 지원"],
    category: "육아",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "시간제보육 서비스",
    description: "시간 단위 보육서비스 제공",
    eligibility: {
      hasChildren: true,
      incomeLevel: ["중위소득 150% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.childcare.go.kr",
    benefits: ["시간당 4천원", "월 80시간", "긴급보육"],
    category: "육아",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "육아종합지원센터 운영",
    description: "지역별 육아지원 서비스 제공",
    eligibility: {
      hasChildren: true
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.childcare.go.kr",
    benefits: ["육아상담", "장난감 대여", "부모교육"],
    category: "육아",
    department: "보건복지부",
    isActive: true
  }
];

// 복지 분야 (17개)
export const welfareServices = [
  {
    name: "기초생활수급자 지원",
    description: "생계유지가 어려운 저소득층 지원",
    eligibility: {
      incomeLevel: ["기초생활수급자"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.bokjiro.go.kr",
    benefits: ["생계급여", "의료급여", "주거급여", "교육급여"],
    category: "복지",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "차상위계층 지원",
    description: "차상위계층 생활안정 지원",
    eligibility: {
      incomeLevel: ["차상위계층"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.bokjiro.go.kr",
    benefits: ["의료급여", "교육급여", "주거급여", "문화누리카드"],
    category: "복지",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "긴급복지 지원",
    description: "갑작스런 위기상황 가구의 긴급지원",
    eligibility: {
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하"]
    },
    applicationDeadline: "위기상황 발생 후 1개월 이내",
    applicationLink: "https://www.mohw.go.kr",
    benefits: ["생계지원", "의료지원", "주거지원", "교육지원"],
    category: "복지",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "기초연금",
    description: "65세 이상 어르신 기초연금 지급",
    eligibility: {
      ageGroup: ["60대 이상"],
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하"]
    },
    applicationDeadline: "65세 생일이 속한 달",
    applicationLink: "https://www.bokjiro.go.kr",
    benefits: ["월 최대 33만원", "소득수준별 차등", "매년 인상"],
    category: "복지",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "장애인연금",
    description: "중증장애인의 소득보장을 위한 연금",
    eligibility: {
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.bokjiro.go.kr",
    benefits: ["기초급여", "부가급여", "월 최대 40만원"],
    category: "복지",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "장애수당",
    description: "경증장애인 및 중증장애아동 생활안정 지원",
    eligibility: {
      incomeLevel: ["기초생활수급자", "차상위계층"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.bokjiro.go.kr",
    benefits: ["월 4~20만원", "장애정도별 차등", "생활안정 지원"],
    category: "복지",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "한부모가족 지원",
    description: "한부모가족의 생활안정 및 자립지원",
    eligibility: {
      hasChildren: true,
      marriageStatus: ["이혼", "사별"],
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.mogef.go.kr",
    benefits: ["아동양육비", "추가양육비", "학용품비", "생활보조금"],
    category: "복지",
    department: "여성가족부",
    isActive: true
  },
  {
    name: "국가유공자 보상금",
    description: "국가유공자 및 가족 보상금 지급",
    eligibility: {},
    applicationDeadline: "상시",
    applicationLink: "https://www.mpva.go.kr",
    benefits: ["보상금", "의료지원", "교육지원", "취업지원"],
    category: "복지",
    department: "국가보훈부",
    isActive: true
  },
  {
    name: "노인장기요양보험",
    description: "고령이나 노인성 질병으로 일상생활이 어려운 노인 지원",
    eligibility: {
      ageGroup: ["60대 이상"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.longtermcare.or.kr",
    benefits: ["요양서비스", "재가서비스", "시설서비스", "특별현금급여"],
    category: "복지",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "문화누리카드",
    description: "저소득층 문화예술·여행·체육활동 지원",
    eligibility: {
      incomeLevel: ["기초생활수급자", "차상위계층"]
    },
    applicationDeadline: "2025-11-30",
    applicationLink: "https://www.munhwanuricard.kr",
    benefits: ["연 13만원", "공연·영화관람", "도서구입", "여행경비"],
    category: "복지",
    department: "문화체육관광부",
    isActive: true
  },
  {
    name: "통신요금 감면",
    description: "저소득층 및 장애인 통신요금 감면",
    eligibility: {
      incomeLevel: ["기초생활수급자", "차상위계층"]
    },
    applicationDeadline: "상시",
    applicationLink: "통신사 대리점",
    benefits: ["이동전화료 감면", "인터넷 할인", "유선전화 감면"],
    category: "복지",
    department: "과학기술정보통신부",
    isActive: true
  },
  {
    name: "에너지바우처",
    description: "저소득층 에너지 요금 지원",
    eligibility: {
      incomeLevel: ["기초생활수급자", "차상위계층"]
    },
    applicationDeadline: "2025-05-31",
    applicationLink: "https://www.energyv.or.kr",
    benefits: ["동절기 난방비", "전기요금", "도시가스요금", "연탄·등유 구입비"],
    category: "복지",
    department: "산업통상자원부",
    isActive: true
  },
  {
    name: "사회서비스 이용권",
    description: "사회서비스 이용 지원을 위한 바우처",
    eligibility: {
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.socialservice.or.kr",
    benefits: ["가사간병", "산모신생아", "장애인활동지원", "노인돌봄"],
    category: "복지",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "푸드뱅크·푸드마켓",
    description: "저소득층 식품지원 사업",
    eligibility: {
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.foodbank1377.org",
    benefits: ["식료품 지원", "영양개선", "생활안정"],
    category: "복지",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "자활근로사업",
    description: "근로능력 있는 수급자의 자활·자립 지원",
    eligibility: {
      incomeLevel: ["기초생활수급자", "차상위계층"],
      occupation: ["무직"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.self-support.or.kr",
    benefits: ["근로기회 제공", "기능습득", "자활장려금"],
    category: "복지",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "생계급여",
    description: "생활이 어려운 사람에게 필요한 급여를 지급하여 생계를 지원",
    eligibility: {
      incomeLevel: ["기초생활수급자"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.bokjiro.go.kr",
    benefits: ["4인가구 기준 162만원", "생계비 지원", "매년 인상"],
    category: "복지",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "교육급여",
    description: "저소득층 자녀의 교육비 지원",
    eligibility: {
      hasChildren: true,
      incomeLevel: ["기초생활수급자", "차상위계층"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.bokjiro.go.kr",
    benefits: ["교육활동지원비", "교과서대", "학용품비"],
    category: "복지",
    department: "교육부",
    isActive: true
  }
];