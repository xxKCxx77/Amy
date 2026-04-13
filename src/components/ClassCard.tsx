import React from 'react';
import { Clock, MapPin, Music, Video, Users as UsersIcon, Heart, Star } from 'lucide-react';
import { DanceClass } from '../types';
import { motion } from 'motion/react';

interface ClassCardProps {
  danceClass: DanceClass;
}

export default function ClassCard({ danceClass }: ClassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="sunny-card p-5 relative overflow-hidden group hover:border-sunny-yellow/30 transition-all"
    >
      <div className="absolute -top-2 -right-2 opacity-10 rotate-12 group-hover:rotate-45 transition-transform duration-500">
        <Star size={60} fill="#FFD600" />
      </div>

      <div className="flex justify-between items-start mb-4">
        <span className="text-[10px] font-black text-black bg-sunny-yellow px-3 py-1 rounded-full uppercase tracking-widest shadow-lg shadow-sunny-yellow/20">
          {danceClass.style}
        </span>
        {danceClass.privacy === 'buddies' && (
          <UsersIcon size={14} className="text-sunny-orange" title="Buddies Only" />
        )}
      </div>
      
      <h3 className="font-black text-xl text-white mb-2 tracking-tight">{danceClass.name}</h3>
      
      <div className="flex flex-col space-y-2 mb-6">
        <div className="flex items-center text-xs font-bold text-gray-400">
          <Clock size={14} className="mr-2 text-sunny-yellow" />
          <span>{danceClass.startTime} - {danceClass.endTime}</span>
        </div>
        <div className="flex items-center text-xs font-bold text-gray-400">
          <MapPin size={14} className="mr-2 text-sunny-yellow" />
          <span>{danceClass.studio} · {danceClass.location}</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-5 border-t border-white/5">
        <div className="flex items-center">
          <div className="relative">
            <img 
              src={danceClass.teacherAvatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${danceClass.teacher}`} 
              className="w-10 h-10 rounded-full mr-3 border-2 border-sunny-yellow bg-cool-gray"
              alt={danceClass.teacher}
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-1 -right-1 bg-sunny-yellow rounded-full p-1 shadow-lg">
              <Heart size={8} fill="black" className="text-black" />
            </div>
          </div>
          <div>
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Teacher</p>
            <p className="text-sm font-bold text-white">{danceClass.teacher}</p>
          </div>
        </div>
        <div className="flex space-x-4">
          {danceClass.musicLink && (
            <a href={danceClass.musicLink} target="_blank" rel="noopener noreferrer" className="text-sunny-yellow hover:scale-125 transition-transform">
              <Music size={20} />
            </a>
          )}
          {danceClass.videoLink && (
            <a href={danceClass.videoLink} target="_blank" rel="noopener noreferrer" className="text-dance-blue hover:scale-125 transition-transform">
              <Video size={20} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
