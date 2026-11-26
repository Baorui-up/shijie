/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Appointment, UserProfile } from '../types';
import AppointmentCalendar from './AppointmentCalendar';
import { MapPin, Clock, ChevronRight, History, Trash2, AlertTriangle, X } from 'lucide-react';

interface Props {
  profile: UserProfile;
  history: Appointment[];
  onCancelAppointment: (id: string) => void;
}

export default function HistoryView({ profile, history, onCancelAppointment }: Props) {
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const isElderlyMode = profile.age >= 60 && profile.region === 'rural';

  const confirmCancel = () => {
    if (cancellingId) {
      onCancelAppointment(cancellingId);
      setCancellingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-32">
      <header className="bg-white px-8 py-10 rounded-b-[40px] shadow-sm border-b border-slate-100 mb-8">
        <h1 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">就诊历史</h1>
        <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">History & Appointments</p>
      </header>

      <main className="px-6 space-y-8">
        {/* Calendar at the top */}
        <section className="space-y-4">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-[0.3em] px-4">预约日历</h2>
          <AppointmentCalendar appointments={history} isElderlyMode={isElderlyMode} />
        </section>

        {/* Appointment List below */}
        <section className="space-y-4">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-[0.3em] px-4">历史预约列表</h2>
          
          {history.length === 0 ? (
            <div className="bg-white p-12 rounded-[40px] text-center border-2 border-dashed border-slate-200">
              <History className="w-12 h-12 text-slate-200 mx-auto mb-4" />
              <p className="text-slate-400 font-bold">暂无挂号记录</p>
            </div>
          ) : (
            <div className="space-y-4">
              {history.map((app, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={app.id}
                  className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm flex items-center justify-between group transition-all"
                >
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                      <span className="text-xl font-black">{app.department[0]}</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-black text-slate-800">{app.department}</h3>
                      {app.doctor && (
                        <p className="text-xs font-bold text-slate-600 mt-0.5">{app.doctor}</p>
                      )}
                      <div className="flex items-center gap-3 mt-1 text-slate-400 font-medium text-xs">
                        <span className="flex items-center gap-1 text-[10px] tabular-nums"><Clock className="w-3 h-3" /> {app.time}</span>
                        <span className="flex items-center gap-1 text-[10px] tabular-nums"><MapPin className="w-3 h-3" /> {app.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setCancellingId(app.id)}
                      className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center text-rose-500 hover:bg-rose-500 hover:text-white transition-all active:scale-90"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-blue-600 group-hover:text-white transition-all">
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* High-Contrast Confirmation Dialog */}
      <AnimatePresence>
        {cancellingId && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCancellingId(null)}
              className="absolute inset-0 bg-slate-900/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-[340px] bg-white rounded-[40px] p-8 shadow-2xl border-4 border-slate-900"
            >
              <button 
                onClick={() => setCancellingId(null)}
                className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-900"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-rose-100 rounded-[30px] flex items-center justify-center text-rose-600 mb-6">
                  <AlertTriangle className="w-10 h-10" />
                </div>
                
                <h3 className="text-2xl font-black text-slate-900 mb-2">确认取消预约？</h3>
                <p className="text-slate-500 font-bold leading-relaxed mb-8">
                  取消后该挂号记录将无法恢复，<br/>需重新操作挂号。
                </p>
                
                <div className="w-full space-y-3">
                  <button 
                    onClick={confirmCancel}
                    className="w-full py-5 bg-rose-500 text-white rounded-3xl font-black text-lg shadow-xl shadow-rose-100 active:scale-95 transition-all"
                  >
                    确认取消
                  </button>
                  <button 
                    onClick={() => setCancellingId(null)}
                    className="w-full py-5 bg-slate-100 text-slate-900 rounded-3xl font-black text-lg active:scale-95 transition-all"
                  >
                    再想想
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
