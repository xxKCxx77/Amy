import React from 'react';
import { 
  format, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  isSameMonth, 
  isSameDay, 
  addMonths, 
  subMonths 
} from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DanceClass } from '../types';

interface CalendarProps {
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
  classes: DanceClass[];
}

export default function Calendar({ selectedDate, onDateSelect, classes }: CalendarProps) {
  const [currentMonth, setCurrentMonth] = React.useState(new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 }); // Monday start
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const calendarDays = eachDayOfInterval({
    start: startDate,
    end: endDate,
  });

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const getClassesForDay = (day: Date) => {
    return classes.filter(c => isSameDay(new Date(c.date), day));
  };

  return (
    <div className="sunny-card p-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-sunny-yellow">
          {format(currentMonth, 'MMMM yyyy')}
        </h2>
        <div className="flex space-x-2">
          <button onClick={prevMonth} className="p-2 hover:bg-white/5 rounded-full">
            <ChevronLeft size={20} />
          </button>
          <button onClick={nextMonth} className="p-2 hover:bg-white/5 rounded-full">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {['一', '二', '三', '四', '五', '六', '日'].map(day => (
          <div key={day} className="text-center text-[10px] font-bold text-gray-500 uppercase py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((day, i) => {
          const dayClasses = getClassesForDay(day);
          const isSelected = isSameDay(day, selectedDate);
          const isCurrentMonth = isSameMonth(day, monthStart);

          return (
            <button
              key={i}
              onClick={() => onDateSelect(day)}
              className={`
                relative h-12 flex flex-col items-center justify-center rounded-xl transition-all
                ${isSelected ? 'bg-sunny-yellow text-black font-bold' : 'hover:bg-white/5'}
                ${!isCurrentMonth ? 'opacity-20' : ''}
              `}
            >
              <span className="text-sm">{format(day, 'd')}</span>
              {dayClasses.length > 0 && !isSelected && (
                <div className="absolute bottom-1.5 flex space-x-0.5">
                  {dayClasses.slice(0, 3).map((_, idx) => (
                    <div key={idx} className="w-1 h-1 rounded-full bg-sunny-orange" />
                  ))}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
