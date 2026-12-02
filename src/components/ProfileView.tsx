/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { User, Settings, Shield, Bell, HelpCircle, ChevronRight, LogOut, Activity } from 'lucide-react';
import { UserProfile } from '../types';

interface Props {
  profile: UserProfile;
  onReset: () => void;
  onShowPortrait: () => void;
  onShowAccountSecurity: () => void;
  onShowNotifications: () => void;
  onShowGeneralSettings: () => void;
  isElderlyMode: boolean;
}

export default function ProfileView({
  profile,
  onReset,
  onShowPortrait,
  onShowAccountSecurity,
  onShowNotifications,
  onShowGeneralSettings,
  isElderlyMode,
}: Props) {
  const titleClass = isElderlyMode ? "text-3xl font-black" : "text-2xl font-black";

  return (
    <div className="min-h-screen bg-slate-50 pb-32">
      <header className="bg-white px-8 pt-16 pb-12 rounded-b-[48px] shadow-sm border-b border-slate-100 mb-8 flex flex-col items-center">
        <div className="w-24 h-24 bg-blue-50 rounded-[32px] flex items-center justify-center text-blue-600 mb-6 border-2 border-white shadow-xl">
          <User className="w-12 h-12" />
        </div>
        <h1 className={`${titleClass} text-slate-900 mb-1`}>
          {isElderlyMode ? '我的健康助手' : '个人中心'}
        </h1>
        <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">User Profile & Settings</p>
        
        <div className="mt-6 flex flex-wrap justify-center gap-2 px-6">
          {Array.from(new Set([...(profile.frequentDepts || []), ...(profile.tags || [])])).map(tag => (
            <span key={tag} className="px-3 py-1 bg-slate-50 text-slate-500 rounded-full text-[9px] font-black uppercase tracking-widest border border-slate-100">
              {tag}
            </span>
          ))}
        </div>
      </header>

      <main className="px-6 space-y-6">
        <section className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden">
          {[
            { label: '健康数字画像', icon: Activity, color: 'text-blue-600', action: onShowPortrait },
            { label: '账号安全', icon: Shield, color: 'text-blue-500', action: onShowAccountSecurity },
            { label: '消息通知', icon: Bell, color: 'text-amber-500', action: onShowNotifications },
            { label: '通用设置', icon: Settings, color: 'text-slate-500', action: onShowGeneralSettings },
            { label: '帮助与反馈', icon: HelpCircle, color: 'text-indigo-500' },
          ].map((item, idx) => (
            <button 
              key={item.label}
              type="button"
              onClick={item.action}
              className={`w-full p-6 flex items-center justify-between hover:bg-slate-50 transition-colors ${idx !== 4 ? 'border-b border-slate-50' : ''}`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-xl bg-slate-50 ${item.color}`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <span className={`${isElderlyMode ? 'text-xl' : 'text-base'} font-black text-slate-700`}>{item.label}</span>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-300" />
            </button>
          ))}
        </section>

        <button 
          onClick={onReset}
          className="w-full p-6 bg-white rounded-[32px] border border-rose-100 text-rose-500 flex items-center justify-center gap-3 font-black active:scale-[0.98] transition-all shadow-sm"
        >
          <LogOut className="w-5 h-5" />
          <span className={isElderlyMode ? 'text-xl' : 'text-base'}>退出登录</span>
        </button>

        <div className="text-center py-8">
          <p className="text-[10px] text-slate-300 font-bold uppercase tracking-[0.3em]">Version 1.2.4 (Build 88)</p>
        </div>
      </main>
    </div>
  );
}
