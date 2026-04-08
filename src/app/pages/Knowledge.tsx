import { useState } from 'react';
import { Heart, AlertCircle, Thermometer, Bone, Droplet, Wind, Search, BookOpen, Play } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { InteractiveStepGuide } from '../components/InteractiveStepGuide';

export function Knowledge() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedArticle, setSelectedArticle] = useState<number | null>(null);

  const categories = [
    { id: 'all', name: '全部', icon: AlertCircle, color: 'from-gray-500 to-gray-600' },
    { id: 'cardiac', name: '心脏急救', icon: Heart, color: 'from-red-500 to-red-600' },
    { id: 'trauma', name: '外伤处理', icon: Bone, color: 'from-orange-500 to-orange-600' },
    { id: 'bleeding', name: '止血包扎', icon: Droplet, color: 'from-blue-500 to-blue-600' },
    { id: 'breathing', name: '呼吸急救', icon: Wind, color: 'from-cyan-500 to-cyan-600' },
    { id: 'other', name: '其他急症', icon: Thermometer, color: 'from-purple-500 to-purple-600' },
  ];

  const articles = [
    {
      id: 1,
      category: 'cardiac',
      title: '心肺复苏 (CPR) 操作指南',
      description: '学习正确的心肺复苏术,在紧急情况下挽救生命',
      image: 'https://images.unsplash.com/photo-1622115585848-1d5b6e8af4e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxDUFIlMjBmaXJzdCUyMGFpZCUyMHRyYWluaW5nfGVufDF8fHx8MTc3NTAwNTg4Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      steps: [
        {
          title: '确认现场安全',
          description: '在施救前，首先确保现场环境安全。检查周围是否有危险因素，如交通、火灾、有毒气体等。确保自身安全后再接近患者。',
          warning: '永远不要在不安全的环境中进行施救，这可能导致更多伤亡。',
          tips: ['观察四周环境', '远离危险源', '必要时移动患者到安全位置'],
        },
        {
          title: '检查患者意识',
          description: '轻拍患者肩膀，大声呼喊"您还好吗？"。观察患者是否有反应，包括睁眼、说话或肢体活动。',
          tips: ['拍打双肩', '大声呼喊', '观察反应'],
        },
        {
          title: '立即呼救',
          description: '如患者无反应，立即拨打120急救电话。如有他人在场，指定专人拨打。说明位置、患者情况和联系方式。',
          warning: '时间就是生命，尽快呼救可以提高抢救成功率。',
          tips: ['说明详细地址', '描述患者状况', '保持电话畅通'],
        },
        {
          title: '打开气道',
          description: '使患者平躺在坚硬平面上。一手压额，一手抬下巴，使头部后仰，打开气道。检查口腔有无异物并清除。',
          tips: ['头部后仰', '清除口腔异物', '保持气道通畅'],
        },
        {
          title: '胸外按压',
          description: '将一手掌根放在患者胸部中央(两乳头连线中点)，另一手重叠其上，手指互扣。用力快速按压，深度5-6厘米，频率100-120次/分钟。',
          warning: '按压深度和频率非常重要，按压不足会影响效果。',
          tips: ['保持垂直按压', '肘关节伸直', '充分回弹', '减少中断'],
        },
        {
          title: '人工呼吸',
          description: '每30次按压后，进行2次人工呼吸。捏住患者鼻子，包住口部，吹气1秒，观察胸廓起伏。持续循环直到专业人员到达。',
          tips: ['密封严实', '观察胸廓', '每次吹气1秒'],
        },
      ],
    },
    {
      id: 2,
      category: 'cardiac',
      title: 'AED自动体外除颤器使用方法',
      description: '掌握AED的正确使用,提高心脏骤停患者的存活率',
      image: 'https://images.unsplash.com/photo-1563260324-5ebeedc8af7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJzdCUyMGFpZCUyMGtpdCUyMG1lZGljYWx8ZW58MXx8fHwxNzc0OTU4MDY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      steps: [
        {
          title: '获取并打开AED',
          description: '快速获取AED设备，打开电源开关。AED会自动语音指导操作步骤。',
          tips: ['公共场所通常有AED', '按照语音提示操作'],
        },
        {
          title: '暴露胸部',
          description: '撕开或剪开患者衣物，暴露胸部。如胸部潮湿，用布擦干。',
          tips: ['快速暴露胸部', '擦干水分', '移除金属饰品'],
        },
        {
          title: '粘贴电极片',
          description: '按照电极片上的图示，将电极片分别贴在右上胸(锁骨下方)和左下胸(左乳头外侧)。',
          warning: '确保电极片贴紧皮肤，不要重叠。',
          tips: ['按图示位置粘贴', '确保贴紧', '插入连接线'],
        },
        {
          title: '分析心律',
          description: '确保无人接触患者，按下分析按钮。AED会自动分析心律，判断是否需要除颤。',
          warning: '分析时所有人不得接触患者，否则会影响分析结果。',
          tips: ['大声提醒"所有人离开"', '停止CPR', '等待分析完成'],
        },
        {
          title: '实施除颤',
          description: '如AED提示需要除颤，确认无人接触患者后，按下电击按钮。电击后立即继续CPR。',
          warning: '电击瞬间确保无人接触患者，包括床或担架。',
          tips: ['大声警告', '确认安全后按钮', '电击后立即CPR'],
        },
        {
          title: '持续监护',
          description: '每2分钟，AED会重新分析心律。按照提示继续CPR或除颤，直到专业人员到达。',
          tips: ['保持AED开启', '按照提示操作', '不要移除电极片'],
        },
      ],
    },
    {
      id: 3,
      category: 'bleeding',
      title: '外伤出血的止血方法',
      description: '学会正确的止血技术,有效控制出血',
      image: 'https://images.unsplash.com/photo-1765233181361-a11f1e5b3c69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwdGVhbSUyMGVtZXJnZW5jeXxlbnwxfHx8fDE3NzUwMDY2Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      steps: [
        {
          title: '评估出血情况',
          description: '快速评估出血量和位置。大量出血会危及生命，需立即处理。观察血液颜色和流速。',
          tips: ['鲜红色喷射状=动脉出血', '暗红色涌出=静脉出血'],
        },
        {
          title: '直接按压止血',
          description: '用干净的纱布或布料直接按压伤口，保持5-15分钟不要松开。这是最有效的止血方法。',
          warning: '不要频繁查看伤口，会影响止血效果。',
          tips: ['用力按压', '不要松开', '血液浸透加一层'],
        },
        {
          title: '抬高患肢',
          description: '在保持按压的同时，将受伤部位抬高至高于心脏位置。这可以减少出血量。',
          tips: ['高于心脏', '继续按压', '让患者平躺'],
        },
        {
          title: '包扎固定',
          description: '出血减少后，用绷带包扎固定。松紧适度，不影响远端血液循环。',
          warning: '包扎过紧会导致肢体缺血，过松起不到止血效果。',
          tips: ['适度松紧', '检查远端脉搏', '观察肤色'],
        },
        {
          title: '严重出血处理',
          description: '如出血无法控制，可在上臂或大腿使用止血带。记录使用时间，每小时松开一次。',
          warning: '止血带使用时间过长会导致肢体坏死，尽快送医！',
          tips: ['仅用于四肢', '记录时间', '尽快就医'],
        },
      ],
    },
  ];

  const filteredArticles = articles.filter((article) => {
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-600 via-green-700 to-emerald-800"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-white mb-6">
              <BookOpen className="w-4 h-4" />
              <span>交互式学习</span>
            </div>
            <h1 className="text-5xl md:text-6xl text-white mb-6">急救知识库</h1>
            <p className="text-xl text-green-50 leading-relaxed">
              通过交互式指导学习实用的急救技能，在关键时刻挽救生命
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="relative -mt-8 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-6">
            {/* Search */}
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索急救知识..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center gap-2 px-5 py-3 rounded-xl transition-all ${
                      selectedCategory === category.id
                        ? `bg-gradient-to-r ${category.color} text-white shadow-md`
                        : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="font-medium">{category.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Results Count */}
            <div className="mt-6 pt-6 border-t border-gray-100">
              <p className="text-sm text-gray-600">
                找到 <span className="font-semibold text-green-600 text-lg">{filteredArticles.length}</span> 篇急救知识
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredArticles.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <AlertCircle className="w-10 h-10 text-gray-400" />
              </div>
              <p className="text-gray-600 text-lg">未找到相关急救知识</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article) => {
                const category = categories.find(c => c.id === article.category);
                const CategoryIcon = category?.icon;
                return (
                  <button
                    key={article.id}
                    onClick={() => setSelectedArticle(article.id)}
                    className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all text-left"
                  >
                    <div className="relative overflow-hidden h-56">
                      <ImageWithFallback
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className={`absolute top-4 left-4 bg-gradient-to-r ${category?.color} text-white px-4 py-2 rounded-lg shadow-lg backdrop-blur-sm`}>
                        <div className="flex items-center gap-2">
                          {CategoryIcon && <CategoryIcon className="w-4 h-4" />}
                          <span className="text-sm font-medium">{category?.name}</span>
                        </div>
                      </div>
                      <div className="absolute bottom-4 right-4">
                        <div className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-green-500 transition-colors">
                          <Play className="w-6 h-6 text-green-600 group-hover:text-white ml-0.5" />
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-semibold mb-3 group-hover:text-green-600 transition-colors">{article.title}</h3>
                      <p className="text-gray-600 mb-4">{article.description}</p>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">{article.steps.length} 个步骤</span>
                        <span className="text-green-600 font-medium flex items-center gap-1">
                          开始学习 →
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Warning */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-orange-500"></div>
            <div className="relative p-8 md:p-12">
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <AlertCircle className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="text-white">
                  <h3 className="text-2xl font-semibold mb-3">重要提示</h3>
                  <p className="text-yellow-50 leading-relaxed">
                    以上急救知识仅供参考学习。在实际紧急情况下,请第一时间拨打120急救电话,并在专业人员指导下进行急救操作。建议参加正规的急救培训课程,获得专业指导。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Guide Modal */}
      {selectedArticle !== null && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="my-8 max-w-3xl w-full animate-in zoom-in-95 duration-200">
            <div className="relative">
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute -top-4 -right-4 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors z-10"
              >
                ✕
              </button>
              {(() => {
                const article = articles.find(a => a.id === selectedArticle);
                return article ? (
                  <InteractiveStepGuide
                    title={article.title}
                    steps={article.steps}
                    color={categories.find(c => c.id === article.category)?.color}
                  />
                ) : null;
              })()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}