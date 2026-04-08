import { SymptomChecker } from '../components/SymptomChecker';
import { AlertCircle, Phone, MapPin, BookOpen } from 'lucide-react';
import { Link } from 'react-router';

export function SymptomCheckerPage() {
  const relatedTools = [
    {
      icon: Phone,
      title: '紧急呼叫',
      description: '立即拨打120',
      link: 'tel:120',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: MapPin,
      title: '附近医院',
      description: '查找最近医院',
      link: '/hospitals',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: BookOpen,
      title: '急救知识',
      description: '学习急救技能',
      link: '/knowledge',
      color: 'from-green-500 to-green-600',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-white mb-6">
              <AlertCircle className="w-4 h-4" />
              <span>智能评估工具</span>
            </div>
            <h1 className="text-5xl md:text-6xl text-white mb-6">症状快速检查</h1>
            <p className="text-xl text-purple-50 leading-relaxed">
              通过简单的问答，快速评估紧急程度，获取专业建议
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="relative -mt-16 z-10 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <SymptomChecker />
          </div>

          {/* Related Tools */}
          <div className="grid md:grid-cols-3 gap-6">
            {relatedTools.map((tool) => {
              const ToolComponent = tool.link.startsWith('/') ? Link : 'a';
              const toolProps = tool.link.startsWith('/')
                ? { to: tool.link }
                : { href: tool.link };

              return (
                <ToolComponent
                  key={tool.title}
                  {...toolProps}
                  className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all group"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md`}>
                    <tool.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{tool.title}</h3>
                  <p className="text-sm text-gray-600">{tool.description}</p>
                </ToolComponent>
              );
            })}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border-2 border-yellow-200 p-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3">重要声明</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  本症状检查工具仅供参考，不能替代专业医疗诊断。如果您或他人面临紧急医疗状况，请立即拨打120或前往最近的急诊室。
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full mt-2"></div>
                    <span>此工具基于常见急救知识和医疗指南设计</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full mt-2"></div>
                    <span>评估结果仅作为参考，不构成医疗建议</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full mt-2"></div>
                    <span>如有任何疑问，请咨询专业医疗人员</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
