import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Service from '@/models/Service';

export async function GET(request: NextRequest) {
  try {
    await dbConnect();
    
    const searchParams = request.nextUrl.searchParams;
    const query: any = { isActive: true };
    
    const gender = searchParams.get('gender');
    const ageGroup = searchParams.get('ageGroup');
    const incomeLevel = searchParams.get('incomeLevel');
    const marriageStatus = searchParams.get('marriageStatus');
    const hasChildren = searchParams.get('hasChildren');
    const occupation = searchParams.get('occupation');
    const region = searchParams.get('region');
    const education = searchParams.get('education');
    const interests = searchParams.get('interests')?.split(',').filter(Boolean);
    
    const filters: any = {};
    
    if (gender) {
      filters['$or'] = [
        { 'eligibility.gender': { $in: [gender] } },
        { 'eligibility.gender': { $size: 0 } },
        { 'eligibility.gender': { $exists: false } }
      ];
    }
    
    if (ageGroup) {
      filters['$and'] = filters['$and'] || [];
      filters['$and'].push({
        $or: [
          { 'eligibility.ageGroup': { $in: [ageGroup] } },
          { 'eligibility.ageGroup': { $size: 0 } },
          { 'eligibility.ageGroup': { $exists: false } }
        ]
      });
    }
    
    if (incomeLevel) {
      const userIncomeNum = parseInt(incomeLevel.replace('분위', ''));
      filters['$and'] = filters['$and'] || [];
      filters['$and'].push({
        $or: [
          { 'eligibility.incomeLevel': { $exists: false } },
          { 'eligibility.incomeLevel': { $size: 0 } },
          { 
            'eligibility.incomeLevel': {
              $elemMatch: {
                $gte: `${userIncomeNum}분위`
              }
            }
          }
        ]
      });
    }
    
    if (marriageStatus) {
      filters['$and'] = filters['$and'] || [];
      filters['$and'].push({
        $or: [
          { 'eligibility.marriageStatus': { $in: [marriageStatus] } },
          { 'eligibility.marriageStatus': { $size: 0 } },
          { 'eligibility.marriageStatus': { $exists: false } }
        ]
      });
    }
    
    if (hasChildren !== null) {
      const hasChildrenBool = hasChildren === 'true';
      filters['$and'] = filters['$and'] || [];
      filters['$and'].push({
        $or: [
          { 'eligibility.hasChildren': hasChildrenBool },
          { 'eligibility.hasChildren': { $exists: false } }
        ]
      });
    }
    
    if (occupation) {
      filters['$and'] = filters['$and'] || [];
      filters['$and'].push({
        $or: [
          { 'eligibility.occupation': { $in: [occupation] } },
          { 'eligibility.occupation': { $size: 0 } },
          { 'eligibility.occupation': { $exists: false } }
        ]
      });
    }
    
    if (region) {
      filters['$and'] = filters['$and'] || [];
      filters['$and'].push({
        $or: [
          { 'eligibility.region': { $in: [region] } },
          { 'eligibility.region': { $size: 0 } },
          { 'eligibility.region': { $exists: false } }
        ]
      });
    }
    
    if (education) {
      filters['$and'] = filters['$and'] || [];
      filters['$and'].push({
        $or: [
          { 'eligibility.education': { $in: [education] } },
          { 'eligibility.education': { $size: 0 } },
          { 'eligibility.education': { $exists: false } }
        ]
      });
    }
    
    if (interests && interests.length > 0) {
      filters['$and'] = filters['$and'] || [];
      filters['$and'].push({
        $or: [
          { category: { $in: interests } },
          { 'eligibility.interests': { $in: interests } },
          { 'eligibility.interests': { $size: 0 } },
          { 'eligibility.interests': { $exists: false } }
        ]
      });
    }
    
    const finalQuery = { ...query, ...filters };
    const services = await Service.find(finalQuery).sort({ applicationDeadline: 1 });
    
    return NextResponse.json(services);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await dbConnect();
    
    const body = await request.json();
    const service = await Service.create(body);
    
    return NextResponse.json(service, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}