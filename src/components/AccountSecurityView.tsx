/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ShieldCheck,
  Smartphone,
  CreditCard,
  Users,
  Lock,
  Fingerprint,
  Laptop,
  Check,
  Edit3,
} from 'lucide-react';
import { AccountSecuritySettings, UserProfile } from '../types';

interface Props {
  profile: UserProfile;
  onUpdate: (portrait: Partial<UserProfile>) => void;
  onBack: () => void;
  isElderlyMode: boolean;
}

const DEFAULT_SECURITY: AccountSecuritySettings = {
  phone: '138****6688',
  realNameVerified: true,
  medicalCardBound: true,
  emergencyContactName: '家人联系人',
  emergencyContactPhone: '139****5520',
  biometricLogin: true,
  familyGuardianEnabled: true,
};

function maskPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 11) {
    return `${digits.slice(0, 3)}****${digits.slice(7)}`;
  }
  return raw.trim();
}

export default function AccountSecurityView({
  profile,
  onUpdate,
  onBack,
  isElderlyMode,
}: Props) {
  const security: AccountSecuritySettings = {
    ...DEFAULT_SECURITY,
    ...(profile.security || {}),
  };

  const [editingPhone, setEditingPhone] = useState(false);
  const [phoneInput, setPhoneInput] = useState('');
  const [editingEmergency, setEditingEmergency] = useState(false);
  const [emergencyNameInput, setEmergencyNameInput] = useState(security.emergencyContactName);
  const [emergencyPhoneInput, setEmergencyPhoneInput] = useState(security.emergencyContactPhone);
  const [editingPassword, setEditingPassword] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [otherDevicesCleared, setOtherDevicesCleared] = useState(false);

  const showFeedback = (message: string) => {
    setFeedback(message);
    setTimeout(() => {
      setFeedback((curr) => (curr === message ? null : curr));
    }, 2800);
  };

  const updateSecurity = (patch: Partial<AccountSecuritySettings>) => {
    onUpdate({
      security: {
        ...security,
        ...patch,
      },
    });
  };

  const handleSavePhone = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phoneInput.replace(/\D/g, '');
    if (digits.length < 11) {
      showFeedback('请输入完整的 11 位手机号码');
      return;
    }
    updateSecurity({ phone: maskPhone(digits) });
    setPhoneInput('');
    setEditingPhone(false);
    showFeedback('绑定手机号已更新');
  };

  const handleSaveEmergency = (e: React.FormEvent) => {
    e.preventDefault();
    const name = emergencyNameInput.trim();
    const phone = emergencyPhoneInput.trim();
    if (!name || phone.length < 7) {
      showFeedback('请填写紧急联系人姓名和有效电话');
      return;
    }
    updateSecurity({
      emergencyContactName: name,
      emergencyContactPhone: maskPhone(phone),
    });
    setEditingEmergency(false);
    showFeedback('紧急联系人已保存');
  };

  const handleSavePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!oldPassword.trim()) {
      showFeedback('请输入当前密码');
      return;
    }
    if (newPassword.length < 6) {
      showFeedback('新密码长度至少需要 6 位');
      return;
    }
    if (newPassword !== confirmPassword) {
      showFeedback('两次输入的新密码不一致');
      return;
    }
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setEditingPassword(false);
    showFeedback('登录密码已成功修改');
  };

  const protectionItems = [
    security.realNameVerified ? '已实名认证' : '未实名认证',
    security.medicalCardBound
      ? profile.region === 'urban'
        ? '城镇医保已绑定'
        : '新农合已绑定'
      : '医保未绑定',
    security.emergencyContactName ? '已设紧急联系人' : '未设紧急联系人',
  ];

  const isFullyProtected =
    security.realNameVerified &&
    security.medicalCardBound &&
    Boolean(security.emergencyContactName);

  const cardClass = isElderlyMode
    ? 'bg-white p-6 rounded-[36px] border-[3px] border-slate-950 space-y-5'
    : 'bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm space-y-5';

  const sectionHeadingClass = isElderlyMode
    ? 'text-lg font-black text-slate-950 px-1'
    : 'text-xs font-bold text-slate-400 tracking-widest px-1';

  const labelClass = isElderlyMode
    ? 'text-xl font-black text-slate-950'
    : 'text-base font-black text-slate-800';

  const subTextClass = isElderlyMode
    ? 'text-base font-bold text-slate-800'
    : 'text-xs font-medium text-slate-500';

  return (
    <div className={`min-h-screen bg-slate-50 pb-28 ${profile.preferences?.highContrast ? 'contrast-125' : ''}`}>
      <header
        className={`bg-white px-6 pt-14 pb-6 sticky top-0 z-40 flex items-center gap-4 ${
          isElderlyMode
            ? 'border-b-2 border-slate-950 rounded-b-[36px]'
            : 'border-b border-slate-100 rounded-b-[40px] shadow-sm'
        }`}
      >
        <button
          type="button"
          onClick={onBack}
          aria-label="返回个人中心"
          className={`min-w-[44px] min-h-[44px] rounded-2xl flex items-center justify-center transition-colors shrink-0 ${
            isElderlyMode
              ? 'bg-slate-950 text-white'
              : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
          }`}
        >
          <ArrowLeft className={isElderlyMode ? 'w-7 h-7' : 'w-5 h-5'} />
        </button>
        <div>
          <h1 className={`${isElderlyMode ? 'text-3xl text-slate-950' : 'text-2xl text-slate-900'} font-black tracking-tight`}>
            账号安全
          </h1>
          <p className={subTextClass}>实名就诊档案与紧急联络保护</p>
        </div>
      </header>

      <main className="px-6 pt-6 space-y-7">
        {/* Inline Feedback Toast */}
        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`px-5 py-4 rounded-2xl flex items-center gap-2.5 font-black ${
              isElderlyMode
                ? 'bg-slate-950 text-white text-lg border-2 border-slate-950'
                : 'bg-slate-900 text-white text-sm shadow-lg'
            }`}
          >
            <Check className="w-5 h-5 text-emerald-400 shrink-0" aria-hidden="true" />
            <span>{feedback}</span>
          </motion.div>
        )}

        {/* Security Status Overview */}
        <section className={cardClass}>
          <div className="flex items-start gap-4">
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
                isElderlyMode
                  ? 'bg-emerald-900 text-white'
                  : isFullyProtected
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-amber-50 text-amber-700'
              }`}
            >
              <ShieldCheck className="w-8 h-8" aria-hidden="true" />
            </div>
            <div className="min-w-0 space-y-1">
              <h2 className={`${isElderlyMode ? 'text-2xl text-slate-950' : 'text-lg text-slate-900'} font-black`}>
                {isFullyProtected ? '账号保护状态良好' : '建议完善以下安全项'}
              </h2>
              <p className={`${subTextClass} leading-relaxed`}>
                {protectionItems.join(' · ')}
              </p>
            </div>
          </div>
        </section>

        {/* Identity & Medical Binding */}
        <section className="space-y-3">
          <h2 className={sectionHeadingClass}>身份与医保绑定</h2>
          <div className={cardClass}>
            {/* Phone Binding */}
            <div className="space-y-3 pb-5 border-b border-slate-100">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                    isElderlyMode ? 'bg-slate-950 text-white' : 'bg-blue-50 text-blue-600'
                  }`}>
                    <Smartphone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className={labelClass}>绑定手机号</p>
                    <p className={`${subTextClass} tabular-nums`}>{security.phone}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingPhone((v) => !v)}
                  className={`min-h-[44px] px-4 py-2 rounded-2xl font-black whitespace-nowrap shrink-0 active:scale-95 transition-transform ${
                    isElderlyMode
                      ? 'bg-slate-950 text-white text-base'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs'
                  }`}
                >
                  {editingPhone ? '取消' : '更换'}
                </button>
              </div>

              {editingPhone && (
                <form onSubmit={handleSavePhone} className="flex items-center gap-2.5 pt-1">
                  <input
                    type="tel"
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    placeholder="输入新 11 位手机号"
                    maxLength={11}
                    className={`flex-1 rounded-2xl px-4 py-3 focus:outline-none ${
                      isElderlyMode
                        ? 'min-h-[52px] bg-white border-2 border-slate-950 text-lg font-bold text-slate-950'
                        : 'min-h-[44px] bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white text-sm font-medium text-slate-800'
                    }`}
                  />
                  <button
                    type="submit"
                    className={`min-h-[44px] px-5 rounded-2xl font-black whitespace-nowrap shrink-0 ${
                      isElderlyMode
                        ? 'min-h-[52px] bg-blue-900 text-white text-lg'
                        : 'bg-blue-600 text-white text-xs'
                    }`}
                  >
                    保存
                  </button>
                </form>
              )}
            </div>

            {/* Real-name Verification */}
            <div className="flex items-center justify-between gap-3 pb-5 border-b border-slate-100">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                  isElderlyMode ? 'bg-slate-950 text-white' : 'bg-emerald-50 text-emerald-700'
                }`}>
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className={labelClass}>实名就诊认证</p>
                  <p className={subTextClass}>
                    {security.realNameVerified ? '已完成身份核验，支持线上挂号' : '完成认证后可一键调阅报告'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  const next = !security.realNameVerified;
                  updateSecurity({ realNameVerified: next });
                  showFeedback(next ? '已完成实名就诊认证' : '已取消实名认证绑定');
                }}
                className={`min-h-[44px] px-4 py-2 rounded-2xl font-black whitespace-nowrap shrink-0 active:scale-95 transition-transform ${
                  security.realNameVerified
                    ? isElderlyMode
                      ? 'bg-emerald-900 text-white text-base'
                      : 'bg-emerald-50 text-emerald-700 text-xs'
                    : isElderlyMode
                    ? 'bg-slate-950 text-white text-base'
                    : 'bg-blue-600 text-white text-xs'
                }`}
              >
                {security.realNameVerified ? '已认证' : '去认证'}
              </button>
            </div>

            {/* Medical Insurance Electronic Card */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                  isElderlyMode ? 'bg-slate-950 text-white' : 'bg-indigo-50 text-indigo-600'
                }`}>
                  <CreditCard className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className={labelClass}>电子医保凭证</p>
                  <p className={subTextClass}>
                    {security.medicalCardBound
                      ? profile.region === 'urban'
                        ? '已绑定城镇医保，支持诊间直结'
                        : '已绑定新农合，支持惠民结算'
                      : '未绑定医保电子凭证'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  const next = !security.medicalCardBound;
                  updateSecurity({ medicalCardBound: next });
                  showFeedback(next ? '电子医保凭证已绑定' : '已解绑电子医保凭证');
                }}
                className={`min-h-[44px] px-4 py-2 rounded-2xl font-black whitespace-nowrap shrink-0 active:scale-95 transition-transform ${
                  security.medicalCardBound
                    ? isElderlyMode
                      ? 'bg-slate-100 border-2 border-slate-950 text-slate-950 text-base'
                      : 'bg-slate-100 text-slate-700 text-xs'
                    : isElderlyMode
                    ? 'bg-slate-950 text-white text-base'
                    : 'bg-blue-600 text-white text-xs'
                }`}
              >
                {security.medicalCardBound ? '解绑' : '立即绑定'}
              </button>
            </div>
          </div>
        </section>

        {/* Emergency Contact & Family Guardian */}
        <section className="space-y-3">
          <h2 className={sectionHeadingClass}>亲属守护与紧急联络</h2>
          <div className={cardClass}>
            <div className="space-y-3 pb-5 border-b border-slate-100">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                    isElderlyMode ? 'bg-amber-200 text-slate-950 border-2 border-slate-950' : 'bg-amber-50 text-amber-700'
                  }`}>
                    <Users className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className={labelClass}>紧急联系人</p>
                    <p className={`${subTextClass} tabular-nums`}>
                      {security.emergencyContactName} · {security.emergencyContactPhone}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setEmergencyNameInput(security.emergencyContactName);
                    setEmergencyPhoneInput(security.emergencyContactPhone);
                    setEditingEmergency((v) => !v);
                  }}
                  className={`min-h-[44px] px-4 py-2 rounded-2xl font-black flex items-center gap-1 whitespace-nowrap shrink-0 active:scale-95 transition-transform ${
                    isElderlyMode
                      ? 'bg-slate-950 text-white text-base'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs'
                  }`}
                >
                  <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{editingEmergency ? '取消' : '修改'}</span>
                </button>
              </div>

              {editingEmergency && (
                <form onSubmit={handleSaveEmergency} className="space-y-2.5 pt-1">
                  <input
                    type="text"
                    value={emergencyNameInput}
                    onChange={(e) => setEmergencyNameInput(e.target.value)}
                    placeholder="联系人姓名（如：儿子张明）"
                    className={`w-full rounded-2xl px-4 py-3 focus:outline-none ${
                      isElderlyMode
                        ? 'min-h-[52px] bg-white border-2 border-slate-950 text-lg font-bold text-slate-950'
                        : 'min-h-[44px] bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white text-sm font-medium text-slate-800'
                    }`}
                  />
                  <div className="flex items-center gap-2.5">
                    <input
                      type="tel"
                      value={emergencyPhoneInput}
                      onChange={(e) => setEmergencyPhoneInput(e.target.value)}
                      placeholder="联系人电话"
                      className={`flex-1 rounded-2xl px-4 py-3 focus:outline-none ${
                        isElderlyMode
                          ? 'min-h-[52px] bg-white border-2 border-slate-950 text-lg font-bold text-slate-950'
                          : 'min-h-[44px] bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white text-sm font-medium text-slate-800'
                      }`}
                    />
                    <button
                      type="submit"
                      className={`min-h-[44px] px-5 rounded-2xl font-black whitespace-nowrap shrink-0 ${
                        isElderlyMode
                          ? 'min-h-[52px] bg-blue-900 text-white text-lg'
                          : 'bg-blue-600 text-white text-xs'
                      }`}
                    >
                      保存
                    </button>
                  </div>
                </form>
              )}
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className={labelClass}>亲属同步就诊提醒</p>
                <p className={subTextClass}>挂号成功或报告出具时同步告知紧急联系人</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={security.familyGuardianEnabled}
                aria-label="亲属同步就诊提醒"
                onClick={() => {
                  const next = !security.familyGuardianEnabled;
                  updateSecurity({ familyGuardianEnabled: next });
                  showFeedback(next ? '已开启亲属同步提醒' : '已关闭亲属同步提醒');
                }}
                className={`w-16 h-9 rounded-full transition-colors flex items-center px-1 shrink-0 ${
                  security.familyGuardianEnabled
                    ? isElderlyMode
                      ? 'bg-slate-950'
                      : 'bg-blue-600'
                    : 'bg-slate-300'
                }`}
              >
                <motion.div
                  animate={{ x: security.familyGuardianEnabled ? 28 : 0 }}
                  transition={{ duration: 0.16 }}
                  className="w-7 h-7 bg-white rounded-full shadow-sm"
                />
              </button>
            </div>
          </div>
        </section>

        {/* Login & Privacy Protection */}
        <section className="space-y-3">
          <h2 className={sectionHeadingClass}>登录与隐私安全</h2>
          <div className={cardClass}>
            {/* Biometric Login Toggle */}
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-slate-100">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                  isElderlyMode ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-700'
                }`}>
                  <Fingerprint className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className={labelClass}>面容 / 指纹快捷登录</p>
                  <p className={subTextClass}>免输繁琐密码，本机安全快捷解锁</p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={security.biometricLogin}
                aria-label="面容或指纹快捷登录"
                onClick={() => {
                  const next = !security.biometricLogin;
                  updateSecurity({ biometricLogin: next });
                  showFeedback(next ? '已开启生物识别快捷登录' : '已关闭生物识别登录');
                }}
                className={`w-16 h-9 rounded-full transition-colors flex items-center px-1 shrink-0 ${
                  security.biometricLogin
                    ? isElderlyMode
                      ? 'bg-slate-950'
                      : 'bg-blue-600'
                    : 'bg-slate-300'
                }`}
              >
                <motion.div
                  animate={{ x: security.biometricLogin ? 28 : 0 }}
                  transition={{ duration: 0.16 }}
                  className="w-7 h-7 bg-white rounded-full shadow-sm"
                />
              </button>
            </div>

            {/* Change Password */}
            <div className="space-y-3 pb-5 border-b border-slate-100">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                    isElderlyMode ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-700'
                  }`}>
                    <Lock className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className={labelClass}>修改登录密码</p>
                    <p className={subTextClass}>建议定期更新密码保护病历隐私</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingPassword((v) => !v)}
                  className={`min-h-[44px] px-4 py-2 rounded-2xl font-black whitespace-nowrap shrink-0 active:scale-95 transition-transform ${
                    isElderlyMode
                      ? 'bg-slate-950 text-white text-base'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs'
                  }`}
                >
                  {editingPassword ? '收起' : '修改'}
                </button>
              </div>

              {editingPassword && (
                <form onSubmit={handleSavePassword} className="space-y-2.5 pt-1">
                  <input
                    type="password"
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    placeholder="请输入当前密码"
                    className={`w-full rounded-2xl px-4 py-3 focus:outline-none ${
                      isElderlyMode
                        ? 'min-h-[52px] bg-white border-2 border-slate-950 text-lg font-bold text-slate-950'
                        : 'min-h-[44px] bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white text-sm font-medium text-slate-800'
                    }`}
                  />
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="请输入新密码（至少 6 位）"
                    className={`w-full rounded-2xl px-4 py-3 focus:outline-none ${
                      isElderlyMode
                        ? 'min-h-[52px] bg-white border-2 border-slate-950 text-lg font-bold text-slate-950'
                        : 'min-h-[44px] bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white text-sm font-medium text-slate-800'
                    }`}
                  />
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="请再次确认新密码"
                    className={`w-full rounded-2xl px-4 py-3 focus:outline-none ${
                      isElderlyMode
                        ? 'min-h-[52px] bg-white border-2 border-slate-950 text-lg font-bold text-slate-950'
                        : 'min-h-[44px] bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white text-sm font-medium text-slate-800'
                    }`}
                  />
                  <button
                    type="submit"
                    className={`w-full min-h-[48px] rounded-2xl font-black whitespace-nowrap active:scale-[0.98] transition-transform ${
                      isElderlyMode
                        ? 'min-h-[54px] bg-blue-900 text-white text-lg'
                        : 'bg-blue-600 text-white text-sm'
                    }`}
                  >
                    确认修改密码
                  </button>
                </form>
              )}
            </div>

            {/* Active Session Management */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                  isElderlyMode ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-700'
                }`}>
                  <Laptop className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className={labelClass}>登录设备管理</p>
                  <p className={subTextClass}>
                    {otherDevicesCleared
                      ? '仅保留当前设备在线'
                      : '当前设备 · 智慧门诊在线'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={otherDevicesCleared}
                onClick={() => {
                  setOtherDevicesCleared(true);
                  showFeedback('已安全下线其他设备登录状态');
                }}
                className={`min-h-[44px] px-4 py-2 rounded-2xl font-black whitespace-nowrap shrink-0 active:scale-95 transition-transform ${
                  otherDevicesCleared
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed text-xs'
                    : isElderlyMode
                    ? 'bg-slate-950 text-white text-base'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs'
                }`}
              >
                {otherDevicesCleared ? '已清理' : '下线其他设备'}
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
