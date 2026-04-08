import { useState, useEffect } from 'react';
import { MapPin, Navigation, Phone, Clock, Star, ChevronRight, Locate, Building2 } from 'lucide-react';

interface Hospital {
  id: number;
  name: string;
  address: string;
  phone: string;
  lat: number;
  lng: number;
  distance: number;
  emergency: boolean;
  rating: number;
  responseTime: string;
}

export function HospitalMap() {
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null);
  const [isLocating, setIsLocating] = useState(false);

  const hospitals: Hospital[] = [
    {
      id: 1,
      name: '北京协和医院',
      address: '东城区帅府园1号',
      phone: '010-69156114',
      lat: 39.9175,
      lng: 116.4186,
      distance: 2.3,
      emergency: true,
      rating: 4.8,
      responseTime: '8分钟',
    },
    {
      id: 2,
      name: '北京大学第一医院',
      address: '西城区西什库大街8号',
      phone: '010-83572211',
      lat: 39.9285,
      lng: 116.3795,
      distance: 3.5,
      emergency: true,
      rating: 4.6,
      responseTime: '10分钟',
    },
    {
      id: 3,
      name: '中日友好医院',
      address: '朝阳区樱花东路2号',
      phone: '010-84205566',
      lat: 39.9842,
      lng: 116.4274,
      distance: 4.2,
      emergency: true,
      rating: 4.7,
      responseTime: '12分钟',
    },
    {
      id: 4,
      name: '北京天坛医院',
      address: '丰台区南四环西路119号',
      phone: '010-59976611',
      lat: 39.8625,
      lng: 116.4074,
      distance: 5.1,
      emergency: true,
      rating: 4.5,
      responseTime: '14分钟',
    },
    {
      id: 5,
      name: '北京安贞医院',
      address: '朝阳区安贞路2号',
      phone: '010-64456637',
      lat: 39.9695,
      lng: 116.4112,
      distance: 4.5,
      emergency: true,
      rating: 4.6,
      responseTime: '13分钟',
    },
  ];

  const sortedHospitals = [...hospitals].sort((a, b) => a.distance - b.distance);
  const nearestHospital = sortedHospitals[0];

  const handleLocate = () => {
    setIsLocating(true);
    setTimeout(() => {
      setUserLocation({ lat: 39.9042, lng: 116.4074 });
      setIsLocating(false);
    }, 1200);
  };

  const handleNavigate = (hospital: Hospital) => {
    const url = `https://maps.google.com/?q=${hospital.lat},${hospital.lng}`;
    window.open(url, '_blank');
  };

  useEffect(() => {
    handleLocate();
  }, []);

  return (
    <div className="space-y-5">
      {/* Map Container */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden border" style={{ borderColor: 'rgba(44,95,127,0.1)' }}>
        {/* Simulated Map Area */}
        <div className="relative h-80 overflow-hidden" style={{ background: 'linear-gradient(135deg, #e8eef3 0%, #d4e3ed 50%, #c5d8e8 100%)' }}>
          {/* Grid overlay */}
          <div className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, rgba(44,95,127,0.15) 0px, rgba(44,95,127,0.15) 1px, transparent 1px, transparent 36px), repeating-linear-gradient(90deg, rgba(44,95,127,0.15) 0px, rgba(44,95,127,0.15) 1px, transparent 1px, transparent 36px)',
            }}
          />
          {/* Decorative road lines */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/3 left-0 right-0 h-0.5 bg-white"></div>
            <div className="absolute top-2/3 left-0 right-0 h-0.5 bg-white"></div>
            <div className="absolute left-1/4 top-0 bottom-0 w-0.5 bg-white"></div>
            <div className="absolute left-3/4 top-0 bottom-0 w-0.5 bg-white"></div>
          </div>

          {/* User location marker */}
          {userLocation && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="relative flex items-center justify-center">
                <div className="absolute w-16 h-16 rounded-full opacity-20 animate-ping" style={{ backgroundColor: '#2c5f7f' }}></div>
                <div className="absolute w-10 h-10 rounded-full opacity-30" style={{ backgroundColor: '#2c5f7f' }}></div>
                <div className="w-5 h-5 rounded-full border-3 border-white shadow-lg z-10" style={{ backgroundColor: '#2c5f7f', borderWidth: '3px' }}></div>
              </div>
              <div className="absolute top-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white px-2.5 py-1 rounded-lg shadow-md text-xs font-medium" style={{ color: '#2c5f7f' }}>
                您的位置
              </div>
            </div>
          )}

          {/* Hospital markers */}
          {hospitals.map((hospital, index) => {
            const angle = (index * 360) / hospitals.length;
            const radius = 110;
            const x = 50 + (radius * Math.cos((angle * Math.PI) / 180)) / 3.84;
            const y = 50 + (radius * Math.sin((angle * Math.PI) / 180)) / 3.84;
            const isNearest = hospital.id === nearestHospital.id;
            const isSelected = selectedHospital?.id === hospital.id;

            return (
              <button
                key={hospital.id}
                onClick={() => setSelectedHospital(hospital)}
                className={`absolute group transition-all duration-200 ${isSelected ? 'z-20' : 'z-10'}`}
                style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
              >
                <div className={`relative transition-all duration-200 ${isSelected ? 'scale-125' : 'hover:scale-110'}`}>
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center shadow-lg border-2 border-white"
                    style={{
                      backgroundColor: isNearest
                        ? '#d9634a'
                        : isSelected
                        ? '#5a9b7d'
                        : '#4a7c9e',
                    }}
                  >
                    <MapPin className="w-4 h-4 text-white" />
                  </div>
                  {isNearest && (
                    <div
                      className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-white px-2 py-0.5 rounded-md text-xs font-medium shadow-md"
                      style={{ backgroundColor: '#d9634a' }}
                    >
                      最近
                    </div>
                  )}
                </div>
              </button>
            );
          })}

          {/* Locate button */}
          <button
            onClick={handleLocate}
            disabled={isLocating}
            className="absolute top-4 right-4 w-10 h-10 bg-white rounded-xl shadow-md flex items-center justify-center hover:bg-gray-50 active:scale-95 transition-all disabled:opacity-60"
          >
            <Locate className={`w-5 h-5 ${isLocating ? 'animate-spin' : ''}`} style={{ color: '#2c5f7f' }} />
          </button>

          {/* Legend */}
          <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm rounded-xl p-2.5 shadow-md">
            <div className="text-xs font-medium mb-1.5" style={{ color: '#2d3748' }}>图例</div>
            <div className="space-y-1 text-xs">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#d9634a' }}></div>
                <span className="text-gray-600">最近医院</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#5a9b7d' }}></div>
                <span className="text-gray-600">已选中</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#2c5f7f' }}></div>
                <span className="text-gray-600">您的位置</span>
              </div>
            </div>
          </div>
        </div>

        {/* Selected hospital detail */}
        {selectedHospital && (
          <div className="p-5 border-t" style={{ borderColor: 'rgba(44,95,127,0.1)', background: 'linear-gradient(to right, #f0f5f9, #ffffff)' }}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-lg font-semibold" style={{ color: '#2d3748' }}>{selectedHospital.name}</h3>
                  {selectedHospital.id === nearestHospital.id && (
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium text-white" style={{ backgroundColor: '#d9634a' }}>
                      最近
                    </span>
                  )}
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="w-3.5 h-3.5 text-gray-400" />
                    <span className="text-sm">{selectedHospital.address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Navigation className="w-3.5 h-3.5 text-gray-400" />
                    <span className="text-sm font-medium">{selectedHospital.distance}km</span>
                    <span className="text-gray-300">·</span>
                    <Clock className="w-3.5 h-3.5 text-gray-400" />
                    <span className="text-sm">预计 {selectedHospital.responseTime}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${i < Math.floor(selectedHospital.rating) ? 'fill-current' : ''}`}
                        style={{ color: i < Math.floor(selectedHospital.rating) ? '#e6a817' : '#d1d5db' }}
                      />
                    ))}
                    <span className="text-sm text-gray-500 ml-1">{selectedHospital.rating}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <a
                  href={`tel:${selectedHospital.phone}`}
                  className="flex items-center gap-1.5 text-white px-4 py-2.5 rounded-xl text-sm font-medium shadow-sm hover:opacity-90 active:scale-95 transition-all whitespace-nowrap"
                  style={{ backgroundColor: '#5a9b7d' }}
                >
                  <Phone className="w-3.5 h-3.5" />
                  拨打电话
                </a>
                <button
                  onClick={() => handleNavigate(selectedHospital)}
                  className="flex items-center gap-1.5 text-white px-4 py-2.5 rounded-xl text-sm font-medium shadow-sm hover:opacity-90 active:scale-95 transition-all whitespace-nowrap"
                  style={{ backgroundColor: '#2c5f7f' }}
                >
                  <Navigation className="w-3.5 h-3.5" />
                  导航前往
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Nearest hospital quick access */}
      <div className="rounded-2xl p-5 shadow-md text-white" style={{ background: 'linear-gradient(135deg, #2c5f7f 0%, #1e4560 100%)' }}>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}>
            <Building2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-xs opacity-75 mb-0.5">距您最近</div>
            <div className="font-semibold">{nearestHospital.name}</div>
          </div>
          <span className="ml-auto text-xs px-2 py-1 rounded-full" style={{ backgroundColor: '#d9634a' }}>
            急诊优先
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="rounded-xl p-3" style={{ backgroundColor: 'rgba(255,255,255,0.12)' }}>
            <div className="text-xs opacity-70 mb-1">距离</div>
            <div className="text-xl font-bold">{nearestHospital.distance}km</div>
          </div>
          <div className="rounded-xl p-3" style={{ backgroundColor: 'rgba(255,255,255,0.12)' }}>
            <div className="text-xs opacity-70 mb-1">预计到达</div>
            <div className="text-xl font-bold">{nearestHospital.responseTime}</div>
          </div>
        </div>
        <div className="flex gap-3">
          <a
            href={`tel:${nearestHospital.phone}`}
            className="flex-1 flex items-center justify-center gap-2 bg-white py-3 rounded-xl font-medium text-sm hover:bg-gray-50 active:scale-98 transition-all"
            style={{ color: '#2c5f7f' }}
          >
            <Phone className="w-4 h-4" />
            {nearestHospital.phone}
          </a>
          <button
            onClick={() => handleNavigate(nearestHospital)}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-medium text-sm hover:opacity-90 active:scale-95 transition-all"
            style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
          >
            <Navigation className="w-4 h-4" />
            导航
          </button>
        </div>
      </div>

      {/* Nearby hospital list */}
      <div className="bg-white rounded-2xl shadow-sm p-5 border" style={{ borderColor: 'rgba(44,95,127,0.08)' }}>
        <h3 className="font-semibold mb-4" style={{ color: '#2d3748' }}>附近医院列表</h3>
        <div className="space-y-2.5">
          {sortedHospitals.map((hospital, index) => (
            <button
              key={hospital.id}
              onClick={() => setSelectedHospital(hospital)}
              className={`w-full text-left p-4 rounded-xl transition-all duration-150 ${
                selectedHospital?.id === hospital.id
                  ? 'border-2'
                  : 'border-2 border-gray-100 hover:border-gray-200 hover:shadow-sm'
              }`}
              style={
                selectedHospital?.id === hospital.id
                  ? { backgroundColor: '#f0f5f9', borderColor: '#4a7c9e' }
                  : { backgroundColor: '#fafbfc' }
              }
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 flex-1">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0 text-white"
                    style={{ backgroundColor: index === 0 ? '#d9634a' : '#8b9dc3' }}
                  >
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-sm truncate" style={{ color: '#2d3748' }}>{hospital.name}</h4>
                      {hospital.emergency && (
                        <span className="flex-shrink-0 px-1.5 py-0.5 rounded text-xs font-medium" style={{ backgroundColor: '#e8f5f0', color: '#5a9b7d' }}>
                          24h急诊
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Navigation className="w-3 h-3" />
                        {hospital.distance}km
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {hospital.responseTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-current" style={{ color: '#e6a817' }} />
                        {hospital.rating}
                      </span>
                    </div>
                  </div>
                </div>
                <ChevronRight
                  className="w-4 h-4 flex-shrink-0 transition-colors"
                  style={{ color: selectedHospital?.id === hospital.id ? '#4a7c9e' : '#cbd5e0' }}
                />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
