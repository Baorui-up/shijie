/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sun,
  ChevronLeft,
  ChevronRight,
  Check,
  Volume2,
  VolumeX,
  SlidersHorizontal,
  ArrowUpRight,
} from 'lucide-react';
import { Appointment, UserProfile } from '../types';
import { getPersonalizedHealthTips } from '../utils/healthTips';

interface Props {
  profile: UserProfile;
  history: Appointment[];
  isElderlyMode: boolean;
  onManageHealthTags: () => void;
  onRegisterDept?: (department: string) => void;
}

function getTodayStorageKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `daily_health_tips_done_${y}-${m}-${d}`;
}

export default function DailyHealthTips({
  profile,
  history,
  isElderlyMode,
  onManageHealthTags,
  onRegisterDept,
}: Props) {
  const { tips, activeTags } = useMemo(
    () => getPersonalizedHealthTips(profile, history),
    [profile, history]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(getTodayStorageKey());
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Reset index cleanly if tips list shrinks when user edits tags
  useEffect(() => {
    if (currentIndex >= tips.length) {
      setCurrentIndex(0);
    }
  }, [tips.length, currentIndex]);

  // Stop speech synthesis on unmount or tip switch
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const currentTip = tips[currentIndex] || tips[0];
  if (!currentTip) return null;

  const isCompleted = completedIds.includes(currentTip.id);

  const toggleCompleted = (tipId: string) => {
    setCompletedIds((prev) => {
      const next = prev.includes(tipId)
        ? prev.filter((id) => id !== tipId)
        : [...prev, tipId];
      try {
        localStorage.setItem(getTodayStorageKey(), JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const handleToggleSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      `${currentTip.title}。${currentTip.advice}${currentTip.actionStep}`
    );
    utterance.lang = 'zh-CN';
    utterance.rate = 0.88;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handlePrev = () => {
    stopSpeech();
    setCurrentIndex((prev) => (prev - 1 + tips.length) % tips.length);
  };

  const handleNext = () => {
    stopSpeech();
    setCurrentIndex((prev) => (prev + 1) % tips.length);
  };

  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  if (isElderlyMode) {
    return (
      <section aria-label="每日健康贴士" className="space-y-4">
        <div className="flex items-center justify-between px-2 gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Sun className="w-7 h-7 text-slate-950 shrink-0" aria-hidden="true" />
            <h2 className="text-2xl font-black text-slate-950 tracking-tight whitespace-nowrap">
              每日健康贴士
            </h2>
          </div>
          <button
            type="button"
            onClick={onManageHealthTags}
            className="min-h-[44px] px-4 py-2 bg-slate-950 text-white rounded-2xl text-base font-black flex items-center gap-1.5 active:scale-95 transition-transform whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <SlidersHorizontal className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>健康标签</span>
          </button>
        </div>

        {/* High-Contrast Elderly Card (AAA contrast: pure white surface, 2px black border, slate-950 text) */}
        <div className="bg-white rounded-[36px] border-[3px] border-slate-950 p-7 shadow-sm space-y-6">
          {/* Unboxed High-Contrast Personalization Context */}
          <div className="flex items-center justify-between gap-3 border-b-2 border-slate-200 pb-4">
            <p className="text-base font-black text-slate-900 leading-snug">
              为您定制：{activeTags.join(' · ')}
            </p>
            <span className="text-lg font-black text-slate-950 tabular-nums whitespace-nowrap shrink-0">
              {currentIndex + 1} / {tips.length}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentTip.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="space-y-5"
            >
              <div className="space-y-2">
                <p className="text-base font-black text-blue-900 tracking-wide">
                  {currentTip.categoryLabel} · {currentTip.reason}
                </p>
                <h3 className="text-[26px] font-black text-slate-950 leading-snug">
                  {currentTip.title}
                </h3>
              </div>

              <p className="text-xl font-bold text-slate-950 leading-[1.7]">
                {currentTip.advice}
              </p>

              {/* High-Contrast Daily Action Box (black text on warm high-visibility yellow) */}
              <div className="bg-amber-200 border-2 border-slate-950 rounded-2xl px-5 py-4">
                <p className="text-lg font-black text-slate-950 leading-relaxed">
                  {currentTip.actionStep}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* High-Contrast Elderly Action Controls */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            {speechSupported && (
              <button
                type="button"
                onClick={handleToggleSpeech}
                className={`min-h-[56px] px-4 py-3 rounded-2xl border-2 border-slate-950 font-black text-lg flex items-center justify-center gap-2 active:scale-95 transition-transform whitespace-nowrap ${
                  isSpeaking
                    ? 'bg-amber-300 text-slate-950'
                    : 'bg-slate-950 text-white'
                }`}
              >
                {isSpeaking ? (
                  <>
                    <VolumeX className="w-6 h-6 shrink-0" />
                    <span>停止播报</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-6 h-6 shrink-0" />
                    <span>语音播报</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => toggleCompleted(currentTip.id)}
              className={`min-h-[56px] px-4 py-3 rounded-2xl border-2 border-slate-950 font-black text-lg flex items-center justify-center gap-2 active:scale-95 transition-transform whitespace-nowrap ${
                !speechSupported ? 'col-span-2' : ''
              } ${
                isCompleted
                  ? 'bg-emerald-900 text-white'
                  : 'bg-white text-slate-950'
              }`}
            >
              <Check className="w-6 h-6 shrink-0" />
              <span>{isCompleted ? '今日已做到' : '标记已做到'}</span>
            </button>
          </div>

          {tips.length > 1 && (
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={handlePrev}
                className="min-h-[52px] px-4 py-3 bg-slate-100 border-2 border-slate-950 rounded-2xl text-slate-950 font-black text-lg flex items-center justify-center gap-1.5 active:scale-95 transition-transform whitespace-nowrap"
              >
                <ChevronLeft className="w-6 h-6 shrink-0" />
                <span>上一条</span>
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="min-h-[52px] px-4 py-3 bg-slate-100 border-2 border-slate-950 rounded-2xl text-slate-950 font-black text-lg flex items-center justify-center gap-1.5 active:scale-95 transition-transform whitespace-nowrap"
              >
                <span>下一条</span>
                <ChevronRight className="w-6 h-6 shrink-0" />
              </button>
            </div>
          )}
        </div>
      </section>
    );
  }

  // Standard Mode
  return (
    <section aria-label="每日健康贴士" className="space-y-4">
      <div className="flex items-center justify-between px-1 gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <h2 className="text-sm font-bold text-slate-400 tracking-widest whitespace-nowrap">
            每日健康贴士
          </h2>
          <span className="text-xs font-bold text-slate-400 tabular-nums whitespace-nowrap">
            {currentIndex + 1} / {tips.length}
          </span>
        </div>
        <button
          type="button"
          onClick={onManageHealthTags}
          className="min-h-[36px] px-2 text-xs text-blue-600 font-bold hover:text-blue-700 transition-colors flex items-center gap-1 whitespace-nowrap shrink-0"
        >
          <span>定制标签</span>
        </button>
      </div>

      <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm space-y-5">
        {/* Quiet Unboxed Personalization Metadata Line (Zero-Pill Discipline) */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 min-w-0">
            <Sun className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
            <span className="truncate">{activeTags.join(' · ')}</span>
          </div>
          {tips.length > 1 && (
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="上一条健康贴士"
                className="w-9 h-9 rounded-xl bg-slate-50 text-slate-600 hover:bg-slate-100 active:scale-95 transition-all flex items-center justify-center"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="下一条健康贴士"
                className="w-9 h-9 rounded-xl bg-slate-50 text-slate-600 hover:bg-slate-100 active:scale-95 transition-all flex items-center justify-center"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentTip.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="space-y-3.5"
          >
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-blue-600">
                {currentTip.categoryLabel} · {currentTip.reason}
              </p>
              <h3 className="text-xl font-black text-slate-900 leading-snug">
                {currentTip.title}
              </h3>
            </div>

            <p className="text-sm font-medium text-slate-600 leading-relaxed">
              {currentTip.advice}
            </p>

            <div className="bg-slate-50 rounded-2xl px-4 py-3 text-xs font-bold text-slate-700 leading-relaxed">
              {currentTip.actionStep}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Action Row */}
        <div className="flex items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={() => toggleCompleted(currentTip.id)}
            className={`min-h-[44px] px-4 py-2 rounded-2xl text-xs font-black flex items-center gap-1.5 active:scale-95 transition-all whitespace-nowrap shrink-0 ${
              isCompleted
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Check className="w-4 h-4 shrink-0" />
            <span>{isCompleted ? '今日已打卡' : '打卡今日建议'}</span>
          </button>

          {currentTip.recommendedDept && onRegisterDept ? (
            <button
              type="button"
              onClick={() => onRegisterDept(currentTip.recommendedDept!)}
              className="min-h-[44px] px-3 py-2 text-xs font-black text-blue-600 hover:text-blue-700 flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <span>预约{currentTip.recommendedDept}</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="min-h-[44px] px-3 py-2 text-xs font-black text-slate-500 hover:text-slate-800 whitespace-nowrap shrink-0"
            >
              换一条建议
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
