import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, Clock, CheckCircle2, Calendar, 
  User, CreditCard, ArrowRight, X 
} from 'lucide-react';
import { Appointment } from '../types';

interface Props {
  department: string;
  isElderlyMode: boolean;
  onClose: () => void;
  onComplete: (appointment: Appointment) => void;
}

const TIME_SLOTS = [
  '08:00 - 09:00', '09:00 - 10:00', '10:00 - 11:00',
  '14:00 - 15:00', '15:00 - 16:00', '16:00 - 17:00'
];

export default function RegistrationFlow({ department, isElderlyMode, onClose, onComplete }: Props) {
  const [step, setStep] = useState(1);
  const [selectedTime, setSelectedTime] = useState('');

  const handleFinish = () => {
    const appointment: Appointment = {
      id: Math.random().toString(36).substr(2, 9),
      department,
      doctor: '专家主任',
      date: new Date().toLocaleDateString(),
      time: selectedTime,
      status: 'upcoming',
    };
    onComplete(appointment);
  };

  const titleSize = isElderlyMode ? 'text-2xl' : 'text-xl';
  const bodySize = isElderlyMode ? 'text-xl' : 'text-base';
  const btnHeight = isElderlyMode ? 'py-5' : 'py-3';

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/40 backdrop-blur-sm">
      <motion.div 
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="w-full max-w-lg bg-white rounded-t-[48px] sm:rounded-[48px] overflow-hidden shadow-2xl relative"
      >
        {/* Progress Bar */}
        <div className="h-2 w-full bg-slate-50 flex">
          {[1, 2, 3].map((s) => (
            <div 
              key={s} 
              className={`flex-1 transition-all duration-700 ${s <= step ? 'bg-blue-600' : 'bg-transparent'}`}
            />
          ))}
        </div>

        <div className="p-10">
          <div className="flex items-center justify-between mb-10">
            <button 
              onClick={step > 1 ? () => setStep(step - 1) : onClose}
              className="w-12 h-12 flex items-center justify-center hover:bg-slate-50 rounded-2xl text-slate-400 transition-colors"
            >
              {step > 1 ? <ChevronLeft className="w-6 h-6" /> : <X className="w-6 h-6" />}
            </button>
            <div className="text-center">
              <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] mb-1">STEP 0{step}</p>
              <h2 className={`${titleSize} font-black text-slate-900`}>
                {step === 1 && '确认科室'}
                {step === 2 && '选择时间'}
                {step === 3 && '最后确认'}
              </h2>
            </div>
            <div className="w-12"></div>
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="space-y-8 py-4"
              >
                <div className="bg-slate-50 p-8 rounded-[40px] border-2 border-slate-100 flex flex-col items-center gap-4 text-center">
                  <div className="w-20 h-20 bg-blue-600 rounded-[28px] flex items-center justify-center text-white shadow-xl shadow-blue-200">
                    <User className="w-10 h-10" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">预约科室</p>
                    <h3 className="text-3xl font-black text-slate-900">{department}</h3>
                  </div>
                </div>
                <div className="space-y-4">
                  <p className={`${bodySize} text-slate-500 font-medium text-center px-4`}>
                    您确认要挂 <span className="text-blue-600 font-black">【{department}】</span> 的号吗？
                  </p>
                </div>
                <button 
                  onClick={() => setStep(2)}
                  className={`w-full bg-slate-900 text-white ${btnHeight} rounded-[24px] font-black text-xl shadow-2xl shadow-slate-200 active:scale-95 transition-all`}
                >
                  是，去选时间
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="space-y-8"
              >
                <div className="grid grid-cols-2 gap-4">
                  {TIME_SLOTS.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`p-6 rounded-[28px] border-2 transition-all flex flex-col items-center ${
                        selectedTime === time 
                          ? 'bg-blue-600 border-blue-600 text-white shadow-xl shadow-blue-200' 
                          : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200'
                      }`}
                    >
                      <Clock className={`w-5 h-5 mb-3 ${selectedTime === time ? 'text-white' : 'text-slate-300'}`} />
                      <span className="font-black block text-lg">{time}</span>
                    </button>
                  ))}
                </div>
                <button 
                  disabled={!selectedTime}
                  onClick={() => setStep(3)}
                  className={`w-full ${selectedTime ? 'bg-slate-900' : 'bg-slate-200'} text-white ${btnHeight} rounded-[24px] font-black text-xl shadow-xl active:scale-95 transition-all`}
                >
                  确认并下一步
                </button>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="space-y-8 py-4"
              >
                <div className="bg-emerald-50 p-10 rounded-[48px] border-2 border-emerald-100 text-center relative overflow-hidden">
                  <CheckCircle2 className="w-20 h-20 text-emerald-500 mx-auto mb-6 relative z-10" />
                  <h3 className={`${titleSize} font-black text-emerald-900 mb-6 relative z-10`}>挂号信息确认</h3>
                  <div className="space-y-4 text-emerald-800 font-bold relative z-10 text-lg">
                    <div className="flex justify-between items-center px-4 border-b border-emerald-100 pb-3">
                      <span className="text-emerald-400 text-xs uppercase tracking-widest">预约科室</span>
                      <span>{department}</span>
                    </div>
                    <div className="flex justify-between items-center px-4 border-b border-emerald-100 pb-3">
                      <span className="text-emerald-400 text-xs uppercase tracking-widest">就诊时间</span>
                      <span>{selectedTime}</span>
                    </div>
                    <div className="flex justify-between items-center px-4">
                      <span className="text-emerald-400 text-xs uppercase tracking-widest">智慧服务费</span>
                      <span className="text-xl">¥0.00</span>
                    </div>
                  </div>
                  <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-100/30 rounded-full" />
                </div>
                <button 
                  onClick={handleFinish}
                  className={`w-full bg-blue-600 text-white ${btnHeight} rounded-[24px] font-black text-xl shadow-2xl shadow-blue-200 active:scale-95 transition-all`}
                >
                  立即确认挂号
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
