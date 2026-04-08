import { AlertTriangle, Shield, FileText, Scale } from 'lucide-react';

export function Disclaimer() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-amber-100 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-8 h-8 text-amber-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">免责声明</h1>
              <p className="text-gray-600 mt-1">Disclaimer</p>
            </div>
          </div>

          <div className="space-y-8">
            {/* 重要提示 */}
            <section className="bg-red-50 border-2 border-red-300 rounded-xl p-6">
              <h2 className="text-xl font-bold text-red-900 mb-4 flex items-center gap-3">
                <AlertTriangle className="w-6 h-6" />
                重要提示
              </h2>
              <p className="text-red-800 leading-relaxed font-semibold">
                本平台提供的所有信息仅供参考和教育用途。在任何紧急医疗情况下，请立即拨打 120 急救电话或前往最近的医疗机构就医。请勿将本平台内容作为专业医疗建议、诊断或治疗的替代。
              </p>
            </section>

            {/* 医疗信息声明 */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <FileText className="w-6 h-6 text-blue-600" />
                医疗信息声明
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  1. <strong>信息性质：</strong>本网站提供的急救知识、医疗信息和健康建议均来源于公开的医疗指南和专业资料，仅供教育和信息参考之用。
                </p>
                <p>
                  2. <strong>非诊疗服务：</strong>本网站不提供医疗诊断、治疗建议或处方服务。所有医疗决策应在咨询专业医疗人员后做出。
                </p>
                <p>
                  3. <strong>急救指导：</strong>急救操作需要经过专业培训。本网站提供的急救指导仅供学习参考，实际操作中的错误可能造成伤害。
                </p>
                <p>
                  4. <strong>症状检查器：</strong>症状检查器基于算法分析，不能替代专业医疗诊断。任何健康问题都应咨询医生。
                </p>
              </div>
            </section>

            {/* 责任限制 */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <Shield className="w-6 h-6 text-green-600" />
                责任限制
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  1. <strong>使用风险：</strong>您使用本网站及其提供的信息和服务所产生的风险由您自行承担。
                </p>
                <p>
                  2. <strong>后果免责：</strong>本网站及其运营方对因使用或依赖网站内容而产生的任何直接或间接损害、损失不承担责任。
                </p>
                <p>
                  3. <strong>信息准确性：</strong>虽然我们努力确保信息的准确性和及时性，但不保证所有内容完全准确、完整或最新。
                </p>
                <p>
                  4. <strong>第三方链接：</strong>本网站可能包含第三方网站链接，我们不对这些外部网站的内容负责。
                </p>
                <p>
                  5. <strong>技术故障：</strong>对于因技术故障、网络中断或其他不可抗力因素导致的服务中断，本网站不承担责任。
                </p>
              </div>
            </section>

            {/* 法律合规 */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <Scale className="w-6 h-6 text-purple-600" />
                法律合规
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  1. <strong>法律适用：</strong>本网站遵守中华人民共和国相关法律法规，包括但不限于：
                </p>
                <ul className="list-disc list-inside space-y-2 ml-6">
                  <li>《中华人民共和国网络安全法》</li>
                  <li>《中华人民共和国个人信息保护法》</li>
                  <li>《中华人民共和国数据安全法》</li>
                  <li>《互联网信息服务管理办法》</li>
                  <li>《医疗广告管理办法》</li>
                </ul>
                <p>
                  2. <strong>不提供医疗服务：</strong>本网站不属于医疗机构，不提供在线诊疗服务，不违反《互联网诊疗管理办法》。
                </p>
                <p>
                  3. <strong>知识产权：</strong>网站内容受知识产权法保护，未经许可不得擅自使用或转载。
                </p>
              </div>
            </section>

            {/* 用户责任 */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">用户责任</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  使用本网站即表示您同意：
                </p>
                <ul className="list-disc list-inside space-y-2 ml-6">
                  <li>您已年满18周岁，具有完全民事行为能力</li>
                  <li>您理解本网站内容仅供参考，不替代专业医疗服务</li>
                  <li>您在遇到紧急情况时会立即寻求专业医疗帮助</li>
                  <li>您不会仅依赖本网站信息做出重大医疗决策</li>
                  <li>您对使用本网站信息的后果自行承担责任</li>
                </ul>
              </div>
            </section>

            {/* 更新说明 */}
            <section className="bg-gray-50 rounded-xl p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-3">声明更新</h2>
              <p className="text-gray-700 leading-relaxed">
                本免责声明可能会不时更新。我们建议您定期查看本页面以了解最新信息。继续使用本网站即表示您接受更新后的免责声明。
              </p>
              <p className="text-sm text-gray-600 mt-4">
                最后更新日期：2026年4月2日
              </p>
            </section>

            {/* 联系方式 */}
            <section className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
              <h2 className="text-xl font-bold text-blue-900 mb-3">如有疑问</h2>
              <p className="text-blue-800 leading-relaxed">
                如对本免责声明有任何疑问或建议，请通过以下方式联系我们：
              </p>
              <ul className="mt-4 space-y-2 text-blue-800">
                <li>• 邮箱：legal@emergency.com</li>
                <li>• 电话：400-120-120</li>
                <li>• 地址：北京市朝阳区医疗街1号</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
