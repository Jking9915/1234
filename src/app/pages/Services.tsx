import { useState, useRef, useEffect } from 'react';
import { Phone, MapPin, Timer, CheckSquare, AlertCircle, Users, ChevronRight, Check, Plus, Trash2, User } from 'lucide-react';
import { CPRTimer } from '../components/CPRTimer';
import { SymptomChecker } from '../components/SymptomChecker';
import { DisclaimerModal } from '../components/DisclaimerModal';
import { Link } from 'react-router';

interface EmergencyContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
}

interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
}

export function Services() {
  const [showEmergencyDialog, setShowEmergencyDialog] = useState(false);
  const [currentLocation, setCurrentLocation] = useState('正在获取位置...');
  const [isPressingEmergency, setIsPressingEmergency] = useState(false);
  const [pressProgress, setPressProgress] = useState(0);
  const pressTimerRef = useRef<NodeJS.Timeout | null>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);
  
  const [showCPRTimer, setShowCPRTimer] = useState(false);
  const [showSymptomChecker, setShowSymptomChecker] = useState(false);
  const [showChecklist, setShowChecklist] = useState(false);
  const [showContacts, setShowContacts] = useState(false);
  const [showAddContact, setShowAddContact] = useState(false);
  
  // ��责声明
  const [showSymptomDisclaimer, setShowSymptomDisclaimer] = useState(false);
  const [hasAcceptedSymptom, setHasAcceptedSymptom] = useState(false);

  // 急救检查清单
  const [checklist, setChecklist] = useState<ChecklistItem[]>([
    { id: '1', text: '确认现场安全', completed: false },
    { id: '2', text: '检查患者意识', completed: false },
    { id: '3', text: '呼叫120急救', completed: false },
    { id: '4', text: '检查呼吸脉搏', completed: false },
    { id: '5', text: '开始心肺复苏（如需要）', completed: false },
    { id: '6', text: '使用AED（如有）', completed: false },
    { id: '7', text: '保持患者体温', completed: false },
    { id: '8', text: '等待急救人员', completed: false },
  ]);

  // 紧急联系人
  const [contacts, setContacts] = useState<EmergencyContact[]>([
    { id: '1', name: '张三', relationship: '配偶', phone: '138****1234' },
    { id: '2', name: '李四', relationship: '父母', phone: '139****5678' },
  ]);

  const [newContact, setNewContact] = useState({ name: '', relationship: '', phone: '' });

  // 长按120急救按钮
  const handleEmergencyPressStart = () => {
    setIsPressingEmergency(true);
    setPressProgress(0);
    
    // 获取位置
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
    
    // 进度条动画
    let progress = 0;
    progressIntervalRef.current = setInterval(() => {
      progress += 100 / 18;
      setPressProgress(Math.min(progress, 100));
    }, 100);
    
    // 1.8秒后弹出急救画面
    pressTimerRef.current = setTimeout(() => {
      setShowEmergencyDialog(true);
      setIsPressingEmergency(false);
      setPressProgress(0);
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    }, 1800);
  };

  const handleEmergencyPressEnd = () => {
    if (pressTimerRef.current) {
      clearTimeout(pressTimerRef.current);
    }
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
    }
    setIsPressingEmergency(false);
    setPressProgress(0);
  };

  const handleCallEmergency = () => {
    window.location.href = 'tel:120';
  };

  const toggleChecklistItem = (id: string) => {
    setChecklist(checklist.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const resetChecklist = () => {
    setChecklist(checklist.map(item => ({ ...item, completed: false })));
  };

  const addContact = () => {
    if (newContact.name && newContact.phone) {
      setContacts([...contacts, { 
        id: Date.now().toString(), 
        ...newContact 
      }]);
      setNewContact({ name: '', relationship: '', phone: '' });
      setShowAddContact(false);
    }
  };

  const deleteContact = (id: string) => {
    setContacts(contacts.filter(c => c.id !== id));
  };

  const callContact = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  const handleOpenSymptomChecker = () => {
    if (!hasAcceptedSymptom) {
      setShowSymptomDisclaimer(true);
    } else {
      setShowSymptomChecker(true);
    }
  };

  const handleAcceptSymptomDisclaimer = () => {
    setHasAcceptedSymptom(true);
    setShowSymptomDisclaimer(false);
    setShowSymptomChecker(true);
  };

  useEffect(() => {
    return () => {
      if (pressTimerRef.current) clearTimeout(pressTimerRef.current);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, []);

  const completedCount = checklist.filter(item => item.completed).length;
  const completionRate = Math.round((completedCount / checklist.length) * 100);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f5f7fa' }}>
      {/* Header */}
      <div className="pt-8 pb-12 px-4" style={{ background: 'linear-gradient(160deg, #2c5f7f 0%, #1e4560 100%)' }}>
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-white mb-1">紧急服务</h1>
          <p className="text-white/70 text-sm">快速响应 · 专业可靠 · 守护生命</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-6 pb-8">
        {/* 紧急呼叫卡片 */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
          <h2 className="font-semibold mb-4" style={{ color: '#2d3748' }}>紧急呼叫</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <button
              onMouseDown={handleEmergencyPressStart}
              onMouseUp={handleEmergencyPressEnd}
              onMouseLeave={handleEmergencyPressEnd}
              onTouchStart={handleEmergencyPressStart}
              onTouchEnd={handleEmergencyPressEnd}
              className="relative group text-white p-8 rounded-2xl transition-all shadow-md hover:shadow-lg overflow-hidden select-none active:scale-98"
              style={{ backgroundColor: '#d9634a' }}
            >
              {isPressingEmergency && (
                <div
                  className="absolute bottom-0 left-0 h-2 bg-white/50 rounded-bl-2xl transition-all"
                  style={{ width: `${pressProgress}%`, transitionDuration: '50ms' }}
                />
              )}
              {isPressingEmergency && (
                <div className="absolute inset-0 rounded-2xl border-2 border-white/40 animate-ping opacity-30" />
              )}
              <Phone className="w-12 h-12 mb-4 mx-auto group-hover:scale-110 transition-transform" />
              <div className="text-2xl font-bold mb-2">120 急救</div>
              <div className="text-white/90 text-sm">长按 1.8 秒拨打</div>
              <div className="text-sm text-white/70 mt-2">
                {isPressingEmergency ? `长按中 ${Math.round(pressProgress)}%...` : '医疗紧急情况'}
              </div>
            </button>

            <Link
              to="/hospitals"
              className="group text-white p-8 rounded-2xl transition-all shadow-md hover:shadow-lg active:scale-98"
              style={{ backgroundColor: '#4a7c9e' }}
            >
              <MapPin className="w-12 h-12 mb-4 mx-auto group-hover:scale-110 transition-transform" />
              <div className="text-2xl font-bold mb-2">查找医院</div>
              <div className="text-white/90">最近急救点导航</div>
              <div className="flex items-center justify-center gap-2 text-sm text-white/80 mt-2">
                地图定位
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
        </div>

        {/* 急救工具 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <button
            onClick={() => setShowCPRTimer(true)}
            className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all border border-gray-200"
          >
            <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform" style={{ backgroundColor: '#e8eef3' }}>
              <Timer className="w-7 h-7" style={{ color: '#2c5f7f' }} />
            </div>
            <h3 className="font-bold mb-2" style={{ color: '#2d3748' }}>CPR 计时器</h3>
            <p className="text-sm text-gray-600">心肺复苏节奏指导</p>
          </button>

          <button
            onClick={handleOpenSymptomChecker}
            className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all border border-gray-200"
          >
            <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform" style={{ backgroundColor: '#e8eef3' }}>
              <AlertCircle className="w-7 h-7" style={{ color: '#5b8db8' }} />
            </div>
            <h3 className="font-bold mb-2" style={{ color: '#2d3748' }}>症状检查器</h3>
            <p className="text-sm text-gray-600">智能症状分析</p>
          </button>

          <button
            onClick={() => setShowChecklist(true)}
            className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all border border-gray-200"
          >
            <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform" style={{ backgroundColor: '#e8eef3' }}>
              <CheckSquare className="w-7 h-7" style={{ color: '#5a9b7d' }} />
            </div>
            <h3 className="font-bold mb-2" style={{ color: '#2d3748' }}>急救清单</h3>
            <p className="text-sm text-gray-600">步骤指导检查</p>
          </button>

          <button
            onClick={() => setShowContacts(true)}
            className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all border border-gray-200"
          >
            <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform" style={{ backgroundColor: '#e8eef3' }}>
              <Users className="w-7 h-7" style={{ color: '#8b9dc3' }} />
            </div>
            <h3 className="font-bold mb-2" style={{ color: '#2d3748' }}>紧急联系人</h3>
            <p className="text-sm text-gray-600">管理联系人</p>
          </button>
        </div>

        {/* 快速操作提示 */}
        <div className="bg-white rounded-2xl p-6 border-2 shadow-sm" style={{ borderColor: '#f3a076' }}>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#e67e4d' }}>
              <AlertCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold mb-2" style={{ color: '#2d3748' }}>急救操作提示</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="font-bold flex-shrink-0" style={{ color: '#e67e4d' }}>1.</span>
                  <span>遇到紧急情况，首先确保现场安全</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold flex-shrink-0" style={{ color: '#e67e4d' }}>2.</span>
                  <span>立即拨打120，清楚说明位置和情况</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold flex-shrink-0" style={{ color: '#e67e4d' }}>3.</span>
                  <span>使用急救清单，按步骤进行处理</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold flex-shrink-0" style={{ color: '#e67e4d' }}>4.</span>
                  <span>保持冷静，等待专业急救人员到达</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* CPR Timer Modal */}
      {showCPRTimer && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold" style={{ color: '#2d3748' }}>CPR 计时器</h2>
                <button
                  onClick={() => setShowCPRTimer(false)}
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors"
                  style={{ backgroundColor: '#f5f7fa' }}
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
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-auto shadow-2xl">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold" style={{ color: '#2d3748' }}>症状检查器</h2>
                <button
                  onClick={() => setShowSymptomChecker(false)}
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors"
                  style={{ backgroundColor: '#f5f7fa' }}
                >
                  ✕
                </button>
              </div>
              <SymptomChecker />
            </div>
          </div>
        </div>
      )}

      {/* Symptom Disclaimer Modal */}
      {showSymptomDisclaimer && (
        <DisclaimerModal
          type="symptom"
          onClose={() => setShowSymptomDisclaimer(false)}
          onAccept={handleAcceptSymptomDisclaimer}
        />
      )}

      {/* Checklist Modal */}
      {showChecklist && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-auto shadow-2xl">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold" style={{ color: '#2d3748' }}>急救检查清单</h2>
                  <p className="text-gray-600 mt-1">完成度：{completionRate}%</p>
                </div>
                <button
                  onClick={() => setShowChecklist(false)}
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors"
                  style={{ backgroundColor: '#f5f7fa' }}
                >
                  ✕
                </button>
              </div>

              {/* Progress Bar */}
              <div className="mb-6">
                <div className="w-full rounded-full h-3" style={{ backgroundColor: '#e8eef3' }}>
                  <div 
                    className="h-3 rounded-full transition-all duration-300"
                    style={{ width: `${completionRate}%`, backgroundColor: '#5a9b7d' }}
                  ></div>
                </div>
              </div>

              {/* Checklist Items */}
              <div className="space-y-3 mb-6">
                {checklist.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => toggleChecklistItem(item.id)}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                      item.completed ? '' : 'hover:border-gray-300'
                    }`}
                    style={item.completed ? { backgroundColor: '#e8f5f0', borderColor: '#5a9b7d' } : { backgroundColor: '#fff', borderColor: '#e5e7eb' }}
                  >
                    <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center flex-shrink-0`}
                      style={item.completed ? { backgroundColor: '#5a9b7d', borderColor: '#5a9b7d' } : { borderColor: '#cbd5e0' }}
                    >
                      {item.completed && <Check className="w-4 h-4 text-white" />}
                    </div>
                    <span className={`flex-1 text-left font-medium ${item.completed ? 'line-through' : ''}`}
                      style={{ color: item.completed ? '#6b7785' : '#2d3748' }}
                    >
                      {item.text}
                    </span>
                  </button>
                ))}
              </div>

              <button
                onClick={resetChecklist}
                className="w-full py-3 rounded-xl font-semibold transition-colors"
                style={{ backgroundColor: '#f5f7fa', color: '#2d3748' }}
              >
                重置清单
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Emergency Contacts Modal */}
      {showContacts && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-auto shadow-2xl">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold" style={{ color: '#2d3748' }}>紧急联系人</h2>
                <button
                  onClick={() => setShowContacts(false)}
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors"
                  style={{ backgroundColor: '#f5f7fa' }}
                >
                  ✕
                </button>
              </div>

              {/* Contacts List */}
              <div className="space-y-3 mb-6">
                {contacts.map((contact) => (
                  <div key={contact.id} className="rounded-xl p-4 flex items-center gap-4" style={{ backgroundColor: '#f5f7fa' }}>
                    <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#8b9dc3' }}>
                      <User className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold" style={{ color: '#2d3748' }}>{contact.name}</h3>
                      <p className="text-sm text-gray-600">{contact.relationship}</p>
                      <p className="text-sm text-gray-500">{contact.phone}</p>
                    </div>
                    <button
                      onClick={() => callContact(contact.phone)}
                      className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors"
                      style={{ backgroundColor: '#5a9b7d' }}
                    >
                      <Phone className="w-5 h-5 text-white" />
                    </button>
                    <button
                      onClick={() => deleteContact(contact.id)}
                      className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors"
                      style={{ backgroundColor: '#c75b5b' }}
                    >
                      <Trash2 className="w-5 h-5 text-white" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add Contact Form */}
              {showAddContact ? (
                <div className="rounded-xl p-6 border-2" style={{ backgroundColor: '#e8f5f0', borderColor: '#5a9b7d' }}>
                  <h3 className="font-bold mb-4" style={{ color: '#2d3748' }}>添加联系人</h3>
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="姓名"
                      className="w-full px-4 py-3 border-2 rounded-xl focus:outline-none"
                      style={{ borderColor: '#e5e7eb', backgroundColor: '#fff' }}
                      value={newContact.name}
                      onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                    />
                    <input
                      type="text"
                      placeholder="关系（如：配偶、父母）"
                      className="w-full px-4 py-3 border-2 rounded-xl focus:outline-none"
                      style={{ borderColor: '#e5e7eb', backgroundColor: '#fff' }}
                      value={newContact.relationship}
                      onChange={(e) => setNewContact({ ...newContact, relationship: e.target.value })}
                    />
                    <input
                      type="tel"
                      placeholder="电话号码"
                      className="w-full px-4 py-3 border-2 rounded-xl focus:outline-none"
                      style={{ borderColor: '#e5e7eb', backgroundColor: '#fff' }}
                      value={newContact.phone}
                      onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
                    />
                    <div className="flex gap-3">
                      <button
                        onClick={addContact}
                        className="flex-1 text-white py-3 rounded-xl font-semibold transition-colors"
                        style={{ backgroundColor: '#5a9b7d' }}
                      >
                        确认添加
                      </button>
                      <button
                        onClick={() => {
                          setShowAddContact(false);
                          setNewContact({ name: '', relationship: '', phone: '' });
                        }}
                        className="flex-1 py-3 rounded-xl font-semibold transition-colors"
                        style={{ backgroundColor: '#e8eef3', color: '#2d3748' }}
                      >
                        取消
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowAddContact(true)}
                  className="w-full text-white py-4 rounded-xl font-semibold transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2"
                  style={{ backgroundColor: '#4a7c9e' }}
                >
                  <Plus className="w-5 h-5" />
                  添加紧急联系人
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Emergency Dialog */}
      {showEmergencyDialog && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-auto shadow-2xl">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold" style={{ color: '#d9634a' }}>紧急呼叫</h2>
                <button
                  onClick={() => setShowEmergencyDialog(false)}
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors"
                  style={{ backgroundColor: '#f5f7fa' }}
                >
                  ✕
                </button>
              </div>

              <div className="mb-6 p-5 rounded-xl border" style={{ backgroundColor: '#e8f5f0', borderColor: '#5a9b7d' }}>
                <div className="flex items-center gap-3">
                  <MapPin className="w-6 h-6 flex-shrink-0" style={{ color: '#5a9b7d' }} />
                  <div>
                    <p className="text-sm text-gray-600 mb-1">您的当前位置</p>
                    <p className="font-semibold" style={{ color: '#2d3748' }}>{currentLocation}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <button
                  onClick={handleCallEmergency}
                  className="group w-full text-white py-5 rounded-xl transition-all font-bold text-lg shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                  style={{ backgroundColor: '#d9634a' }}
                >
                  <Phone className="w-6 h-6" />
                  立即拨打 120
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <Link
                  to="/hospitals"
                  onClick={() => setShowEmergencyDialog(false)}
                  className="group block w-full text-white text-center py-5 rounded-xl transition-all font-semibold text-lg shadow-md hover:shadow-lg"
                  style={{ backgroundColor: '#4a7c9e' }}
                >
                  <div className="flex items-center justify-center gap-2">
                    <MapPin className="w-5 h-5" />
                    查看附近医院
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </div>

              <p className="mt-6 text-sm text-gray-500 text-center">
                您的位置信息将自动发送给急救中心
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}