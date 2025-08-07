'use client';

import { useState, useMemo } from 'react';
import { Service } from '@/types';

interface ServiceResultsProps {
  services: Service[];
  onReset: () => void;
}

export default function ServiceResults({ services, onReset }: ServiceResultsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('전체');
  
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(services.map(service => service.category))];
    return ['전체', ...uniqueCategories];
  }, [services]);
  
  const filteredServices = useMemo(() => {
    if (selectedCategory === '전체') {
      return services;
    }
    return services.filter(service => service.category === selectedCategory);
  }, [services, selectedCategory]);
  
  const getCategoryIcon = (category: string) => {
    const icons: { [key: string]: string } = {
      '주거': '🏠',
      '금융': '💰',
      '교육': '📚',
      '취업': '💼',
      '의료': '🏥',
      '육아': '👶',
      '복지': '🤝',
      '창업': '🚀'
    };
    return icons[category] || '📋';
  };

  const getDeadlineStatus = (deadline?: string) => {
    if (!deadline || deadline === '상시') return { text: '상시 신청', className: 'bg-gradient-to-r from-blue-500 to-blue-600' };
    
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const daysLeft = Math.ceil((deadlineDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysLeft < 0) return { text: '마감', className: 'bg-gradient-to-r from-gray-500 to-gray-600' };
    if (daysLeft <= 7) return { text: `${daysLeft}일 남음`, className: 'bg-gradient-to-r from-red-500 to-rose-600' };
    if (daysLeft <= 30) return { text: `${daysLeft}일 남음`, className: 'bg-gradient-to-r from-orange-500 to-amber-600' };
    return { text: deadline, className: 'bg-gradient-to-r from-green-500 to-emerald-600' };
  };

  return (
    <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-10 max-w-7xl mx-auto border border-white/20 transform hover:scale-[1.005] transition-transform duration-300">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg">
            <span className="text-white text-xl">🎯</span>
          </div>
          <div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              맞춤 지원 서비스 결과
            </h2>
            <p className="text-sm text-gray-500 mt-1">귀하의 조건에 맞는 서비스를 찾았습니다</p>
          </div>
        </div>
        <button 
          onClick={onReset}
          className="group flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-gray-500 to-gray-600 text-white rounded-xl hover:from-gray-600 hover:to-gray-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
        >
          <span>🔄</span>
          <span className="font-medium">다시 검색</span>
        </button>
      </div>

      {services.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gradient-to-r from-gray-400 to-gray-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <span className="text-white text-4xl">😔</span>
          </div>
          <p className="text-2xl font-semibold text-gray-700 mb-3">조건에 맞는 지원 서비스를 찾을 수 없습니다</p>
          <p className="text-gray-500 text-lg">다른 조건으로 다시 검색해보세요</p>
        </div>
      ) : (
        <>
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-4 mb-6 border border-purple-100">
            <div className="flex flex-col space-y-3">
              <span className="font-semibold text-gray-700">카테고리 필터:</span>
              <div className="flex flex-wrap gap-2">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 transform hover:scale-105 ${
                      selectedCategory === category
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                        : 'bg-white text-gray-700 border-2 border-purple-200 hover:border-purple-400 hover:bg-purple-50'
                    }`}
                  >
                    {category !== '전체' && getCategoryIcon(category)} {category}
                    <span className="ml-2 text-sm opacity-75">
                      ({category === '전체' ? services.length : services.filter(s => s.category === category).length})
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 mb-8 border border-green-100">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                <span className="text-white text-lg">🎉</span>
              </div>
              <p className="text-gray-700 text-lg">
                {selectedCategory === '전체' 
                  ? <>총 <span className="font-bold text-green-600 text-2xl">{services.length}개</span>의 맞춤형 지원 서비스를 받으실 수 있습니다!</>
                  : <><span className="font-bold text-green-600">{selectedCategory}</span> 카테고리: <span className="font-bold text-green-600 text-2xl">{filteredServices.length}개</span>의 서비스</>
                }
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service, index) => {
              const deadline = getDeadlineStatus(service.applicationDeadline);
              return (
                <div 
                  key={service._id} 
                  className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/30 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 hover:bg-white/90 animate-in slide-in-from-bottom-4 fade-in"
                  style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'both' }}
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-md">
                        <span className="text-white text-lg">{getCategoryIcon(service.category)}</span>
                      </div>
                      <span className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800 px-3 py-1.5 rounded-xl text-sm font-semibold border border-purple-200">
                        {service.category}
                      </span>
                    </div>
                    <span className={`text-white px-3 py-1.5 rounded-xl text-xs font-bold shadow-sm ${deadline.className}`}>
                      {deadline.text}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-purple-700 transition-colors duration-300">{service.name}</h3>
                  <p className="text-gray-600 text-sm mb-5 leading-relaxed">{service.description}</p>
                  
                  <div className="mb-5">
                    <h4 className="text-sm font-bold text-gray-800 mb-3 flex items-center">
                      <span className="w-2 h-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mr-2"></span>
                      지원 내용
                    </h4>
                    <ul className="space-y-2">
                      {service.benefits.map((benefit, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-start">
                          <span className="text-green-500 mr-2 mt-0.5">✓</span>
                          <span className="leading-relaxed">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="text-xs text-gray-500 mb-5 p-2 bg-gray-50 rounded-lg border-l-4 border-blue-400">
                    <span className="font-semibold">담당기관:</span> {service.department}
                  </div>
                  
                  <a 
                    href={service.applicationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/button block w-full text-center bg-gradient-to-r from-purple-600 via-purple-700 to-pink-600 text-white font-semibold py-3 px-6 rounded-xl hover:from-purple-700 hover:via-purple-800 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  >
                    <span className="flex items-center justify-center space-x-2">
                      <span>신청하러 가기</span>
                      <span className="group-hover/button:translate-x-1 transition-transform duration-300">→</span>
                    </span>
                  </a>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}