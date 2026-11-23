/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, User, Bot, Brain, ArrowLeft, Stethoscope } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface Props {
  onBack: () => void;
  isElderlyMode: boolean;
}

export default function AITriage({ onBack, isElderlyMode }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'assistant', content: '您好！我是您的智能导诊助手。请简单描述您的不适症状，我会为您推荐合适的科室。' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Mock AI logic
    setTimeout(() => {
      let reply = '抱歉，我不太确定您的症状。建议您可以先咨询内科或全科医生。';
      const text = input.toLowerCase();
      if (text.includes('头痛') || text.includes('头晕')) {
        reply = '根据您的描述，建议预约【神经内科】进行详细检查。';
      } else if (text.includes('牙疼') || text.includes('牙龈')) {
        reply = '这听起来像是口腔问题，建议预约【口腔科】。';
      } else if (text.includes('肚子痛') || text.includes('胃')) {
        reply = '建议预约【消化内科】。如果您感到剧烈疼痛，请及时前往急诊。';
      } else if (text.includes('咳嗽') || text.includes('发烧')) {
        reply = '建议预约【呼吸内科】或【发热门诊】。';
      }

      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', content: reply }]);
      setIsTyping(false);
    }, 1000);
  };

  const containerClass = isElderlyMode ? "text-xl" : "text-sm";
  const iconSize = isElderlyMode ? "w-8 h-8" : "w-5 h-5";

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <header className="bg-white px-6 py-6 border-b border-slate-100 flex items-center gap-4">
        <button onClick={onBack} className="p-2 hover:bg-slate-50 rounded-full text-slate-400">
          <ArrowLeft className={iconSize} />
        </button>
        <div>
          <h2 className="text-lg font-black text-slate-900">智能导诊</h2>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">AI Triage Assistant</p>
        </div>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${
                  msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-white text-blue-600 border border-slate-100'
                }`}>
                  {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                </div>
                <div className={`p-4 rounded-3xl font-medium ${containerClass} ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none shadow-blue-200 shadow-lg' 
                    : 'bg-white text-slate-700 rounded-tl-none border border-slate-100 shadow-sm'
                }`}>
                  {msg.content}
                </div>
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="bg-white p-4 rounded-3xl rounded-tl-none border border-slate-100 flex gap-1">
                <div className="w-1.5 h-1.5 bg-blue-200 rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-6 bg-white border-t border-slate-100">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="请描述您的症状..."
            className="flex-1 bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white px-5 py-4 rounded-2xl outline-none transition-all text-sm font-medium"
          />
          <button 
            onClick={handleSend}
            className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-100 active:scale-95 transition-all"
          >
            <Send className="w-6 h-6" />
          </button>
        </div>
        <div className="mt-4 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {['头痛', '牙疼', '肚子痛', '咳嗽'].map(symptom => (
            <button 
              key={symptom}
              onClick={() => setInput(symptom)}
              className="px-4 py-2 bg-slate-50 text-slate-500 rounded-full text-xs font-bold whitespace-nowrap border border-slate-100 hover:bg-blue-50 hover:text-blue-600 transition-colors"
            >
              {symptom}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
