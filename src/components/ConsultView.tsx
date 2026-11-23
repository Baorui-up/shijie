/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Video, Phone, ShieldCheck, Heart, Flower2 } from 'lucide-react';

interface Props {
  isElderlyMode: boolean;
  onServiceSelect: (service: string) => void;
}

export default function ConsultView({ isElderlyMode, onServiceSelect }: Props) {
  const titleClass = isElderlyMode ? "text-3xl font-black" : "text-2xl font-black";

  if (isElderlyMode) {
    return (
      <div className="min-h-screen bg-slate-50 pb-32">
        <header className="bg-white px-8 py-10 rounded-b-[48px] shadow-sm border-b border-slate-100 mb-8">
          <h1 className={`${titleClass} text-slate-900 mb-2 tracking-tight`}>医疗咨询</h1>
          <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Medical Consultation</p>
        </header>

        <main className="px-8 space-y-8">
          <section className="grid grid-cols-2 gap-6">
            {[
              { title: '智能导诊', icon: Heart, color: 'bg-blue-50 text-blue-600' },
              { title: '在线咨询', icon: MessageSquare, color: 'bg-emerald-50 text-emerald-600' },
              { title: '报告查询', icon: Flower2, color: 'bg-amber-50 text-amber-600' },
              { title: '挂号缴费', icon: Phone, color: 'bg-rose-50 text-rose-600' },
            ].map((item, idx) => (
              <motion.button
                key={item.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => onServiceSelect(item.title)}
                className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm flex flex-col items-center gap-4 active:scale-95 transition-all text-center"
              >
                <div className={`w-20 h-20 rounded-3xl ${item.color} flex items-center justify-center shadow-inner`}>
                  <item.icon className="w-10 h-10" />
                </div>
                <span className="text-xl font-black text-slate-800">{item.title}</span>
              </motion.button>
            ))}
          </section>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full bg-emerald-50 p-8 rounded-[40px] border border-emerald-100 flex items-center gap-6 group active:bg-emerald-100 transition-colors"
          >
            <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-emerald-200">
              <Phone className="w-10 h-10" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="text-2xl font-black text-emerald-900 mb-1">人工导诊热线</h3>
              <p className="text-emerald-700 font-bold text-xl">拨打：12345</p>
            </div>
          </motion.button>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-32">
      <header className="bg-white px-8 py-10 rounded-b-[40px] shadow-sm border-b border-slate-100 mb-8">
        <h1 className={`${titleClass} text-slate-900 mb-2 tracking-tight`}>医疗咨询</h1>
        <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Medical Consultation</p>
      </header>

      <main className="p-6 space-y-8">
        <section className="grid grid-cols-1 gap-4">
          {[
            { title: '图文咨询', desc: '上传图片和文字，专家在线解答', icon: MessageSquare, color: 'bg-blue-600' },
            { title: '视频问诊', desc: '面对面视频通话，诊断更精准', icon: Video, color: 'bg-indigo-600' },
            { title: '电话咨询', desc: '一键语音通话，随时随地咨询', icon: Phone, color: 'bg-emerald-600' },
          ].map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => onServiceSelect('在线咨询')}
              className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm flex items-center gap-6 active:scale-[0.98] transition-all cursor-pointer"
            >
              <div className={`w-16 h-16 rounded-2xl ${item.color} flex items-center justify-center text-white shadow-lg`}>
                <item.icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-black text-slate-800">{item.title}</h3>
                <p className="text-slate-400 text-sm font-medium">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </section>

        <div className="bg-blue-50 p-8 rounded-[40px] border border-blue-100">
          <div className="flex items-center gap-3 mb-4 text-blue-600">
            <ShieldCheck className="w-6 h-6" />
            <span className="font-black tracking-tight">为您提供权威专业的建议</span>
          </div>
          <p className="text-blue-900/60 text-sm font-medium leading-relaxed">
            所有咨询均由经过严格认证的三甲医院医生提供。我们严格保护您的个人隐私和病历数据安全。
          </p>
        </div>
      </main>
    </div>
  );
}
