/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Pill, MessageSquareText, ChevronRight } from 'lucide-react';

interface Props {
  isElderlyMode: boolean;
  prescriptionCount: number;
  unreadMessageCount: number;
  onOpenPrescriptions: () => void;
  onOpenDoctorMessages: () => void;
}

export default function QuickActionsRow({
  isElderlyMode,
  prescriptionCount,
  unreadMessageCount,
  onOpenPrescriptions,
  onOpenDoctorMessages,
}: Props) {
  if (isElderlyMode) {
    return (
      <section aria-label="快捷操作" className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h2 className="text-2xl font-black text-slate-950 tracking-tight whitespace-nowrap">
            快捷操作
          </h2>
          <span className="text-base font-bold text-slate-800 whitespace-nowrap">
            一键直达
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={onOpenPrescriptions}
            className="min-h-[124px] bg-white border-[3px] border-slate-950 rounded-[32px] p-5 text-left flex flex-col justify-between gap-4 active:scale-[0.98] transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <div className="flex items-center justify-between w-full">
              <div className="w-14 h-14 rounded-2xl bg-slate-950 text-white flex items-center justify-center shrink-0">
                <Pill className="w-8 h-8" aria-hidden="true" />
              </div>
              <ChevronRight className="w-7 h-7 text-slate-950 shrink-0" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <span className="block text-2xl font-black text-slate-950 leading-tight whitespace-nowrap">
                我的处方
              </span>
              <span className="block text-base font-black text-slate-800 tabular-nums whitespace-nowrap">
                {prescriptionCount} 项用药清单
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenDoctorMessages}
            className="min-h-[124px] bg-white border-[3px] border-slate-950 rounded-[32px] p-5 text-left flex flex-col justify-between gap-4 active:scale-[0.98] transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <div className="flex items-center justify-between w-full">
              <div className="w-14 h-14 rounded-2xl bg-blue-900 text-white flex items-center justify-center shrink-0">
                <MessageSquareText className="w-8 h-8" aria-hidden="true" />
              </div>
              <ChevronRight className="w-7 h-7 text-slate-950 shrink-0" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <span className="block text-2xl font-black text-slate-950 leading-tight whitespace-nowrap">
                医生消息
              </span>
              <span
                className={`block text-base font-black tabular-nums whitespace-nowrap ${
                  unreadMessageCount > 0 ? 'text-blue-900' : 'text-slate-800'
                }`}
              >
                {unreadMessageCount > 0
                  ? `${unreadMessageCount} 条未读医嘱`
                  : '全部已读'}
              </span>
            </div>
          </button>
        </div>
      </section>
    );
  }

  return (
    <section aria-label="快捷操作" className="space-y-3.5">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-sm font-bold text-slate-400 tracking-widest whitespace-nowrap">
          快捷操作
        </h2>
        <span className="text-xs font-bold text-slate-400 whitespace-nowrap">
          一键直达常用功能
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3.5">
        <button
          type="button"
          onClick={onOpenPrescriptions}
          className="min-h-[80px] bg-white p-4 rounded-[28px] border border-slate-100 shadow-sm flex items-center gap-3.5 text-left hover:border-slate-200 active:scale-[0.98] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <Pill className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="block text-base font-black text-slate-900 leading-tight whitespace-nowrap">
              我的处方
            </span>
            <span className="block text-xs font-bold text-slate-500 mt-1 tabular-nums truncate">
              {prescriptionCount} 项有效用药
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={onOpenDoctorMessages}
          className="min-h-[80px] bg-white p-4 rounded-[28px] border border-slate-100 shadow-sm flex items-center gap-3.5 text-left hover:border-slate-200 active:scale-[0.98] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
            <MessageSquareText className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="block text-base font-black text-slate-900 leading-tight whitespace-nowrap">
              医生消息
            </span>
            <span
              className={`block text-xs font-bold mt-1 tabular-nums truncate ${
                unreadMessageCount > 0 ? 'text-blue-600' : 'text-slate-500'
              }`}
            >
              {unreadMessageCount > 0
                ? `${unreadMessageCount} 条未读消息`
                : '暂无未读消息'}
            </span>
          </div>
        </button>
      </div>
    </section>
  );
}
