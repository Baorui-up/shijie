import { motion } from 'motion/react';
import { UserProfile, Appointment } from '../types';
import HomeSearchBar from './HomeSearchBar';
import QuickActionsRow from './QuickActionsRow';
import DailyHealthTips from './DailyHealthTips';
import { 
  Bell, FileText, CreditCard, 
  MessageSquare, History, ArrowRight, ChevronRight,
  Heart, Activity, Thermometer, Brain
} from 'lucide-react';

interface Props {
  profile: UserProfile;
  history: Appointment[];
  prescriptionCount: number;
  unreadMessageCount: number;
  onRegister: (department: string, doctorName?: string) => void;
  onServiceSelect: (service: string) => void;
  onShowAllCategories: () => void;
  onManageHealthTags: () => void;
  onOpenPrescriptions: () => void;
  onOpenDoctorMessages: () => void;
  onOpenNotifications: () => void;
}

const QUICK_SERVICES = [
  { name: '智能导诊', icon: Brain, color: 'bg-indigo-100 text-indigo-600' },
  { name: '在线咨询', icon: MessageSquare, color: 'bg-green-100 text-green-600' },
  { name: '报告查询', icon: FileText, color: 'bg-amber-100 text-amber-600' },
  { name: '挂号缴费', icon: CreditCard, color: 'bg-rose-100 text-rose-600' },
];

const RECOMMENDED_DEPTS = [
  { name: '心血管内科', icon: Heart },
  { name: '神经内科', icon: Activity },
  { name: '内分泌科', icon: Thermometer },
];

export default function StandardMode({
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
  onOpenNotifications,
}: Props) {
  const lastAppointment = history[0];

  return (
    <div className="min-h-screen bg-slate-50 pb-32">
      {/* Header */}
      <header className="bg-white px-6 pt-14 pb-8 rounded-b-[48px] shadow-sm border-b border-slate-100">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-slate-200">
              {profile.gender === 'male' ? 'M' : 'W'}
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-900 tracking-tight">智慧门诊</h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">
                {profile.region === 'urban' ? 'URBAN STANDARD' : 'RURAL STANDARD'}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onOpenNotifications}
              aria-label="打开消息通知"
              className="w-11 h-11 bg-slate-50 hover:bg-slate-100 rounded-full flex items-center justify-center text-slate-500 hover:text-blue-600 border border-slate-100 active:scale-95 transition-all"
            >
              <Bell className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <HomeSearchBar
          onRegisterDepartment={onRegister}
          onServiceSelect={onServiceSelect}
          onOpenPrescriptions={onOpenPrescriptions}
          onOpenDoctorMessages={onOpenDoctorMessages}
          onShowAllCategories={onShowAllCategories}
        />
      </header>

      <main className="px-6 py-8 space-y-10">
        {/* Memory Persistence Section */}
        {lastAppointment && (
          <section>
            <div className="flex items-center justify-between mb-4 px-1">
              <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">猜您需要</h2>
              <button className="text-xs text-blue-600 font-bold">查看历史</button>
            </div>
            <motion.div 
              whileTap={{ scale: 0.98 }}
              onClick={() => onRegister(lastAppointment.department)}
              className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50 flex items-center justify-between relative overflow-hidden"
            >
              <div className="relative z-10">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-bold uppercase tracking-wider mb-3">
                  <History className="w-3 h-3" /> 最近就诊
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-1">{lastAppointment.department}</h3>
                <p className="text-xs text-slate-400 font-medium mb-4">张医生 等4人坐诊</p>
                <div className="flex items-center gap-1 text-blue-600 text-xs font-black uppercase tracking-widest">
                  一键预约 <ArrowRight className="w-3 h-3" />
                </div>
              </div>
              <div className="w-16 h-16 bg-blue-50 rounded-3xl flex items-center justify-center text-blue-600 relative z-10">
                <Heart className="w-8 h-8" />
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/30 rounded-full -translate-y-1/2 translate-x-1/2" />
            </motion.div>
          </section>
        )}

        {/* Service Grid */}
        <div className="grid grid-cols-4 gap-4">
          {QUICK_SERVICES.map((service) => (
            <button 
              key={service.name} 
              onClick={() => onServiceSelect(service.name)}
              className="flex flex-col items-center gap-3 active:scale-95 transition-transform"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${service.color.replace('100', '50')} shadow-sm border border-slate-100`}>
                <service.icon className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">{service.name}</span>
            </button>
          ))}
        </div>

        {/* Quick Actions Row */}
        <QuickActionsRow
          isElderlyMode={false}
          prescriptionCount={prescriptionCount}
          unreadMessageCount={unreadMessageCount}
          onOpenPrescriptions={onOpenPrescriptions}
          onOpenDoctorMessages={onOpenDoctorMessages}
        />

        {/* Daily Health Tips */}
        <DailyHealthTips
          profile={profile}
          history={history}
          isElderlyMode={false}
          onManageHealthTags={onManageHealthTags}
          onRegisterDept={onRegister}
        />

        {/* Dept Categories */}
        <section>
          <div className="flex items-center justify-between mb-6 px-1">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">推荐科室</h2>
            <button 
              onClick={onShowAllCategories}
              className="text-xs text-blue-600 font-bold hover:text-blue-700 transition-colors"
            >
              全部分类
            </button>
          </div>
          <div className="space-y-4">
            {RECOMMENDED_DEPTS.map((dept) => (
              <button
                key={dept.name}
                onClick={() => onRegister(dept.name)}
                className="w-full flex items-center justify-between p-5 bg-white rounded-3xl border border-slate-100 shadow-sm active:bg-slate-50 transition-all group"
              >
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-active:text-blue-600 transition-colors">
                    <dept.icon className="w-6 h-6" />
                  </div>
                  <span className="text-lg font-black text-slate-800">{dept.name}</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-300">
                  <ChevronRight className="w-4 h-4" />
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
