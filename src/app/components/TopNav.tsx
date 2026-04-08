import { Link, useLocation } from 'react-router';
import { Home, Activity, Users, User, Settings } from 'lucide-react';
import { useState } from 'react';
import { AccessibilityPanel } from './AccessibilityPanel';

export function TopNav() {
  const location = useLocation();
  const [showAccessibility, setShowAccessibility] = useState(false);

  const navItems = [
    { path: '/', icon: Home, label: '首页' },
    { path: '/services', icon: Activity, label: '紧急服务' },
    { path: '/community', icon: Users, label: '社区' },
    { path: '/profile', icon: User, label: '我的' },
  ];

  return (
    <>
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#2c5f7f' }}>
                <Activity className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold" style={{ color: '#2c5f7f' }}>急救平台</span>
            </div>
            
            <div className="flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                      isActive 
                        ? 'font-semibold' 
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                    style={isActive ? { backgroundColor: '#e8eef3', color: '#2c5f7f' } : {}}
                  >
                    <item.icon className={`w-5 h-5 ${isActive ? 'scale-110' : ''} transition-transform`} />
                    <span className="hidden sm:inline">{item.label}</span>
                  </Link>
                );
              })}
              
              <button
                onClick={() => setShowAccessibility(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-all ml-2"
                aria-label="无障碍设置"
                title="无障碍设置"
              >
                <Settings className="w-5 h-5" />
                <span className="hidden sm:inline">无障碍</span>
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      {showAccessibility && <AccessibilityPanel onClose={() => setShowAccessibility(false)} />}
    </>
  );
}