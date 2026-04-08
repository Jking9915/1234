import { useState, useEffect } from 'react';
import { Type, Volume2, Eye, X, Plus, Minus } from 'lucide-react';

interface AccessibilityPanelProps {
  onClose: () => void;
}

export function AccessibilityPanel({ onClose }: AccessibilityPanelProps) {
  const [fontSize, setFontSize] = useState(() => {
    return parseInt(localStorage.getItem('fontSize') || '100');
  });
  
  const [highContrast, setHighContrast] = useState(() => {
    return localStorage.getItem('highContrast') === 'true';
  });

  const [voiceEnabled, setVoiceEnabled] = useState(() => {
    return localStorage.getItem('voiceEnabled') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('fontSize', fontSize.toString());
    document.documentElement.style.fontSize = `${fontSize}%`;
  }, [fontSize]);

  useEffect(() => {
    localStorage.setItem('highContrast', highContrast.toString());
    if (highContrast) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
  }, [highContrast]);

  useEffect(() => {
    localStorage.setItem('voiceEnabled', voiceEnabled.toString());
  }, [voiceEnabled]);

  const increaseFontSize = () => {
    setFontSize(prev => Math.min(prev + 10, 150));
  };

  const decreaseFontSize = () => {
    setFontSize(prev => Math.max(prev - 10, 80));
  };

  const resetFontSize = () => {
    setFontSize(100);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl">
        <div className="p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">无障碍设置</h2>
            <button
              onClick={onClose}
              className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-xl flex items-center justify-center transition-colors"
              aria-label="关闭"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 字体大小 */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <Type className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">字体大小</h3>
                <p className="text-sm text-gray-600">当前大小：{fontSize}%</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={decreaseFontSize}
                className="w-12 h-12 bg-gray-200 hover:bg-gray-300 rounded-xl flex items-center justify-center transition-colors"
                aria-label="减小字体"
                disabled={fontSize <= 80}
              >
                <Minus className="w-5 h-5" />
              </button>
              <div className="flex-1 bg-gray-200 h-2 rounded-full">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all"
                  style={{ width: `${((fontSize - 80) / 70) * 100}%` }}
                ></div>
              </div>
              <button
                onClick={increaseFontSize}
                className="w-12 h-12 bg-gray-200 hover:bg-gray-300 rounded-xl flex items-center justify-center transition-colors"
                aria-label="增大字体"
                disabled={fontSize >= 150}
              >
                <Plus className="w-5 h-5" />
              </button>
              <button
                onClick={resetFontSize}
                className="px-4 py-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-xl font-semibold transition-colors text-sm"
              >
                重置
              </button>
            </div>
          </div>

          {/* 高对比度 */}
          <div className="mb-6">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Eye className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">高对比度模式</h3>
                  <p className="text-sm text-gray-600">提高文字和背景对比度</p>
                </div>
              </div>
              <button
                onClick={() => setHighContrast(!highContrast)}
                className={`w-14 h-8 rounded-full transition-colors relative ${
                  highContrast ? 'bg-purple-600' : 'bg-gray-300'
                }`}
                aria-label={highContrast ? '关闭高对比度' : '开启高对比度'}
              >
                <div
                  className={`w-6 h-6 bg-white rounded-full absolute top-1 transition-all ${
                    highContrast ? 'left-7' : 'left-1'
                  }`}
                ></div>
              </button>
            </div>
          </div>

          {/* 语音提示 */}
          <div className="mb-6">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                  <Volume2 className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">语音提示</h3>
                  <p className="text-sm text-gray-600">重要操作语音播报</p>
                </div>
              </div>
              <button
                onClick={() => setVoiceEnabled(!voiceEnabled)}
                className={`w-14 h-8 rounded-full transition-colors relative ${
                  voiceEnabled ? 'bg-green-600' : 'bg-gray-300'
                }`}
                aria-label={voiceEnabled ? '关闭语音提示' : '开启语音提示'}
              >
                <div
                  className={`w-6 h-6 bg-white rounded-full absolute top-1 transition-all ${
                    voiceEnabled ? 'left-7' : 'left-1'
                  }`}
                ></div>
              </button>
            </div>
          </div>

          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
            <p className="text-blue-800 text-sm text-center">
              💡 设置将自动保存，下次访问时生效
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
