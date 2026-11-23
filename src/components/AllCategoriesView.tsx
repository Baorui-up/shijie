/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, Search, Heart, Activity, Thermometer, 
  Brain, Stethoscope, Baby, Eye, Scissors, 
  Ear, Microscope, Pill, Bone, Waves
} from 'lucide-react';

interface Props {
  onBack: () => void;
  onSelect: (category: string) => void;
  isElderlyMode: boolean;
}

const CATEGORIES = [
  {
    group: '内科系统',
    items: [
      { name: '心血管内科', icon: Heart, color: 'text-rose-500 bg-rose-50' },
      { name: '神经内科', icon: Brain, color: 'text-indigo-500 bg-indigo-50' },
      { name: '消化内科', icon: Activity, color: 'text-emerald-500 bg-emerald-50' },
      { name: '内分泌科', icon: Thermometer, color: 'text-amber-500 bg-amber-50' },
      { name: '呼吸与危重症', icon: Waves, color: 'text-blue-500 bg-blue-50' },
      { name: '肾内科', icon: Stethoscope, color: 'text-cyan-500 bg-cyan-50' },
    ]
  },
  {
    group: '外科系统',
    items: [
      { name: '普通外科', icon: Scissors, color: 'text-slate-600 bg-slate-50' },
      { name: '骨科', icon: Bone, color: 'text-orange-500 bg-orange-50' },
      { name: '泌尿外科', icon: Microscope, color: 'text-sky-500 bg-sky-50' },
      { name: '神经外科', icon: Brain, color: 'text-purple-500 bg-purple-50' },
    ]
  },
  {
    group: '妇儿系统',
    items: [
      { name: '妇科', icon: Heart, color: 'text-pink-500 bg-pink-50' },
      { name: '产科', icon: Baby, color: 'text-rose-400 bg-rose-50' },
      { name: '儿科', icon: Baby, color: 'text-blue-400 bg-blue-50' },
    ]
  },
  {
    group: '五官与其他',
    items: [
      { name: '眼科', icon: Eye, color: 'text-cyan-600 bg-cyan-50' },
      { name: '耳鼻咽喉科', icon: Ear, color: 'text-emerald-600 bg-emerald-50' },
      { name: '皮肤科', icon: Activity, color: 'text-orange-600 bg-orange-50' },
      { name: '口腔科', icon: Pill, color: 'text-slate-400 bg-slate-50' },
      { name: '中医科', icon: Pill, color: 'text-yellow-600 bg-yellow-50' },
    ]
  }
];

export default function AllCategoriesView({ onBack, onSelect, isElderlyMode }: Props) {
  const [search, setSearch] = React.useState('');

  const filteredCategories = CATEGORIES.map(group => ({
    ...group,
    items: group.items.filter(item => item.name.includes(search))
  })).filter(group => group.items.length > 0);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white px-8 pt-16 pb-8 rounded-b-[48px] shadow-sm border-b border-slate-100 sticky top-0 z-50">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={onBack} className="p-3 bg-slate-50 rounded-2xl text-slate-400 hover:text-blue-600 transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className={`${isElderlyMode ? 'text-3xl' : 'text-2xl'} font-black text-slate-900 tracking-tight`}>全部分类</h1>
        </div>

        <div className="relative">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="快速查找科室..." 
            className="w-full pl-12 pr-5 py-4 bg-slate-50 rounded-2xl border-2 border-transparent focus:border-blue-500 focus:bg-white focus:outline-none transition-all text-sm font-bold text-slate-600"
          />
        </div>
      </header>

      <main className="flex-1 px-6 pt-8 pb-32 space-y-10">
        {filteredCategories.map((group) => (
          <section key={group.group}>
            <h2 className="text-xs font-black text-slate-300 uppercase tracking-[0.2em] mb-6 px-2">{group.group}</h2>
            <div className="grid grid-cols-2 gap-4">
              {group.items.map((item) => (
                <motion.button
                  key={item.name}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onSelect(item.name)}
                  className="bg-white p-5 rounded-[32px] border border-slate-100 shadow-sm flex flex-col items-center gap-4 text-center group active:bg-blue-50 transition-colors"
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${item.color} shadow-inner`}>
                    <item.icon className="w-7 h-7" />
                  </div>
                  <span className={`${isElderlyMode ? 'text-lg' : 'text-sm'} font-black text-slate-800 leading-tight`}>{item.name}</span>
                </motion.button>
              ))}
            </div>
          </section>
        ))}

        {filteredCategories.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-300">
              <Search className="w-10 h-10" />
            </div>
            <p className="text-slate-400 font-bold">没有找到相关的科室</p>
          </div>
        )}
      </main>
    </div>
  );
}
