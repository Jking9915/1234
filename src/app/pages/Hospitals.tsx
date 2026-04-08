import { useState } from 'react';
import { MapPin, Phone, Clock, Navigation, Search, Building2, Filter, Map, List, X } from 'lucide-react';
import { HospitalMap } from '../components/HospitalMap';

export function Hospitals() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('all');
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');

  const districts = [
    { id: 'all', name: '全部区域' },
    { id: 'chaoyang', name: '朝阳区' },
    { id: 'haidian', name: '海淀区' },
    { id: 'dongcheng', name: '东城区' },
    { id: 'xicheng', name: '西城区' },
    { id: 'fengtai', name: '丰台区' },
  ];

  const hospitals = [
    {
      id: 1,
      name: '北京协和医院',
      district: 'dongcheng',
      type: '三级甲等综合医院',
      address: '东城区帅府园1号',
      phone: '010-69156114',
      emergency: '24小时急诊',
      distance: '2.3km',
      specialties: ['心血管内科', '神经外科', '骨科', '急诊科'],
    },
    {
      id: 2,
      name: '北京大学第一医院',
      district: 'xicheng',
      type: '三级甲等综合医院',
      address: '西城区西什库大街8号',
      phone: '010-83572211',
      emergency: '24小时急诊',
      distance: '3.5km',
      specialties: ['泌尿外科', '肾脏内科', '妇产科', '急诊科'],
    },
    {
      id: 3,
      name: '中日友好医院',
      district: 'chaoyang',
      type: '三级甲等综合医院',
      address: '朝阳区樱花东路2号',
      phone: '010-84205566',
      emergency: '24小时急诊',
      distance: '4.2km',
      specialties: ['呼吸科', '中医科', '疼痛科', '急诊科'],
    },
    {
      id: 4,
      name: '北京天坛医院',
      district: 'fengtai',
      type: '三级甲等专科医院',
      address: '丰台区南四环西路119号',
      phone: '010-59976611',
      emergency: '24小时急诊',
      distance: '5.1km',
      specialties: ['神经外科', '神经内科', '脑血管病', '急诊科'],
    },
    {
      id: 5,
      name: '北京积水潭医院',
      district: 'xicheng',
      type: '三级甲等专科医院',
      address: '西城区新街口东街31号',
      phone: '010-58516688',
      emergency: '24小时急诊',
      distance: '3.8km',
      specialties: ['骨科', '烧伤科', '手外科', '急诊科'],
    },
    {
      id: 6,
      name: '北京安贞医院',
      district: 'chaoyang',
      type: '三级甲等专科医院',
      address: '朝阳区安贞路2号',
      phone: '010-64456637',
      emergency: '24小时急诊',
      distance: '4.5km',
      specialties: ['心血管外科', '心内科', '胸外科', '急诊科'],
    },
    {
      id: 7,
      name: '北京朝阳医院',
      district: 'chaoyang',
      type: '三级甲等综合医院',
      address: '朝阳区工人体育场南路8号',
      phone: '010-85231000',
      emergency: '24小时急诊',
      distance: '3.2km',
      specialties: ['呼吸科', '消化科', '心内科', '急诊科'],
    },
    {
      id: 8,
      name: '北京大学人民医院',
      district: 'xicheng',
      type: '三级甲等综合医院',
      address: '西城区西直门南大街11号',
      phone: '010-88326666',
      emergency: '24小时急诊',
      distance: '2.8km',
      specialties: ['血液科', '风湿免疫科', '眼科', '急诊科'],
    },
    {
      id: 9,
      name: '北京友谊医院',
      district: 'xicheng',
      type: '三级甲等综合医院',
      address: '西城区永安路95号',
      phone: '010-63016616',
      emergency: '24小时急诊',
      distance: '4.0km',
      specialties: ['消化科', '肝病科', '热带病科', '急诊科'],
    },
    {
      id: 10,
      name: '北京世纪坛医院',
      district: 'haidian',
      type: '三级甲等综合医院',
      address: '海淀区羊坊店铁医路10号',
      phone: '010-63926699',
      emergency: '24小时急诊',
      distance: '5.5km',
      specialties: ['肿瘤科', '变态反应科', '普外科', '急诊科'],
    },
  ];

  const filteredHospitals = hospitals.filter((hospital) => {
    const matchesDistrict = selectedDistrict === 'all' || hospital.district === selectedDistrict;
    const matchesSearch =
      hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hospital.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hospital.specialties.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesDistrict && matchesSearch;
  });

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f5f7fa' }}>
      {/* Hero */}
      <section className="pt-8 pb-14 px-4" style={{ backgroundColor: '#2c5f7f' }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}>
              <Building2 className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm text-white/70">智能定位服务</span>
          </div>
          <h1 className="text-3xl text-white mb-2">医院导航查询</h1>
          <p className="text-white/70">快速定位附近医院，一键导航前往最近急救点</p>
        </div>
      </section>

      {/* Search and Filter Card */}
      <section className="relative -mt-6 z-10 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-4">
            {/* Search + View Toggle Row */}
            <div className="flex gap-3 mb-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索医院名称、地址或科室..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border-2 transition-all outline-none text-sm"
                  style={{
                    borderColor: searchTerm ? '#4a7c9e' : '#e5e7eb',
                    backgroundColor: '#fafbfc',
                  }}
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: '#e8eef3' }}
                  >
                    <X className="w-3 h-3 text-gray-500" />
                  </button>
                )}
              </div>

              {/* View Mode Toggle */}
              <div className="flex gap-1 p-1 rounded-xl" style={{ backgroundColor: '#f0f5f9' }}>
                <button
                  onClick={() => setViewMode('map')}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg transition-all text-sm font-medium ${
                    viewMode === 'map' ? 'shadow-sm' : ''
                  }`}
                  style={
                    viewMode === 'map'
                      ? { backgroundColor: '#fff', color: '#2c5f7f' }
                      : { color: '#6b7785' }
                  }
                >
                  <Map className="w-4 h-4" />
                  地图
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg transition-all text-sm font-medium ${
                    viewMode === 'list' ? 'shadow-sm' : ''
                  }`}
                  style={
                    viewMode === 'list'
                      ? { backgroundColor: '#fff', color: '#2c5f7f' }
                      : { color: '#6b7785' }
                  }
                >
                  <List className="w-4 h-4" />
                  列表
                </button>
              </div>
            </div>

            {/* District Filter */}
            {viewMode === 'list' && (
              <div className="flex items-center gap-2 pt-3 border-t" style={{ borderColor: 'rgba(44,95,127,0.08)' }}>
                <div className="flex items-center gap-1.5 flex-shrink-0" style={{ color: '#6b7785' }}>
                  <Filter className="w-3.5 h-3.5" />
                  <span className="text-xs font-medium">区域:</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {districts.map((district) => (
                    <button
                      key={district.id}
                      onClick={() => setSelectedDistrict(district.id)}
                      className="px-3 py-1 rounded-lg text-xs font-medium transition-all"
                      style={
                        selectedDistrict === district.id
                          ? { backgroundColor: '#2c5f7f', color: '#fff' }
                          : { backgroundColor: '#f0f5f9', color: '#4a5568' }
                      }
                    >
                      {district.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Results count */}
            {viewMode === 'list' && (
              <div className="mt-3 pt-3 border-t" style={{ borderColor: 'rgba(44,95,127,0.08)' }}>
                <p className="text-xs text-gray-500">
                  共找到{' '}
                  <span className="font-semibold" style={{ color: '#2c5f7f' }}>
                    {filteredHospitals.length}
                  </span>{' '}
                  家医院
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Map View */}
      {viewMode === 'map' && (
        <section className="py-6 px-4">
          <div className="max-w-7xl mx-auto">
            <HospitalMap />
          </div>
        </section>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <section className="py-6 px-4">
          <div className="max-w-7xl mx-auto">
            {filteredHospitals.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl shadow-sm">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: '#e8eef3' }}>
                  <MapPin className="w-8 h-8" style={{ color: '#8b9dc3' }} />
                </div>
                <p className="text-gray-500">未找到符合条件的医院</p>
                <button
                  onClick={() => { setSearchTerm(''); setSelectedDistrict('all'); }}
                  className="mt-3 text-sm font-medium hover:underline transition-colors"
                  style={{ color: '#4a7c9e' }}
                >
                  清除筛选条件
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredHospitals.map((hospital) => (
                  <div
                    key={hospital.id}
                    className="group bg-white rounded-2xl p-5 shadow-sm border-2 transition-all duration-200 hover:shadow-md"
                    style={{ borderColor: 'rgba(44,95,127,0.06)' }}
                    onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(74,124,158,0.3)')}
                    onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(44,95,127,0.06)')}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                      <div className="flex-1">
                        {/* Header */}
                        <div className="flex items-start gap-3 mb-3">
                          <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm" style={{ backgroundColor: '#e8eef3' }}>
                            <Building2 className="w-6 h-6" style={{ color: '#4a7c9e' }} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <h3 className="font-semibold mb-0.5 transition-colors group-hover:text-opacity-80" style={{ color: '#2d3748' }}>
                                  {hospital.name}
                                </h3>
                                <p className="text-xs text-gray-500">{hospital.type}</p>
                              </div>
                              <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg flex-shrink-0" style={{ backgroundColor: '#f0f5f9' }}>
                                <Navigation className="w-3 h-3" style={{ color: '#4a7c9e' }} />
                                <span className="text-xs font-medium" style={{ color: '#4a7c9e' }}>{hospital.distance}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Info */}
                        <div className="grid md:grid-cols-2 gap-2 mb-3 ml-15" style={{ marginLeft: '60px' }}>
                          <div className="flex items-start gap-2">
                            <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                            <span className="text-xs text-gray-600">{hospital.address}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-gray-400 flex-shrink-0" />
                            <a
                              href={`tel:${hospital.phone}`}
                              className="text-xs text-gray-600 hover:underline transition-colors"
                              style={{ color: '#4a5568' }}
                            >
                              {hospital.phone}
                            </a>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-gray-400 flex-shrink-0" />
                            <span className="text-xs text-gray-600">{hospital.emergency}</span>
                          </div>
                        </div>

                        {/* Specialties */}
                        <div style={{ marginLeft: '60px' }}>
                          <div className="flex flex-wrap gap-1.5">
                            {hospital.specialties.map((specialty) => (
                              <span
                                key={specialty}
                                className="px-2.5 py-1 rounded-lg text-xs"
                                style={{ backgroundColor: '#f0f5f9', color: '#4a7c9e' }}
                              >
                                {specialty}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex lg:flex-col gap-2 lg:w-36">
                        <a
                          href={`tel:${hospital.phone}`}
                          className="flex-1 lg:flex-none flex items-center justify-center gap-2 text-white px-4 py-3 rounded-xl text-sm font-medium shadow-sm hover:opacity-90 active:scale-95 transition-all"
                          style={{ backgroundColor: '#2c5f7f' }}
                        >
                          <Phone className="w-4 h-4" />
                          电话咨询
                        </a>
                        <button
                          className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium hover:shadow-sm active:scale-95 transition-all"
                          style={{ backgroundColor: '#e8eef3', color: '#4a7c9e' }}
                        >
                          <Navigation className="w-4 h-4" />
                          导航前往
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Emergency Info Banner */}
      <section className="py-6 px-4 pb-10">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-2xl p-6 text-white shadow-md" style={{ background: 'linear-gradient(135deg, #2c5f7f 0%, #1e4560 100%)' }}>
            <div className="flex flex-col sm:flex-row items-center gap-5">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}>
                <Phone className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h2 className="text-xl text-white mb-1">遇到紧急情况？</h2>
                <p className="text-sm opacity-75">如遇紧急医疗状况，请立即拨打120急救电话</p>
              </div>
              <a
                href="tel:120"
                className="flex items-center gap-2 bg-white px-6 py-3 rounded-xl font-medium text-sm hover:bg-gray-50 active:scale-95 transition-all shadow-sm flex-shrink-0"
                style={{ color: '#d9634a' }}
              >
                <Phone className="w-4 h-4" />
                拨打 120
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
