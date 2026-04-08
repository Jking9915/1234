import { useState } from 'react';
import { AlertTriangle, CheckCircle, Phone, ChevronRight, RotateCcw, Info } from 'lucide-react';

interface Question {
  id: string;
  question: string;
  options: { value: string; label: string; severity?: number; desc?: string }[];
}

interface Result {
  severity: 'emergency' | 'urgent' | 'normal';
  title: string;
  description: string;
  actions: string[];
}

export function SymptomChecker() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  const questions: Question[] = [
    {
      id: 'consciousness',
      question: '患者意识状态如何？',
      options: [
        { value: 'unconscious', label: '完全昏迷，无反应', severity: 5, desc: '无法唤醒，对刺激无反应' },
        { value: 'drowsy', label: '嗜睡，反应迟钝', severity: 3, desc: '可唤醒但很快再次入睡' },
        { value: 'conscious', label: '意识清醒', severity: 0, desc: '能正常沟通和响应' },
      ],
    },
    {
      id: 'breathing',
      question: '呼吸情况如何？',
      options: [
        { value: 'none', label: '没有呼吸', severity: 5, desc: '胸廓无起伏，口鼻无气流' },
        { value: 'difficult', label: '呼吸困难、急促', severity: 4, desc: '呼吸费力，嘴唇发紫' },
        { value: 'normal', label: '呼吸正常', severity: 0, desc: '节律规则，无明显不适' },
      ],
    },
    {
      id: 'bleeding',
      question: '是否有出血情况？',
      options: [
        { value: 'severe', label: '大量出血，无法止住', severity: 5, desc: '持续流血，压迫无效' },
        { value: 'moderate', label: '中等出血', severity: 3, desc: '出血较多但可暂时压迫' },
        { value: 'minor', label: '轻微出血或无出血', severity: 1, desc: '少量渗血或无出血' },
      ],
    },
    {
      id: 'pain',
      question: '疼痛程度如何？',
      options: [
        { value: 'severe', label: '剧烈疼痛，无法忍受', severity: 4, desc: '影响意识，无法正常沟通' },
        { value: 'moderate', label: '中度疼痛', severity: 2, desc: '明显不适，但可忍受' },
        { value: 'mild', label: '轻微疼痛或无疼痛', severity: 0, desc: '基本无不适感' },
      ],
    },
    {
      id: 'injury',
      question: '受伤类型？',
      options: [
        { value: 'head', label: '头部或颈部受伤', severity: 4, desc: '摔伤、撞伤等' },
        { value: 'chest', label: '胸部受伤', severity: 4, desc: '胸口撞击或刺伤' },
        { value: 'limb', label: '四肢受伤', severity: 2, desc: '骨折、扭伤、割伤等' },
        { value: 'none', label: '无外伤', severity: 0, desc: '无明显外部损伤' },
      ],
    },
  ];

  const handleAnswer = (questionId: string, value: string) => {
    setSelected(value);
    setTimeout(() => {
      const newAnswers = { ...answers, [questionId]: value };
      setAnswers(newAnswers);
      setSelected(null);
      if (currentStep < questions.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        calculateResult(newAnswers);
      }
    }, 180);
  };

  const calculateResult = (allAnswers: Record<string, string>) => {
    let totalSeverity = 0;
    questions.forEach((q) => {
      const answer = allAnswers[q.id];
      const option = q.options.find((opt) => opt.value === answer);
      if (option?.severity) totalSeverity += option.severity;
    });

    let resultData: Result;
    if (totalSeverity >= 15) {
      resultData = {
        severity: 'emergency',
        title: '紧急情况 — 立即拨打120！',
        description: '根据您的描述，这是紧急医疗情况，需要立即获得专业医疗救援。',
        actions: [
          '立即拨打120急救电话',
          '保持患者平躺，确保气道通畅',
          '如无呼吸，立即开始CPR',
          '如有大量出血，立即进行止血',
          '不要移动患者（除非有立即危险）',
          '在原地等待急救人员到达',
        ],
      };
    } else if (totalSeverity >= 8) {
      resultData = {
        severity: 'urgent',
        title: '需要尽快就医',
        description: '建议尽快前往医院急诊科就诊，或拨打120寻求指导。',
        actions: [
          '考虑拨打120或自行前往医院急诊',
          '密切观察患者状况变化',
          '准备好患者的病史和用药信息',
          '如情况恶化，立即拨打120',
          '保持患者舒适，减少不必要移动',
        ],
      };
    } else {
      resultData = {
        severity: 'normal',
        title: '建议医疗观察',
        description: '目前情况相对稳定，建议继续观察。如症状加重，请及时就医。',
        actions: [
          '继续观察患者状况',
          '如有需要，可前往社区医院就诊',
          '记录症状变化情况',
          '保持充足休息',
          '如症状加重，及时就医',
        ],
      };
    }
    setResult(resultData);
  };

  const handleRestart = () => {
    setCurrentStep(0);
    setAnswers({});
    setResult(null);
    setSelected(null);
  };

  if (result) {
    const isEmergency = result.severity === 'emergency';
    const isUrgent = result.severity === 'urgent';
    const iconBg = isEmergency ? '#fdf1ee' : isUrgent ? '#fef9ee' : '#e8f5f0';
    const iconColor = isEmergency ? '#d9634a' : isUrgent ? '#e67e4d' : '#5a9b7d';
    const titleColor = isEmergency ? '#d9634a' : isUrgent ? '#e67e4d' : '#5a9b7d';

    return (
      <div>
        {/* Result header */}
        <div className="text-center mb-6">
          <div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
            style={{ backgroundColor: iconBg }}
          >
            {isEmergency || isUrgent ? (
              <AlertTriangle className="w-8 h-8" style={{ color: iconColor }} />
            ) : (
              <CheckCircle className="w-8 h-8" style={{ color: iconColor }} />
            )}
          </div>
          <h3 className="text-xl font-semibold mb-2" style={{ color: titleColor }}>{result.title}</h3>
          <p className="text-sm text-gray-600">{result.description}</p>
        </div>

        {/* Emergency call button */}
        {isEmergency && (
          <a
            href="tel:120"
            className="w-full flex items-center justify-center gap-2 text-white py-4 rounded-xl font-semibold text-base shadow-md hover:opacity-90 active:scale-95 transition-all mb-5"
            style={{ backgroundColor: '#d9634a' }}
          >
            <Phone className="w-5 h-5" />
            立即拨打 120
          </a>
        )}

        {/* Actions */}
        <div className="mb-5">
          <h4 className="font-medium mb-3 text-sm" style={{ color: '#2d3748' }}>建议采取的行动</h4>
          <div className="space-y-2">
            {result.actions.map((action, index) => (
              <div
                key={index}
                className="flex gap-3 items-start p-3 rounded-xl"
                style={{ backgroundColor: '#f8fafc' }}
              >
                <span
                  className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-semibold mt-0.5"
                  style={{ backgroundColor: '#4a7c9e' }}
                >
                  {index + 1}
                </span>
                <span className="text-sm text-gray-700">{action}</span>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={handleRestart}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-medium text-sm transition-all hover:shadow-sm active:scale-95"
          style={{ backgroundColor: '#e8eef3', color: '#4a5568' }}
        >
          <RotateCcw className="w-4 h-4" />
          重新评估
        </button>

        <div className="mt-4 p-3 rounded-xl border flex gap-2" style={{ backgroundColor: '#f0f5f9', borderColor: 'rgba(44,95,127,0.1)' }}>
          <Info className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#4a7c9e' }} />
          <p className="text-xs text-gray-600">
            <strong>免责声明：</strong>此工具仅供参考，不能替代专业医疗诊断。如有疑问，请咨询医疗专业人员。
          </p>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;

  return (
    <div>
      {/* Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold" style={{ color: '#2d3748' }}>症状快速评估</h3>
          <span className="text-xs px-2 py-1 rounded-lg" style={{ backgroundColor: '#e8eef3', color: '#4a7c9e' }}>
            {currentStep + 1} / {questions.length}
          </span>
        </div>
        <div className="w-full rounded-full h-1.5" style={{ backgroundColor: '#e8eef3' }}>
          <div
            className="h-1.5 rounded-full transition-all duration-500"
            style={{ width: `${progress}%`, backgroundColor: '#2c5f7f' }}
          ></div>
        </div>
        {/* Step indicators */}
        <div className="flex justify-between mt-2">
          {questions.map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full transition-all duration-300"
              style={{
                backgroundColor: i < currentStep ? '#5a9b7d' : i === currentStep ? '#2c5f7f' : '#d4e3ed',
              }}
            />
          ))}
        </div>
      </div>

      {/* Question */}
      <div className="mb-6">
        <h4 className="text-lg font-medium mb-4" style={{ color: '#2d3748' }}>{currentQuestion.question}</h4>
        <div className="space-y-2.5">
          {currentQuestion.options.map((option) => {
            const isSelected = selected === option.value;
            return (
              <button
                key={option.value}
                onClick={() => handleAnswer(currentQuestion.id, option.value)}
                className="w-full text-left p-4 rounded-xl border-2 transition-all duration-150 group"
                style={{
                  borderColor: isSelected ? '#2c5f7f' : 'rgba(44,95,127,0.12)',
                  backgroundColor: isSelected ? '#e8eef3' : '#fafbfc',
                }}
                onMouseEnter={(e) => {
                  if (!isSelected) e.currentTarget.style.borderColor = 'rgba(74,124,158,0.4)';
                }}
                onMouseLeave={(e) => {
                  if (!isSelected) e.currentTarget.style.borderColor = 'rgba(44,95,127,0.12)';
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-medium text-sm" style={{ color: isSelected ? '#2c5f7f' : '#2d3748' }}>
                      {option.label}
                    </div>
                    {option.desc && (
                      <div className="text-xs text-gray-500 mt-0.5">{option.desc}</div>
                    )}
                  </div>
                  <ChevronRight
                    className="w-4 h-4 flex-shrink-0 mt-0.5 transition-transform group-hover:translate-x-0.5"
                    style={{ color: isSelected ? '#2c5f7f' : '#c5d3db' }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {currentStep > 0 && (
        <button
          onClick={() => { setCurrentStep(currentStep - 1); setSelected(null); }}
          className="text-sm font-medium hover:underline transition-colors flex items-center gap-1"
          style={{ color: '#4a7c9e' }}
        >
          ← 上一题
        </button>
      )}
    </div>
  );
}
