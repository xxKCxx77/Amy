import React from 'react';
import { Calendar, Users, Heart } from 'lucide-react';
import { View } from '../types';
import { motion } from 'motion/react';

interface BottomNavProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export default function BottomNav({ currentView, onViewChange }: BottomNavProps) {
  const items = [
    { id: 'schedule', label: 'Schedule', icon: Calendar },
    { id: 'buddies', label: 'Buddies', icon: Users },
  ] as const;

  return (
    <nav className="glass-panel border-t border-white/5 px-6 py-4 pb-8 flex justify-around items-center z-50 rounded-t-[32px] shadow-2xl">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = currentView === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`flex flex-col items-center space-y-1.5 transition-all duration-300 relative group ${
              isActive ? 'text-sunny-yellow scale-110' : 'text-gray-500 hover:text-white'
            }`}
          >
            <div className={`p-2 rounded-2xl transition-all ${isActive ? 'bg-sunny-yellow/10 shadow-lg shadow-sunny-yellow/5' : ''}`}>
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span className={`text-[10px] font-black tracking-widest uppercase transition-all ${
              isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
            }`}>
              {item.label}
            </span>
            {isActive && (
              <motion.div 
                layoutId="activeTab"
                className="absolute -bottom-2 w-1 h-1 rounded-full bg-sunny-yellow"
              />
            )}
          </button>
        );
      })}
    </nav>
  );
}
