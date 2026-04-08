import { Link } from 'react-router';
import { Phone, Mail, MapPin, Activity, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-700 rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white text-lg font-semibold">紧急医疗服务</h3>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              为您提供24小时专业的紧急医疗服务信息和急救知识,守护您和家人的健康安全。
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">快速链接</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/services" className="hover:text-red-400 transition-colors flex items-center gap-2">
                  <div className="w-1 h-1 bg-red-500 rounded-full"></div>
                  急救服务
                </Link>
              </li>
              <li>
                <Link to="/knowledge" className="hover:text-red-400 transition-colors flex items-center gap-2">
                  <div className="w-1 h-1 bg-red-500 rounded-full"></div>
                  急救知识
                </Link>
              </li>
              <li>
                <Link to="/hospitals" className="hover:text-red-400 transition-colors flex items-center gap-2">
                  <div className="w-1 h-1 bg-red-500 rounded-full"></div>
                  医院查询
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-red-400 transition-colors flex items-center gap-2">
                  <div className="w-1 h-1 bg-red-500 rounded-full"></div>
                  关于我们
                </Link>
              </li>
            </ul>
          </div>

          {/* Emergency Contacts */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">紧急联系</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-xs text-gray-400">急救电话</div>
                  <div className="text-white font-semibold">120</div>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-xs text-gray-400">火警电话</div>
                  <div className="text-white font-semibold">119</div>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-xs text-gray-400">报警电话</div>
                  <div className="text-white font-semibold">110</div>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">联系我们</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 text-red-400 flex-shrink-0" />
                <div>
                  <div className="text-xs text-gray-400 mb-1">服务热线</div>
                  <a href="tel:400-120-120" className="hover:text-red-400 transition-colors">
                    400-120-120
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 text-red-400 flex-shrink-0" />
                <div>
                  <div className="text-xs text-gray-400 mb-1">电子邮箱</div>
                  <a href="mailto:info@emergency.com" className="hover:text-red-400 transition-colors">
                    info@emergency.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-red-400 flex-shrink-0" />
                <div>
                  <div className="text-xs text-gray-400 mb-1">办公地址</div>
                  <span>北京市朝阳区医疗街1号</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p className="text-gray-400">&copy; 2026 紧急医疗服务信息网. 保留所有权利.</p>
            <div className="flex items-center gap-6 text-xs text-gray-400">
              <Link to="/privacy" className="hover:text-red-400 transition-colors">隐私政策</Link>
              <Link to="/terms" className="hover:text-red-400 transition-colors">服务条款</Link>
              <Link to="/disclaimer" className="hover:text-red-400 transition-colors">免责声明</Link>
              <span className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-red-500" />
                本网站仅提供医疗信息参考，遇紧急情况请立即拨打120
              </span>
            </div>
          </div>
          <div className="mt-4 text-center text-xs text-gray-500">
            <p>本平台内容仅供教育和信息参考，不构成专业医疗建议、诊断或治疗</p>
            <p className="mt-1">符合《中华人民共和国网络安全法》《个人信息保护法》等相关法律法规</p>
          </div>
        </div>
      </div>
    </footer>
  );
}