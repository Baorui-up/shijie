/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Onboarding from './components/Onboarding';
import ElderlyMode from './components/ElderlyMode';
import StandardMode from './components/StandardMode';
import RegistrationFlow from './components/RegistrationFlow';
import HistoryView from './components/HistoryView';
import ConsultView from './components/ConsultView';
import ProfileView from './components/ProfileView';
import PortraitView from './components/PortraitView';
import GeneralSettingsView from './components/GeneralSettingsView';
import AllCategoriesView from './components/AllCategoriesView';
import AITriage from './components/ServiceViews/AITriage';
import OnlineConsult from './components/ServiceViews/OnlineConsult';
import ReportInquiry from './components/ServiceViews/ReportInquiry';
import BillPayment from './components/ServiceViews/BillPayment';
import ProfileSwitcher from './components/Common/ProfileSwitcher';
import { useAppStore } from './hooks/useAppStore';
import { Appointment } from './types';
import { CheckCircle2, Home, MessageSquare, History, User, Grid, Calendar } from 'lucide-react';

type ServiceType = 'triage' | 'consult' | 'reports' | 'payment';
type TabType = 'home' | 'consult' | 'history' | 'profile';

export default function App() {
  const { state, updateProfile, addAppointment, cancelAppointment, updateTags, updatePortrait, resetAll } = useAppStore();
  const [registeringDept, setRegisteringDept] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [activeService, setActiveService] = useState<ServiceType | null>(null);
  const [showPortrait, setShowPortrait] = useState(false);
  const [showGeneralSettings, setShowGeneralSettings] = useState(false);
  const [showAllCategories, setShowAllCategories] = useState(false);

  const handleOnboardingComplete = (profile: any) => {
    updateProfile(profile);
  };

  const handleRegisterComplete = (appointment: Appointment) => {
    addAppointment(appointment);
    setRegisteringDept(null);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  if (!state.profile) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  const isElderlyMode = state.profile.age >= 60 && state.profile.region === 'rural';
  const fontSizeClass = (state.profile.preferences?.fontSize === 2) ? 'text-[1.1em]' : (state.profile.preferences?.fontSize === 3) ? 'text-[1.2em]' : '';
  const highContrastClass = state.profile.preferences?.highContrast ? 'contrast-[1.15] saturate-[1.1]' : '';

  return (
    <div className={`relative max-w-[440px] mx-auto min-h-screen shadow-2xl bg-white overflow-x-hidden ${fontSizeClass} ${highContrastClass}`}>
      <ProfileSwitcher 
        onReset={resetAll} 
        currentMode={isElderlyMode ? 'Elderly' : 'Standard'} 
      />

      <AnimatePresence mode="wait">
        {showPortrait ? (
          <motion.div
            key="portrait"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="absolute inset-0 z-[100] bg-white"
          >
            <PortraitView 
              profile={state.profile} 
              onUpdate={updatePortrait}
              onBack={() => setShowPortrait(false)}
              isElderlyMode={isElderlyMode}
            />
          </motion.div>
        ) : showGeneralSettings ? (
          <motion.div
            key="general_settings"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="absolute inset-0 z-[100] bg-white"
          >
            <GeneralSettingsView 
              profile={state.profile} 
              onUpdate={updatePortrait}
              onBack={() => setShowGeneralSettings(false)}
              isElderlyMode={isElderlyMode}
            />
          </motion.div>
        ) : showAllCategories ? (
          <motion.div
            key="all_categories"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="absolute inset-0 z-[100] bg-white"
          >
            <AllCategoriesView 
              onBack={() => setShowAllCategories(false)}
              onSelect={(cat) => {
                setRegisteringDept(cat);
                setShowAllCategories(false);
              }}
              isElderlyMode={isElderlyMode}
            />
          </motion.div>
        ) : activeService ? (
          <motion.div
            key="service"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="absolute inset-0 z-[60] bg-white"
          >
            {activeService === 'triage' && <AITriage onBack={() => setActiveService(null)} isElderlyMode={isElderlyMode} />}
            {activeService === 'consult' && <OnlineConsult onBack={() => setActiveService(null)} isElderlyMode={isElderlyMode} />}
            {activeService === 'reports' && <ReportInquiry onBack={() => setActiveService(null)} isElderlyMode={isElderlyMode} />}
            {activeService === 'payment' && <BillPayment onBack={() => setActiveService(null)} isElderlyMode={isElderlyMode} />}
          </motion.div>
        ) : activeTab === 'home' ? (
          isElderlyMode ? (
            <motion.div 
              key="elderly"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ElderlyMode 
                profile={state.profile} 
                history={state.history} 
                onRegister={setRegisteringDept}
                onShowAllCategories={() => setShowAllCategories(true)}
                onServiceSelect={(s: string) => {
                  if (s === '智能导诊') setActiveService('triage');
                  if (s === '在线咨询') setActiveService('consult');
                  if (s === '报告查询') setActiveService('reports');
                  if (s === '挂号缴费') setActiveService('payment');
                }}
              />
            </motion.div>
          ) : (
            <motion.div 
              key="standard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <StandardMode 
                profile={state.profile} 
                history={state.history} 
                onRegister={setRegisteringDept}
                onShowAllCategories={() => setShowAllCategories(true)}
                onServiceSelect={(s: string) => {
                  if (s === '智能导诊') setActiveService('triage');
                  if (s === '在线咨询') setActiveService('consult');
                  if (s === '报告查询') setActiveService('reports');
                  if (s === '挂号缴费') setActiveService('payment');
                }}
              />
            </motion.div>
          )
        ) : activeTab === 'consult' ? (
          <motion.div 
            key="consult_view"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <ConsultView 
              isElderlyMode={isElderlyMode} 
              onServiceSelect={(s: string) => {
                if (s === '智能导诊') setActiveService('triage');
                if (s === '在线咨询') setActiveService('consult');
                if (s === '报告查询') setActiveService('reports');
                if (s === '挂号缴费') setActiveService('payment');
              }}
            />
          </motion.div>
        ) : activeTab === 'history' ? (
          <motion.div 
            key="history"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <HistoryView 
              profile={state.profile} 
              history={state.history} 
              onCancelAppointment={cancelAppointment}
            />
          </motion.div>
        ) : (
          <motion.div 
            key="profile"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <ProfileView 
              profile={state.profile} 
              onReset={resetAll} 
              onShowPortrait={() => setShowPortrait(true)}
              onShowGeneralSettings={() => setShowGeneralSettings(true)}
              isElderlyMode={isElderlyMode} 
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Bottom Navigation (Visible in all tabs except active service/registration) */}
      {!activeService && !registeringDept && (
        <nav className={`fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] bg-white/90 backdrop-blur-2xl border-t border-slate-100 ${isElderlyMode ? 'h-28' : 'h-24'} flex items-center justify-around px-4 shadow-[0_-10px_40px_rgba(0,0,0,0.03)] z-50`}>
          {[
            { id: 'home', label: '首页', icon: isElderlyMode ? Home : (activeTab === 'home' ? Grid : Home) },
            { id: 'consult', label: '咨询', icon: MessageSquare },
            { id: 'history', label: '历史', icon: isElderlyMode ? History : (activeTab === 'history' ? Calendar : History) },
            { id: 'profile', label: '我的', icon: User },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            
            return (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`flex flex-col items-center gap-1.5 transition-all ${isActive ? 'text-blue-600' : 'text-slate-300'}`}
              >
                {isElderlyMode ? (
                  <>
                    <Icon className="w-9 h-9" />
                    <span className="text-xs font-black uppercase tracking-widest">{tab.label}</span>
                  </>
                ) : (
                  <>
                    <Icon className="w-7 h-7" />
                    <span className="text-[9px] font-black uppercase tracking-[0.2em]">{tab.label}</span>
                  </>
                )}
                {isActive && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute -bottom-0 w-12 h-1 bg-blue-600 rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>
      )}

      <AnimatePresence>
        {registeringDept && (
          <RegistrationFlow 
            department={registeringDept}
            isElderlyMode={isElderlyMode}
            onClose={() => setRegisteringDept(null)}
            onComplete={handleRegisterComplete}
          />
        )}
      </AnimatePresence>

      {/* Success Notification */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ y: 50, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 50, opacity: 0, scale: 0.9 }}
            className="fixed bottom-32 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-8 py-5 rounded-3xl shadow-2xl flex items-center gap-4 z-[150] border border-slate-700 backdrop-blur-xl"
          >
            <div className="bg-emerald-500 p-1.5 rounded-full">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <span className="font-black text-lg tracking-tight">预约挂号成功！</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
