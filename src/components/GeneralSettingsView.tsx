/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Scale, Mic, Monitor } from 'lucide-react';
import { UserProfile } from '../types';

interface Props {
  profile: UserProfile;
  onUpdate: (portrait: Partial<UserProfile>) => void;
  onBack: () => void;
  isElderlyMode: boolean;
}

export default function GeneralSettingsView({ profile, onUpdate, onBack, isElderlyMode }: Props) {
  const prefs = profile.preferences || {
    fontSize: 1,
    voiceEnabled: false,
    highContrast: false
  };

  const togglePreference = (key: keyof UserProfile['preferences']) => {
    onUpdate({
      preferences: {
        ...prefs,
        [key]: !prefs[key as keyof UserProfile['preferences']]
      }
    });
  };

  const setFontSize = (size: number) => {
    onUpdate({
      preferences: { ...prefs, fontSize: size }
    });
  };

  return (
    <div className={`min-h-screen bg-slate-50 ${prefs.highContrast ? 'contrast-125' : ''}`}>
      <header className="bg-white px-8 pt-16 pb-8 rounded-b-[48px] shadow-sm border-b border-slate-100 mb-8 sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-3 bg-slate-50 rounded-2xl text-slate-400">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-3xl font-black text-slate-900">通用设置</h1>
        </div>
      </header>

      <main className="px-6 pb-32 space-y-6">
        <section className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-slate-800 font-black">
              <Scale className="w-5 h-5 text-blue-600" />
              <span className={isElderlyMode ? 'text-xl' : 'text-base'}>字体缩放比例</span>
            </div>
            <div className="flex p-2 bg-slate-50 rounded-2xl gap-2">
              {[1, 2, 3].map((size) => (
                <button
                  key={size}
                  onClick={() => setFontSize(size)}
                  className={`flex-1 py-3 rounded-xl font-black transition-all ${
                    prefs.fontSize === size ? 'bg-white text-blue-600 shadow-md' : 'text-slate-400'
                  }`}
                >
                  {size === 1 ? '标准' : size === 2 ? '大' : '巨大'}
                </button>
              ))}
            </div>
          </div>

          {[
            { id: 'voiceEnabled', label: '语音交互开关', icon: Mic, color: 'text-blue-500' },
            { id: 'highContrast', label: '高对比度模式', icon: Monitor, color: 'text-slate-500' },
          ].map((pref) => (
            <div key={pref.id} className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-slate-800 font-black">
                <pref.icon className={`w-5 h-5 ${pref.color}`} />
                <span className={isElderlyMode ? 'text-xl' : 'text-base'}>{pref.label}</span>
              </div>
              <button
                onClick={() => togglePreference(pref.id as any)}
                className={`w-16 h-8 rounded-full transition-all flex items-center px-1 ${
                  prefs[pref.id as keyof UserProfile['preferences']] ? 'bg-blue-600' : 'bg-slate-200'
                }`}
              >
                <motion.div
                  animate={{ x: prefs[pref.id as keyof UserProfile['preferences']] ? 32 : 0 }}
                  className="w-6 h-6 bg-white rounded-full shadow-sm"
                />
              </button>
            </div>
          ))}
        </section>

        <section className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-relaxed">
            这些设置将应用于整个应用，以提供更舒适的交互体验。<br/>
            高对比度模式特别适合在强光环境下或视力不佳的用户使用。
          </p>
        </section>
      </main>
    </div>
  );
}
