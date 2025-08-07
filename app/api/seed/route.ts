import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Service from '@/models/Service';

const initialServices = [
  {
    name: '청년 전월세 대출',
    description: '만 19세~34세 청년의 주거비 부담 완화를 위한 전월세 대출 지원',
    eligibility: {
      ageGroup: ['10대', '20대', '30대'],
      incomeLevel: ['1분위', '2분위', '3분위', '4분위', '5분위'],
    },
    applicationDeadline: '2024-12-31',
    applicationLink: 'https://www.hf.go.kr',
    benefits: ['연 1.5~2.1% 저금리', '최대 1억원 대출', '최장 10년 분할상환'],
    category: '주거',
    department: '국토교통부'
  },
  {
    name: '신혼부부 특별공급',
    description: '신혼부부의 주거 안정을 위한 공공분양 특별공급',
    eligibility: {
      marriageStatus: ['기혼'],
      incomeLevel: ['1분위', '2분위', '3분위', '4분위', '5분위', '6분위'],
    },
    applicationDeadline: '2024-11-30',
    applicationLink: 'https://www.applyhome.co.kr',
    benefits: ['시세 70~80% 분양가', '우선공급 기회', '장기 거주 가능'],
    category: '주거',
    department: '국토교통부'
  },
  {
    name: '국민취업지원제도',
    description: '구직자에게 취업지원서비스와 생계지원을 함께 제공',
    eligibility: {
      occupation: ['무직'],
      ageGroup: ['20대', '30대', '40대', '50대'],
      incomeLevel: ['1분위', '2분위', '3분위'],
    },
    applicationDeadline: '상시',
    applicationLink: 'https://www.kua.go.kr',
    benefits: ['월 50만원 구직촉진수당', '최대 6개월 지원', '취업 알선 서비스'],
    category: '취업',
    department: '고용노동부'
  },
  {
    name: '아동수당',
    description: '만 8세 미만 아동 양육 가정 지원',
    eligibility: {
      hasChildren: true,
    },
    applicationDeadline: '상시',
    applicationLink: 'https://www.bokjiro.go.kr',
    benefits: ['월 10만원 지급', '소득 무관 전계층 지원'],
    category: '육아',
    department: '보건복지부'
  },
  {
    name: '청년창업 지원금',
    description: '만 39세 이하 예비창업자 및 3년 이내 창업자 지원',
    eligibility: {
      ageGroup: ['20대', '30대'],
      occupation: ['자영업', '무직'],
    },
    applicationDeadline: '2024-10-31',
    applicationLink: 'https://www.k-startup.go.kr',
    benefits: ['최대 1억원 지원', '멘토링 제공', '사무공간 지원'],
    category: '창업',
    department: '중소벤처기업부'
  },
  {
    name: '기초생활수급자 지원',
    description: '생계유지가 어려운 저소득층 지원',
    eligibility: {
      incomeLevel: ['1분위', '2분위'],
    },
    applicationDeadline: '상시',
    applicationLink: 'https://www.bokjiro.go.kr',
    benefits: ['생계급여', '의료급여', '주거급여', '교육급여'],
    category: '복지',
    department: '보건복지부'
  },
  {
    name: '국가장학금',
    description: '대학생 등록금 부담 경감을 위한 장학금 지원',
    eligibility: {
      occupation: ['학생'],
      incomeLevel: ['1분위', '2분위', '3분위', '4분위', '5분위', '6분위', '7분위', '8분위'],
    },
    applicationDeadline: '2024-12-15',
    applicationLink: 'https://www.kosaf.go.kr',
    benefits: ['소득분위별 차등 지원', '최대 전액 지원', '성적 기준 충족시'],
    category: '교육',
    department: '교육부'
  },
  {
    name: '청년내일저축계좌',
    description: '일하는 청년의 자산형성 지원',
    eligibility: {
      ageGroup: ['20대', '30대'],
      occupation: ['직장인', '자영업', '프리랜서'],
      incomeLevel: ['1분위', '2분위', '3분위', '4분위', '5분위'],
    },
    applicationDeadline: '2024-11-15',
    applicationLink: 'https://www.bokjiro.go.kr',
    benefits: ['본인저축 10만원시 정부지원금 10만원', '3년 만기시 720만원+이자'],
    category: '금융',
    department: '보건복지부'
  },
  {
    name: '출산지원금',
    description: '출산 가정에 대한 경제적 지원',
    eligibility: {
      hasChildren: true,
      marriageStatus: ['기혼'],
    },
    applicationDeadline: '출산 후 1년 이내',
    applicationLink: 'https://www.bokjiro.go.kr',
    benefits: ['첫째 200만원', '둘째 300만원', '셋째 이상 500만원'],
    category: '육아',
    department: '보건복지부'
  },
  {
    name: '여성 새일센터 직업훈련',
    description: '경력단절 여성의 재취업 지원',
    eligibility: {
      gender: ['여성'],
      occupation: ['무직', '주부'],
    },
    applicationDeadline: '상시',
    applicationLink: 'https://saeil.mogef.go.kr',
    benefits: ['무료 직업훈련', '훈련수당 지급', '취업 연계'],
    category: '취업',
    department: '여성가족부'
  }
];

export async function GET() {
  try {
    await dbConnect();
    
    const existingCount = await Service.countDocuments();
    
    if (existingCount > 0) {
      return NextResponse.json({ 
        message: 'Database already has data',
        count: existingCount 
      });
    }
    
    const services = await Service.insertMany(initialServices);
    
    return NextResponse.json({ 
      message: 'Database seeded successfully',
      count: services.length 
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}