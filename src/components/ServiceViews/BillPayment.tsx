/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, CreditCard, Receipt, ChevronRight, Wallet, History } from 'lucide-react';

interface Bill {
  id: string;
  type: string;
  item: string;
  amount: number;
  date: string;
  status: 'unpaid' | 'paid';
}

const BILLS: Bill[] = [
  { id: '1', type: '挂号费', item: '内科门诊 - 王建设', amount: 50.00, date: '2026-08-10', status: 'unpaid' },
  { id: '2', type: '检查费', item: '血液科 - 全血细胞分析', amount: 125.50, date: '2026-08-10', status: 'unpaid' },
  { id: '3', type: '药费', item: '阿莫西林等 3 项', amount: 48.20, date: '2026-08-05', status: 'paid' },
];

interface Props {
  onBack: () => void;
  isElderlyMode: boolean;
}

export default function BillPayment({ onBack, isElderlyMode }: Props) {
  const unpaidBills = BILLS.filter(b => b.status === 'unpaid');
  const totalAmount = unpaidBills.reduce((acc, b) => acc + b.amount, 0);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white px-6 py-6 border-b border-slate-100 flex items-center gap-4">
        <button onClick={onBack} className="p-2 hover:bg-slate-50 rounded-full text-slate-400">
          <ArrowLeft className={isElderlyMode ? "w-8 h-8" : "w-5 h-5"} />
        </button>
        <div>
          <h2 className="text-lg font-black text-slate-900">挂号缴费</h2>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Registration & Billing</p>
        </div>
      </header>

      <main className="flex-1 p-6 space-y-6">
        <div className="bg-slate-900 p-8 rounded-[40px] text-white shadow-2xl shadow-slate-200 relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-2 text-slate-400 mb-2">
              <Wallet className="w-4 h-4" />
              <span className="text-[10px] font-black uppercase tracking-widest">待缴总额</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black">¥{totalAmount.toFixed(2)}</span>
            </div>
            <p className="text-[10px] text-slate-500 font-bold mt-4 uppercase tracking-[0.2em]">待支付项目: {unpaidBills.length}项</p>
          </div>
          <CreditCard className="absolute top-1/2 -right-8 w-40 h-40 text-white/5 -translate-y-1/2 -rotate-12" />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">账单详情</h4>
            <button className="flex items-center gap-1 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
              <History className="w-3 h-3" /> 缴费记录
            </button>
          </div>

          {BILLS.map((bill, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              key={bill.id}
              className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm flex items-center justify-between active:scale-[0.98] transition-all"
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                  bill.status === 'paid' ? 'bg-slate-50 text-slate-300' : 'bg-blue-50 text-blue-600'
                }`}>
                  <Receipt className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h5 className="text-sm font-black text-slate-800">{bill.type}</h5>
                    {bill.status === 'paid' && (
                      <span className="text-[9px] font-black px-2 py-0.5 bg-slate-50 text-slate-400 rounded-full">已缴费</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 font-medium">{bill.item}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-lg font-black ${bill.status === 'paid' ? 'text-slate-300' : 'text-slate-900'}`}>
                  ¥{bill.amount.toFixed(2)}
                </p>
                <p className="text-[10px] text-slate-300 font-bold">{bill.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {totalAmount > 0 && (
        <div className="p-6 bg-white border-t border-slate-100 pb-12">
          <button className="w-full py-5 bg-blue-600 text-white rounded-3xl font-black text-lg shadow-xl shadow-blue-100 active:scale-95 transition-all">
            合并缴费 (¥{totalAmount.toFixed(2)})
          </button>
        </div>
      )}
    </div>
  );
}
