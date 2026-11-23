/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Pill,
  Check,
  RefreshCw,
  Volume2,
  VolumeX,
  Clock,
} from 'lucide-react';
import { UserProfile } from '../../types';

export interface PrescriptionItem {
  id: string;
  name: string;
  dosage: string;
  schedule: string;
  doctor: string;
  department: string;
  remainingDays: number;
  note: string;
}

export function getUserPrescriptions(profile: UserProfile): PrescriptionItem[] {
  const combined = [
    ...(profile.chronicDiseases || []),
    ...(profile.tags || []),
  ]
    .join(' ')
    .toLowerCase();

  const list: PrescriptionItem[] = [];

  if (combined.includes('高血压') || combined.includes('血压') || combined.includes('hypertension')) {
    list.push({
      id: 'rx-amlodipine',
      name: '苯磺酸氨氯地平片',
      dosage: '每次 5mg · 每日 1 次',
      schedule: '清晨空腹或餐后温水送服',
      doctor: '王建设 主任医师',
      department: '心血管内科',
      remainingDays: 12,
      note: '服药期间每日监测晨起血压，勿自行停药。',
    });
  }

  if (combined.includes('糖尿病') || combined.includes('血糖') || combined.includes('diabetes')) {
    list.push({
      id: 'rx-metformin',
      name: '盐酸二甲双胍缓释片',
      dosage: '每次 0.5g · 每日 2 次',
      schedule: '早晚餐中或餐后立即服用',
      doctor: '周明远 副主任医师',
      department: '内分泌科',
      remainingDays: 9,
      note: '整片吞服勿嚼碎，注意预防低血糖反应。',
    });
  }

  if (combined.includes('关节') || combined.includes('骨') || profile.age >= 60) {
    list.push({
      id: 'rx-calcium',
      name: '碳酸钙D3片',
      dosage: '每次 1 片 · 每日 1 次',
      schedule: '晚餐后半小时咀嚼服用',
      doctor: '张国强 专家医师',
      department: '骨科',
      remainingDays: 18,
      note: '配合每日适量日照，有助于钙质吸收。',
    });
  }

  if (list.length < 2) {
    list.push({
      id: 'rx-vitamin',
      name: '复合维生素B片',
      dosage: '每次 1 片 · 每日 1 次',
      schedule: '早餐后温水送服',
      doctor: '李美华 副主任医师',
      department: '全科门诊',
      remainingDays: 21,
      note: '按时规律服用，保持清淡均衡饮食。',
    });
  }

  if (list.length < 2) {
    list.push({
      id: 'rx-eyedrops',
      name: '玻璃酸钠滴眼液',
      dosage: '每次 1 滴 · 每日 3 次',
      schedule: '早中晚滴入眼睑内',
      doctor: '陈静 主任医师',
      department: '眼科',
      remainingDays: 14,
      note: '开封后四周内使用完毕，滴眼时瓶口勿接触眼睛。',
    });
  }

  return list;
}

function getTodayKey() {
  const now = new Date();
  return `rx_taken_${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

interface Props {
  profile: UserProfile;
  onBack: () => void;
  isElderlyMode: boolean;
}

export default function PrescriptionsView({ profile, onBack, isElderlyMode }: Props) {
  const prescriptions = useMemo(() => getUserPrescriptions(profile), [profile]);
  const [takenIds, setTakenIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(getTodayKey());
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [refillRequestedIds, setRefillRequestedIds] = useState<string[]>([]);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const toggleTaken = (id: string) => {
    setTakenIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(getTodayKey(), JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const requestRefill = (id: string) => {
    if (!refillRequestedIds.includes(id)) {
      setRefillRequestedIds((prev) => [...prev, id]);
    }
  };

  const toggleSpeak = (rx: PrescriptionItem) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speakingId === rx.id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const text = `${rx.name}，用法用量：${rx.dosage}。服用时间：${rx.schedule}。医嘱提醒：${rx.note}`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = 0.88;
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);
    setSpeakingId(rx.id);
    window.speechSynthesis.speak(utterance);
  };

  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <header
        className={`bg-white px-6 py-6 sticky top-0 z-30 flex items-center gap-4 ${
          isElderlyMode ? 'border-b-2 border-slate-950' : 'border-b border-slate-100'
        }`}
      >
        <button
          type="button"
          onClick={onBack}
          aria-label="返回首页"
          className={`min-w-[44px] min-h-[44px] rounded-2xl flex items-center justify-center transition-colors ${
            isElderlyMode
              ? 'bg-slate-950 text-white'
              : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
          }`}
        >
          <ArrowLeft className={isElderlyMode ? 'w-7 h-7' : 'w-5 h-5'} />
        </button>
        <div>
          <h1
            className={`${
              isElderlyMode ? 'text-2xl text-slate-950' : 'text-lg text-slate-900'
            } font-black tracking-tight`}
          >
            我的处方
          </h1>
          <p
            className={`${
              isElderlyMode ? 'text-base text-slate-800 font-bold' : 'text-xs text-slate-500 font-semibold'
            } tabular-nums`}
          >
            共 {prescriptions.length} 项有效处方 · 今日已服 {takenIds.length} 项
          </p>
        </div>
      </header>

      <main className="p-6 space-y-5">
        {prescriptions.map((rx, idx) => {
          const isTaken = takenIds.includes(rx.id);
          const isRefillRequested = refillRequestedIds.includes(rx.id);
          const isSpeaking = speakingId === rx.id;

          return (
            <motion.article
              key={rx.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.16 }}
              className={`bg-white rounded-[32px] p-6 space-y-4 ${
                isElderlyMode
                  ? 'border-[3px] border-slate-950'
                  : 'border border-slate-100 shadow-sm'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                      isElderlyMode
                        ? 'bg-slate-950 text-white'
                        : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    <Pill className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h2
                      className={`${
                        isElderlyMode
                          ? 'text-2xl text-slate-950'
                          : 'text-lg text-slate-900'
                      } font-black leading-snug`}
                    >
                      {rx.name}
                    </h2>
                    <p
                      className={`${
                        isElderlyMode
                          ? 'text-base text-slate-800 font-black'
                          : 'text-xs text-slate-500 font-bold'
                      } mt-1`}
                    >
                      {rx.department} · {rx.doctor}
                    </p>
                  </div>
                </div>
                <span
                  className={`${
                    isElderlyMode
                      ? 'text-base font-black text-slate-950'
                      : 'text-xs font-bold text-slate-500'
                  } tabular-nums whitespace-nowrap shrink-0`}
                >
                  余 {rx.remainingDays} 天
                </span>
              </div>

              <div
                className={`rounded-2xl p-4 space-y-2 ${
                  isElderlyMode
                    ? 'bg-amber-100 border-2 border-slate-950'
                    : 'bg-slate-50'
                }`}
              >
                <p
                  className={`${
                    isElderlyMode
                      ? 'text-xl font-black text-slate-950'
                      : 'text-sm font-black text-slate-800'
                  }`}
                >
                  {rx.dosage}
                </p>
                <p
                  className={`flex items-center gap-1.5 ${
                    isElderlyMode
                      ? 'text-lg font-bold text-slate-900'
                      : 'text-xs font-bold text-slate-600'
                  }`}
                >
                  <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{rx.schedule}</span>
                </p>
                <p
                  className={`${
                    isElderlyMode
                      ? 'text-base font-bold text-slate-900'
                      : 'text-xs font-medium text-slate-500'
                  } leading-relaxed`}
                >
                  医嘱：{rx.note}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => toggleTaken(rx.id)}
                  className={`flex-1 min-h-[48px] px-4 py-2.5 rounded-2xl font-black flex items-center justify-center gap-2 active:scale-95 transition-all whitespace-nowrap ${
                    isElderlyMode
                      ? `text-lg border-2 border-slate-950 ${
                          isTaken
                            ? 'bg-emerald-900 text-white'
                            : 'bg-white text-slate-950'
                        }`
                      : `text-xs ${
                          isTaken
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-900 text-white hover:bg-slate-800'
                        }`
                  }`}
                >
                  <Check className="w-5 h-5 shrink-0" />
                  <span>{isTaken ? '今日已服药' : '标记已服药'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => requestRefill(rx.id)}
                  disabled={isRefillRequested}
                  className={`min-h-[48px] px-4 py-2.5 rounded-2xl font-black flex items-center justify-center gap-1.5 active:scale-95 transition-all whitespace-nowrap ${
                    isElderlyMode
                      ? `text-lg border-2 border-slate-950 ${
                          isRefillRequested
                            ? 'bg-slate-200 text-slate-800'
                            : 'bg-slate-100 text-slate-950'
                        }`
                      : `text-xs ${
                          isRefillRequested
                            ? 'bg-blue-50 text-blue-700'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`
                  }`}
                >
                  <RefreshCw className="w-4 h-4 shrink-0" />
                  <span>{isRefillRequested ? '已申请续方' : '申请续方'}</span>
                </button>

                {isElderlyMode && speechSupported && (
                  <button
                    type="button"
                    onClick={() => toggleSpeak(rx)}
                    className={`w-full min-h-[52px] px-4 py-2.5 rounded-2xl border-2 border-slate-950 font-black text-lg flex items-center justify-center gap-2 active:scale-95 transition-transform whitespace-nowrap ${
                      isSpeaking
                        ? 'bg-amber-300 text-slate-950'
                        : 'bg-slate-950 text-white'
                    }`}
                  >
                    {isSpeaking ? (
                      <>
                        <VolumeX className="w-6 h-6 shrink-0" />
                        <span>停止播报用法</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-6 h-6 shrink-0" />
                        <span>语音播报用法</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </motion.article>
          );
        })}
      </main>
    </div>
  );
}
