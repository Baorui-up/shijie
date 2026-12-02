/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  Bell,
  Calendar,
  Pill,
  MessageSquareText,
  FileText,
  Sun,
  Moon,
  Volume2,
  Smartphone,
  CheckCheck,
  ChevronRight,
} from 'lucide-react';
import { Appointment, NotificationSettings, UserProfile } from '../types';

export const DEFAULT_NOTIFICATION_SETTINGS: NotificationSettings = {
  appointmentReminders: true,
  medicationReminders: true,
  doctorMessages: true,
  reportReady: true,
  dailyHealthTips: true,
  smsFallback: true,
  voiceBroadcast: false,
  quietHoursEnabled: true,
  quietStart: '22:00',
  quietEnd: '07:00',
};

interface NotificationItem {
  id: string;
  category: string;
  title: string;
  body: string;
  time: string;
  actionLabel?: string;
  target?: 'history' | 'messages' | 'prescriptions' | 'reports';
}

interface Props {
  profile: UserProfile;
  history: Appointment[];
  unreadDoctorMessages: number;
  readNotificationIds: string[];
  onMarkNotificationsRead: (ids: string[]) => void;
  onUpdate: (portrait: Partial<UserProfile>) => void;
  onNavigateTarget: (target: 'history' | 'messages' | 'prescriptions' | 'reports') => void;
  onBack: () => void;
  isElderlyMode: boolean;
  initialTab?: 'inbox' | 'settings';
}

const QUIET_HOUR_OPTIONS = [
  '20:00', '21:00', '22:00', '23:00',
  '06:00', '07:00', '08:00', '09:00',
];

export default function NotificationSettingsView({
  profile,
  history,
  unreadDoctorMessages,
  readNotificationIds,
  onMarkNotificationsRead,
  onUpdate,
  onNavigateTarget,
  onBack,
  isElderlyMode,
  initialTab = 'inbox',
}: Props) {
  const [activeTab, setActiveTab] = useState<'inbox' | 'settings'>(initialTab);

  const settings: NotificationSettings = {
    ...DEFAULT_NOTIFICATION_SETTINGS,
    ...(isElderlyMode ? { voiceBroadcast: true } : {}),
    ...(profile.notifications || {}),
  };

  const updateSettings = (patch: Partial<NotificationSettings>) => {
    onUpdate({
      notifications: {
        ...settings,
        ...patch,
      },
    });
  };

  const notifications = useMemo<NotificationItem[]>(() => {
    const items: NotificationItem[] = [];

    const upcoming = history.filter((a) => a.status === 'upcoming').slice(0, 2);
    for (const app of upcoming) {
      items.push({
        id: `appt-${app.id}`,
        category: '就诊提醒',
        title: `预约确认：${app.department}`,
        body: `您已预约 ${app.date} ${app.time}（${app.doctor}），请提前 15 分钟携带有效证件候诊。`,
        time: '待就诊',
        actionLabel: '查看预约',
        target: 'history',
      });
    }

    items.push({
      id: 'notif-doctor-followup',
      category: '医生消息',
      title:
        unreadDoctorMessages > 0
          ? `您有 ${unreadDoctorMessages} 条未读医生随访消息`
          : '医生诊后随访记录已更新',
      body: '王建设 主任医师提醒您按时监测血压并记录早晚数值，可随时线上反馈。',
      time: '今天 09:20',
      actionLabel: '查看消息',
      target: 'messages',
    });

    items.push({
      id: 'notif-rx-reminder',
      category: '用药提醒',
      title: '今日处方服药提醒',
      body: '请按处方医嘱规律服药，进入“我的处方”可一键打卡记录或申请续方。',
      time: '今天 08:00',
      actionLabel: '我的处方',
      target: 'prescriptions',
    });

    items.push({
      id: 'notif-report-ready',
      category: '检验报告',
      title: '全血细胞分析报告已出具',
      body: '您的检验结果已完成审核并同步至手机端，可随时查看详细指标。',
      time: '昨天 15:30',
      actionLabel: '查看报告',
      target: 'reports',
    });

    return items;
  }, [history, unreadDoctorMessages]);

  const unreadIds = notifications
    .map((n) => n.id)
    .filter((id) => !readNotificationIds.includes(id));

  const handleOpenNotification = (item: NotificationItem) => {
    if (!readNotificationIds.includes(item.id)) {
      onMarkNotificationsRead([item.id]);
    }
    if (item.target) {
      onNavigateTarget(item.target);
    }
  };

  const cardClass = isElderlyMode
    ? 'bg-white p-6 rounded-[36px] border-[3px] border-slate-950'
    : 'bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm';

  const labelClass = isElderlyMode
    ? 'text-xl font-black text-slate-950'
    : 'text-base font-black text-slate-800';

  const subTextClass = isElderlyMode
    ? 'text-base font-bold text-slate-800'
    : 'text-xs font-medium text-slate-500';

  const toggleItems: Array<{
    key: keyof NotificationSettings;
    label: string;
    desc: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { key: 'appointmentReminders', label: '挂号与复诊提醒', desc: '就诊前一日与当日提前推送提醒', icon: Calendar },
    { key: 'medicationReminders', label: '每日用药提醒', desc: '按处方服药时间提醒按时吃药', icon: Pill },
    { key: 'doctorMessages', label: '医生消息通知', desc: '医生回复与诊后随访即时提醒', icon: MessageSquareText },
    { key: 'reportReady', label: '检验报告出炉通知', desc: '化验与影像检查生成后第一时间告知', icon: FileText },
    { key: 'dailyHealthTips', label: '每日健康贴士推送', desc: '结合您的年龄与健康标签每日更新建议', icon: Sun },
  ];

  const channelItems: Array<{
    key: keyof NotificationSettings;
    label: string;
    desc: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { key: 'smsFallback', label: '短信同步通知', desc: '重要挂号及取消变更同步发送短信', icon: Smartphone },
    { key: 'voiceBroadcast', label: '重要提醒语音播报', desc: '收到就诊或服药提醒时语音朗读', icon: Volume2 },
  ];

  return (
    <div className={`min-h-screen bg-slate-50 pb-28 ${profile.preferences?.highContrast ? 'contrast-125' : ''}`}>
      <header
        className={`bg-white px-6 pt-14 pb-6 sticky top-0 z-40 space-y-5 ${
          isElderlyMode
            ? 'border-b-2 border-slate-950 rounded-b-[36px]'
            : 'border-b border-slate-100 rounded-b-[40px] shadow-sm'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onBack}
              aria-label="返回"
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
                消息通知
              </h1>
              <p className={`${subTextClass} tabular-nums`}>
                {unreadIds.length > 0 ? `${unreadIds.length} 条未读提醒` : '全部提醒已查看'}
              </p>
            </div>
          </div>

          {activeTab === 'inbox' && unreadIds.length > 0 && (
            <button
              type="button"
              onClick={() => onMarkNotificationsRead(unreadIds)}
              className={`min-h-[40px] px-3.5 py-2 rounded-2xl font-black flex items-center gap-1.5 whitespace-nowrap shrink-0 active:scale-95 transition-transform ${
                isElderlyMode
                  ? 'bg-slate-950 text-white text-base'
                  : 'bg-blue-50 text-blue-600 hover:bg-blue-100 text-xs'
              }`}
            >
              <CheckCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>全部已读</span>
            </button>
          )}
        </div>

        {/* Segmented Control: Notification Center vs Reminder Preferences */}
        <div
          className={`grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl ${
            isElderlyMode ? 'bg-slate-200 border-2 border-slate-950' : 'bg-slate-100'
          }`}
        >
          <button
            type="button"
            onClick={() => setActiveTab('inbox')}
            className={`min-h-[44px] rounded-xl font-black transition-all whitespace-nowrap ${
              isElderlyMode ? 'text-lg' : 'text-sm'
            } ${
              activeTab === 'inbox'
                ? isElderlyMode
                  ? 'bg-slate-950 text-white'
                  : 'bg-white text-slate-900 shadow-sm'
                : isElderlyMode
                ? 'text-slate-900'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            通知中心
            {unreadIds.length > 0 && (
              <span className="ml-1.5 tabular-nums">({unreadIds.length})</span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('settings')}
            className={`min-h-[44px] rounded-xl font-black transition-all whitespace-nowrap ${
              isElderlyMode ? 'text-lg' : 'text-sm'
            } ${
              activeTab === 'settings'
                ? isElderlyMode
                  ? 'bg-slate-950 text-white'
                  : 'bg-white text-slate-900 shadow-sm'
                : isElderlyMode
                ? 'text-slate-900'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            提醒设置
          </button>
        </div>
      </header>

      <main className="px-6 pt-6">
        <AnimatePresence mode="wait">
          {activeTab === 'inbox' ? (
            <motion.div
              key="inbox"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16 }}
              className="space-y-4"
            >
              {notifications.map((item) => {
                const isUnread = !readNotificationIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleOpenNotification(item)}
                    className={`w-full text-left rounded-[32px] p-5 space-y-3 active:scale-[0.98] transition-all ${
                      isElderlyMode
                        ? isUnread
                          ? 'bg-amber-50 border-[3px] border-slate-950'
                          : 'bg-white border-[3px] border-slate-950'
                        : isUnread
                        ? 'bg-white border border-blue-200 shadow-sm'
                        : 'bg-white border border-slate-100 shadow-sm'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-black ${
                          isElderlyMode
                            ? 'text-base text-blue-900'
                            : isUnread
                            ? 'text-xs text-blue-600'
                            : 'text-xs text-slate-400'
                        }`}
                      >
                        {item.category} · {isUnread ? '未读' : '已读'}
                      </span>
                      <span
                        className={`tabular-nums whitespace-nowrap ${
                          isElderlyMode
                            ? 'text-sm font-black text-slate-800'
                            : 'text-xs font-semibold text-slate-400'
                        }`}
                      >
                        {item.time}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className={`${isElderlyMode ? 'text-2xl text-slate-950' : 'text-base text-slate-900'} font-black leading-snug`}>
                        {item.title}
                      </h3>
                      <p className={`${isElderlyMode ? 'text-lg font-bold text-slate-900' : 'text-sm font-medium text-slate-600'} leading-relaxed`}>
                        {item.body}
                      </p>
                    </div>

                    {item.actionLabel && (
                      <div className={`flex items-center justify-end gap-1 pt-1 font-black ${
                        isElderlyMode ? 'text-lg text-blue-900' : 'text-xs text-blue-600'
                      }`}>
                        <span>{item.actionLabel}</span>
                        <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </div>
                    )}
                  </button>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="settings"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16 }}
              className="space-y-7"
            >
              {/* Medical Notification Types */}
              <section className="space-y-3">
                <h2 className={isElderlyMode ? 'text-lg font-black text-slate-950 px-1' : 'text-xs font-bold text-slate-400 tracking-widest px-1'}>
                  就诊与健康提醒
                </h2>
                <div className={`${cardClass} divide-y divide-slate-100`}>
                  {toggleItems.map((item) => {
                    const enabled = Boolean(settings[item.key]);
                    return (
                      <div key={item.key} className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                            isElderlyMode ? 'bg-slate-950 text-white' : 'bg-slate-50 text-blue-600'
                          }`}>
                            <item.icon className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <p className={labelClass}>{item.label}</p>
                            <p className={subTextClass}>{item.desc}</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={enabled}
                          aria-label={item.label}
                          onClick={() => updateSettings({ [item.key]: !enabled })}
                          className={`w-16 h-9 rounded-full transition-colors flex items-center px-1 shrink-0 ${
                            enabled
                              ? isElderlyMode
                                ? 'bg-slate-950'
                                : 'bg-blue-600'
                              : 'bg-slate-300'
                          }`}
                        >
                          <motion.div
                            animate={{ x: enabled ? 28 : 0 }}
                            transition={{ duration: 0.16 }}
                            className="w-7 h-7 bg-white rounded-full shadow-sm"
                          />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Channels & Elderly Voice Assist */}
              <section className="space-y-3">
                <h2 className={isElderlyMode ? 'text-lg font-black text-slate-950 px-1' : 'text-xs font-bold text-slate-400 tracking-widest px-1'}>
                  提醒方式与辅助
                </h2>
                <div className={`${cardClass} divide-y divide-slate-100`}>
                  {channelItems.map((item) => {
                    const enabled = Boolean(settings[item.key]);
                    return (
                      <div key={item.key} className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                            isElderlyMode ? 'bg-amber-200 text-slate-950 border-2 border-slate-950' : 'bg-amber-50 text-amber-700'
                          }`}>
                            <item.icon className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <p className={labelClass}>{item.label}</p>
                            <p className={subTextClass}>{item.desc}</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={enabled}
                          aria-label={item.label}
                          onClick={() => updateSettings({ [item.key]: !enabled })}
                          className={`w-16 h-9 rounded-full transition-colors flex items-center px-1 shrink-0 ${
                            enabled
                              ? isElderlyMode
                                ? 'bg-slate-950'
                                : 'bg-blue-600'
                              : 'bg-slate-300'
                          }`}
                        >
                          <motion.div
                            animate={{ x: enabled ? 28 : 0 }}
                            transition={{ duration: 0.16 }}
                            className="w-7 h-7 bg-white rounded-full shadow-sm"
                          />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Night Quiet Hours */}
              <section className="space-y-3">
                <h2 className={isElderlyMode ? 'text-lg font-black text-slate-950 px-1' : 'text-xs font-bold text-slate-400 tracking-widest px-1'}>
                  夜间免打扰
                </h2>
                <div className={`${cardClass} space-y-5`}>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                        isElderlyMode ? 'bg-slate-950 text-white' : 'bg-indigo-50 text-indigo-600'
                      }`}>
                        <Moon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className={labelClass}>开启夜间免打扰</p>
                        <p className={subTextClass}>休息时段静默推送，不打扰夜间睡眠</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={settings.quietHoursEnabled}
                      aria-label="开启夜间免打扰"
                      onClick={() =>
                        updateSettings({ quietHoursEnabled: !settings.quietHoursEnabled })
                      }
                      className={`w-16 h-9 rounded-full transition-colors flex items-center px-1 shrink-0 ${
                        settings.quietHoursEnabled
                          ? isElderlyMode
                            ? 'bg-slate-950'
                            : 'bg-blue-600'
                          : 'bg-slate-300'
                      }`}
                    >
                      <motion.div
                        animate={{ x: settings.quietHoursEnabled ? 28 : 0 }}
                        transition={{ duration: 0.16 }}
                        className="w-7 h-7 bg-white rounded-full shadow-sm"
                      />
                    </button>
                  </div>

                  {settings.quietHoursEnabled && (
                    <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100">
                      <label className="space-y-1.5">
                        <span className={`block ${subTextClass}`}>开始时间</span>
                        <select
                          value={settings.quietStart}
                          onChange={(e) => updateSettings({ quietStart: e.target.value })}
                          className={`w-full rounded-2xl px-4 py-3 font-black tabular-nums focus:outline-none ${
                            isElderlyMode
                              ? 'min-h-[52px] bg-white border-2 border-slate-950 text-lg text-slate-950'
                              : 'min-h-[44px] bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:border-blue-500'
                          }`}
                        >
                          {QUIET_HOUR_OPTIONS.slice(0, 4).map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="space-y-1.5">
                        <span className={`block ${subTextClass}`}>结束时间</span>
                        <select
                          value={settings.quietEnd}
                          onChange={(e) => updateSettings({ quietEnd: e.target.value })}
                          className={`w-full rounded-2xl px-4 py-3 font-black tabular-nums focus:outline-none ${
                            isElderlyMode
                              ? 'min-h-[52px] bg-white border-2 border-slate-950 text-lg text-slate-950'
                              : 'min-h-[44px] bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:border-blue-500'
                          }`}
                        >
                          {QUIET_HOUR_OPTIONS.slice(4).map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>
                  )}
                </div>
              </section>

              <div className="flex items-center gap-2 px-2 text-xs font-bold text-slate-400">
                <Bell className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>所有提醒设置已自动保存至您的个人健康档案。</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
