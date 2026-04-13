/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, createContext, useContext } from 'react';
import { View, DanceClass, User } from './types';
import { INITIAL_CLASSES } from './constants';
import BottomNav from './components/BottomNav';
import ScheduleView from './views/ScheduleView';
import AddClassView from './views/AddClassView';
import BuddiesView from './views/BuddiesView';
import ProfileView from './views/ProfileView';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, Battery, Wifi, Signal } from 'lucide-react';
import { Language, translations } from './lib/i18n';

interface LanguageContextType {
  lang: Language;
  setLang: (l: Language) => void;
  t: typeof translations.zh;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useI18n = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useI18n must be used within LanguageProvider');
  return context;
};

const CURRENT_USER: User = {
  id: 'DB888',
  name: 'Dance King',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=DanceKing',
  bio: 'Keep dancing, keep moving. Street dance lover since 2015.',
  qrCode: 'dancebuddy:DB888',
  phone: '138****8888'
};

export default function App() {
  const [currentView, setCurrentView] = useState<View>('schedule');
  const [classes, setClasses] = useState<DanceClass[]>(INITIAL_CLASSES);
  const [user, setUser] = useState<User>(CURRENT_USER);
  const [lang, setLang] = useState<Language>('zh');

  const t = translations[lang];

  const handleAddClass = (newClass: DanceClass) => {
    setClasses([newClass, ...classes]);
    setCurrentView('schedule');
  };

  const renderView = () => {
    switch (currentView) {
      case 'schedule':
        return <ScheduleView classes={classes} onAddClick={() => setCurrentView('add')} />;
      case 'add':
        return <AddClassView onBack={() => setCurrentView('schedule')} onSave={handleAddClass} />;
      case 'buddies':
        return <BuddiesView onProfileClick={() => setCurrentView('profile')} />;
      case 'profile':
        return <ProfileView user={user} onBack={() => setCurrentView('buddies')} onLogout={() => console.log('Logout')} />;
      default:
        return <ScheduleView classes={classes} onAddClick={() => setCurrentView('add')} />;
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      <div className="min-h-screen bg-black font-sans text-white selection:bg-sunny-yellow selection:text-black">
        <div className="max-w-md mx-auto bg-cool-black min-h-screen shadow-2xl relative overflow-hidden flex flex-col">
          {/* Status Bar Mock */}
          <div className="h-12 px-6 flex justify-between items-center text-[10px] font-black text-white/40 tracking-widest z-50 bg-cool-black/80 backdrop-blur-sm sticky top-0">
            <span>09:41</span>
            <div className="flex items-center space-x-1.5">
              <Signal size={10} />
              <Wifi size={10} />
              <Battery size={10} />
            </div>
          </div>

          <main className="flex-1 overflow-y-auto scrollbar-hide relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentView}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="h-full"
              >
                {renderView()}
              </motion.div>
            </AnimatePresence>
          </main>

          {currentView !== 'add' && currentView !== 'profile' && (
            <BottomNav currentView={currentView} onViewChange={setCurrentView} />
          )}
        </div>
      </div>
    </LanguageContext.Provider>
  );
}
