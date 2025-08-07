'use client';

import { useState } from 'react';
import UserInfoForm from '@/components/UserInfoForm';
import ServiceResults from '@/components/ServiceResults';
import { UserInfo, Service } from '@/types';

export default function Home() {
  const [currentView, setCurrentView] = useState<'form' | 'results'>('form');
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);

  const handleFormSubmit = async (userInfo: UserInfo) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        gender: userInfo.gender,
        ageGroup: userInfo.ageGroup,
        incomeLevel: userInfo.incomeLevel,
        marriageStatus: userInfo.marriageStatus,
        hasChildren: userInfo.hasChildren.toString(),
        occupation: userInfo.occupation,
        ...(userInfo.region && { region: userInfo.region }),
        ...(userInfo.education && { education: userInfo.education }),
        ...(userInfo.interests && userInfo.interests.length > 0 && { 
          interests: userInfo.interests.join(',') 
        }),
      });

      const response = await fetch(`/api/services?${params}`);
      const data = await response.json();
      
      setServices(data);
      setCurrentView('results');
    } catch (error) {
      console.error('Failed to fetch services:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setCurrentView('form');
    setServices([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800">
      <div className="absolute inset-0 bg-[url('/api/placeholder/1920/1080')] opacity-5"></div>
      <div className="relative">
        <header className="bg-white/90 backdrop-blur-md shadow-xl border-b border-white/20">
          <div className="container mx-auto px-4 py-8">
            <div className="flex items-center justify-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-2xl flex items-center justify-center shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <span className="text-white font-bold text-2xl">💳</span>
              </div>
              <div className="text-center">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-2">
                  Financer
                </h1>
                <p className="text-gray-700 text-lg font-medium">나에게 맞는 정부 지원 서비스 찾기</p>
                <div className="flex items-center justify-center space-x-2 mt-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-12">
          {loading ? (
            <div className="flex flex-col justify-center items-center min-h-[500px]">
              <div className="relative">
                <div className="w-20 h-20 border-8 border-white/30 rounded-full animate-spin"></div>
                <div className="w-20 h-20 border-8 border-purple-400 border-t-transparent rounded-full animate-spin absolute top-0"></div>
              </div>
              <div className="mt-6 text-center">
                <p className="text-white text-lg font-semibold mb-2">맞춤 서비스를 찾고 있습니다</p>
                <div className="flex justify-center space-x-1">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                </div>
              </div>
            </div>
          ) : currentView === 'form' ? (
            <UserInfoForm onSubmit={handleFormSubmit} />
          ) : (
            <ServiceResults services={services} onReset={handleReset} />
          )}
        </main>

        <footer className="bg-white/90 backdrop-blur-md border-t border-white/20">
          <div className="container mx-auto px-4 py-6">
            <div className="text-center">
              <p className="text-gray-700 font-medium">© 2025 Financer. 정부 지원 서비스 매칭 플랫폼</p>
              <p className="text-gray-500 text-sm mt-1">* 실제 신청 자격과 조건은 해당 기관에서 확인하시기 바랍니다.</p>
              <div className="flex justify-center items-center space-x-4 mt-3">
                <a href="/admin" className="text-purple-600 hover:text-purple-800 text-sm underline">
                  관리자 페이지
                </a>
                <span className="text-gray-400">•</span>
                <span className="text-sm text-gray-500">총 111개 서비스 제공</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}