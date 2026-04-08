import { Link } from 'react-router';
import { AlertCircle, Home, Phone } from 'lucide-react';

export function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="w-24 h-24 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-8">
          <AlertCircle className="w-12 h-12 text-red-600" />
        </div>
        <h1 className="text-8xl font-bold text-gray-900 mb-4">404</h1>
        <h2 className="text-3xl font-semibold mb-4">页面未找到</h2>
        <p className="text-gray-600 mb-8 leading-relaxed">
          抱歉,您访问的页面不存在。如果遇到紧急情况,请立即拨打急救电话。
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-4 rounded-xl hover:from-red-700 hover:to-red-800 transition-all shadow-md hover:shadow-lg font-medium"
          >
            <Home className="w-5 h-5" />
            返回首页
          </Link>
          <a
            href="tel:120"
            className="flex items-center justify-center gap-2 bg-gray-100 text-gray-700 px-8 py-4 rounded-xl hover:bg-gray-200 transition-colors font-medium"
          >
            <Phone className="w-5 h-5" />
            拨打 120
          </a>
        </div>
      </div>
    </div>
  );
}