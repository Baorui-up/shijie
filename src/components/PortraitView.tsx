/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, Activity, ShieldAlert, Settings2, 
  ChevronRight, Plus, X, Heart, Thermometer, 
  Scale, Mic, Monitor, ArrowLeft, Check
} from 'lucide-react';
import { UserProfile, LivingStatusType } from '../types';

interface Props {
  profile: UserProfile;
  onUpdate: (portrait: Partial<UserProfile>) => void;
  onBack: () => void;
  isElderlyMode: boolean;
  initialSection?: 'basic' | 'health';
}

export default function PortraitView({ profile, onUpdate, onBack, isElderlyMode, initialSection = 'basic' }: Props) {
  const [activeSection, setActiveSection] = useState<'basic' | 'health'>(initialSection);
  const [isAddingItem, setIsAddingItem] = useState<string | null>(null);
  const [newItemValue, setNewItemValue] = useState('');

  const addItem = (field: 'chronicDiseases' | 'allergies' | 'frequentDepts' | 'tags') => {
    if (newItemValue.trim()) {
      const current = profile[field] || [];
      if (!current.includes(newItemValue.trim())) {
        onUpdate({ [field]: [...current, newItemValue.trim()] });
      }
      setNewItemValue('');
      setIsAddingItem(null);
    }
  };

  const removeItem = (field: 'chronicDiseases' | 'allergies' | 'frequentDepts' | 'tags', value: string) => {
    const current = profile[field] || [];
    onUpdate({ [field]: current.filter(v => v !== value) });
  };

  const livingStatusMap: Record<LivingStatusType, string> = {
    alone: '独居',
    migrant: '随迁',
    withFamily: '与家人同住'
  };

  return (
    <div className={`min-h-screen bg-slate-50 ${(profile.preferences || {}).highContrast ? 'contrast-125' : ''}`}>
      <header className="bg-white px-8 pt-16 pb-12 rounded-b-[48px] shadow-sm border-b border-slate-100 mb-8 sticky top-0 z-50">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={onBack} className="p-3 bg-slate-50 rounded-2xl text-slate-400">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-3xl font-black text-slate-900">健康数字画像</h1>
        </div>

        <div className="flex p-2 bg-slate-50 rounded-[32px]">
          {[
            { id: 'basic', label: '基础', icon: User },
            { id: 'health', label: '健康', icon: Activity },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveSection(tab.id as any)}
              className={`flex-1 py-4 flex items-center justify-center gap-2 rounded-3xl font-black transition-all ${
                activeSection === tab.id ? 'bg-white text-blue-600 shadow-lg' : 'text-slate-400'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span className="text-sm">{tab.label}</span>
            </button>
          ))}
        </div>
      </header>

      <main className="px-6 pb-32">
        <AnimatePresence mode="wait">
          {activeSection === 'basic' && (
            <motion.div
              key="basic"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              {[
                { label: '年龄', value: `${profile.age} 岁` },
                { label: '性别', value: profile.gender === 'male' ? '男' : profile.gender === 'female' ? '女' : '其他' },
                { label: '医保类型', value: profile.region === 'urban' ? '城镇职工/居民' : '新农合 (农村)' },
                { label: '居住状态', value: livingStatusMap[profile.livingStatus || 'withFamily'] },
              ].map((item) => (
                <div key={item.label} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm flex items-center justify-between">
                  <span className="text-slate-400 font-bold">{item.label}</span>
                  <span className="text-slate-900 font-black text-lg">{item.value}</span>
                </div>
              ))}
            </motion.div>
          )}

          {activeSection === 'health' && (
            <motion.div
              key="health"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {[
                { id: 'chronicDiseases', label: '慢性病史', icon: Heart, color: 'bg-rose-50 text-rose-600' },
                { id: 'allergies', label: '过敏史', icon: ShieldAlert, color: 'bg-amber-50 text-amber-600' },
                { id: 'frequentDepts', label: '常挂科室', icon: Thermometer, color: 'bg-blue-50 text-blue-600' },
                { id: 'tags', label: '健康标签', icon: Activity, color: 'bg-emerald-50 text-emerald-600' },
              ].map((section) => (
                <section key={section.id} className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-xl ${section.color}`}>
                        <section.icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg font-black text-slate-800">{section.label}</h3>
                    </div>
                    <button 
                      onClick={() => setIsAddingItem(section.id)}
                      className="w-8 h-8 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {(profile[section.id as keyof UserProfile] as string[] || []).map((item) => (
                      <div key={item} className="px-4 py-2 bg-white border border-slate-100 rounded-2xl flex items-center gap-2 text-sm font-bold text-slate-600 shadow-sm">
                        {item}
                        <button onClick={() => removeItem(section.id as any, item)} className="text-slate-300 hover:text-rose-500">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    {(!profile[section.id as keyof UserProfile] || (profile[section.id as keyof UserProfile] as string[]).length === 0) && !isAddingItem && (
                      <p className="text-slate-300 text-sm font-medium italic">暂无记录</p>
                    )}
                  </div>

                  {isAddingItem === section.id && (
                    <div className="flex gap-2 mt-4">
                      <input
                        autoFocus
                        type="text"
                        value={newItemValue}
                        onChange={(e) => setNewItemValue(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && addItem(section.id as any)}
                        placeholder={`添加${section.label}...`}
                        className="flex-1 bg-white border border-blue-200 rounded-2xl px-5 py-3 text-sm font-bold focus:outline-none"
                      />
                      <button onClick={() => addItem(section.id as any)} className="px-6 bg-blue-600 text-white rounded-2xl font-black">
                        添加
                      </button>
                    </div>
                  )}
                </section>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
