import React, { useState } from 'react';
import { ChevronLeft, Camera, QrCode, Phone, LogOut, User as UserIcon, Edit3, Save, Heart, Languages } from 'lucide-react';
import { User } from '../types';
import { motion } from 'motion/react';
import { useI18n } from '../App';

interface ProfileViewProps {
  user: User;
  onBack: () => void;
  onLogout: () => void;
}

export default function ProfileView({ user, onBack, onLogout }: ProfileViewProps) {
  const { lang, setLang, t } = useI18n();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState(user);
  const [showQR, setShowQR] = useState(false);

  const handleSave = () => {
    setIsEditing(false);
  };

  return (
    <div className="bg-cool-black min-h-screen pb-24">
      <div className="p-5">
        <div className="flex justify-between items-center mb-10">
          <button onClick={onBack} className="p-2 -ml-2 text-sunny-yellow hover:bg-white/5 rounded-full">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-xl font-black text-white uppercase tracking-tighter">{t.profile}</h1>
          <button 
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            className="text-sunny-yellow"
          >
            {isEditing ? <Save size={20} /> : <Edit3 size={20} />}
          </button>
        </div>

        <div className="flex flex-col items-center mb-10">
          <div className="relative mb-4">
            <img 
              src={profile.avatar} 
              className="w-28 h-28 rounded-full border-4 border-sunny-yellow shadow-2xl shadow-sunny-yellow/20" 
              alt={profile.name} 
              referrerPolicy="no-referrer"
            />
            {isEditing && (
              <button className="absolute bottom-0 right-0 bg-sunny-yellow text-black p-2 rounded-full shadow-lg">
                <Camera size={16} />
              </button>
            )}
          </div>
          {isEditing ? (
            <input 
              type="text" 
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="text-2xl font-black text-center bg-transparent border-b-2 border-sunny-yellow outline-none text-white w-full max-w-[200px]"
            />
          ) : (
            <h2 className="text-2xl font-black text-white">{profile.name}</h2>
          )}
          <p className="text-xs text-sunny-orange font-bold mt-1">{t.id}: {profile.id}</p>
        </div>

        <div className="space-y-6">
          <div className="sunny-card p-6">
            <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">{t.about_me}</label>
            {isEditing ? (
              <textarea 
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                className="w-full bg-transparent border-none outline-none text-sm text-gray-300 resize-none h-20"
                placeholder="Tell us about your dance journey..."
              />
            ) : (
              <p className="text-sm text-gray-300 leading-relaxed">{profile.bio}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => setShowQR(true)}
              className="sunny-card p-6 flex flex-col items-center space-y-2 hover:border-sunny-yellow/30 transition-all"
            >
              <QrCode size={24} className="text-sunny-yellow" />
              <span className="text-[10px] font-black text-white uppercase">{t.my_qr}</span>
            </button>
            <button className="sunny-card p-6 flex flex-col items-center space-y-2 hover:border-sunny-yellow/30 transition-all">
              <Phone size={24} className="text-sunny-yellow" />
              <span className="text-[10px] font-black text-white uppercase">{t.phone_bind}</span>
            </button>
          </div>

          <div className="sunny-card p-6 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Languages size={20} className="text-sunny-yellow" />
              <span className="text-sm font-bold text-white">{t.language}</span>
            </div>
            <div className="flex bg-black/40 p-1 rounded-xl border border-white/5">
              <button 
                onClick={() => setLang('zh')}
                className={`px-3 py-1 rounded-lg text-[10px] font-black transition-all ${lang === 'zh' ? 'bg-sunny-yellow text-black' : 'text-gray-500'}`}
              >
                中文
              </button>
              <button 
                onClick={() => setLang('en')}
                className={`px-3 py-1 rounded-lg text-[10px] font-black transition-all ${lang === 'en' ? 'bg-sunny-yellow text-black' : 'text-gray-500'}`}
              >
                EN
              </button>
            </div>
          </div>

          <button 
            onClick={onLogout}
            className="w-full bg-red-500/10 border border-red-500/20 text-red-500 font-black py-4 rounded-2xl flex items-center justify-center space-x-2 hover:bg-red-500/20 transition-all"
          >
            <LogOut size={20} />
            <span className="uppercase tracking-widest text-sm">{t.logout}</span>
          </button>
        </div>
      </div>

      {showQR && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-10">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white p-8 rounded-[40px] flex flex-col items-center w-full max-w-sm"
          >
            <h3 className="text-black font-black text-xl mb-6 uppercase tracking-tighter">{t.scan_to_add}</h3>
            <div className="bg-cool-black p-4 rounded-3xl mb-6">
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=dancebuddy:${profile.id}`} 
                className="w-48 h-48" 
                alt="QR Code" 
              />
            </div>
            <div className="flex items-center space-x-3 mb-8">
              <img src={profile.avatar} className="w-10 h-10 rounded-full border-2 border-sunny-yellow" alt={profile.name} />
              <div>
                <p className="text-black font-black">{profile.name}</p>
                <p className="text-gray-400 text-[10px] font-bold">{t.id}: {profile.id}</p>
              </div>
            </div>
            <button 
              onClick={() => setShowQR(false)}
              className="w-full bg-black text-white font-black py-4 rounded-2xl uppercase tracking-widest"
            >
              {t.close}
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
