import React, { useEffect, useState } from 'react';
import { Download, Share2, Flame, Target, Sparkles, Loader2, Users, Heart, Star, Plus, Scan, Search, MapPin, User as UserIcon, MessageCircle, Smile, Mic, ChevronLeft } from 'lucide-react';
import { BarChart, Bar, XAxis, ResponsiveContainer, Cell, Tooltip } from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { generateDanceReview } from '../lib/gemini';
import { WeeklyStats, Buddy, Message } from '../types';
import { useI18n } from '../App';

const MOCK_STATS: WeeklyStats = {
  totalHours: 12.5,
  calories: 3420,
  mainStyle: 'Jazz Funk',
  aiReview: '',
  dailyHours: [
    { day: 'Mon', hours: 1.5 },
    { day: 'Tue', hours: 2.0 },
    { day: 'Wed', hours: 0 },
    { day: 'Thu', hours: 3.5 },
    { day: 'Fri', hours: 2.5 },
    { day: 'Sat', hours: 3.0 },
    { day: 'Sun', hours: 0 },
  ],
};

const MOCK_BUDDIES: Buddy[] = [
  { id: '1', name: 'Mimi', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mimi', status: '正在练舞', bio: 'Dance is life', qrCode: '' },
  { id: '2', name: 'Lulu', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lulu', status: '刚下课', bio: 'Urban lover', qrCode: '' },
  { id: '3', name: 'Coco', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Coco', status: '离线', bio: 'Jazz funk enthusiast', qrCode: '' },
];

interface BuddiesViewProps {
  onProfileClick: () => void;
}

export default function BuddiesView({ onProfileClick }: BuddiesViewProps) {
  const { t } = useI18n();
  const [stats, setStats] = useState<WeeklyStats>(MOCK_STATS);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'list' | 'summary'>('list');
  const [selectedBuddy, setSelectedBuddy] = useState<Buddy | null>(null);
  const [showAddFriend, setShowAddFriend] = useState(false);

  useEffect(() => {
    async function fetchReview() {
      const review = await generateDanceReview({
        totalHours: stats.totalHours,
        calories: stats.calories,
        mainStyle: stats.mainStyle,
        classesCount: 8,
      });
      setStats(prev => ({ ...prev, aiReview: review }));
      setLoading(false);
    }
    fetchReview();
  }, []);

  if (selectedBuddy) {
    return <ChatView buddy={selectedBuddy} onBack={() => setSelectedBuddy(null)} />;
  }

  return (
    <div className="px-5 py-6 pb-24">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-3">
          <button 
            onClick={onProfileClick}
            className="w-10 h-10 rounded-full bg-cool-gray border border-white/10 flex items-center justify-center text-sunny-yellow hover:bg-white/5 transition-all"
          >
            <UserIcon size={20} />
          </button>
          <button 
            onClick={() => setShowAddFriend(true)}
            className="w-10 h-10 rounded-full bg-sunny-yellow flex items-center justify-center text-black hover:bg-sunny-orange transition-all"
          >
            <Plus size={20} />
          </button>
        </div>
        <div className="flex bg-cool-gray p-1 rounded-2xl border border-white/5">
          <button 
            onClick={() => setActiveTab('list')}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${activeTab === 'list' ? 'bg-sunny-yellow text-black shadow-lg' : 'text-gray-500'}`}
          >
            {t.buddy_list}
          </button>
          <button 
            onClick={() => setActiveTab('summary')}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${activeTab === 'summary' ? 'bg-sunny-yellow text-black shadow-lg' : 'text-gray-500'}`}
          >
            {t.weekly_summary}
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {showAddFriend ? (
          <motion.div
            key="add-friend"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="sunny-card p-6 mb-6"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-black text-sunny-yellow uppercase tracking-tighter">{t.add_buddy}</h3>
              <button onClick={() => setShowAddFriend(false)} className="text-gray-500 text-xs font-bold uppercase">{t.close}</button>
            </div>
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input type="text" placeholder={t.search_id} className="w-full sunny-input pl-12 py-3" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <button className="sunny-button py-3 text-xs uppercase tracking-widest">
                  <Scan size={16} className="mr-2" /> {t.scan}
                </button>
                <button className="bg-cool-gray border border-white/10 text-white font-bold rounded-2xl py-3 text-xs flex items-center justify-center uppercase tracking-widest">
                  <MapPin size={16} className="mr-2 text-sunny-yellow" /> {t.nearby}
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {activeTab === 'summary' ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="sunny-card p-6 relative overflow-hidden">
            <div className="absolute -top-4 -right-4 opacity-10 rotate-12">
              <Star size={80} fill="#FFD600" />
            </div>
            
            <div className="text-center mb-8">
              <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-1">{t.weekly_summary}</p>
              <div className="flex items-baseline justify-center">
                <h2 className="text-5xl font-black text-sunny-yellow tracking-tighter">{stats.totalHours}</h2>
                <span className="text-xl font-bold ml-1 text-sunny-orange">h</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                <div className="flex items-center text-sunny-orange mb-1">
                  <Flame size={14} className="mr-1" />
                  <p className="text-[10px] font-bold uppercase">{t.calories}</p>
                </div>
                <p className="text-lg font-bold text-white">{stats.calories.toLocaleString()} <span className="text-xs font-normal opacity-40">kcal</span></p>
              </div>
              <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                <div className="flex items-center text-dance-blue mb-1">
                  <Target size={14} className="mr-1" />
                  <p className="text-[10px] font-bold uppercase">{t.main_style}</p>
                </div>
                <p className="text-lg font-bold text-white">{stats.mainStyle}</p>
              </div>
            </div>

            <div className="h-32 w-full mb-6">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.dailyHours}>
                  <XAxis 
                    dataKey="day" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#4B5563', fontSize: 10, fontWeight: 'bold' }} 
                  />
                  <Bar dataKey="hours" radius={[6, 6, 0, 0]}>
                    {stats.dailyHours.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.hours > 0 ? '#FFD600' : '#1E1E1E'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-sunny-yellow/5 rounded-2xl p-4 border border-sunny-yellow/20 relative">
              <div className="absolute -top-3 -left-2 bg-sunny-yellow px-2 py-0.5 rounded-full flex items-center">
                <Sparkles size={10} className="text-black mr-1" />
                <span className="text-[10px] font-black text-black uppercase">{t.ai_review}</span>
              </div>
              {loading ? (
                <div className="flex items-center space-x-2 text-sunny-yellow py-2">
                  <Loader2 size={16} className="animate-spin" />
                  <span className="text-xs italic">{t.analyzing}</span>
                </div>
              ) : (
                <p className="text-sm font-medium leading-relaxed text-gray-300 italic pt-1">
                  “{stats.aiReview}”
                </p>
              )}
            </div>

            <div className="mt-8 flex space-x-3">
              <button className="flex-1 sunny-button py-3 text-sm uppercase tracking-widest">
                <Download size={16} className="mr-2" /> {t.save_image}
              </button>
              <button className="flex-1 bg-cool-gray border border-white/10 text-white py-3 rounded-2xl font-bold text-sm flex items-center justify-center hover:bg-white/5 transition-colors uppercase tracking-widest">
                <Share2 size={16} className="mr-2" /> {t.share}
              </button>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {MOCK_BUDDIES.map((buddy) => (
            <div 
              key={buddy.id} 
              onClick={() => setSelectedBuddy(buddy)}
              className="sunny-card p-4 flex items-center justify-between cursor-pointer hover:border-sunny-yellow/30 transition-all"
            >
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <img src={buddy.avatar} className="w-12 h-12 rounded-full border-2 border-sunny-yellow bg-cool-gray" alt={buddy.name} referrerPolicy="no-referrer" />
                  <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-cool-black ${buddy.status === '离线' ? 'bg-gray-600' : 'bg-green-500'}`}></div>
                </div>
                <div>
                  <h3 className="font-bold text-white">{buddy.name}</h3>
                  <p className="text-xs text-gray-500">{buddy.status}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <button className="p-2 text-sunny-yellow hover:bg-white/5 rounded-full transition-colors">
                  <MessageCircle size={20} />
                </button>
                <button className="p-2 text-sunny-orange hover:bg-white/5 rounded-full transition-colors">
                  <Heart size={20} />
                </button>
              </div>
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
}

function ChatView({ buddy, onBack }: { buddy: Buddy, onBack: () => void }) {
  const { t } = useI18n();
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', senderId: buddy.id, text: 'Hey! Ready for the session today?', type: 'text', timestamp: Date.now() - 3600000 },
    { id: '2', senderId: 'me', text: 'Yeah, see you at 6!', type: 'text', timestamp: Date.now() - 1800000 },
  ]);
  const [inputText, setInputText] = useState('');

  const sendMessage = () => {
    if (!inputText.trim()) return;
    setMessages([...messages, { id: Date.now().toString(), senderId: 'me', text: inputText, type: 'text', timestamp: Date.now() }]);
    setInputText('');
  };

  return (
    <div className="flex flex-col h-screen bg-cool-black">
      <div className="p-5 flex items-center border-b border-white/5 glass-panel">
        <button onClick={onBack} className="mr-4 p-2 -ml-2 text-sunny-yellow hover:bg-white/5 rounded-full">
          <ChevronLeft size={24} />
        </button>
        <div className="flex items-center space-x-3">
          <img src={buddy.avatar} className="w-10 h-10 rounded-full border border-sunny-yellow" alt={buddy.name} referrerPolicy="no-referrer" />
          <div>
            <h3 className="font-bold text-white">{buddy.name}</h3>
            <p className="text-[10px] text-green-500 font-bold uppercase tracking-widest">{buddy.status}</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.senderId === 'me' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[70%] p-4 rounded-2xl text-sm font-medium ${
              msg.senderId === 'me' 
                ? 'bg-sunny-yellow text-black rounded-tr-none' 
                : 'bg-cool-gray text-white border border-white/5 rounded-tl-none'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <div className="p-5 pb-10 border-t border-white/5 glass-panel">
        <div className="flex items-center space-x-3">
          <button className="p-2 text-gray-500 hover:text-sunny-yellow transition-colors">
            <Mic size={20} />
          </button>
          <div className="flex-1 relative">
            <input 
              type="text" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder={t.chat_placeholder} 
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-sm outline-none focus:border-sunny-yellow transition-all"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-sunny-yellow">
              <Smile size={20} />
            </button>
          </div>
          <button 
            onClick={sendMessage}
            className="w-10 h-10 rounded-full bg-sunny-yellow flex items-center justify-center text-black hover:bg-sunny-orange transition-all"
          >
            <Plus size={20} className="rotate-45" />
          </button>
        </div>
      </div>
    </div>
  );
}
