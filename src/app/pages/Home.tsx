import { Link } from 'react-router';
import { Phone, Heart, BookOpen, MapPin, Clock, Activity, ChevronRight, AlertCircle, Timer, Send, CheckCircle, Zap, Ambulance, Users, Award } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useState, useRef, useEffect } from 'react';
import { CPRTimer } from '../components/CPRTimer';
import { SymptomChecker } from '../components/SymptomChecker';

export function Home() {
  const [showCPRTimer, setShowCPRTimer] = useState(false);
  const [showSymptomChecker, setShowSymptomChecker] = useState(false);
  const [showEmergencyDialog, setShowEmergencyDialog] = useState(false);
  const [currentLocation, setCurrentLocation] = useState('正在获取位置...');
  const [isPressingEmergency, setIsPressingEmergency] = useState(false);
  const [pressProgress, setPressProgress] = useState(0);
  const pressTimerRef = useRef<NodeJS.Timeout | null>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [feedbackData, setFeedbackData] = useState({ name: '', experience: '', suggestions: '' });

  const handleEmergencyPressStart = () => {
    setIsPressingEmergency(true);
    setPressProgress(0);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocation(`位置：${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`);
        },
        () => {
          setCurrentLocation('北京市朝阳区建国路88号（模拟位置）');
        }
      );
    } else {
      setCurrentLocation('北京市朝阳区建国路88号（模拟位置）');
    }

    let progress = 0;
    progressIntervalRef.current = setInterval(() => {
      progress += 100 / 18;
      setPressProgress(Math.min(progress, 100));
    }, 100);

    pressTimerRef.current = setTimeout(() => {
      setShowEmergencyDialog(true);
      setIsPressingEmergency(false);
      setPressProgress(0);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    }, 1800);
  };

  const handleEmergencyPressEnd = () => {
    if (pressTimerRef.current) clearTimeout(pressTimerRef.current);
    if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    setIsPressingEmergency(false);
    setPressProgress(0);
  };

  const handleCallEmergency = () => {
    window.location.href = 'tel:120';
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackSubmitted(true);
    setTimeout(() => {
      setShowFeedbackForm(false);
      setFeedbackSubmitted(false);
      setFeedbackData({ name: '', experience: '', suggestions: '' });
    }, 2000);
  };

  useEffect(() => {
    return () => {
      if (pressTimerRef.current) clearTimeout(pressTimerRef.current);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, []);

  const quickActions = [
    { id: 1, icon: Ambulance, title: '紧急服务', desc: '急救呼叫', color: '#d9634a', link: '/services' },
    { id: 2, icon: MapPin, title: '急救点', desc: '查找导航', color: '#4a7c9e', link: '/hospitals' },
    { id: 3, icon: BookOpen, title: '急救知识', desc: '学习培训', color: '#5a9b7d', link: '/knowledge' },
    { id: 4, icon: Users, title: '急救社区', desc: '经验分享', color: '#8b9dc3', link: '/community' },
  ];

  const emergencyMethods = [
    {
      id: 'heart',
      title: '心脏骤停',
      subtitle: 'CPR心肺复苏',
      icon: Heart,
      steps: '5个步骤',
      color: '#d9634a',
      image: 'https://images.unsplash.com/photo-1622115585848-1d5b6e8af4e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxDUFIlMjBmaXJzdCUyMGFpZCUyMHRyYWluaW5nfGVufDF8fHx8MTc3NTAwNTg4Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 'choking',
      title: '气道梗阻',
      subtitle: '海姆立克急救法',
      icon: Activity,
      steps: '4个步骤',
      color: '#e67e4d',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJzdCUyMGFpZCUyMGhlbHAlMjBlbWVyZ2VuY3l8ZW58MXx8fHwxNzc1MDA1OTM2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 'stroke',
      title: '中风识别',
      subtitle: 'FAST快速识别',
      icon: Zap,
      steps: '4个步骤',
      color: '#4a7c9e',
      image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWVyZ2VuY3klMjBtZWRpY2FsJTIwY2FyZXxlbnwxfHx8fDE3NzUwMDU5Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 'bleeding',
      title: '外伤出血',
      subtitle: '止血包扎处理',
      icon: Activity,
      steps: '3个步骤',
      color: '#5a9b7d',
      image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJzdCUyMGFpZCUyMGJhbmRhZ2V8ZW58MXx8fHwxNzQzMjI1NjAwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f5f7fa' }}>
      {/* Hero Section */}
      <section className="pt-8 pb-14 px-4" style={{ background: 'linear-gradient(160deg, #2c5f7f 0%, #1e4560 100%)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-white mb-7">
            <h1 className="text-3xl mb-1">紧急医疗服务</h1>
            <p className="text-sm opacity-70">24/7 守护生命 · 随时待命</p>
          </div>

          {/* Main Action Buttons */}
          <div className="flex gap-3 mb-5">
            {/* 120 Emergency Button */}
            <button
              onMouseDown={handleEmergencyPressStart}
              onMouseUp={handleEmergencyPressEnd}
              onMouseLeave={handleEmergencyPressEnd}
              onTouchStart={handleEmergencyPressStart}
              onTouchEnd={handleEmergencyPressEnd}
              className="relative flex-1 py-5 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all overflow-hidden select-none"
              style={{ backgroundColor: 'white', color: '#d9634a' }}
            >
              {/* Long press progress bar */}
              {isPressingEmergency && (
                <div
                  className="absolute bottom-0 left-0 h-1.5 rounded-bl-2xl transition-all"
                  style={{ width: `${pressProgress}%`, backgroundColor: '#d9634a', transitionDuration: '50ms' }}
                />
              )}
              {/* Pulse ring when pressing */}
              {isPressingEmergency && (
                <div className="absolute inset-0 rounded-2xl border-2 animate-ping opacity-40" style={{ borderColor: '#d9634a' }} />
              )}
              <Phone className="w-6 h-6 mx-auto mb-1" />
              <div className="text-sm">{isPressingEmergency ? `长按中 ${Math.round(pressProgress)}%` : '紧急呼叫'}</div>
              <div className="text-2xl font-bold">120</div>
              <div className="text-xs opacity-60 mt-0.5">长按 1.8 秒拨打</div>
            </button>

            {/* Symptom checker */}
            <button
              onClick={() => setShowSymptomChecker(true)}
              className="flex-1 py-5 rounded-2xl font-medium border-2 shadow-md hover:shadow-lg active:scale-98 transition-all select-none"
              style={{
                backgroundColor: 'rgba(255,255,255,0.12)',
                borderColor: 'rgba(255,255,255,0.25)',
                color: 'white',
              }}
            >
              <AlertCircle className="w-6 h-6 mx-auto mb-1" />
              <div className="text-sm">症状自查</div>
              <div className="text-xs opacity-70">智能评估</div>
            </button>
          </div>

          {/* Find Hospital quick link */}
          <Link
            to="/hospitals"
            className="group block bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-md hover:shadow-lg active:scale-98 transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#4a7c9e' }}>
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-sm" style={{ color: '#2d3748' }}>查找最近急救点</div>
                  <div className="text-xs text-gray-500">地图导航 · 一键呼叫</div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-5 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-4 gap-3">
            {quickActions.map((action) => (
              <Link
                key={action.id}
                to={action.link}
                className="group flex flex-col items-center"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-2 shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all duration-200"
                  style={{ backgroundColor: action.color }}
                >
                  <action.icon className="w-7 h-7 text-white" />
                </div>
                <div className="text-xs font-medium text-center leading-tight" style={{ color: '#2d3748' }}>{action.title}</div>
                <div className="text-xs text-gray-500 text-center">{action.desc}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Methods */}
      <section className="py-5 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold" style={{ color: '#2d3748' }}>常见应急处理</h2>
            <Link
              to="/knowledge"
              className="text-sm font-medium flex items-center gap-1 hover:underline transition-colors"
              style={{ color: '#4a7c9e' }}
            >
              查看全部
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {emergencyMethods.map((method) => (
              <Link
                key={method.id}
                to={`/emergency/${method.id}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md active:scale-98 transition-all duration-200"
              >
                <div className="relative h-32 overflow-hidden">
                  <ImageWithFallback
                    src={method.image}
                    alt={method.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
                  <div className="absolute bottom-2 left-2">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-md" style={{ backgroundColor: method.color }}>
                      <method.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
                <div className="p-3">
                  <h3 className="font-medium text-sm mb-0.5 transition-colors" style={{ color: '#2d3748' }}>
                    {method.title}
                  </h3>
                  <p className="text-xs text-gray-500 mb-2">{method.subtitle}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">{method.steps}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-gray-400 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Utility Tools */}
      <section className="py-5 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-semibold mb-4" style={{ color: '#2d3748' }}>实用工具</h2>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setShowCPRTimer(true)}
              className="group bg-white rounded-2xl p-4 border-2 hover:shadow-md active:scale-98 transition-all text-left"
              style={{ borderColor: 'rgba(44,95,127,0.08)' }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(44,95,127,0.25)')}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(44,95,127,0.08)')}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 group-hover:scale-105 transition-transform" style={{ backgroundColor: '#e8eef3' }}>
                <Timer className="w-6 h-6" style={{ color: '#d9634a' }} />
              </div>
              <div className="font-medium text-sm mb-0.5" style={{ color: '#2d3748' }}>CPR 计时器</div>
              <p className="text-xs text-gray-500">心肺复苏节奏指导</p>
            </button>

            <Link
              to="/knowledge"
              className="group bg-white rounded-2xl p-4 border-2 hover:shadow-md active:scale-98 transition-all"
              style={{ borderColor: 'rgba(44,95,127,0.08)' }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(44,95,127,0.25)')}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(44,95,127,0.08)')}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 group-hover:scale-105 transition-transform" style={{ backgroundColor: '#e8eef3' }}>
                <BookOpen className="w-6 h-6" style={{ color: '#5a9b7d' }} />
              </div>
              <div className="font-medium text-sm mb-0.5" style={{ color: '#2d3748' }}>急救知识库</div>
              <p className="text-xs text-gray-500">学习培训</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-5 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-4 gap-3 text-center">
            {[
              { icon: Clock, value: '<10分', label: '响应时间', color: '#d9634a', bg: '#fdf1ee' },
              { icon: Users, value: '500+', label: '医护人员', color: '#4a7c9e', bg: '#edf3f8' },
              { icon: Activity, value: '50万+', label: '服务人次', color: '#5a9b7d', bg: '#e8f5f0' },
              { icon: Award, value: '24/7', label: '全天服务', color: '#8b9dc3', bg: '#f0f2f8' },
            ].map(({ icon: Icon, value, label, color, bg }) => (
              <div key={label}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2" style={{ backgroundColor: bg }}>
                  <Icon className="w-6 h-6" style={{ color }} />
                </div>
                <div className="font-semibold text-sm" style={{ color: '#2d3748' }}>{value}</div>
                <div className="text-xs text-gray-500">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feedback Section */}
      <section className="py-5 px-4 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-2xl p-5 text-white shadow-md" style={{ background: 'linear-gradient(135deg, #2c5f7f 0%, #1e4560 100%)' }}>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}>
                <Send className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="font-medium mb-0.5">提交使用反馈</div>
                <p className="text-xs opacity-70">帮助我们持续改进服务</p>
              </div>
            </div>
            <button
              onClick={() => setShowFeedbackForm(true)}
              className="w-full bg-white py-3 rounded-xl font-medium text-sm hover:bg-gray-50 active:scale-98 transition-all flex items-center justify-center gap-2"
              style={{ color: '#2c5f7f' }}
            >
              立即反馈
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* CPR Timer Modal */}
      {showCPRTimer && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowCPRTimer(false)}>
          <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-semibold" style={{ color: '#2d3748' }}>CPR 计时器</h2>
                <button
                  onClick={() => setShowCPRTimer(false)}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-500 hover:bg-gray-100 active:scale-95 transition-all"
                >
                  ✕
                </button>
              </div>
              <CPRTimer />
            </div>
          </div>
        </div>
      )}

      {/* Symptom Checker Modal */}
      {showSymptomChecker && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowSymptomChecker(false)}>
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-semibold" style={{ color: '#2d3748' }}>症状自查</h2>
                <button
                  onClick={() => setShowSymptomChecker(false)}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-500 hover:bg-gray-100 active:scale-95 transition-all"
                >
                  ✕
                </button>
              </div>
              <SymptomChecker />
            </div>
          </div>
        </div>
      )}

      {/* Emergency Dialog */}
      {showEmergencyDialog && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowEmergencyDialog(false)}>
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-xl font-semibold" style={{ color: '#d9634a' }}>紧急呼叫</h2>
                  <p className="text-xs text-gray-500 mt-0.5">已准备好连接急救服务</p>
                </div>
                <button
                  onClick={() => setShowEmergencyDialog(false)}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-500 hover:bg-gray-100 active:scale-95 transition-all"
                >
                  ✕
                </button>
              </div>

              <div className="mb-5 p-4 rounded-xl border" style={{ backgroundColor: '#f0f5f9', borderColor: 'rgba(44,95,127,0.12)' }}>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 flex-shrink-0" style={{ color: '#5a9b7d' }} />
                  <div>
                    <p className="text-xs text-gray-500 mb-0.5">您的当前位置</p>
                    <p className="text-sm font-medium" style={{ color: '#2d3748' }}>{currentLocation}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={handleCallEmergency}
                  className="group w-full text-white py-4 rounded-xl font-semibold shadow-md hover:opacity-90 active:scale-98 transition-all flex items-center justify-center gap-2"
                  style={{ backgroundColor: '#d9634a' }}
                >
                  <Phone className="w-5 h-5" />
                  立即拨打 120
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <Link
                  to="/hospitals"
                  onClick={() => setShowEmergencyDialog(false)}
                  className="group block w-full text-white text-center py-4 rounded-xl font-medium shadow-sm hover:opacity-90 active:scale-98 transition-all"
                  style={{ backgroundColor: '#2c5f7f' }}
                >
                  <div className="flex items-center justify-center gap-2">
                    <MapPin className="w-4 h-4" />
                    查看附近医院
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </div>

              <p className="mt-4 text-xs text-gray-400 text-center">
                您的位置信息将自动发送给急救中心
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Feedback Form Modal */}
      {showFeedbackForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowFeedbackForm(false)}>
          <div className="bg-white rounded-3xl max-w-md w-full max-h-[90vh] overflow-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-semibold" style={{ color: '#2d3748' }}>提交反馈</h2>
                <button
                  onClick={() => setShowFeedbackForm(false)}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-500 hover:bg-gray-100 active:scale-95 transition-all"
                >
                  ✕
                </button>
              </div>

              {feedbackSubmitted ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: '#e8f5f0' }}>
                    <CheckCircle className="w-9 h-9" style={{ color: '#5a9b7d' }} />
                  </div>
                  <h3 className="font-semibold mb-1" style={{ color: '#2d3748' }}>提交成功！</h3>
                  <p className="text-sm text-gray-500">感谢您的宝贵反馈</p>
                </div>
              ) : (
                <form onSubmit={handleFeedbackSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: '#4a5568' }}>
                      姓名
                    </label>
                    <input
                      className="w-full px-4 py-3 border-2 rounded-xl outline-none transition-colors text-sm"
                      type="text"
                      placeholder="请输入您的姓名"
                      value={feedbackData.name}
                      onChange={(e) => setFeedbackData({ ...feedbackData, name: e.target.value })}
                      required
                      style={{ borderColor: '#e5e7eb', backgroundColor: '#fafbfc' }}
                      onFocus={(e) => (e.target.style.borderColor = '#4a7c9e')}
                      onBlur={(e) => (e.target.style.borderColor = '#e5e7eb')}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: '#4a5568' }}>
                      使用体验
                    </label>
                    <textarea
                      className="w-full px-4 py-3 border-2 rounded-xl outline-none transition-colors resize-none text-sm"
                      rows={3}
                      placeholder="分享您的使用体验..."
                      value={feedbackData.experience}
                      onChange={(e) => setFeedbackData({ ...feedbackData, experience: e.target.value })}
                      required
                      style={{ borderColor: '#e5e7eb', backgroundColor: '#fafbfc' }}
                      onFocus={(e) => (e.target.style.borderColor = '#4a7c9e')}
                      onBlur={(e) => (e.target.style.borderColor = '#e5e7eb')}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: '#4a5568' }}>
                      改进建议
                    </label>
                    <textarea
                      className="w-full px-4 py-3 border-2 rounded-xl outline-none transition-colors resize-none text-sm"
                      rows={3}
                      placeholder="您的建议对我们很重要..."
                      value={feedbackData.suggestions}
                      onChange={(e) => setFeedbackData({ ...feedbackData, suggestions: e.target.value })}
                      style={{ borderColor: '#e5e7eb', backgroundColor: '#fafbfc' }}
                      onFocus={(e) => (e.target.style.borderColor = '#4a7c9e')}
                      onBlur={(e) => (e.target.style.borderColor = '#e5e7eb')}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full text-white py-4 rounded-xl font-medium shadow-sm hover:opacity-90 active:scale-98 transition-all flex items-center justify-center gap-2"
                    style={{ backgroundColor: '#2c5f7f' }}
                  >
                    <Send className="w-4 h-4" />
                    提交反馈
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
