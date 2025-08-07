import { NextRequest, NextResponse } from 'next/server';
import services from '@/data/services.json';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    
    const gender = searchParams.get('gender');
    const ageGroup = searchParams.get('ageGroup');
    const incomeLevel = searchParams.get('incomeLevel');
    const marriageStatus = searchParams.get('marriageStatus');
    const hasChildren = searchParams.get('hasChildren');
    const occupation = searchParams.get('occupation');
    
    let filteredServices = services.filter(service => {
      if (!service.isActive) return false;
      
      const eligibility = service.eligibility;
      
      if (gender && eligibility.gender && !eligibility.gender.includes(gender)) {
        return false;
      }
      
      if (ageGroup && eligibility.ageGroup && !eligibility.ageGroup.includes(ageGroup)) {
        return false;
      }
      
      if (incomeLevel && eligibility.incomeLevel) {
        const userIncomeNum = parseInt(incomeLevel.replace('분위', ''));
        const maxAllowedIncome = Math.max(
          ...eligibility.incomeLevel.map(level => parseInt(level.replace('분위', '')))
        );
        if (userIncomeNum > maxAllowedIncome) {
          return false;
        }
      }
      
      if (marriageStatus && eligibility.marriageStatus && !eligibility.marriageStatus.includes(marriageStatus)) {
        return false;
      }
      
      if (hasChildren === 'true' && eligibility.hasChildren !== undefined && !eligibility.hasChildren) {
        return false;
      }
      
      if (hasChildren === 'false' && eligibility.hasChildren === true) {
        return false;
      }
      
      if (occupation && eligibility.occupation && !eligibility.occupation.includes(occupation)) {
        return false;
      }
      
      return true;
    });
    
    // Sort by deadline
    filteredServices.sort((a, b) => {
      if (a.applicationDeadline === '상시') return 1;
      if (b.applicationDeadline === '상시') return -1;
      
      const dateA = new Date(a.applicationDeadline);
      const dateB = new Date(b.applicationDeadline);
      
      return dateA.getTime() - dateB.getTime();
    });
    
    return NextResponse.json(filteredServices);
  } catch (error) {
    console.error('Demo API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}