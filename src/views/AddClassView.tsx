import React, { useState } from 'react';
import { ChevronLeft, Music, Lock, Users, Globe, Save, Heart, Calendar } from 'lucide-react';
import { DanceClass } from '../types';
import { format } from 'date-fns';
import { useI18n } from '../App';

interface AddClassViewProps {
  onBack: () => void;
  onSave: (newClass: DanceClass) => void;
}

export default function AddClassView({ onBack, onSave }: AddClassViewProps) {
  const { t } = useI18n();
  const [formData, setFormData] = useState<Partial<DanceClass>>({
    style: '',
    name: '',
    teacher: '',
    startTime: '',
    endTime: '',
    studio: '',
    location: '',
    privacy: 'private',
    musicLink: '',
    date: format(new Date(), 'yyyy-MM-dd'),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.style || !formData.date) return;
    
    onSave({
      ...formData,
      id: Math.random().toString(36).substr(2, 9),
    } as DanceClass);
  };

  return (
    <div className="bg-cool-black min-h-screen pb-24">
      <div className="p-5">
        <div className="flex items-center mb-8">
          <button onClick={onBack} className="mr-4 p-2 -ml-2 text-sunny-yellow hover:bg-white/5 rounded-full transition-colors">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-xl font-black text-white flex items-center uppercase tracking-tighter">
            {t.add_class} <Heart size={18} fill="#FFD600" className="ml-2 text-sunny-yellow" />
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-5">
            <div>
              <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2">{t.class_name}</label>
              <input 
                type="text" 
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full sunny-input" 
                placeholder="e.g. Hiphop Foundation"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2">{t.style}</label>
                <input 
                  type="text" 
                  required
                  value={formData.style}
                  onChange={(e) => setFormData({ ...formData, style: e.target.value })}
                  className="w-full sunny-input" 
                  placeholder="Jazz, Urban..."
                />
              </div>
              <div>
                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2">{t.teacher}</label>
                <input 
                  type="text" 
                  value={formData.teacher}
                  onChange={(e) => setFormData({ ...formData, teacher: e.target.value })}
                  className="w-full sunny-input" 
                  placeholder="Teacher Name"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2">{t.date}</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-sunny-yellow" size={18} />
                <input 
                  type="date" 
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full sunny-input pl-12" 
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2">{t.start_time}</label>
                <input 
                  type="time" 
                  value={formData.startTime}
                  onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                  className="w-full sunny-input" 
                />
              </div>
              <div>
                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2">{t.end_time}</label>
                <input 
                  type="time" 
                  value={formData.endTime}
                  onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                  className="w-full sunny-input" 
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2">{t.music_link}</label>
              <div className="flex items-center bg-cool-gray border-2 border-white/5 rounded-2xl p-4 focus-within:border-sunny-yellow transition-all">
                <Music size={18} className="text-red-500 mr-2.5" />
                <input 
                  type="url" 
                  value={formData.musicLink}
                  onChange={(e) => setFormData({ ...formData, musicLink: e.target.value })}
                  className="bg-transparent text-sm w-full outline-none text-white" 
                  placeholder="Paste music URL"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2">{t.privacy}</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'private', label: t.private, icon: Lock },
                  { id: 'buddies', label: t.buddies_only, icon: Users },
                  { id: 'public', label: t.public, icon: Globe },
                ].map((item) => {
                  const Icon = item.icon;
                  const isActive = formData.privacy === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, privacy: item.id as any })}
                      className={`flex flex-col items-center py-3 rounded-2xl border-2 transition-all ${
                        isActive 
                          ? 'bg-sunny-yellow/10 border-sunny-yellow text-sunny-yellow shadow-lg shadow-sunny-yellow/5' 
                          : 'bg-cool-gray border-white/5 text-gray-500 hover:border-white/10'
                      }`}
                    >
                      <Icon size={18} className="mb-1" />
                      <span className="text-[10px] font-black">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-8">
            <button 
              type="submit"
              className="w-full sunny-button py-4 text-lg shadow-lg shadow-sunny-yellow/20 uppercase tracking-widest"
            >
              <Save size={20} className="mr-2" />
              <span>{t.save_class}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
