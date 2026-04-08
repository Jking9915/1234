import { useState } from 'react';
import { User, Award, BookOpen, Clock, MapPin, Phone, Settings, ChevronRight, Edit, Share2, Heart, Bell, Shield, HelpCircle, LogOut } from 'lucide-react';

export function Profile() {
  const [user] = useState({
    name: '张三',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
    level: '急救达人',
    points: 3680,
    certifications: 2,
    studyHours: 24,
    emergencyCalls: 3,
  });

  const menuSections = [
    {
      title: '我的学习',
      items: [
        { icon: BookOpen, label: '学习记录', value: '24小时', iconColor: '#4a7c9e', iconBg: '#edf3f8' },
        { icon: Award, label: '我的证书', value: '2个', iconColor: '#8b9dc3', iconBg: '#f0f2f8' },
        { icon: Clock, label: '急救记录', value: '3次', iconColor: '#5a9b7d', iconBg: '#e8f5f0' },
      ],
    },
    {
      title: '常用功能',
      items: [
        { icon: MapPin, label: '我的位置', value: '', iconColor: '#4a7c9e', iconBg: '#edf3f8' },
        { icon: Phone, label: '紧急联系人', value: '', iconColor: '#e67e4d', iconBg: '#fdf3ed' },
        { icon: Bell, label: '消息通知', value: '', iconColor: '#8b9dc3', iconBg: '#f0f2f8' },
      ],
    },
    {
      title: '设置与帮助',
      items: [
        { icon: Settings, label: '账��设置', value: '', iconColor: '#6b7785', iconBg: '#f0f5f9' },
        { icon: Shield, label: '隐私安全', value: '', iconColor: '#6b7785', iconBg: '#f0f5f9' },
        { icon: HelpCircle, label: '帮助中心', value: '', iconColor: '#6b7785', iconBg: '#f0f5f9' },
      ],
    },
  ];

  const achievements = [
    { icon: '🏆', title: '急救新手', desc: '完成首次急救培训' },
    { icon: '⭐', title: '知识达人', desc: '学习时长达到20小时' },
    { icon: '💪', title: '实战英雄', desc: '成功实施3次急救' },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f5f7fa' }}>
      {/* Header */}
      <div className="pt-8 pb-24 px-4" style={{ background: 'linear-gradient(160deg, #2c5f7f 0%, #1e4560 100%)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative">
              <img src={user.avatar} alt={user.name} className="w-20 h-20 rounded-full border-4 border-white shadow-lg object-cover" />
              <button className="absolute bottom-0 right-0 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform">
                <Edit className="w-4 h-4 text-gray-700" />
              </button>
            </div>
            <div className="flex-1 text-white">
              <h1 className="text-2xl font-bold mb-1">{user.name}</h1>
              <p className="flex items-center gap-2 text-sm" style={{ color: 'rgba(255,255,255,0.75)' }}>
                <Award className="w-4 h-4" />
                {user.level}
              </p>
            </div>
            <button className="w-10 h-10 rounded-full flex items-center justify-center hover:opacity-90 transition-all" style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}>
              <Share2 className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Stats Card */}
      <div className="max-w-7xl mx-auto px-4 -mt-16 mb-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{user.points}</div>
              <div className="text-sm text-gray-600">积分</div>
            </div>
            <div className="border-l border-r border-gray-200">
              <div className="text-2xl font-bold text-gray-900 mb-1">{user.studyHours}h</div>
              <div className="text-sm text-gray-600">学习时长</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{user.certifications}</div>
              <div className="text-sm text-gray-600">证书</div>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="max-w-7xl mx-auto px-4 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">我的成就</h2>
        <div className="grid grid-cols-3 gap-3">
          {achievements.map((achievement, index) => (
            <div key={index} className="bg-white rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="text-3xl mb-2">{achievement.icon}</div>
              <div className="text-sm font-semibold text-gray-900 mb-1">{achievement.title}</div>
              <div className="text-xs text-gray-500">{achievement.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Menu Sections */}
      <div className="max-w-7xl mx-auto px-4 space-y-6">
        {menuSections.map((section, sectionIndex) => (
          <div key={sectionIndex}>
            <h2 className="font-semibold mb-3" style={{ color: '#2d3748' }}>{section.title}</h2>
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              {section.items.map((item, itemIndex) => (
                <button
                  key={itemIndex}
                  className={`w-full flex items-center gap-4 p-4 hover:bg-gray-50 active:bg-gray-100 transition-colors ${
                    itemIndex !== section.items.length - 1 ? 'border-b border-gray-100' : ''
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: item.iconBg }}>
                    <item.icon className="w-5 h-5" style={{ color: item.iconColor }} />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-medium text-sm" style={{ color: '#2d3748' }}>{item.label}</div>
                    {item.value && <div className="text-xs text-gray-500">{item.value}</div>}
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Logout Button */}
      <div className="max-w-7xl mx-auto px-4 mt-6 mb-6">
        <button
          className="w-full bg-white py-4 rounded-2xl font-medium shadow-sm hover:shadow-md active:scale-98 transition-all flex items-center justify-center gap-2 text-sm"
          style={{ color: '#c75b5b' }}
        >
          <LogOut className="w-4 h-4" />
          退出登录
        </button>
      </div>
    </div>
  );
}