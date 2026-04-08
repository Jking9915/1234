import { Users, Target, Award, Heart, Clock, Shield, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function About() {
  const values = [
    {
      icon: Heart,
      title: '生命至上',
      description: '始终将患者的生命安全放在首位,提供最优质的急救服务',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: Clock,
      title: '快速响应',
      description: '建立高效的急救响应机制,确保最短时间内到达现场',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Shield,
      title: '专业保障',
      description: '配备专业医护团队和先进设备,确保急救质量',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Users,
      title: '服务至上',
      description: '以患者为中心,提供温暖、专业、细致的医疗服务',
      color: 'from-purple-500 to-purple-600',
    },
  ];

  const stats = [
    { number: '10+', label: '服务年限', icon: TrendingUp },
    { number: '500+', label: '专业医护', icon: Users },
    { number: '100+', label: '急救车辆', icon: Shield },
    { number: '50万+', label: '服务人次/年', icon: Heart },
  ];

  const team = [
    {
      name: '张主任',
      role: '急救中心主任',
      description: '从事急救医学30余年,多次参与重大突发事件救援',
      image: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBob3NwaXRhbCUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzUwMDY2Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      name: '李医生',
      role: '急诊科副主任',
      description: '擅长心肺复苏和创伤急救,获得多项专业认证',
      image: 'https://images.unsplash.com/photo-1765233181361-a11f1e5b3c69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwdGVhbSUyMGVtZXJnZW5jeXxlbnwxfHx8fDE3NzUwMDY2Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      name: '王护士长',
      role: '护理部主任',
      description: '20年急救护理经验,培养了大批优秀急救护士',
      image: 'https://images.unsplash.com/photo-1624004015322-a94d3a4eff39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMGVtZXJnZW5jeSUyMHJvb218ZW58MXx8fHwxNzc1MDA1ODU2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
  ];

  const milestones = [
    { year: '2016', event: '紧急医疗服务中心成立' },
    { year: '2018', event: '急救网络覆盖全市各区' },
    { year: '2020', event: '引进先进急救设备和技术' },
    { year: '2022', event: '建立急救知识培训体系' },
    { year: '2024', event: '启动智慧急救信息平台' },
    { year: '2026', event: '服务人次突破50万' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-white mb-6">
              <Users className="w-4 h-4" />
              <span>了解我们</span>
            </div>
            <h1 className="text-5xl md:text-6xl text-white mb-6">关于我们</h1>
            <p className="text-xl text-indigo-50 leading-relaxed">
              致力于为公众提供专业、快速、可靠的紧急医疗服务
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 px-4 py-2 rounded-full text-sm mb-6">
                <Target className="w-4 h-4" />
                <span>我们的使命</span>
              </div>
              <h2 className="text-4xl mb-6">救死扶伤，守护生命</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                紧急医疗服务信息网成立于2016年,是一个专注于提供紧急医疗救援和医疗信息服务的综合平台。我们致力于通过专业的医疗团队、先进的急救设备和完善的服务网络,为广大市民提供24小时不间断的紧急医疗服务。
              </p>
              <p className="text-gray-700 mb-6 leading-relaxed">
                我们相信,每一个生命都值得被珍视。通过建立高效的急救响应机制,普及急救知识,我们希望能够在关键时刻挽救更多生命,为社会的健康安全贡献力量。
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <span className="text-lg font-medium">让专业急救服务触手可及</span>
              </div>
            </div>
            <div>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-indigo-400 to-purple-600 rounded-2xl blur-2xl opacity-20"></div>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1765233181361-a11f1e5b3c69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwdGVhbSUyMGVtZXJnZW5jeXxlbnwxfHx8fDE3NzUwMDY2Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Medical Team"
                  className="relative rounded-2xl shadow-2xl w-full h-[450px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-700"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '30px 30px' }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-5xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-indigo-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 px-4 py-2 rounded-full text-sm mb-4">
              <Heart className="w-4 h-4" />
              <span>核心价值观</span>
            </div>
            <h2 className="text-4xl mb-4">我们坚守的理念</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              以患者为中心,提供专业、及时、温暖的急救服务
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="group bg-white border-2 border-gray-100 rounded-2xl p-8 hover:shadow-xl hover:border-indigo-200 transition-all"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${value.color} rounded-2xl mb-6 shadow-md group-hover:scale-110 transition-transform`}>
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 px-4 py-2 rounded-full text-sm mb-4">
              <Users className="w-4 h-4" />
              <span>专业团队</span>
            </div>
            <h2 className="text-4xl mb-4">经验丰富的医疗专家</h2>
            <p className="text-gray-600 text-lg">
              由资深医护人员组成的专业急救团队
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div
                key={member.name}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all"
              >
                <div className="relative overflow-hidden h-80">
                  <ImageWithFallback
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>
                <div className="p-6 -mt-20 relative z-10">
                  <div className="bg-white rounded-xl p-6 shadow-lg">
                    <h3 className="text-2xl font-semibold mb-1">{member.name}</h3>
                    <p className="text-indigo-600 mb-3 font-medium">{member.role}</p>
                    <p className="text-gray-600 text-sm">{member.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 px-4 py-2 rounded-full text-sm mb-4">
              <TrendingUp className="w-4 h-4" />
              <span>发展历程</span>
            </div>
            <h2 className="text-4xl mb-4">不断成长的历程</h2>
            <p className="text-gray-600 text-lg">
              持续进步,不断提升服务质量
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-4">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className="flex gap-6 items-center group"
                >
                  <div className="flex-shrink-0 w-28 text-right">
                    <div className="inline-block bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2.5 rounded-xl font-bold shadow-md group-hover:shadow-lg transition-shadow">
                      {milestone.year}
                    </div>
                  </div>
                  <div className="flex-shrink-0 w-4 h-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full shadow-md"></div>
                  <div className="flex-1 bg-white border-2 border-gray-100 p-6 rounded-xl hover:shadow-md hover:border-indigo-200 transition-all">
                    <p className="text-gray-700 font-medium">{milestone.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-700"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '30px 30px' }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Award className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl text-white mb-4">荣誉认证</h2>
          <p className="text-indigo-100 text-lg mb-12 max-w-2xl mx-auto">
            多次获得卫生部门表彰,通过ISO医疗质量管理体系认证,被评为"优秀急救中心"、"最佳医疗服务团队"等荣誉称号
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 px-8 py-4 rounded-xl text-white font-medium">
              国家级优秀急救中心
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 px-8 py-4 rounded-xl text-white font-medium">
              ISO 9001认证
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 px-8 py-4 rounded-xl text-white font-medium">
              最佳医疗服务奖
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 px-8 py-4 rounded-xl text-white font-medium">
              公众满意单位
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
