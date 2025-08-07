'use client';

import { useState } from 'react';
import { UserInfo } from '@/types';

interface UserInfoFormProps {
  onSubmit: (userInfo: UserInfo) => void;
}

export default function UserInfoForm({ onSubmit }: UserInfoFormProps) {
  const [userInfo, setUserInfo] = useState<UserInfo>({
    gender: '남성',
    ageGroup: '20대',
    incomeLevel: '중위소득 80% 이하',
    marriageStatus: '미혼',
    hasChildren: false,
    occupation: '직장인',
    region: '서울특별시',
    education: '대학교 졸업',
    interests: [],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(userInfo);
  };

  const handleChange = (field: keyof UserInfo, value: any) => {
    setUserInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-10 max-w-4xl mx-auto border border-white/20 transform hover:scale-[1.01] transition-transform duration-300">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
          <span className="text-white text-2xl">📋</span>
        </div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
          맞춤형 정부 지원 서비스 찾기
        </h2>
        <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto">
          귀하의 정보를 입력하시면 <span className="font-semibold text-purple-600">111개의 정부 지원 서비스</span> 중에서 
          받으실 수 있는 서비스를 맞춤형으로 찾아드립니다.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-3 flex items-center">
            <span className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-2"></span>
            성별
          </label>
          <select 
            value={userInfo.gender} 
            onChange={(e) => handleChange('gender', e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:border-purple-300"
          >
            <option value="남성">남성</option>
            <option value="여성">여성</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-3 flex items-center">
            <span className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-2"></span>
            연령대
          </label>
          <select 
            value={userInfo.ageGroup} 
            onChange={(e) => handleChange('ageGroup', e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:border-purple-300"
          >
            <option value="10대">10대</option>
            <option value="20대">20대</option>
            <option value="30대">30대</option>
            <option value="40대">40대</option>
            <option value="50대">50대</option>
            <option value="60대 이상">60대 이상</option>
          </select>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="block text-sm font-semibold text-gray-800 flex items-center">
              <span className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-2"></span>
              소득수준
            </label>
            <a 
              href="https://www.bokjiro.go.kr/ssis-tbu/index.do" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-purple-600 hover:text-purple-800 text-xs underline"
            >
              나는 중위소득의 몇 % 수준인가요? 🔗
            </a>
          </div>
          <select 
            value={userInfo.incomeLevel} 
            onChange={(e) => handleChange('incomeLevel', e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:border-purple-300"
          >
            <option value="기초생활수급자">기초생활수급자</option>
            <option value="차상위계층">차상위계층</option>
            <option value="중위소득 50% 이하">중위소득 50% 이하</option>
            <option value="중위소득 80% 이하">중위소득 80% 이하</option>
            <option value="중위소득 100% 이하">중위소득 100% 이하</option>
            <option value="중위소득 120% 이하">중위소득 120% 이하</option>
            <option value="중위소득 120% 이상">중위소득 120% 이상</option>
          </select>
          <small className="text-gray-500 text-xs mt-1 block">* 가구 소득 수준을 대략적으로 선택해주세요</small>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-3 flex items-center">
            <span className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-2"></span>
            결혼 상태
          </label>
          <select 
            value={userInfo.marriageStatus} 
            onChange={(e) => handleChange('marriageStatus', e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:border-purple-300"
          >
            <option value="미혼">미혼</option>
            <option value="기혼">기혼</option>
            <option value="이혼">이혼</option>
            <option value="사별">사별</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-3 flex items-center">
            <span className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-2"></span>
            직업
          </label>
          <select 
            value={userInfo.occupation} 
            onChange={(e) => handleChange('occupation', e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:border-purple-300"
          >
            <option value="학생">학생</option>
            <option value="직장인">직장인</option>
            <option value="자영업">자영업</option>
            <option value="프리랜서">프리랜서</option>
            <option value="무직">무직</option>
            <option value="주부">주부</option>
            <option value="은퇴">은퇴</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-3 flex items-center">
            <span className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-2"></span>
            거주지역
          </label>
          <select 
            value={userInfo.region || '서울특별시'} 
            onChange={(e) => handleChange('region', e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:border-purple-300"
          >
            <option value="서울특별시">서울특별시</option>
            <option value="부산광역시">부산광역시</option>
            <option value="대구광역시">대구광역시</option>
            <option value="인천광역시">인천광역시</option>
            <option value="광주광역시">광주광역시</option>
            <option value="대전광역시">대전광역시</option>
            <option value="울산광역시">울산광역시</option>
            <option value="세종특별자치시">세종특별자치시</option>
            <option value="경기도">경기도</option>
            <option value="강원도">강원도</option>
            <option value="충청북도">충청북도</option>
            <option value="충청남도">충청남도</option>
            <option value="전라북도">전라북도</option>
            <option value="전라남도">전라남도</option>
            <option value="경상북도">경상북도</option>
            <option value="경상남도">경상남도</option>
            <option value="제주특별자치도">제주특별자치도</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-3 flex items-center">
            <span className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-2"></span>
            최종학력
          </label>
          <select 
            value={userInfo.education || '대학교 졸업'} 
            onChange={(e) => handleChange('education', e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:border-purple-300"
          >
            <option value="초등학교 졸업">초등학교 졸업</option>
            <option value="중학교 졸업">중학교 졸업</option>
            <option value="고등학교 졸업">고등학교 졸업</option>
            <option value="전문대학 졸업">전문대학 졸업</option>
            <option value="대학교 졸업">대학교 졸업</option>
            <option value="대학원 졸업">대학원 졸업</option>
          </select>
        </div>

        <div className="flex items-center p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100">
          <label className="flex items-center cursor-pointer group">
            <input 
              type="checkbox" 
              checked={userInfo.hasChildren}
              onChange={(e) => handleChange('hasChildren', e.target.checked)}
              className="w-5 h-5 text-purple-600 rounded-lg focus:ring-2 focus:ring-purple-500 transition-all duration-200"
            />
            <span className="ml-3 text-sm font-semibold text-gray-800 group-hover:text-purple-700 transition-colors duration-200">자녀가 있습니다</span>
          </label>
        </div>
      </div>

      <div className="col-span-full">
        <label className="block text-sm font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-2"></span>
          관심분야 (복수 선택 가능)
        </label>
        <div className="grid grid-cols-2 gap-4">
          {[
            { value: '주거', label: '🏠 주거' },
            { value: '금융', label: '💰 금융' },
            { value: '교육', label: '📚 교육' },
            { value: '취업', label: '💼 취업' },
            { value: '창업', label: '🚀 창업' },
            { value: '의료', label: '🏥 의료' },
            { value: '육아', label: '👶 육아' },
            { value: '복지', label: '🤝 복지' }
          ].map(interest => (
            <label key={interest.value} className="group flex items-center cursor-pointer p-3 bg-white/60 rounded-xl border border-gray-200 hover:border-purple-300 hover:bg-purple-50/50 transition-all duration-200">
              <input
                type="checkbox"
                checked={(userInfo.interests || []).includes(interest.value)}
                onChange={(e) => {
                  const currentInterests = userInfo.interests || [];
                  if (e.target.checked) {
                    handleChange('interests', [...currentInterests, interest.value]);
                  } else {
                    handleChange('interests', currentInterests.filter(i => i !== interest.value));
                  }
                }}
                className="w-4 h-4 text-purple-600 rounded focus:ring-2 focus:ring-purple-500 mr-3 transition-all duration-200"
              />
              <span className="text-sm font-medium text-gray-700 group-hover:text-purple-700 transition-colors duration-200">{interest.label}</span>
            </label>
          ))}
        </div>
      </div>

      {userInfo.hasChildren && (
        <div className="col-span-full">
          <label className="block text-sm font-semibold text-gray-800 mb-3 flex items-center">
            <span className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-2"></span>
            자녀 수
          </label>
          <input 
            type="number" 
            min="1" 
            value={userInfo.numberOfChildren || 1}
            onChange={(e) => handleChange('numberOfChildren', parseInt(e.target.value))}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:border-purple-300"
          />
        </div>
      )}

      <button 
        type="submit" 
        className="group w-full mt-10 bg-gradient-to-r from-purple-600 via-purple-700 to-pink-600 text-white font-bold py-4 px-8 rounded-2xl hover:from-purple-700 hover:via-purple-800 hover:to-pink-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
      >
        <span className="flex items-center justify-center space-x-3">
          <span>🎆</span>
          <span>나에게 맞는 지원 서비스 찾기</span>
          <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
        </span>
      </button>
    </form>
  );
}