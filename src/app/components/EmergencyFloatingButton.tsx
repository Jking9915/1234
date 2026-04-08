import { useState } from 'react';
import { Phone, X, MapPin, BookOpen, AlertCircle } from 'lucide-react';
import { Link } from 'react-router';

export function EmergencyFloatingButton() {
  const [isOpen, setIsOpen] = useState(false);

  const quickActions = [
    { icon: Phone, label: '拨打120', action: 'tel:120', color: 'bg-red-600 hover:bg-red-700' },
    { icon: MapPin, label: '医院导航', to: '/hospitals', color: 'bg-blue-600 hover:bg-blue-700' },
    { icon: BookOpen, label: '急救指南', to: '/knowledge', color: 'bg-green-600 hover:bg-green-700' },
    { icon: AlertCircle, label: '症状检查', to: '/symptom-checker', color: 'bg-purple-600 hover:bg-purple-700' },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Quick Actions Menu */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-300">
          {quickActions.map((item, index) => (
            <div
              key={item.label}
              className="flex items-center gap-3 animate-in slide-in-from-right duration-300"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <span className="bg-white px-3 py-2 rounded-lg shadow-lg text-sm font-medium whitespace-nowrap">
                {item.label}
              </span>
              {item.action ? (
                <a
                  href={item.action}
                  className={`w-12 h-12 ${item.color} rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110`}
                >
                  <item.icon className="w-6 h-6 text-white" />
                </a>
              ) : (
                <Link
                  to={item.to!}
                  onClick={() => setIsOpen(false)}
                  className={`w-12 h-12 ${item.color} rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110`}
                >
                  <item.icon className="w-6 h-6 text-white" />
                </Link>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Main Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all ${
          isOpen ? 'bg-gray-900 rotate-90' : 'bg-gradient-to-r from-red-600 to-red-700 hover:scale-110'
        }`}
      >
        {isOpen ? (
          <X className="w-8 h-8 text-white" />
        ) : (
          <div className="relative">
            <Phone className="w-8 h-8 text-white" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          </div>
        )}
      </button>
    </div>
  );
}