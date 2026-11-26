import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, Clock, CheckCircle2, Calendar, 
  User, X 
} from 'lucide-react';
import { Appointment } from '../types';

interface Props {
  department: string;
  doctorName?: string;
  isElderlyMode: boolean;
  onClose: () => void;
  onComplete: (appointment: Appointment) => void;
}

interface DateOption {
  value: string;       // YYYY/MM/DD for Appointment.date & AppointmentCalendar
  shortDate: string;   // e.g. 11月25日
  weekday: string;     // e.g. 周三
  relativeTag: string; // 今天 / 明天 / 后天 / 周X
  fullLabel: string;   // e.g. 2026年11月25日 (周三)
}

const MORNING_SLOTS = [
  '08:00 - 09:00',
  '09:00 - 10:00',
  '10:00 - 11:00',
];

const AFTERNOON_SLOTS = [
  '14:00 - 15:00',
  '15:00 - 16:00',
  '16:00 - 17:00',
];

const WEEKDAY_NAMES = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

function buildUpcomingDates(daysCount = 12): DateOption[] {
  const today = new Date();
  const options: DateOption[] = [];

  for (let offset = 0; offset < daysCount; offset++) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset);
    const y = d.getFullYear();
    const m = d.getMonth() + 1;
    const day = d.getDate();
    const weekday = WEEKDAY_NAMES[d.getDay()];

    let relativeTag = weekday;
    if (offset === 0) relativeTag = '今天';
    else if (offset === 1) relativeTag = '明天';
    else if (offset === 2) relativeTag = '后天';

    options.push({
      value: `${y}/${m}/${day}`,
      shortDate: `${m}月${day}日`,
      weekday,
      relativeTag,
      fullLabel: `${y}年${m}月${day}日 (${weekday})`,
    });
  }

  return options;
}

export default function RegistrationFlow({ department, doctorName, isElderlyMode, onClose, onComplete }: Props) {
  const [step, setStep] = useState(1);
  const [dateRangePage, setDateRangePage] = useState<'near' | 'next'>('near');
  const [selectedDate, setSelectedDate] = useState<DateOption | null>(null);
  const [selectedTime, setSelectedTime] = useState('');

  const allDates = useMemo(() => buildUpcomingDates(12), []);
  const visibleDates = dateRangePage === 'near' ? allDates.slice(0, 6) : allDates.slice(6, 12);

  const handleSelectDate = (option: DateOption) => {
    if (selectedDate?.value !== option.value) {
      setSelectedTime('');
    }
    setSelectedDate(option);
  };

  const handleFinish = () => {
    if (!selectedDate || !selectedTime) return;
    const appointment: Appointment = {
      id: Math.random().toString(36).slice(2, 11),
      department,
      doctor: doctorName || '专家主任',
      date: selectedDate.value,
      time: selectedTime,
      status: 'upcoming',
    };
    onComplete(appointment);
  };

  const titleSize = isElderlyMode ? 'text-2xl' : 'text-xl';
  const bodySize = isElderlyMode ? 'text-xl' : 'text-base';
  const btnHeight = isElderlyMode ? 'py-5 min-h-[60px]' : 'py-4 min-h-[52px]';

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/40 backdrop-blur-sm">
      <motion.div 
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="w-full max-w-lg max-h-[92vh] bg-white rounded-t-[40px] sm:rounded-[40px] overflow-hidden shadow-2xl relative flex flex-col"
      >
        {/* 4-Step Progress Bar */}
        <div className="h-2 w-full bg-slate-100 flex shrink-0">
          {[1, 2, 3, 4].map((s) => (
            <div 
              key={s} 
              className={`flex-1 transition-all duration-300 ${s <= step ? 'bg-blue-600' : 'bg-transparent'}`}
            />
          ))}
        </div>

        <div className="p-7 sm:p-9 overflow-y-auto flex-1">
          <div className="flex items-center justify-between mb-7">
            <button 
              type="button"
              onClick={step > 1 ? () => setStep(step - 1) : onClose}
              aria-label={step > 1 ? '返回上一步' : '关闭挂号窗口'}
              className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-2xl transition-colors ${
                isElderlyMode
                  ? 'bg-slate-950 text-white'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-600'
              }`}
            >
              {step > 1 ? <ChevronLeft className="w-6 h-6" /> : <X className="w-6 h-6" />}
            </button>
            <div className="text-center">
              <p className={`${isElderlyMode ? 'text-sm text-slate-800' : 'text-xs text-slate-400'} font-bold tabular-nums mb-0.5`}>
                第 {step} / 4 步
              </p>
              <h2 className={`${titleSize} font-black text-slate-950`}>
                {step === 1 && '确认科室'}
                {step === 2 && '选择就诊日期'}
                {step === 3 && '选择就诊时间段'}
                {step === 4 && '确认挂号信息'}
              </h2>
            </div>
            <div className="w-[44px]" />
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.16 }}
                className="space-y-8 py-2"
              >
                <div className={`bg-slate-50 p-8 rounded-[36px] flex flex-col items-center gap-4 text-center ${
                  isElderlyMode ? 'border-2 border-slate-950' : 'border border-slate-100'
                }`}>
                  <div className="w-20 h-20 bg-blue-600 rounded-[28px] flex items-center justify-center text-white shadow-xl shadow-blue-200">
                    <User className="w-10 h-10" />
                  </div>
                  <div>
                    <p className={`${isElderlyMode ? 'text-base text-slate-800' : 'text-xs text-slate-400'} font-bold mb-1`}>
                      预约科室
                    </p>
                    <h3 className="text-3xl font-black text-slate-950">{department}</h3>
                    {doctorName && (
                      <p className={`${isElderlyMode ? 'text-lg text-slate-900' : 'text-sm text-blue-600'} font-bold mt-1.5`}>
                        预约医生：{doctorName}
                      </p>
                    )}
                  </div>
                </div>
                <p className={`${bodySize} ${isElderlyMode ? 'text-slate-900 font-bold' : 'text-slate-500 font-medium'} text-center px-4`}>
                  您确认要挂 <span className="text-blue-600 font-black">【{department}】</span> 的号吗？
                </p>
                <button 
                  type="button"
                  onClick={() => setStep(2)}
                  className={`w-full bg-slate-950 text-white ${btnHeight} rounded-[24px] font-black text-xl shadow-xl active:scale-[0.98] transition-all whitespace-nowrap`}
                >
                  是，去选日期
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.16 }}
                className="space-y-6"
              >
                {/* Date Range Switcher (Interactive Segmented Control) */}
                <div className={`grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl ${
                  isElderlyMode ? 'bg-slate-200 border-2 border-slate-950' : 'bg-slate-100'
                }`}>
                  <button
                    type="button"
                    onClick={() => setDateRangePage('near')}
                    className={`min-h-[44px] rounded-xl font-black transition-all whitespace-nowrap ${
                      isElderlyMode ? 'text-lg' : 'text-xs'
                    } ${
                      dateRangePage === 'near'
                        ? isElderlyMode
                          ? 'bg-slate-950 text-white'
                          : 'bg-white text-slate-900 shadow-sm'
                        : isElderlyMode
                        ? 'text-slate-900'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    近期 6 天
                  </button>
                  <button
                    type="button"
                    onClick={() => setDateRangePage('next')}
                    className={`min-h-[44px] rounded-xl font-black transition-all whitespace-nowrap ${
                      isElderlyMode ? 'text-lg' : 'text-xs'
                    } ${
                      dateRangePage === 'next'
                        ? isElderlyMode
                          ? 'bg-slate-950 text-white'
                          : 'bg-white text-slate-900 shadow-sm'
                        : isElderlyMode
                        ? 'text-slate-900'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    后 6 天
                  </button>
                </div>

                {/* Date Grid */}
                <div className="grid grid-cols-2 gap-3.5">
                  {visibleDates.map((option) => {
                    const isSelected = selectedDate?.value === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => handleSelectDate(option)}
                        className={`p-4 sm:p-5 rounded-[26px] border-2 transition-all flex flex-col items-center justify-center gap-1.5 active:scale-[0.98] ${
                          isElderlyMode ? 'min-h-[104px]' : 'min-h-[88px]'
                        } ${
                          isSelected
                            ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200'
                            : isElderlyMode
                            ? 'bg-white border-slate-950 text-slate-950'
                            : 'bg-white border-slate-200 text-slate-800 hover:border-blue-300'
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          <Calendar
                            className={`w-4 h-4 shrink-0 ${
                              isSelected ? 'text-blue-100' : isElderlyMode ? 'text-slate-950' : 'text-slate-400'
                            }`}
                            aria-hidden="true"
                          />
                          <span
                            className={`${
                              isElderlyMode ? 'text-base' : 'text-xs'
                            } font-black whitespace-nowrap ${
                              isSelected ? 'text-blue-100' : isElderlyMode ? 'text-slate-800' : 'text-slate-500'
                            }`}
                          >
                            {option.relativeTag}
                            {option.relativeTag !== option.weekday ? ` · ${option.weekday}` : ''}
                          </span>
                        </div>
                        <span
                          className={`font-black tabular-nums whitespace-nowrap ${
                            isElderlyMode ? 'text-2xl' : 'text-lg'
                          }`}
                        >
                          {option.shortDate}
                        </span>
                        <span
                          className={`${
                            isElderlyMode ? 'text-sm font-black' : 'text-[11px] font-bold'
                          } ${
                            isSelected ? 'text-blue-100' : isElderlyMode ? 'text-emerald-900' : 'text-emerald-600'
                          }`}
                        >
                          可预约
                        </span>
                      </button>
                    );
                  })}
                </div>

                <button 
                  type="button"
                  disabled={!selectedDate}
                  onClick={() => setStep(3)}
                  className={`w-full ${
                    selectedDate
                      ? 'bg-slate-950 text-white active:scale-[0.98]'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  } ${btnHeight} rounded-[24px] font-black text-xl shadow-lg transition-all whitespace-nowrap`}
                >
                  下一步，选时间段
                </button>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.16 }}
                className="space-y-6"
              >
                {/* Selected Date Summary Bar */}
                {selectedDate && (
                  <div className={`flex items-center justify-between gap-3 px-5 py-4 rounded-2xl ${
                    isElderlyMode
                      ? 'bg-amber-100 border-2 border-slate-950'
                      : 'bg-slate-50 border border-slate-100'
                  }`}>
                    <div className="min-w-0">
                      <span className={`block ${isElderlyMode ? 'text-sm font-black text-slate-800' : 'text-xs font-bold text-slate-400'}`}>
                        已选就诊日期
                      </span>
                      <span className={`block font-black tabular-nums truncate ${
                        isElderlyMode ? 'text-xl text-slate-950' : 'text-sm text-slate-900'
                      }`}>
                        {selectedDate.fullLabel}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className={`min-h-[40px] px-3.5 py-2 rounded-xl font-black whitespace-nowrap shrink-0 active:scale-95 transition-transform ${
                        isElderlyMode
                          ? 'bg-slate-950 text-white text-base'
                          : 'bg-white border border-slate-200 text-blue-600 text-xs hover:bg-blue-50'
                      }`}
                    >
                      更改日期
                    </button>
                  </div>
                )}

                {/* Morning Time Slots */}
                <div className="space-y-3">
                  <h3 className={`px-1 font-black ${isElderlyMode ? 'text-lg text-slate-950' : 'text-xs text-slate-500'}`}>
                    上午时段
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {MORNING_SLOTS.map((time) => {
                      const isSelected = selectedTime === time;
                      return (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setSelectedTime(time)}
                          className={`p-4 rounded-[24px] border-2 transition-all flex flex-col items-center justify-center gap-2 active:scale-[0.98] ${
                            isElderlyMode ? 'min-h-[88px]' : 'min-h-[76px]'
                          } ${
                            isSelected
                              ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200'
                              : isElderlyMode
                              ? 'bg-white border-slate-950 text-slate-950'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-blue-300'
                          }`}
                        >
                          <Clock className={`w-4 h-4 ${isSelected ? 'text-white' : isElderlyMode ? 'text-slate-950' : 'text-slate-400'}`} />
                          <span className={`font-black tabular-nums whitespace-nowrap ${isElderlyMode ? 'text-lg' : 'text-sm'}`}>
                            {time}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Afternoon Time Slots */}
                <div className="space-y-3">
                  <h3 className={`px-1 font-black ${isElderlyMode ? 'text-lg text-slate-950' : 'text-xs text-slate-500'}`}>
                    下午时段
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {AFTERNOON_SLOTS.map((time) => {
                      const isSelected = selectedTime === time;
                      return (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setSelectedTime(time)}
                          className={`p-4 rounded-[24px] border-2 transition-all flex flex-col items-center justify-center gap-2 active:scale-[0.98] ${
                            isElderlyMode ? 'min-h-[88px]' : 'min-h-[76px]'
                          } ${
                            isSelected
                              ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200'
                              : isElderlyMode
                              ? 'bg-white border-slate-950 text-slate-950'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-blue-300'
                          }`}
                        >
                          <Clock className={`w-4 h-4 ${isSelected ? 'text-white' : isElderlyMode ? 'text-slate-950' : 'text-slate-400'}`} />
                          <span className={`font-black tabular-nums whitespace-nowrap ${isElderlyMode ? 'text-lg' : 'text-sm'}`}>
                            {time}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button 
                  type="button"
                  disabled={!selectedTime}
                  onClick={() => setStep(4)}
                  className={`w-full ${
                    selectedTime
                      ? 'bg-slate-950 text-white active:scale-[0.98]'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  } ${btnHeight} rounded-[24px] font-black text-xl shadow-lg transition-all whitespace-nowrap`}
                >
                  确认并下一步
                </button>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div 
                key="step4"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.16 }}
                className="space-y-7 py-2"
              >
                <div className={`p-7 sm:p-8 rounded-[36px] text-center relative overflow-hidden ${
                  isElderlyMode
                    ? 'bg-white border-[3px] border-slate-950'
                    : 'bg-emerald-50 border border-emerald-100'
                }`}>
                  <CheckCircle2 className={`w-16 h-16 mx-auto mb-4 relative z-10 ${
                    isElderlyMode ? 'text-emerald-800' : 'text-emerald-500'
                  }`} />
                  <h3 className={`${titleSize} font-black mb-6 relative z-10 ${
                    isElderlyMode ? 'text-slate-950' : 'text-emerald-900'
                  }`}>
                    挂号信息确认
                  </h3>
                  <div className={`space-y-4 font-bold relative z-10 ${
                    isElderlyMode ? 'text-slate-950 text-lg' : 'text-emerald-900 text-base'
                  }`}>
                    <div className={`flex justify-between items-center px-2 pb-3 border-b ${
                      isElderlyMode ? 'border-slate-200' : 'border-emerald-100'
                    }`}>
                      <span className={isElderlyMode ? 'text-slate-700 text-base' : 'text-emerald-600 text-xs'}>
                        预约科室
                      </span>
                      <span className="font-black">{department}</span>
                    </div>
                    {doctorName && (
                      <div className={`flex justify-between items-center px-2 pb-3 border-b ${
                        isElderlyMode ? 'border-slate-200' : 'border-emerald-100'
                      }`}>
                        <span className={isElderlyMode ? 'text-slate-700 text-base' : 'text-emerald-600 text-xs'}>
                          预约医生
                        </span>
                        <span className="font-black">{doctorName}</span>
                      </div>
                    )}
                    <div className={`flex justify-between items-center px-2 pb-3 border-b ${
                      isElderlyMode ? 'border-slate-200' : 'border-emerald-100'
                    }`}>
                      <span className={isElderlyMode ? 'text-slate-700 text-base' : 'text-emerald-600 text-xs'}>
                        就诊日期
                      </span>
                      <span className="font-black tabular-nums">{selectedDate?.fullLabel}</span>
                    </div>
                    <div className={`flex justify-between items-center px-2 pb-3 border-b ${
                      isElderlyMode ? 'border-slate-200' : 'border-emerald-100'
                    }`}>
                      <span className={isElderlyMode ? 'text-slate-700 text-base' : 'text-emerald-600 text-xs'}>
                        就诊时间段
                      </span>
                      <span className="font-black tabular-nums">{selectedTime}</span>
                    </div>
                    <div className="flex justify-between items-center px-2">
                      <span className={isElderlyMode ? 'text-slate-700 text-base' : 'text-emerald-600 text-xs'}>
                        智慧服务费
                      </span>
                      <span className="text-xl font-black tabular-nums">¥0.00</span>
                    </div>
                  </div>
                </div>
                <button 
                  type="button"
                  onClick={handleFinish}
                  className={`w-full bg-blue-600 text-white ${btnHeight} rounded-[24px] font-black text-xl shadow-2xl shadow-blue-200 active:scale-[0.98] transition-all whitespace-nowrap`}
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

