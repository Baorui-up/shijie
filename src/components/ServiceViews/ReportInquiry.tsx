/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, FileText, Download, ChevronRight, Clock, AlertCircle } from 'lucide-react';

interface Report {
  id: string;
  type: string;
  name: string;
  date: string;
  status: 'final' | 'pending';
  hasAbnormal: boolean;
}

const REPORTS: Report[] = [
  { id: '1', type: '检验报告', name: '全血细胞分析', date: '2026-08-05', status: 'final', hasAbnormal: false },
  { id: '2', type: '影像报告', name: '胸部正位X线摄影', date: '2026-08-02', status: 'final', hasAbnormal: true },
  { id: '3', type: '检验报告', name: '生化全项', date: '2026-08-10', status: 'pending', hasAbnormal: false },
];

interface Props {
  onBack: () => void;
  isElderlyMode: boolean;
}

export default function ReportInquiry({ onBack, isElderlyMode }: Props) {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white px-6 py-6 border-b border-slate-100 flex items-center gap-4">
        <button onClick={onBack} className="p-2 hover:bg-slate-50 rounded-full text-slate-400">
          <ArrowLeft className={isElderlyMode ? "w-8 h-8" : "w-5 h-5"} />
        </button>
        <div>
          <h2 className="text-lg font-black text-slate-900">报告查询</h2>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Medical Reports & Inquiry</p>
        </div>
      </header>

      <main className="p-6 space-y-6">
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">最近报告</h4>
          {REPORTS.map((report, idx) => (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              key={report.id}
              className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm flex flex-col gap-4 active:scale-[0.98] transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                    report.status === 'pending' ? 'bg-slate-50 text-slate-400' : 'bg-blue-50 text-blue-600'
                  }`}>
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{report.type}</span>
                    <h5 className="text-lg font-black text-slate-800">{report.name}</h5>
                  </div>
                </div>
                {report.status === 'pending' ? (
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 text-amber-600 rounded-full text-[10px] font-black uppercase tracking-widest">
                    <Clock className="w-3 h-3" /> 生成中
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400">
                    <Download className="w-5 h-5" />
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                <span className="text-xs text-slate-400 font-bold tracking-widest uppercase">{report.date}</span>
                {report.hasAbnormal && (
                  <div className="flex items-center gap-1.5 text-rose-500 text-xs font-black">
                    <AlertCircle className="w-4 h-4" /> 存在异常项
                  </div>
                )}
                <button className="flex items-center gap-1 text-blue-600 text-xs font-black uppercase tracking-widest">
                  查看详情 <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="bg-slate-200/30 p-8 rounded-[40px] text-center">
          <p className="text-slate-400 text-xs font-bold leading-relaxed">
            如需打印纸质报告，请前往门诊大厅<br/>
            <span className="text-slate-900">自助报告机</span> 扫描条形码即可。
          </p>
        </div>
      </main>
    </div>
  );
}
