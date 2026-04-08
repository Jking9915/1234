import { AlertTriangle, Shield, X } from 'lucide-react';

interface DisclaimerModalProps {
  type: 'symptom' | 'medical' | 'privacy';
  onClose: () => void;
  onAccept: () => void;
}

export function DisclaimerModal({ type, onClose, onAccept }: DisclaimerModalProps) {
  const content = {
    symptom: {
      title: '症状检查器使用声明',
      icon: AlertTriangle,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      items: [
        '本症状检查器仅供参考，不构成医疗诊断或治疗建议',
        '任何医疗决策应咨询专业医疗人员',
        '如遇紧急情况，请立即拨打120急救电话',
        '本平台不对使用症状检查器产生的任何后果承担责任',
        '我们建议您在使用前阅读完整的服务条款',
      ],
    },
    medical: {
      title: '急救指导免责声明',
      icon: Shield,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      items: [
        '本平台提供的急救知识和指导仅供教育和参考用途',
        '急救操作需要经过专业培训，错误操作可能造成伤害',
        '遇到紧急情况应首先拨打120，等待专业急救人员',
        '本平台不对因使用急救指导而产生的任何损害承担责任',
        '所有急救内容基于公开医疗指南，但不替代专业医疗服务',
        '使用者应自行承担使用本平台信息的风险',
      ],
    },
    privacy: {
      title: '隐私保护和数据使用协议',
      icon: Shield,
      color: 'text-green-600',
      bg: 'bg-green-50',
      items: [
        '我们收集您的位置信息仅用于紧急情况下的快速定位',
        '您的个人信息将被加密存储，不会分享给第三方',
        '紧急联系人信息仅存储在本地浏览器中',
        '您可以随时删除或修改您的个人信息',
        '我们遵守《个人信息保护法》等相关法律法规',
        '在拨打120时，您的位置信息可能被发送给急救中心',
        '使用本服务即表示您同意我们的隐私政策',
      ],
    },
  };

  const currentContent = content[type];
  const IconComponent = currentContent.icon;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-auto shadow-2xl">
        <div className="p-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 ${currentContent.bg} rounded-xl flex items-center justify-center`}>
                <IconComponent className={`w-7 h-7 ${currentContent.color}`} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">{currentContent.title}</h2>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-xl flex items-center justify-center transition-colors flex-shrink-0"
              aria-label="关闭"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className={`${currentContent.bg} border-2 ${currentContent.color.replace('text-', 'border-')} rounded-xl p-6 mb-6`}>
            <p className="font-bold text-gray-900 mb-4 text-lg">请仔细阅读以下声明：</p>
            <ul className="space-y-3">
              {currentContent.items.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className={`${currentContent.color} font-bold flex-shrink-0 mt-0.5`}>•</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-red-50 border-2 border-red-300 rounded-xl p-4 mb-6">
            <p className="text-red-800 font-semibold text-center">
              ⚠️ 紧急情况下，请立即拨打 120 急救电话
            </p>
          </div>

          <div className="flex gap-4">
            <button
              onClick={onClose}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-4 rounded-xl font-semibold transition-colors text-lg"
            >
              取消
            </button>
            <button
              onClick={onAccept}
              className={`flex-1 bg-gradient-to-r ${
                type === 'symptom' 
                  ? 'from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800' 
                  : type === 'medical'
                  ? 'from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800'
                  : 'from-green-600 to-green-700 hover:from-green-700 hover:to-green-800'
              } text-white py-4 rounded-xl font-semibold transition-all shadow-md hover:shadow-lg text-lg`}
            >
              我已阅读并同意
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
