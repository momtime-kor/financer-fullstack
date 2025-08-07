import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Service from '@/models/Service';
import { startupServices, medicalServices, childcareServices, welfareServices } from '@/data/services2025-part2';

const services2025 = [
  // 주거 분야 (13개)
  {
    name: "청년 전월세 대출",
    description: "만 19세~34세 무주택 청년의 전월세 자금 대출 지원",
    eligibility: {
      ageGroup: ["10대", "20대", "30대"],
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하", "중위소득 100% 이하"]
    },
    applicationDeadline: "2025-12-31",
    applicationLink: "https://www.hf.go.kr/hf/sub04/sub04_01_02.do",
    benefits: ["연 1.2~2.4% 저금리", "최대 2억원 대출", "최장 10년 분할상환"],
    category: "주거",
    department: "국토교통부",
    isActive: true
  },
  {
    name: "신혼부부 특별공급",
    description: "신혼부부 대상 분양주택 특별공급 및 우선순위 제공",
    eligibility: {
      marriageStatus: ["기혼"],
      ageGroup: ["20대", "30대", "40대"],
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하", "중위소득 100% 이하"]
    },
    applicationDeadline: "2025-11-30",
    applicationLink: "https://www.applyhome.co.kr/ai/aia/selectAPTLttotPblancList.do",
    benefits: ["시세 대비 저렴한 분양가", "우선공급 기회", "장기거주 가능"],
    category: "주거",
    department: "국토교통부",
    isActive: true
  },
  {
    name: "주거급여",
    description: "저소득층의 주거비 부담 완화를 위한 임차료 지원",
    eligibility: {
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00000062",
    benefits: ["월 최대 34만원 임차급여", "수선유지급여 지원", "소득 무관 지원"],
    category: "주거",
    department: "국토교통부",
    isActive: true
  },
  {
    name: "청년 매입임대주택",
    description: "청년층 대상 공공임대주택 공급",
    eligibility: {
      ageGroup: ["20대", "30대"],
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하"]
    },
    applicationDeadline: "2025-10-31",
    applicationLink: "https://apply.lh.or.kr/LH/index.html#/apply/rent/list",
    benefits: ["시세 50~80% 임대료", "최장 6년 거주", "전국 공급"],
    category: "주거",
    department: "국토교통부",
    isActive: true
  },
  {
    name: "다자녀가구 특별공급",
    description: "3명 이상 자녀가구 대상 주택 특별공급",
    eligibility: {
      hasChildren: true,
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하", "중위소득 100% 이하"]
    },
    applicationDeadline: "2025-12-15",
    applicationLink: "https://www.applyhome.co.kr/ai/aia/selectAPTLttotPblancList.do?md101=01&md103=10",
    benefits: ["우선공급 기회", "특별할인 혜택", "넓은 면적 우선배정"],
    category: "주거",
    department: "국토교통부",
    isActive: true
  },
  {
    name: "청년 주거지원 서비스",
    description: "청년 1인가구 주거안정 지원",
    eligibility: {
      ageGroup: ["20대", "30대"],
      marriageStatus: ["미혼"],
      incomeLevel: ["중위소득 80% 이하", "중위소득 100% 이하"]
    },
    applicationDeadline: "2025-09-30",
    applicationLink: "https://youth.go.kr/ywith/aplvs/aplvsYuthHsngBizList.do",
    benefits: ["월세 지원금", "보증금 대출", "주거상담 서비스"],
    category: "주거",
    department: "국가청소년위원회",
    isActive: true
  },
  {
    name: "행복주택",
    description: "젊은층과 신혼부부를 위한 공공임대주택",
    eligibility: {
      ageGroup: ["20대", "30대", "40대"],
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하", "중위소득 100% 이하"]
    },
    applicationDeadline: "2025-11-20",
    applicationLink: "https://apply.lh.or.kr/LH/index.html#/apply/rent/list",
    benefits: ["시세 60~80% 임대료", "대중교통 연계", "생활편의시설 완비"],
    category: "주거",
    department: "국토교통부",
    isActive: true
  },
  {
    name: "기존주택 매입임대",
    description: "기존 주택을 매입하여 저렴하게 임대 제공",
    eligibility: {
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://apply.lh.or.kr/LH/index.html#/apply/rent/list",
    benefits: ["시세 30% 임대료", "최장 20년 거주", "전국 공급"],
    category: "주거",
    department: "국토교통부",
    isActive: true
  },
  {
    name: "전세임대주택",
    description: "무주택 서민의 전세자금 지원을 통한 주거안정",
    eligibility: {
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하", "중위소득 100% 이하"]
    },
    applicationDeadline: "2025-12-31",
    applicationLink: "https://apply.lh.or.kr/LH/index.html#/apply/rent/list",
    benefits: ["전세보증금 지원", "시중금리 대비 저금리", "최장 20년 지원"],
    category: "주거",
    department: "국토교통부",
    isActive: true
  },
  {
    name: "소년소녀가장 주거지원",
    description: "소년소녀가장의 주거안정을 위한 지원",
    eligibility: {
      ageGroup: ["10대", "20대"],
      incomeLevel: ["기초생활수급자", "차상위계층"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00000145",
    benefits: ["주거비 전액 지원", "생활비 지원", "학업 지원"],
    category: "주거",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "신혼부부 전용 임대주택",
    description: "신혼부부를 위한 장기공공임대주택",
    eligibility: {
      marriageStatus: ["기혼"],
      ageGroup: ["20대", "30대", "40대"],
      incomeLevel: ["중위소득 80% 이하", "중위소득 100% 이하"]
    },
    applicationDeadline: "2025-08-31",
    applicationLink: "https://apply.lh.or.kr/LH/index.html#/apply/rent/list",
    benefits: ["30년 장기임대", "저렴한 임대료", "육아지원시설"],
    category: "주거",
    department: "국토교통부",
    isActive: true
  },
  {
    name: "임대주택 입주자금 대출",
    description: "임대주택 입주를 위한 자금 대출 지원",
    eligibility: {
      incomeLevel: ["중위소득 80% 이하", "중위소득 100% 이하", "중위소득 120% 이하"]
    },
    applicationDeadline: "2025-12-31",
    applicationLink: "https://www.hf.go.kr/hf/sub04/sub04_01_02.do",
    benefits: ["연 1~3% 저금리", "최대 5천만원 대출", "거치기간 제공"],
    category: "주거",
    department: "주택도시보증공사",
    isActive: true
  },
  {
    name: "주택개량 지원사업",
    description: "저소득층 주택 개보수 지원",
    eligibility: {
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하"]
    },
    applicationDeadline: "2025-10-31",
    applicationLink: "https://www.molit.go.kr/USR/BORD0201/m_34879/LST.jsp",
    benefits: ["개보수 비용 지원", "최대 1천만원", "무상 지원"],
    category: "주거",
    department: "국토교통부",
    isActive: true
  },

  // 금융 분야 (12개)
  {
    name: "햇살론 보증부대출",
    description: "서민금융진흥원 보증으로 시중은행에서 받는 저금리 대출",
    eligibility: {
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.fsb.or.kr/fsbapp/application/apply.do?prodCd=HS",
    benefits: ["연 10.5%대 금리", "최대 3천만원", "중도상환수수료 면제"],
    category: "금융",
    department: "서민금융진흥원",
    isActive: true
  },
  {
    name: "청년내일저축계좌",
    description: "일하는 청년의 자산형성 지원 적금",
    eligibility: {
      ageGroup: ["20대", "30대"],
      occupation: ["직장인", "자영업", "프리랜서"],
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하"]
    },
    applicationDeadline: "2025-11-30",
    applicationLink: "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00000176",
    benefits: ["정부매칭 지원금", "3년 만기 시 최대 1440만원", "세제혜택"],
    category: "금융",
    department: "보건복지부",
    isActive: true
  },
  {
    name: "미소금융",
    description: "저소득층과 서민의 창업 및 생계자금 대출",
    eligibility: {
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.microfinance.or.kr/jsp/user/microfinance/apply/apply_online.jsp",
    benefits: ["연 4.5%대 저금리", "최대 7천만원", "담보 불필요"],
    category: "금융",
    department: "미소금융중앙재단",
    isActive: true
  },
  {
    name: "새희망홀씨대출",
    description: "금융소외계층을 위한 대출상품",
    eligibility: {
      incomeLevel: ["차상위계층", "중위소득 50% 이하", "중위소득 80% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.fsb.or.kr/fsbapp/application/apply.do?prodCd=NH",
    benefits: ["연 11.5%~15.5%", "최대 3천만원", "신용등급 무관"],
    category: "금융",
    department: "서민금융진흥원",
    isActive: true
  },
  {
    name: "청년 희망적금",
    description: "청년층의 목돈 마련을 위한 적금상품",
    eligibility: {
      ageGroup: ["20대", "30대"],
      incomeLevel: ["중위소득 120% 이하"]
    },
    applicationDeadline: "2025-12-31",
    applicationLink: "https://youth.go.kr/ywith/aplvs/aplvsYuthBizList.do?bizTyCode=5&bizId=R1511000013",
    benefits: ["정부 이자지원", "연 4%대 금리", "월 50만원까지"],
    category: "금융",
    department: "국가청소년위원회",
    isActive: true
  },
  {
    name: "바꿔드림론",
    description: "고금리 대출을 저금리로 전환해주는 대출",
    eligibility: {
      incomeLevel: ["차상위계층", "중위소득 50% 이하", "중위소득 80% 이하", "중위소득 100% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.fsb.or.kr/fsbapp/application/apply.do?prodCd=BD",
    benefits: ["연 8~12%대 금리", "최대 2천만원", "기존대출 전환"],
    category: "금융",
    department: "서민금융진흥원",
    isActive: true
  },
  {
    name: "근로자생활안정자금",
    description: "근로자의 생활안정을 위한 대출지원",
    eligibility: {
      occupation: ["직장인"],
      incomeLevel: ["중위소득 100% 이하", "중위소득 120% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.comwel.or.kr/comwel/lntr/loanGuidance.do",
    benefits: ["연 1.5%대 저금리", "최대 2천만원", "보증료 지원"],
    category: "금융",
    department: "근로복지공단",
    isActive: true
  },
  {
    name: "농어촌출신 대학생 학자금대출",
    description: "농어촌 출신 대학생을 위한 학자금 대출",
    eligibility: {
      occupation: ["학생"],
      region: ["강원도", "충청북도", "충청남도", "전라북도", "전라남도", "경상북도", "경상남도", "제주특별자치도"]
    },
    applicationDeadline: "2025-08-31",
    applicationLink: "https://www.kosaf.go.kr/ko/scholar.do?pg=scholarship05_06_01",
    benefits: ["무이자 또는 저금리", "생활비 지원", "취업 후 상환"],
    category: "금융",
    department: "농림축산식품부",
    isActive: true
  },
  {
    name: "중소기업 근로자 전세자금대출",
    description: "중소기업 근로자의 전세자금 대출지원",
    eligibility: {
      occupation: ["직장인"],
      incomeLevel: ["중위소득 80% 이하", "중위소득 100% 이하", "중위소득 120% 이하"]
    },
    applicationDeadline: "2025-12-31",
    applicationLink: "https://www.hf.go.kr/hf/sub04/sub04_01_02.do",
    benefits: ["연 1~3% 저금리", "최대 2억원", "장기분할상환"],
    category: "금융",
    department: "중소벤처기업부",
    isActive: true
  },
  {
    name: "신혼부부 주택구입자금대출",
    description: "신혼부부의 내집마련을 위한 대출지원",
    eligibility: {
      marriageStatus: ["기혼"],
      ageGroup: ["20대", "30대", "40대"]
    },
    applicationDeadline: "2025-12-31",
    applicationLink: "https://www.hf.go.kr/hf/sub04/sub04_01_02.do",
    benefits: ["연 2~4% 저금리", "최대 4억원", "장기 분할상환"],
    category: "금융",
    department: "주택금융공사",
    isActive: true
  },
  {
    name: "개인사업자 특례보증",
    description: "개인사업자를 위한 보증지원",
    eligibility: {
      occupation: ["자영업"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.kodit.co.kr/main.do?menuNo=004",
    benefits: ["보증료 감면", "최대 10억원", "신속한 보증"],
    category: "금융",
    department: "신용보증기금",
    isActive: true
  },
  {
    name: "여성기업인 금융지원",
    description: "여성 기업인을 위한 특별금융지원",
    eligibility: {
      gender: ["여성"],
      occupation: ["자영업"]
    },
    applicationDeadline: "2025-10-31",
    applicationLink: "https://www.kodit.co.kr/main.do?menuNo=004",
    benefits: ["보증료 할인", "최대 30억원", "우대금리"],
    category: "금융",
    department: "여성가족부",
    isActive: true
  },

  // 교육 분야 (12개)
  {
    name: "국가장학금 Ⅰ유형",
    description: "소득연계형 국가장학금으로 등록금 부담 경감",
    eligibility: {
      occupation: ["학생"],
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하", "중위소득 100% 이하"]
    },
    applicationDeadline: "2025-11-30",
    applicationLink: "https://www.kosaf.go.kr/ko/scholar.do?pg=scholarship03_01_01",
    benefits: ["소득분위별 차등지원", "최대 전액 지원", "성적기준 충족시"],
    category: "교육",
    department: "교육부",
    isActive: true
  },
  {
    name: "국가근로장학금",
    description: "대학생 근로를 통한 학비 지원 및 직무능력 개발",
    eligibility: {
      occupation: ["학생"],
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하"]
    },
    applicationDeadline: "2025-05-31",
    applicationLink: "https://www.kosaf.go.kr/ko/scholar.do?pg=scholarship03_02_01",
    benefits: ["시간당 12,000원", "학기 중 450시간", "방학 중 900시간"],
    category: "교육",
    department: "교육부",
    isActive: true
  },
  {
    name: "다자녀가정 교육비 지원",
    description: "3자녀 이상 가정의 교육비 지원",
    eligibility: {
      hasChildren: true,
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00000089",
    benefits: ["고등학교 학비", "대학교 등록금", "학용품비"],
    category: "교육",
    department: "교육부",
    isActive: true
  },
  {
    name: "평생교육바우처",
    description: "성인의 평생학습 기회 확대를 위한 교육비 지원",
    eligibility: {
      ageGroup: ["20대", "30대", "40대", "50대", "60대 이상"],
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하"]
    },
    applicationDeadline: "2025-10-31",
    applicationLink: "https://www.all.go.kr/lll/lllYn/lllYnCpvSpp/lllYnCpvSppApl.do",
    benefits: ["연간 35만원", "자격증 과정", "평생교육 프로그램"],
    category: "교육",
    department: "교육부",
    isActive: true
  },
  {
    name: "고등교육 기회균등 특별전형",
    description: "소득계층 간 교육기회 격차 해소를 위한 대학입시 특별전형",
    eligibility: {
      occupation: ["학생"],
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하"]
    },
    applicationDeadline: "2025-12-31",
    applicationLink: "https://www.academyinfo.go.kr/UNIV/BI/UNIV_BI0002.do",
    benefits: ["입학금 면제", "등록금 감면", "생활비 지원"],
    category: "교육",
    department: "교육부",
    isActive: true
  },
  {
    name: "방과후학교 자유수강권",
    description: "저소득층 초중고생의 방과후 교육활동 지원",
    eligibility: {
      ageGroup: ["10대"],
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하"]
    },
    applicationDeadline: "2025-02-28",
    applicationLink: "https://www.afterschool.go.kr/index.do",
    benefits: ["연 60만원", "예체능 프로그램", "학습 프로그램"],
    category: "교육",
    department: "교육부",
    isActive: true
  },
  {
    name: "디지털 역량강화 교육",
    description: "중장년층의 디지털 문해력 향상을 위한 교육지원",
    eligibility: {
      ageGroup: ["40대", "50대", "60대 이상"]
    },
    applicationDeadline: "2025-11-30",
    applicationLink: "https://www.nia.or.kr/site/nia_kor/ex/bbs/List.do?cbIdx=99895",
    benefits: ["무료 교육", "수료증 발급", "실습 기회"],
    category: "교육",
    department: "과학기술정보통신부",
    isActive: true
  },
  {
    name: "학자금 이자지원",
    description: "저소득층 대학생 학자금 대출이자 지원",
    eligibility: {
      occupation: ["학생"],
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.kosaf.go.kr/ko/scholar.do?pg=scholarship04_01_01",
    benefits: ["이자 전액지원", "재학중 무이자", "졸업 후 저금리"],
    category: "교육",
    department: "교육부",
    isActive: true
  },
  {
    name: "직업훈련생계비대출",
    description: "직업훈련 참여자의 생계비 대출지원",
    eligibility: {
      occupation: ["무직"],
      ageGroup: ["20대", "30대", "40대", "50대"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.hrd.go.kr/hrdp/co/pcoao/PCOAO0100.do",
    benefits: ["월 최대 200만원", "무이자 대출", "취업연계 프로그램"],
    category: "교육",
    department: "고용노동부",
    isActive: true
  },
  {
    name: "농어촌 특별전형",
    description: "농어촌 지역 학생의 대학입학 기회 확대",
    eligibility: {
      occupation: ["학생"],
      region: ["강원도", "충청북도", "충청남도", "전라북도", "전라남도", "경상북도", "경상남도", "제주특별자치도"]
    },
    applicationDeadline: "2025-12-31",
    applicationLink: "https://www.academyinfo.go.kr/UNIV/BI/UNIV_BI0002.do",
    benefits: ["입시 특별전형", "장학금 지원", "기숙사 우선배정"],
    category: "교육",
    department: "교육부",
    isActive: true
  },
  {
    name: "성인문해교육 프로그램",
    description: "성인의 기초문해능력 향상을 위한 교육지원",
    eligibility: {
      ageGroup: ["40대", "50대", "60대 이상"],
      education: ["초등학교 졸업", "중학교 졸업"]
    },
    applicationDeadline: "2025-09-30",
    applicationLink: "https://www.nile.or.kr/contents/contsView.do?menuNo=200172",
    benefits: ["무료 교육", "교재비 지원", "수료증 발급"],
    category: "교육",
    department: "교육부",
    isActive: true
  },
  {
    name: "전문기술교육 지원사업",
    description: "전문기술 습득을 위한 교육훈련비 지원",
    eligibility: {
      occupation: ["무직", "프리랜서"],
      ageGroup: ["20대", "30대", "40대"]
    },
    applicationDeadline: "2025-08-31",
    applicationLink: "https://www.polytechnic.ac.kr/main/main.do?cmd=course",
    benefits: ["교육비 전액", "훈련수당", "취업 연계"],
    category: "교육",
    department: "고용노동부",
    isActive: true
  },

  // 취업 분야 (12개)
  {
    name: "국민취업지원제도",
    description: "구직자에게 취업지원서비스와 생계지원을 함께 제공하는 한국형 실업부조",
    eligibility: {
      occupation: ["무직"],
      ageGroup: ["20대", "30대", "40대", "50대"],
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.work.go.kr",
    benefits: ["월 50만원 구직촉진수당", "최대 6개월 지원", "맞춤형 취업지원"],
    category: "취업",
    department: "고용노동부",
    isActive: true
  },
  {
    name: "청년취업성공패키지",
    description: "청년층의 취업역량 강화와 맞춤형 취업지원 서비스",
    eligibility: {
      ageGroup: ["20대", "30대"],
      occupation: ["무직", "학생"]
    },
    applicationDeadline: "2025-11-30",
    applicationLink: "https://www.work.go.kr",
    benefits: ["직업훈련 지원", "취업성공수당", "개인별 맞춤 상담"],
    category: "취업",
    department: "고용노동부",
    isActive: true
  },
  {
    name: "경력단절여성 재취업 지원",
    description: "경력단절여성의 경제활동 재참여를 위한 종합 지원",
    eligibility: {
      gender: ["여성"],
      occupation: ["무직", "주부"],
      ageGroup: ["30대", "40대", "50대"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://saeil.mogef.go.kr",
    benefits: ["직업교육훈련", "취업 알선", "인턴십 지원"],
    category: "취업",
    department: "여성가족부",
    isActive: true
  },
  {
    name: "중장년 취업성공패키지",
    description: "중장년층의 재취업 및 전직지원 서비스",
    eligibility: {
      ageGroup: ["40대", "50대", "60대 이상"],
      occupation: ["무직"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.work.go.kr",
    benefits: ["직업상담", "직업훈련", "취업알선", "취업성공수당"],
    category: "취업",
    department: "고용노동부",
    isActive: true
  },
  {
    name: "고용노동부 인턴십",
    description: "청년층의 직장경험 기회 제공 및 정규직 전환 지원",
    eligibility: {
      ageGroup: ["20대", "30대"],
      occupation: ["무직", "학생"],
      education: ["대학교 졸업", "대학원 졸업"]
    },
    applicationDeadline: "2025-10-31",
    applicationLink: "https://internship.go.kr",
    benefits: ["월 180만원", "6개월 인턴", "정규직 전환 기회"],
    category: "취업",
    department: "고용노동부",
    isActive: true
  },
  {
    name: "새일센터 직업훈련",
    description: "여성의 직업능력개발과 취업지원을 위한 맞춤형 훈련",
    eligibility: {
      gender: ["여성"],
      occupation: ["무직", "주부"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://saeil.mogef.go.kr",
    benefits: ["무료 직업훈련", "훈련수당 지급", "취업 연계 서비스"],
    category: "취업",
    department: "여성가족부",
    isActive: true
  },
  {
    name: "장애인 취업성공패키지",
    description: "장애인의 취업역량 강화와 맞춤형 취업지원",
    eligibility: {
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하", "중위소득 80% 이하"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.kead.or.kr",
    benefits: ["직업상담", "직업훈련", "취업알선", "근로지원인 서비스"],
    category: "취업",
    department: "고용노동부",
    isActive: true
  },
  {
    name: "청년 디지털 일자리",
    description: "청년층의 디지털 분야 취업 지원 프로그램",
    eligibility: {
      ageGroup: ["20대", "30대"],
      occupation: ["무직", "학생"]
    },
    applicationDeadline: "2025-09-30",
    applicationLink: "https://youth.go.kr",
    benefits: ["디지털 직무교육", "프로젝트 참여", "기업 연계"],
    category: "취업",
    department: "국가청소년위원회",
    isActive: true
  },
  {
    name: "고령자 취업지원센터",
    description: "60세 이상 고령자의 취업기회 확대 지원",
    eligibility: {
      ageGroup: ["60대 이상"]
    },
    applicationDeadline: "상시",
    applicationLink: "https://www.moel.go.kr",
    benefits: ["맞춤형 일자리", "시니어인턴십", "창업지원"],
    category: "취업",
    department: "고용노동부",
    isActive: true
  },
  {
    name: "사회적기업 일자리 창출",
    description: "사회적기업을 통한 취약계층 일자리 제공",
    eligibility: {
      incomeLevel: ["기초생활수급자", "차상위계층", "중위소득 50% 이하"]
    },
    applicationDeadline: "2025-12-31",
    applicationLink: "https://www.socialenterprise.or.kr",
    benefits: ["안정된 일자리", "사회보험 지원", "교육훈련"],
    category: "취업",
    department: "고용노동부",
    isActive: true
  },
  {
    name: "지역맞춤형 일자리",
    description: "지역 특성에 맞는 맞춤형 일자리 창출 사업",
    eligibility: {
      occupation: ["무직"],
      ageGroup: ["30대", "40대", "50대"]
    },
    applicationDeadline: "2025-11-30",
    applicationLink: "https://www.work.go.kr",
    benefits: ["지역밀착 일자리", "직업훈련", "정착 지원금"],
    category: "취업",
    department: "행정안전부",
    isActive: true
  },
  {
    name: "청년 해외취업 지원",
    description: "청년층의 해외 진출과 글로벌 경험 기회 제공",
    eligibility: {
      ageGroup: ["20대", "30대"],
      education: ["대학교 졸업", "대학원 졸업"]
    },
    applicationDeadline: "2025-08-31",
    applicationLink: "https://www.kotra.or.kr",
    benefits: ["해외취업 알선", "어학연수 지원", "정착지원금"],
    category: "취업",
    department: "외교부",
    isActive: true
  }
];

export async function GET() {
  try {
    await dbConnect();
    
    // 기존 데이터 모두 삭제
    await Service.deleteMany({});
    
    // 2025년 기준 100개 서비스 데이터 추가
    const allServices = [
      ...services2025,  // 49개 (주거 13 + 금융 12 + 교육 12 + 취업 12)
      ...startupServices,  // 15개
      ...medicalServices,  // 14개  
      ...childcareServices, // 16개
      ...welfareServices   // 17개
    ];
    
    const insertedServices = await Service.insertMany(allServices);
    
    return NextResponse.json({ 
      message: `데이터베이스 초기화 완료. ${insertedServices.length}개 서비스 추가됨`,
      count: insertedServices.length
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}