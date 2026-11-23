import { motion } from 'motion/react';
import { UserProfile, Appointment } from '../types';
import QuickActionsRow from './QuickActionsRow';
import DailyHealthTips from './DailyHealthTips';
import { Mic, Phone, History, ArrowRight, Home, Heart, Stethoscope, Eye, Flower2, User, MessageSquare } from 'lucide-react';

interface Props {
  profile: UserProfile;
  history: Appointment[];
  prescriptionCount: number;
  unreadMessageCount: number;
  onRegister: (department: string) => void;
  onServiceSelect: (service: string) => void;
  onShowAllCategories: () => void;
  onManageHealthTags: () => void;
  onOpenPrescriptions: () => void;
  onOpenDoctorMessages: () => void;
}

const DEPARTMENTS = [
  { name: '内科', icon: Heart, color: 'bg-red-50 text-red-600' },
  { name: '骨科', icon: Stethoscope, color: 'bg-blue-50 text-blue-600' },
  { name: '眼科', icon: Eye, color: 'bg-green-50 text-green-600' },
  { name: '中医科', icon: Flower2, color: 'bg-amber-50 text-amber-600' },
];

export default function ElderlyMode({
  profile,
  history,
  prescriptionCount,
  unreadMessageCount,
  onRegister,
  onServiceSelect,
  onShowAllCategories,
  onManageHealthTags,
  onOpenPrescriptions,
  onOpenDoctorMessages,
}: Props) {
  const lastAppointment = history[0];

  return (
    <div className="min-h-screen bg-slate-50 pb-32">
      {/* Header */}
      <header className="bg-white px-8 py-12 rounded-b-[40px] shadow-sm border-b border-slate-100">
        <h1 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">您好，长辈</h1>
        <p className="text-xl text-slate-400 font-medium">今天哪里不舒服？我来帮您。</p>
      </header>

      <main className="p-6 space-y-10">
        {/* Memory Persistence Card */}
        {lastAppointment && (
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            onClick={() => onRegister(lastAppointment.department)}
            className="bg-blue-600 p-8 rounded-[40px] shadow-2xl shadow-blue-200 flex items-center justify-between cursor-pointer active:scale-[0.98] transition-transform relative overflow-hidden"
          >
            <div className="space-y-2 relative z-10">
              <p className="text-blue-100 text-lg font-medium opacity-80 uppercase tracking-widest">上次挂号：</p>
              <h2 className="text-3xl font-black text-white">{lastAppointment.department}</h2>
              <div className="mt-4 inline-flex bg-white text-blue-600 px-6 py-3 rounded-2xl font-black text-lg shadow-md">
                一键预约复诊
              </div>
            </div>
            <div className="bg-white/10 p-5 rounded-3xl backdrop-blur-md relative z-10">
              <History className="w-12 h-12 text-white" />
            </div>
            <History className="absolute -right-8 -bottom-8 w-48 h-48 opacity-10 rotate-12" />
          </motion.div>
        )}

        {/* Big Voice Button */}
        <button className="w-full bg-white border-[6px] border-orange-100 p-10 rounded-[40px] shadow-xl shadow-orange-100/50 flex items-center gap-6 active:scale-[0.98] transition-all text-left">
          <div className="bg-orange-500 p-6 rounded-3xl text-white shadow-lg shadow-orange-200">
            <Mic className="w-12 h-12" />
          </div>
          <div>
            <span className="text-3xl font-black text-slate-900 block">语音挂号</span>
            <span className="text-lg text-slate-400 font-medium">按住说话 找医生</span>
          </div>
        </button>

        {/* Quick Actions Row */}
        <QuickActionsRow
          isElderlyMode={true}
          prescriptionCount={prescriptionCount}
          unreadMessageCount={unreadMessageCount}
          onOpenPrescriptions={onOpenPrescriptions}
          onOpenDoctorMessages={onOpenDoctorMessages}
        />

        {/* High-Contrast Daily Health Tips */}
        <DailyHealthTips
          profile={profile}
          history={history}
          isElderlyMode={true}
          onManageHealthTags={onManageHealthTags}
          onRegisterDept={onRegister}
        />

        {/* Simplified Dept List */}
        <section>
          <div className="flex items-center justify-between mb-6 px-4">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-[0.3em]">常用科室</h2>
            <button 
              onClick={onShowAllCategories}
              className="text-lg font-black text-blue-600 px-4 py-2 bg-blue-50 rounded-2xl"
            >
              所有科室
            </button>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept.name}
                onClick={() => onRegister(dept.name)}
                className="bg-white p-8 rounded-[40px] shadow-md border-2 border-transparent active:border-blue-500 active:shadow-blue-50/50 transition-all flex flex-col items-center gap-5"
              >
                <div className={`p-6 rounded-[28px] ${dept.color.replace('text-', 'text-opacity-100 ')} shadow-sm`}>
                  <dept.icon className="w-12 h-12" />
                </div>
                <span className="text-2xl font-black text-slate-800">{dept.name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Quick Service Links for Elderly */}
        <section className="grid grid-cols-2 gap-5">
          {[
            { name: '智能导诊', icon: Heart, color: 'bg-blue-50 text-blue-600' },
            { name: '在线咨询', icon: MessageSquare, color: 'bg-emerald-50 text-emerald-600' },
            { name: '报告查询', icon: Flower2, color: 'bg-amber-50 text-amber-600' },
            { name: '挂号缴费', icon: Phone, color: 'bg-rose-50 text-rose-600' },
          ].map((service) => (
            <button 
              key={service.name}
              onClick={() => onServiceSelect(service.name)}
              className="bg-white p-6 rounded-[32px] border border-slate-100 flex flex-col items-center gap-3 active:scale-95 transition-all"
            >
              <div className={`w-14 h-14 rounded-2xl ${service.color} flex items-center justify-center`}>
                <service.icon className="w-7 h-7" />
              </div>
              <span className="text-lg font-black text-slate-700">{service.name}</span>
            </button>
          ))}
        </section>

        {/* Support Card */}
        <div className="bg-emerald-50 p-8 rounded-[40px] flex items-center gap-6 border border-emerald-100">
          <div className="bg-emerald-500 p-4 rounded-full text-white shadow-lg shadow-emerald-200">
            <Phone className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-black text-emerald-900">人工导诊热线</h3>
            <p className="text-emerald-600 text-lg font-bold">拨打：12345</p>
          </div>
        </div>
      </main>
    </div>
  );
}
