import { Link, useLocation } from 'react-router';
import { Heart, Menu, X, MapPin, BookOpen, Navigation as NavigationIcon } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    if (location.pathname !== '/') {
      window.location.href = `/#${sectionId}`;
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  const quickNavItems = [
    {
      label: '急救点',
      icon: MapPin,
      action: () => window.location.href = '/hospitals',
      color: 'from-blue-500 to-blue-600',
    },
    {
      label: '应急方法',
      icon: BookOpen,
      action: () => scrollToSection('emergency-methods'),
      color: 'from-green-500 to-green-600',
    },
    {
      label: '我的位置',
      icon: NavigationIcon,
      action: () => {
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            () => {
              alert('已获取您的位置！正在跳转到医院导航...');
              window.location.href = '/hospitals';
            },
            () => {
              alert('无法获取位置，请允许位置权限');
            }
          );
        }
      },
      color: 'from-purple-500 to-purple-600',
    },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-all group-hover:scale-105">
              <Heart className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="text-xl font-bold text-gray-900">紧急医疗服务</div>
              <div className="text-xs text-gray-500">Emergency Medical Services</div>
            </div>
          </Link>

          {/* Desktop Quick Nav */}
          <nav className="hidden md:flex items-center gap-3">
            {quickNavItems.map((item) => (
              <button
                key={item.label}
                onClick={item.action}
                className={`group relative flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-white bg-gradient-to-r ${item.color} hover:shadow-lg hover:scale-105 transition-all`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
                <div className="absolute inset-0 rounded-xl bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
              </button>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 animate-in slide-in-from-top-4 duration-200">
            <div className="space-y-2">
              {quickNavItems.map((item) => (
                <button
                  key={item.label}
                  onClick={item.action}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-white bg-gradient-to-r ${item.color} hover:shadow-md transition-all`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}