import { RefreshCw, Settings, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface Props {
  onReset: () => void;
  currentMode: 'Elderly' | 'Standard';
}

export default function ProfileSwitcher({ onReset, currentMode }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed top-4 right-4 z-[200]">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-white/90 backdrop-blur shadow-lg p-3 rounded-full border border-slate-200 text-slate-600 hover:text-blue-600 active:scale-95 transition-all"
      >
        <Settings className="w-5 h-5" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            className="absolute top-14 right-0 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 overflow-hidden"
          >
            <div className="px-3 py-2 border-b border-slate-50">
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">开发调试工具</p>
              <p className="text-sm font-bold text-slate-700 mt-1">当前：{currentMode}</p>
            </div>
            <button 
              onClick={() => { onReset(); setIsOpen(false); }}
              className="w-full flex items-center gap-2 px-3 py-3 hover:bg-red-50 text-red-600 rounded-xl transition-colors text-sm font-bold mt-1"
            >
              <RefreshCw className="w-4 h-4" /> 重置身份(回到引导)
            </button>
            <div className="px-3 py-2 bg-slate-50 rounded-xl mt-1">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Users className="w-3 h-3" />
                <span>画像逻辑：</span>
              </div>
              <p className="text-[10px] text-slate-400 mt-1">
                60岁+ 且 农村 = 适老模式<br />
                其他 = 标准模式
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
