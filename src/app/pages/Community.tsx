import { useState } from 'react';
import { Heart, MessageCircle, Share2, Clock, TrendingUp, Award, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Community() {
  const [activeTab, setActiveTab] = useState<'posts' | 'cases' | 'ranking'>('posts');

  const posts = [
    {
      id: 1,
      author: '张医生',
      avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&h=100&fit=crop',
      title: '家庭急救包必备物品清单',
      content: '分享一下我整理的家庭急救包必备物品，希望对大家有帮助。包括：创可贴、纱布、消毒液、剪刀...',
      image: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      likes: 328,
      comments: 45,
      time: '2小时前',
    },
    {
      id: 2,
      author: '李护士',
      avatar: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=100&h=100&fit=crop',
      title: 'CPR操作常见误区纠正',
      content: '在培训中发现很多人对CPR存在误解，今天来纠正几个常见错误。第一，按压深度要达到5-6cm...',
      image: 'https://images.unsplash.com/photo-1622115585848-1d5b6e8af4e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      likes: 567,
      comments: 89,
      time: '5小时前',
    },
    {
      id: 3,
      author: '王先生',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      title: '亲历心脏骤停急救全过程',
      content: '昨天在地铁站目睹并参与了一次心脏骤停急救，非常感谢平台的急救培训让我能够挽救一条生命...',
      likes: 892,
      comments: 134,
      time: '1天前',
    },
  ];

  const cases = [
    {
      id: 1,
      title: '老人突发心脏病，邻居及时施救',
      location: '北京朝阳区',
      time: '3小时前',
      result: '成功',
      image: 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
    },
    {
      id: 2,
      title: '儿童游泳池溺水，教练CPR救回',
      location: '上海浦东区',
      time: '1天前',
      result: '成功',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
    },
  ];

  const ranking = [
    { rank: 1, name: '张医生', points: 8520, avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&h=100&fit=crop' },
    { rank: 2, name: '李护士', points: 7890, avatar: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=100&h=100&fit=crop' },
    { rank: 3, name: '王先生', points: 6543, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
    { rank: 4, name: '赵女士', points: 5678, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
    { rank: 5, name: '刘医生', points: 4932, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f5f7fa' }}>
      {/* Header */}
      <div className="bg-white border-b sticky top-16 z-10" style={{ borderColor: 'rgba(44,95,127,0.1)' }}>
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-xl font-semibold" style={{ color: '#2d3748' }}>急救社区</h1>
          <p className="text-sm text-gray-500 mt-0.5">分享经验 · 互相学习 · 共同进步</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b sticky top-[76px] z-10" style={{ borderColor: 'rgba(44,95,127,0.1)' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab('posts')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'posts'
                  ? 'border-current'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
              style={activeTab === 'posts' ? { borderColor: '#2c5f7f', color: '#2c5f7f' } : {}}
            >
              经验分享
            </button>
            <button
              onClick={() => setActiveTab('cases')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'cases'
                  ? 'border-current'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
              style={activeTab === 'cases' ? { borderColor: '#2c5f7f', color: '#2c5f7f' } : {}}
            >
              急救案例
            </button>
            <button
              onClick={() => setActiveTab('ranking')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'ranking'
                  ? 'border-current'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
              style={activeTab === 'ranking' ? { borderColor: '#2c5f7f', color: '#2c5f7f' } : {}}
            >
              贡献榜
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* 经验分享 */}
        {activeTab === 'posts' && (
          <div className="space-y-4">
            {posts.map((post) => (
              <div key={post.id} className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4 mb-4">
                  <img src={post.avatar} alt={post.author} className="w-12 h-12 rounded-full object-cover" />
                  <div className="flex-1">
                    <h3 className="font-medium text-sm" style={{ color: '#2d3748' }}>{post.author}</h3>
                    <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3" />
                      {post.time}
                    </p>
                  </div>
                </div>

                <h2 className="font-semibold mb-2" style={{ color: '#2d3748' }}>{post.title}</h2>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{post.content}</p>

                {post.image && (
                  <div className="rounded-xl overflow-hidden mb-4">
                    <ImageWithFallback src={post.image} alt={post.title} className="w-full h-48 object-cover" />
                  </div>
                )}

                <div className="flex items-center gap-5 text-gray-400">
                  <button className="flex items-center gap-1.5 text-sm hover:opacity-80 transition-opacity" style={{ color: '#8b9dc3' }}>
                    <Heart className="w-4 h-4" />
                    <span>{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-sm hover:opacity-80 transition-opacity" style={{ color: '#8b9dc3' }}>
                    <MessageCircle className="w-4 h-4" />
                    <span>{post.comments}</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-sm hover:opacity-80 transition-opacity" style={{ color: '#8b9dc3' }}>
                    <Share2 className="w-4 h-4" />
                    <span>分享</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 急救案例 */}
        {activeTab === 'cases' && (
          <div className="space-y-4">
            {cases.map((caseItem) => (
              <div key={caseItem.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="flex">
                  <div className="w-28 h-28 flex-shrink-0">
                    <ImageWithFallback src={caseItem.image} alt={caseItem.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-medium text-sm flex-1" style={{ color: '#2d3748' }}>{caseItem.title}</h3>
                      <span className="px-2 py-0.5 text-xs font-medium rounded-full flex-shrink-0 ml-2" style={{ backgroundColor: '#e8f5f0', color: '#5a9b7d' }}>
                        {caseItem.result}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mb-1">{caseItem.location}</p>
                    <p className="text-xs text-gray-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {caseItem.time}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 贡献榜 */}
        {activeTab === 'ranking' && (
          <div className="space-y-3">
            {ranking.map((user) => (
              <div
                key={user.rank}
                className={`bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all ${
                  user.rank <= 3 ? 'border-2' : ''
                }`}
                style={user.rank <= 3 ? { borderColor: '#d4c47a' } : {}}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center font-semibold text-sm flex-shrink-0 text-white"
                    style={{
                      backgroundColor:
                        user.rank === 1
                          ? '#c9a227'
                          : user.rank === 2
                          ? '#9aa5b1'
                          : user.rank === 3
                          ? '#b87333'
                          : '#e8eef3',
                      color: user.rank > 3 ? '#6b7785' : '#fff',
                    }}
                  >
                    {user.rank}
                  </div>
                  <img src={user.avatar} alt={user.name} className="w-11 h-11 rounded-full object-cover" />
                  <div className="flex-1">
                    <h3 className="font-medium text-sm" style={{ color: '#2d3748' }}>{user.name}</h3>
                    <p className="text-xs text-gray-500">贡献值：{user.points}</p>
                  </div>
                  {user.rank <= 3 && (
                    <Award className="w-5 h-5" style={{ color: user.rank === 1 ? '#c9a227' : user.rank === 2 ? '#9aa5b1' : '#b87333' }} />
                  )}
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}