import React, { useState } from 'react';
import { motion } from 'motion/react';
import { UserProfile, GenderType, RegionType } from '../types';
import { User, MapPin, Calendar, ArrowRight } from 'lucide-react';

interface Props {
  onComplete: (profile: UserProfile) => void;
}

export default function Onboarding({ onComplete }: Props) {
  const [age, setAge] = useState<string>('');
  const [gender, setGender] = useState<GenderType>('male');
  const [region, setRegion] = useState<RegionType>('urban');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!age) return;
    
    onComplete({
      age: parseInt(age),
      gender,
      region,
      preferences: {
        fontSize: 1,
        voiceEnabled: false,
        highContrast: false,
      },
      onboarded: true,
      tags: [],
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center min-h-screen p-6 bg-slate-50"
    >
      <div className="w-full max-w-md bg-white rounded-[32px] shadow-2xl shadow-slate-200/50 overflow-hidden border border-slate-100">
        <div className="p-10">
          <div className="mb-10 text-center">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">欢迎进入</h1>
            <p className="text-slate-400 text-sm font-medium uppercase tracking-[0.2em]">智慧医疗服务系统</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">
                <Calendar className="w-3 h-3" /> 您的年龄
              </label>
              <input 
                type="number" 
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="请输入年龄"
                className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white focus:outline-none transition-all text-lg font-bold text-slate-800"
                required
              />
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">
                <User className="w-3 h-3" /> 您的性别
              </label>
              <div className="grid grid-cols-2 gap-4">
                {(['male', 'female'] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGender(g)}
                    className={`py-4 rounded-2xl font-bold transition-all border-2 ${
                      gender === g 
                        ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200' 
                        : 'bg-white text-slate-500 border-slate-100 hover:border-slate-200'
                    }`}
                  >
                    {g === 'male' ? '男' : '女'}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">
                <MapPin className="w-3 h-3" /> 居住地区
              </label>
              <div className="grid grid-cols-2 gap-4">
                {(['urban', 'rural'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRegion(r)}
                    className={`py-4 rounded-2xl font-bold transition-all border-2 ${
                      region === r 
                        ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200' 
                        : 'bg-white text-slate-500 border-slate-100 hover:border-slate-200'
                    }`}
                  >
                    {r === 'urban' ? '城市' : '农村'}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-2 hover:bg-blue-600 transition-all shadow-xl active:scale-[0.98] mt-4"
            >
              开启智慧医疗 <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
