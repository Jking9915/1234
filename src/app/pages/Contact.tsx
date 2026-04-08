import { Phone, MessageSquare, Mail, MapPin, Clock, AlertCircle, Send } from 'lucide-react';

export function Contact() {
  const emergencyNumbers = [
    {
      number: '120',
      name: '急救中心',
      description: '医疗急救、突发疾病、意外伤害',
      color: 'from-red-500 to-red-600',
      icon: Phone,
    },
    {
      number: '119',
      name: '消防救援',
      description: '火灾、爆炸、危险品泄漏',
      color: 'from-orange-500 to-orange-600',
      icon: Phone,
    },
    {
      number: '110',
      name: '报警电话',
      description: '刑事案件、治安事件、紧急求助',
      color: 'from-blue-500 to-blue-600',
      icon: Phone,
    },
    {
      number: '122',
      name: '交通事故',
      description: '交通事故报警、道路救援',
      color: 'from-green-500 to-green-600',
      icon: Phone,
    },
  ];

  const serviceHotlines = [
    {
      name: '24小时咨询热线',
      number: '400-120-120',
      description: '提供医疗咨询、急救指导等服务',
    },
    {
      name: '投诉建议热线',
      number: '400-120-121',
      description: '接受服务投诉和意见建议',
    },
    {
      name: '预约挂号热线',
      number: '400-120-122',
      description: '医院预约挂号服务',
    },
  ];

  const contactInfo = [
    {
      icon: Mail,
      title: '电子邮箱',
      content: 'info@emergency.com',
      action: 'mailto:info@emergency.com',
    },
    {
      icon: MapPin,
      title: '办公地址',
      content: '北京市朝阳区医疗街1号紧急医疗服务中心',
      action: null,
    },
    {
      icon: Clock,
      title: '工作时间',
      content: '周一至周五 9:00-18:00 (急救服务24小时)',
      action: null,
    },
  ];

  const callingTips = [
    {
      title: '保持冷静',
      description: '清晰描述情况,不要惊慌失措',
    },
    {
      title: '说明位置',
      description: '准确告知详细地址和明显标志',
    },
    {
      title: '描述病情',
      description: '简要说明患者症状和受伤情况',
    },
    {
      title: '留守现场',
      description: '保持电话畅通,在安全地点等待',
    },
    {
      title: '配合指导',
      description: '听从调度员指导进行急救操作',
    },
    {
      title: '准备接应',
      description: '安排人员在路口引导救护车',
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
              <Phone className="w-4 h-4" />
              <span>联系我们</span>
            </div>
            <h1 className="text-5xl md:text-6xl text-white mb-6">紧急联系</h1>
            <p className="text-xl text-purple-50 leading-relaxed">
              重要的急救电话和联系方式,关键时刻快速获得帮助
            </p>
          </div>
        </div>
      </section>

      {/* Emergency Numbers */}
      <section className="relative -mt-16 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl mb-2">紧急救援电话</h2>
              <p className="text-gray-600 text-lg">
                遇到紧急情况,请立即拨打以下电话
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {emergencyNumbers.map((item) => (
                <a
                  key={item.number}
                  href={`tel:${item.number}`}
                  className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform`}>
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-5xl font-bold text-gray-900 mb-3">{item.number}</div>
                  <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </a>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-2xl p-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-14 h-14 bg-yellow-100 rounded-xl flex items-center justify-center">
                  <AlertCircle className="w-8 h-8 text-yellow-600" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">重要提示</h3>
                <p className="text-gray-700 leading-relaxed">
                  请勿恶意拨打紧急救援电话。谎报险情或恶意骚扰将承担法律责任。确保紧急通道畅通,让真正需要帮助的人能够及时获得救援。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calling Tips */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-50 text-purple-600 px-4 py-2 rounded-full text-sm mb-4">
              <Phone className="w-4 h-4" />
              <span>拨打指南</span>
            </div>
            <h2 className="text-4xl mb-4">拨打急救电话注意事项</h2>
            <p className="text-gray-600 text-lg">
              正确拨打急救电话,提高救援效率
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {callingTips.map((tip, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl flex items-center justify-center text-xl font-bold shadow-md">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-semibold">{tip.title}</h3>
                </div>
                <p className="text-gray-600">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Hotlines */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm mb-4">
              <Phone className="w-4 h-4" />
              <span>服务热线</span>
            </div>
            <h2 className="text-4xl mb-4">非紧急咨询服务</h2>
            <p className="text-gray-600 text-lg">
              非紧急情况下的咨询和服务电话
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {serviceHotlines.map((hotline) => (
              <div
                key={hotline.number}
                className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center mb-6">
                  <Phone className="w-7 h-7 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{hotline.name}</h3>
                <a
                  href={`tel:${hotline.number}`}
                  className="text-3xl font-bold text-purple-600 block mb-3 hover:text-purple-700 transition-colors"
                >
                  {hotline.number}
                </a>
                <p className="text-gray-600">{hotline.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info Cards */}
            <div>
              <h2 className="text-3xl mb-8">联系方式</h2>
              <div className="space-y-4">
                {contactInfo.map((info) => (
                  <div
                    key={info.title}
                    className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <info.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-1">{info.title}</h3>
                        {info.action ? (
                          <a
                            href={info.action}
                            className="text-gray-700 hover:text-purple-600 transition-colors"
                          >
                            {info.content}
                          </a>
                        ) : (
                          <p className="text-gray-700">{info.content}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h3 className="text-2xl mb-6">在线留言</h3>
                <form className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        姓名 <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                        placeholder="请输入您的姓名"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        电话 <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                        placeholder="请输入联系电话"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">邮箱</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                      placeholder="请输入电子邮箱"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      留言内容 <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                      placeholder="请输入您的留言内容"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-4 rounded-xl hover:from-purple-700 hover:to-purple-800 transition-all shadow-md hover:shadow-lg font-medium flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    提交留言
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
