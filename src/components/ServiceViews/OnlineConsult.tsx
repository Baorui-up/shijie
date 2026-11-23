/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, MessageCircle, Star, ShieldCheck, ChevronRight } from 'lucide-react';

interface Doctor {
  id: string;
  name: string;
  dept: string;
  title: string;
  rating: number;
  consults: number;
  avatar: string;
  online: boolean;
  price: number;
}

const DOCTORS: Doctor[] = [
  { id: '1', name: '王建设', dept: '内科', title: '主任医师', rating: 4.9, consults: 1200, avatar: 'https://i.pravatar.cc/150?u=1', online: true, price: 50 },
  { id: '2', name: '李美华', dept: '儿科', title: '副主任医师', rating: 4.8, consults: 850, avatar: 'https://i.pravatar.cc/150?u=2', online: true, price: 30 },
  { id: '3', name: '张国强', dept: '骨科', title: '专家医师', rating: 5.0, consults: 2400, avatar: 'https://i.pravatar.cc/150?u=3', online: false, price: 100 },
];

interface Props {
  onBack: () => void;
  isElderlyMode: boolean;
}

export default function OnlineConsult({ onBack, isElderlyMode }: Props) {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white px-6 py-6 border-b border-slate-100 flex items-center gap-4">
        <button onClick={onBack} className="p-2 hover:bg-slate-50 rounded-full text-slate-400">
          <ArrowLeft className={isElderlyMode ? "w-8 h-8" : "w-5 h-5"} />
        </button>
        <div>
          <h2 className="text-lg font-black text-slate-900">在线咨询</h2>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Online Medical Consultation</p>
        </div>
      </header>

      <main className="p-6 space-y-6">
        <div className="bg-blue-600 p-6 rounded-[32px] text-white shadow-xl shadow-blue-100 relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-xl font-black mb-1">极速问诊</h3>
            <p className="text-blue-100 text-xs font-medium mb-4">最快60秒内医生接诊</p>
            <button className="px-6 py-3 bg-white text-blue-600 rounded-2xl text-sm font-black shadow-lg active:scale-95 transition-all">
              立即开始
            </button>
          </div>
          <ShieldCheck className="absolute top-1/2 -right-4 w-32 h-32 text-white/10 -translate-y-1/2" />
        </div>

        <div className="space-y-4">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">推荐医生</h4>
          {DOCTORS.map((doc, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              key={doc.id}
              className="bg-white p-5 rounded-[32px] border border-slate-100 shadow-sm flex items-center justify-between group active:scale-[0.98] transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="relative">
                  <img 
                    src={doc.avatar} 
                    alt={doc.name} 
                    className="w-16 h-16 rounded-2xl object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {doc.online && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h5 className="text-lg font-black text-slate-800">{doc.name}</h5>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full">{doc.title}</span>
                  </div>
                  <p className="text-xs text-slate-400 font-bold mb-2 uppercase tracking-tight">{doc.dept}</p>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-[10px] font-black text-amber-500">
                      <Star className="w-3 h-3 fill-current" /> {doc.rating}
                    </span>
                    <span className="text-[10px] text-slate-300 font-bold">
                      {doc.consults} 次咨询
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="text-blue-600 font-black text-sm">¥{doc.price}</span>
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <MessageCircle className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
