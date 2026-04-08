import { useParams, Link } from 'react-router';
import { Heart, Wind, Brain, ChevronLeft, AlertTriangle, CheckCircle, Phone, Clock } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function EmergencyDetail() {
  const { type } = useParams();

  const emergencyData = {
    'heart': {
      title: '心脏不适急救',
      icon: Heart,
      color: 'from-red-500 to-red-600',
      image: 'https://images.unsplash.com/photo-1622115585848-1d5b6e8af4e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxDUFIlMjBmaXJzdCUyMGFpZCUyMHRyYWluaW5nfGVufDF8fHx8MTc3NTAwNTg4Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      symptoms: [
        '胸痛或胸部不适，可能放射到手臂、颈部、下巴',
        '呼吸急促或困难',
        '恶心、呕吐、出冷汗',
        '头晕或意识模糊',
        '极度疲劳或虚弱',
      ],
      steps: [
        {
          title: '立即拨打120',
          description: '第一时间呼叫专业医疗救援，说明患者症状和位置。',
          warning: '时间就是生命，心脏病发作每分钟都很关键！',
        },
        {
          title: '让患者保持舒适',
          description: '帮助患者坐下或半躺，解开紧身衣物，保持环境通风。',
          tip: '不要让患者走动，保持安静休息。',
        },
        {
          title: '服用硝酸甘油（如有）',
          description: '如患者有心脏病史并携带硝酸甘油，帮助其舌下含服。',
          warning: '首次服用前最好咨询120调度员。',
        },
        {
          title: '准备进行CPR',
          description: '如患者失去意识且无呼吸，立即开始心肺复苏。',
          tip: '按压胸部中央，深度5-6厘米，频率100-120次/分钟。',
        },
        {
          title: '使用AED（如有）',
          description: '如附近有自动体外除颤器(AED)，立即获取并按照语音提示使用。',
        },
      ],
      donts: [
        '不要给患者喝水或食物',
        '不要让患者独自一人',
        '不要延误呼叫120',
        '没有医生指导不要擅自给药',
      ],
    },
    'choking': {
      title: '噎食急救（海姆立克法）',
      icon: Wind,
      color: 'from-blue-500 to-blue-600',
      image: 'https://images.unsplash.com/photo-1563260324-5ebeedc8af7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJzdCUyMGFpZCUyMGtpdCUyMG1lZGljYWx8ZW58MXx8fHwxNzc0OTU4MDY1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      symptoms: [
        '无法说话或呼吸困难',
        '双手抓住喉咙（窒息的通用手势）',
        '剧烈咳嗽或无法咳嗽',
        '面色发紫或发青',
        '意识模糊或丧失',
      ],
      steps: [
        {
          title: '评估情况',
          description: '询问患者"你是否噎住了？"。如能说话或咳嗽，鼓励其继续咳嗽。',
          tip: '能咳嗽说明气道未完全堵塞，咳嗽是最有效的排出方法。',
        },
        {
          title: '立即呼救',
          description: '如患者无法说话或呼吸，立即让他人拨打120，同时开始施救。',
        },
        {
          title: '实施海姆立克法',
          description: '站在患者背后，一手握拳放在肚脐上方两横指处，另一手抱住拳头，快速向上向内冲击。',
          warning: '冲击力度要够，重复进行直到异物排出。',
          tip: '每次冲击都要完全放松，让患者有机会呼吸。',
        },
        {
          title: '婴儿特殊处理',
          description: '1岁以下婴儿：俯卧位，拍打背部5次，然后翻转按压胸部5次，交替进行。',
          warning: '不要对婴儿使用腹部冲击！',
        },
        {
          title: '患者昏迷后',
          description: '如患者失去意识，将其放平，立即开始CPR，每次开放气道时检查并清除口腔异物。',
        },
      ],
      donts: [
        '不要拍打背部（成人完全气道阻塞时）',
        '不要试图用手指掏取看不见的异物',
        '不要给喝水',
        '婴儿不要腹部冲击',
      ],
    },
    'stroke': {
      title: '中风识别与急救',
      icon: Brain,
      color: 'from-purple-500 to-purple-600',
      image: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBob3NwaXRhbCUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzUwMDY2Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      symptoms: [
        '面部一侧下垂或麻木',
        '一侧手臂无力或麻木',
        '言语不清或理解困难',
        '突然视力模糊或丧失',
        '突发剧烈头痛',
        '行走困难或失去平衡',
      ],
      steps: [
        {
          title: '快速识别：FAST原则',
          description: 'F（Face-面部）：微笑时一侧面部下垂\nA（Arm-手臂）：举起双臂，一侧无力下垂\nS（Speech-言语）：说话含糊不清\nT（Time-时间）：立即拨打120',
          warning: '中风每分钟大约有190万个脑细胞死亡，时间至关重要！',
        },
        {
          title: '立即拨打120',
          description: '说明患者症状和发病时间，这对治疗方案选择非常重要。',
          tip: '记住症状开始的确切时间，告知急救人员。',
        },
        {
          title: '让患者平躺',
          description: '将患者放平，头部稍微抬高（约15-30度），确保气道通畅。',
          warning: '不要给患者任何食物或饮料！',
        },
        {
          title: '保持安静',
          description: '安抚患者，保持环境安静，避免不必要的移动。',
          tip: '记录症状变化，准备向医生汇报。',
        },
        {
          title: '监测生命体征',
          description: '持续观察意识、呼吸、脉搏。如出现呕吐，将头部转向一侧。',
        },
        {
          title: '准备就医',
          description: '收集患者的药物清单、病史资料，准备随救护车前往医院。',
        },
      ],
      donts: [
        '不要给予任何食物或饮料',
        '不要给予阿司匹林或其他药物（除非医生指示）',
        '不要等症状自行消失',
        '不要让患者独自驾车就医',
      ],
    },
  };

  const data = emergencyData[type as keyof typeof emergencyData];

  if (!data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">未找到相关急救信息</h2>
          <Link to="/" className="text-blue-600 hover:underline">
            返回首页
          </Link>
        </div>
      </div>
    );
  }

  const Icon = data.icon;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${data.color}`}></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-white hover:text-white/80 transition-colors mb-8"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>返回首页</span>
          </Link>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <Icon className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl text-white font-bold">{data.title}</h1>
          </div>
          
          <div className="bg-red-500/20 backdrop-blur-sm border border-white/30 rounded-xl p-4 text-white max-w-2xl">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <div>
                <div className="font-bold mb-1">时间紧急！</div>
                <div className="text-sm text-white/90">如遇以下症状，请立即拨打120急救电话</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* 识别症状 */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <div className={`w-10 h-10 bg-gradient-to-br ${data.color} rounded-xl flex items-center justify-center`}>
                <AlertTriangle className="w-6 h-6 text-white" />
              </div>
              识别症状
            </h2>
            <div className="space-y-3">
              {data.symptoms.map((symptom, index) => (
                <div key={index} className="flex items-start gap-3 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                  <div className="w-6 h-6 bg-yellow-500 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                    {index + 1}
                  </div>
                  <p className="text-gray-700 pt-0.5">{symptom}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 急救步骤 */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <div className={`w-10 h-10 bg-gradient-to-br ${data.color} rounded-xl flex items-center justify-center`}>
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              急救步骤
            </h2>
            <div className="space-y-6">
              {data.steps.map((step, index) => (
                <div key={index} className="border-l-4 border-blue-500 pl-6 py-2">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-10 h-10 bg-gradient-to-br ${data.color} text-white rounded-xl flex items-center justify-center text-lg font-bold`}>
                      {index + 1}
                    </div>
                    <h3 className="text-xl font-semibold">{step.title}</h3>
                  </div>
                  <p className="text-gray-700 mb-3 whitespace-pre-line">{step.description}</p>
                  {step.warning && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-2">
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <div className="font-semibold text-red-800 text-sm">⚠️ 注意</div>
                          <p className="text-sm text-red-700">{step.warning}</p>
                        </div>
                      </div>
                    </div>
                  )}
                  {step.tip && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <div className="flex items-start gap-2">
                        <div className="text-blue-600 font-bold flex-shrink-0">💡</div>
                        <p className="text-sm text-blue-700">{step.tip}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 禁忌事项 */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              禁忌事项
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {data.donts.map((dont, index) => (
                <div key={index} className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-xl">
                  <div className="text-2xl">❌</div>
                  <p className="text-gray-700 pt-1">{dont}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 紧急呼叫 */}
        <section>
          <div className="relative overflow-hidden rounded-2xl">
            <div className={`absolute inset-0 bg-gradient-to-br ${data.color}`}></div>
            <div className="relative p-8 text-white text-center">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-2">遇到紧急情况？</h3>
              <p className="text-white/90 mb-6">请立即拨打急救电话，获得专业帮助</p>
              <a
                href="tel:120"
                className="inline-flex items-center gap-2 bg-white text-red-600 px-8 py-4 rounded-xl hover:bg-red-50 transition-all shadow-lg hover:shadow-xl text-lg font-bold"
              >
                <Phone className="w-6 h-6" />
                拨打 120
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
