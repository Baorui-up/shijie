/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Send,
  ChevronRight,
  MessageSquareText,
  CheckCheck,
} from 'lucide-react';

export interface ChatBubble {
  id: string;
  sender: 'doctor' | 'patient';
  text: string;
  time: string;
}

export interface DoctorThread {
  id: string;
  doctorName: string;
  title: string;
  department: string;
  unread: boolean;
  lastTime: string;
  messages: ChatBubble[];
}

export const INITIAL_DOCTOR_THREADS: DoctorThread[] = [
  {
    id: 'thread-wang',
    doctorName: '王建设',
    title: '主任医师',
    department: '心血管内科',
    unread: true,
    lastTime: '今天 09:20',
    messages: [
      {
        id: 'm1',
        sender: 'doctor',
        text: '您好！这周晨起血压控制得怎么样？请记得按时服药并记录早晚血压数值。',
        time: '今天 09:20',
      },
    ],
  },
  {
    id: 'thread-li',
    doctorName: '李美华',
    title: '副主任医师',
    department: '全科门诊',
    unread: true,
    lastTime: '昨天 16:45',
    messages: [
      {
        id: 'm2',
        sender: 'doctor',
        text: '您近期的化验结果已复核，整体指标平稳。日常注意清淡饮食，两周后可线上复诊。',
        time: '昨天 16:45',
      },
    ],
  },
  {
    id: 'thread-zhang',
    doctorName: '张国强',
    title: '专家医师',
    department: '骨科',
    unread: false,
    lastTime: '3天前',
    messages: [
      {
        id: 'm3',
        sender: 'doctor',
        text: '降温期间注意膝关节保暖，避免久蹲或提重物，有酸胀感可随时留言给我。',
        time: '3天前',
      },
    ],
  },
];

const QUICK_REPLIES = [
  '已按时服药，状态稳定',
  '感觉比之前好转了',
  '请问下次什么时候复诊？',
];

interface Props {
  threads: DoctorThread[];
  onMarkRead: (threadId: string) => void;
  onSendMessage: (threadId: string, text: string) => void;
  onBack: () => void;
  isElderlyMode: boolean;
}

export default function DoctorMessagesView({
  threads,
  onMarkRead,
  onSendMessage,
  onBack,
  isElderlyMode,
}: Props) {
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  const activeThread = threads.find((t) => t.id === activeThreadId) || null;

  const handleSelectThread = (thread: DoctorThread) => {
    setActiveThreadId(thread.id);
    if (thread.unread) {
      onMarkRead(thread.id);
    }
  };

  const handleSubmit = (textToSend?: string) => {
    const content = (textToSend ?? draft).trim();
    if (!content || !activeThread) return;
    onSendMessage(activeThread.id, content);
    if (!textToSend) setDraft('');
  };

  if (activeThread) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <header
          className={`bg-white px-6 py-5 sticky top-0 z-30 flex items-center gap-4 ${
            isElderlyMode ? 'border-b-2 border-slate-950' : 'border-b border-slate-100'
          }`}
        >
          <button
            type="button"
            onClick={() => setActiveThreadId(null)}
            aria-label="返回消息列表"
            className={`min-w-[44px] min-h-[44px] rounded-2xl flex items-center justify-center ${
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
              } font-black`}
            >
              {activeThread.doctorName} 医生
            </h1>
            <p
              className={`${
                isElderlyMode ? 'text-base text-slate-800 font-bold' : 'text-xs text-slate-500 font-semibold'
              }`}
            >
              {activeThread.department} · {activeThread.title}
            </p>
          </div>
        </header>

        <main className="flex-1 p-6 space-y-4 pb-52">
          {activeThread.messages.map((msg) => {
            const isPatient = msg.sender === 'patient';
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isPatient ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-3xl px-5 py-4 leading-relaxed ${
                    isPatient
                      ? isElderlyMode
                        ? 'bg-slate-950 text-white text-xl font-bold'
                        : 'bg-blue-600 text-white text-sm font-medium'
                      : isElderlyMode
                      ? 'bg-white border-2 border-slate-950 text-slate-950 text-xl font-bold'
                      : 'bg-white border border-slate-100 text-slate-800 text-sm font-medium shadow-sm'
                  }`}
                >
                  {msg.text}
                </div>
                <span
                  className={`mt-1.5 px-2 tabular-nums ${
                    isElderlyMode
                      ? 'text-sm font-bold text-slate-800'
                      : 'text-[11px] font-semibold text-slate-400'
                  }`}
                >
                  {msg.time}
                </span>
              </div>
            );
          })}
        </main>

        {/* Bottom Reply Composer + Accessible Quick Replies */}
        <div
          className={`fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] bg-white px-5 pt-4 pb-6 space-y-3 z-40 ${
            isElderlyMode ? 'border-t-2 border-slate-950' : 'border-t border-slate-100'
          }`}
        >
          <div className="flex gap-2 overflow-x-auto pb-1">
            {QUICK_REPLIES.map((reply) => (
              <button
                key={reply}
                type="button"
                onClick={() => handleSubmit(reply)}
                className={`min-h-[40px] px-3.5 py-2 rounded-xl font-bold whitespace-nowrap shrink-0 active:scale-95 transition-transform ${
                  isElderlyMode
                    ? 'bg-amber-200 border-2 border-slate-950 text-slate-950 text-base font-black'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs'
                }`}
              >
                {reply}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
            className="flex items-center gap-2.5"
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="输入想回复医生的话..."
              className={`flex-1 rounded-2xl px-4 py-3 focus:outline-none ${
                isElderlyMode
                  ? 'min-h-[52px] bg-white border-2 border-slate-950 text-lg font-bold text-slate-950 placeholder:text-slate-600'
                  : 'min-h-[44px] bg-slate-50 border border-slate-200 text-sm font-medium text-slate-800 focus:border-blue-500 focus:bg-white'
              }`}
            />
            <button
              type="submit"
              aria-label="发送消息"
              className={`min-w-[48px] rounded-2xl flex items-center justify-center font-black active:scale-95 transition-transform shrink-0 ${
                isElderlyMode
                  ? 'min-h-[52px] px-5 bg-slate-950 text-white text-lg'
                  : 'min-h-[44px] px-4 bg-blue-600 text-white text-sm'
              }`}
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    );
  }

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
            医生消息
          </h1>
          <p
            className={`${
              isElderlyMode ? 'text-base text-slate-800 font-bold' : 'text-xs text-slate-500 font-semibold'
            }`}
          >
            诊后随访与医嘱提醒
          </p>
        </div>
      </header>

      <main className="p-6 space-y-4">
        {threads.map((thread, idx) => {
          const lastMsg = thread.messages[thread.messages.length - 1];
          return (
            <motion.button
              key={thread.id}
              type="button"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.16 }}
              onClick={() => handleSelectThread(thread)}
              className={`w-full text-left bg-white rounded-[32px] p-5 space-y-3 active:scale-[0.98] transition-all ${
                isElderlyMode
                  ? 'border-[3px] border-slate-950'
                  : 'border border-slate-100 shadow-sm hover:border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                      isElderlyMode
                        ? thread.unread
                          ? 'bg-blue-900 text-white'
                          : 'bg-slate-950 text-white'
                        : thread.unread
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    <MessageSquareText className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`${
                          isElderlyMode
                            ? 'text-2xl text-slate-950'
                            : 'text-base text-slate-900'
                        } font-black whitespace-nowrap`}
                      >
                        {thread.doctorName}
                      </span>
                      <span
                        className={`${
                          isElderlyMode
                            ? 'text-base text-slate-800 font-bold'
                            : 'text-xs text-slate-500 font-bold'
                        } truncate`}
                      >
                        {thread.department}
                      </span>
                    </div>
                    <p
                      className={`tabular-nums ${
                        isElderlyMode
                          ? 'text-sm font-black text-blue-900'
                          : thread.unread
                          ? 'text-xs font-bold text-blue-600'
                          : 'text-xs font-semibold text-slate-400'
                      }`}
                    >
                      {thread.unread ? '未读 · ' : '已读 · '}
                      {thread.lastTime}
                    </p>
                  </div>
                </div>
                <ChevronRight
                  className={`shrink-0 ${
                    isElderlyMode ? 'w-7 h-7 text-slate-950' : 'w-5 h-5 text-slate-300'
                  }`}
                  aria-hidden="true"
                />
              </div>

              <p
                className={`${
                  isElderlyMode
                    ? 'text-lg font-bold text-slate-950 leading-relaxed'
                    : 'text-sm font-medium text-slate-600 leading-relaxed line-clamp-2'
                }`}
              >
                {lastMsg?.text}
              </p>

              {!thread.unread && (
                <div
                  className={`flex items-center gap-1.5 ${
                    isElderlyMode
                      ? 'text-sm font-black text-slate-800'
                      : 'text-[11px] font-bold text-slate-400'
                  }`}
                >
                  <CheckCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>点击继续与医生沟通</span>
                </div>
              )}
            </motion.button>
          );
        })}
      </main>
    </div>
  );
}
