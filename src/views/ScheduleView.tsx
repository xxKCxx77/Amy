import React, { useState } from 'react';
import { Plus, Calendar as CalendarIcon, Timer, Heart, ChevronLeft } from 'lucide-react';
import { DanceClass } from '../types';
import ClassCard from '../components/ClassCard';
import Calendar from '../components/Calendar';
import { motion, AnimatePresence } from 'motion/react';
import { format, isSameDay } from 'date-fns';
import { useI18n } from '../App';

interface ScheduleViewProps {
  classes: DanceClass[];
  onAddClick: () => void;
}

export default function ScheduleView({ classes, onAddClick }: ScheduleViewProps) {
  const { t } = useI18n();
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const filteredClasses = classes.filter(c => isSameDay(new Date(c.date), selectedDate));

  return (
    <div className="px-5 py-6 pb-24">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-black text-sunny-yellow flex items-center uppercase tracking-tighter">
          {t.schedule} <Heart size={20} fill="currentColor" className="ml-2" />
        </h1>
        <div className="flex space-x-3">
          <button 
            onClick={() => setShowCalendar(!showCalendar)}
            className={`p-2.5 rounded-2xl transition-all shadow-lg active:scale-95 ${
              showCalendar 
                ? 'bg-sunny-yellow text-black' 
                : 'bg-cool-gray border border-white/10 text-white'
            }`}
          >
            <CalendarIcon size={20} />
          </button>
          <button 
            onClick={onAddClick}
            className="sunny-button p-2.5 rounded-2xl shadow-lg shadow-sunny-yellow/20"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {showCalendar ? (
          <motion.div
            key="calendar"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-8"
          >
            <Calendar 
              selectedDate={selectedDate} 
              onDateSelect={(date) => {
                setSelectedDate(date);
                setShowCalendar(false);
              }} 
              classes={classes}
            />
          </motion.div>
        ) : (
          <motion.div
            key="date-info"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-8 flex items-center justify-between"
          >
            <div className="flex items-baseline space-x-2">
              <span className="text-4xl font-black text-white">{format(selectedDate, 'dd')}</span>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-sunny-yellow uppercase tracking-widest">
                  {format(selectedDate, 'EEEE')}
                </span>
                <span className="text-xs font-medium text-gray-500">
                  {format(selectedDate, 'MMMM yyyy')}
                </span>
              </div>
            </div>
            <button 
              onClick={() => setSelectedDate(new Date())}
              className="text-[10px] font-bold text-gray-400 uppercase tracking-widest hover:text-white transition-colors"
            >
              {t.today}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Class List */}
      <div className="space-y-6">
        {filteredClasses.length > 0 ? (
          filteredClasses.map((c) => (
            <div key={c.id}>
              <ClassCard danceClass={c} />
            </div>
          ))
        ) : (
          <div className="text-center py-20 text-gray-600">
            <div className="text-5xl mb-6 opacity-20">🕺</div>
            <p className="font-bold text-lg mb-2">No classes scheduled</p>
            <p className="text-sm mb-6">Time to hit the studio or add a new session!</p>
            <button 
              onClick={onAddClick}
              className="text-sunny-yellow font-black text-sm border-b-2 border-sunny-yellow pb-1 hover:text-sunny-orange hover:border-sunny-orange transition-all uppercase tracking-widest"
            >
              + {t.add_class}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
