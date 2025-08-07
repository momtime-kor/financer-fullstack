export interface UserInfo {
  gender: '남성' | '여성';
  ageGroup: string;
  incomeLevel: string;
  marriageStatus: string;
  hasChildren: boolean;
  numberOfChildren?: number;
  occupation: string;
  region?: string;
  education?: string;
  interests?: string[];
}

export interface Service {
  _id?: string;
  name: string;
  description: string;
  eligibility: {
    gender?: string[];
    ageGroup?: string[];
    incomeLevel?: string[];
    marriageStatus?: string[];
    hasChildren?: boolean;
    occupation?: string[];
    region?: string[];
    education?: string[];
    interests?: string[];
  };
  applicationDeadline?: string;
  applicationLink: string;
  benefits: string[];
  category: string;
  department: string;
  isActive: boolean;
}