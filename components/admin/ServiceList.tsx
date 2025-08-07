'use client';

import { Service } from '@/types';

interface ServiceListProps {
  services: Service[];
  onEdit: (service: Service) => void;
  onDelete: (id: string) => void;
  onNew: () => void;
}

export default function ServiceList({ services, onEdit, onDelete, onNew }: ServiceListProps) {
  return (
    <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-white/20">
      <div className="p-6 border-b border-gray-200/50">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm">📋</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">
                서비스 목록
              </h2>
              <p className="text-sm text-gray-500">총 {services.length}개의 서비스가 등록되어 있습니다</p>
            </div>
          </div>
          <button
            onClick={onNew}
            className="group flex items-center space-x-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-xl hover:from-green-600 hover:to-emerald-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            <span className="text-lg">+</span>
            <span className="font-medium">새 서비스 추가</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                서비스명
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                카테고리
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                담당부서
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                마감일
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                상태
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                관리
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200/50">
            {services.map((service, index) => (
              <tr key={service._id} className={`hover:bg-blue-50/50 transition-colors duration-150 ${
                index % 2 === 0 ? 'bg-white/50' : 'bg-gray-50/30'
              }`}>
                <td className="px-6 py-5">
                  <div>
                    <div className="text-sm font-semibold text-gray-900 mb-1">{service.name}</div>
                    <div className="text-xs text-gray-600 line-clamp-2">{service.description}</div>
                  </div>
                </td>
                <td className="px-6 py-5 whitespace-nowrap">
                  <span className="px-3 py-1 inline-flex text-xs leading-5 font-medium rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-sm">
                    {service.category}
                  </span>
                </td>
                <td className="px-6 py-5 whitespace-nowrap text-sm text-gray-600 font-medium">
                  {service.department}
                </td>
                <td className="px-6 py-5 whitespace-nowrap text-sm text-gray-600">
                  {service.applicationDeadline || '상시'}
                </td>
                <td className="px-6 py-5 whitespace-nowrap">
                  <span className={`px-3 py-1 inline-flex text-xs leading-5 font-medium rounded-full shadow-sm ${
                    service.isActive 
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white' 
                      : 'bg-gradient-to-r from-red-500 to-rose-500 text-white'
                  }`}>
                    {service.isActive ? '✓ 활성' : '✗ 비활성'}
                  </span>
                </td>
                <td className="px-6 py-5 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => onEdit(service as any)}
                      className="bg-blue-100 text-blue-700 hover:bg-blue-200 px-3 py-1.5 rounded-lg transition-colors duration-150 text-xs font-medium"
                    >
                      ✏️ 수정
                    </button>
                    <button
                      onClick={() => service._id && onDelete(service._id)}
                      className="bg-red-100 text-red-700 hover:bg-red-200 px-3 py-1.5 rounded-lg transition-colors duration-150 text-xs font-medium"
                    >
                      🗑️ 삭제
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}