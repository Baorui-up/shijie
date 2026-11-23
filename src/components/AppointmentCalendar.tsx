/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { Appointment } from '../types';

interface Props {
  appointments: Appointment[];
  isElderlyMode: boolean;
}

export default function AppointmentCalendar({ appointments, isElderlyMode }: Props) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const days = daysInMonth(year, month);
  const firstDay = firstDayOfMonth(year, month);

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  // Helper to check if a date has appointments
  const hasAppointment = (day: number) => {
    const dateStr = `${year}/${month + 1}/${day}`;
    // Simple match for localDateString format (might need normalization depending on locale)
    return appointments.some(app => {
      const appDate = new Date(app.date);
      return appDate.getFullYear() === year && 
             appDate.getMonth() === month && 
             appDate.getDate() === day;
    });
  };

  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];
  
  const containerClass = isElderlyMode 
    ? "bg-white p-8 rounded-[40px] shadow-xl border border-slate-100"
    : "bg-white p-6 rounded-3xl shadow-sm border border-slate-100";

  const titleClass = isElderlyMode ? "text-2xl font-black" : "text-lg font-bold";
  const dayHeaderClass = isElderlyMode ? "text-lg font-bold py-4" : "text-xs font-bold py-2";
  const dayCellClass = isElderlyMode ? "h-16 text-xl" : "h-12 text-sm";

  return (
    <div className={containerClass}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-xl bg-blue-50 text-blue-600 ${isElderlyMode ? 'p-3' : 'p-2'}`}>
            <CalendarIcon className={isElderlyMode ? "w-6 h-6" : "w-4 h-4"} />
          </div>
          <h2 className={`${titleClass} text-slate-900 tracking-tight`}>
            {year}年 {month + 1}月
          </h2>
        </div>
        <div className="flex gap-2">
          <button onClick={prevMonth} className="p-2 hover:bg-slate-50 rounded-full text-slate-400">
            <ChevronLeft className={isElderlyMode ? "w-8 h-8" : "w-5 h-5"} />
          </button>
          <button onClick={nextMonth} className="p-2 hover:bg-slate-50 rounded-full text-slate-400">
            <ChevronRight className={isElderlyMode ? "w-8 h-8" : "w-5 h-5"} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 text-center">
        {weekDays.map(d => (
          <div key={d} className={`${dayHeaderClass} text-slate-400 uppercase tracking-widest`}>{d}</div>
        ))}
        
        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`empty-${i}`} className={dayCellClass} />
        ))}
        
        {Array.from({ length: days }).map((_, i) => {
          const day = i + 1;
          const booked = hasAppointment(day);
          const isToday = new Date().getDate() === day && new Date().getMonth() === month && new Date().getFullYear() === year;

          return (
            <div 
              key={day} 
              className={`${dayCellClass} flex flex-col items-center justify-center relative cursor-pointer group`}
            >
              <div className={`
                z-10 font-bold transition-all
                ${isToday ? 'text-blue-600' : 'text-slate-700'}
                ${booked ? 'scale-110' : ''}
              `}>
                {day}
              </div>
              {booked && (
                <motion.div 
                  layoutId={`dot-${day}`}
                  className={`absolute bg-blue-600 rounded-full ${isElderlyMode ? 'w-10 h-10' : 'w-8 h-8'} opacity-10`}
                />
              )}
              {booked && (
                <div className="absolute bottom-1 w-1.5 h-1.5 bg-blue-600 rounded-full" />
              )}
            </div>
          );
        })}
      </div>

      {appointments.length > 0 && (
        <div className="mt-6 pt-6 border-t border-slate-50 flex items-center gap-2 text-slate-400">
          <div className="w-2 h-2 bg-blue-600 rounded-full" />
          <span className={`${isElderlyMode ? 'text-lg' : 'text-xs'} font-bold`}>您在本月有预约记录</span>
        </div>
      )}
    </div>
  );
}
