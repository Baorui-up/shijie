/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  X,
  Stethoscope,
  Activity,
  Compass,
  Clock,
  Trash2,
  ChevronRight,
  Star,
} from 'lucide-react';
import {
  HOT_SEARCH_TERMS,
  SearchFilterTab,
  ServiceShortcut,
  searchMedicalDirectory,
} from '../data/medicalDirectory';

const RECENT_STORAGE_KEY = 'smart_clinic_recent_searches';

interface Props {
  onRegisterDepartment: (department: string, doctorName?: string) => void;
  onServiceSelect: (serviceName: string) => void;
  onOpenPrescriptions: () => void;
  onOpenDoctorMessages: () => void;
  onShowAllCategories: () => void;
}

export default function HomeSearchBar({
  onRegisterDepartment,
  onServiceSelect,
  onOpenPrescriptions,
  onOpenDoctorMessages,
  onShowAllCategories,
}: Props) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<SearchFilterTab>('all');
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(RECENT_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => searchMedicalDirectory(query), [query]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
        inputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const saveRecentSearch = (term: string) => {
    const cleaned = term.trim();
    if (!cleaned) return;
    setRecentSearches((prev) => {
      const next = [cleaned, ...prev.filter((item) => item !== cleaned)].slice(0, 6);
      try {
        localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    try {
      localStorage.removeItem(RECENT_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const closeSearch = () => {
    setIsOpen(false);
    setQuery('');
    setActiveTab('all');
    inputRef.current?.blur();
  };

  const handleQuickTermClick = (term: string) => {
    setQuery(term);
    setActiveTab('all');
    saveRecentSearch(term);
    inputRef.current?.focus();
  };

  const handleSelectDepartment = (deptName: string) => {
    saveRecentSearch(query || deptName);
    closeSearch();
    onRegisterDepartment(deptName);
  };

  const handleSelectDoctor = (deptName: string, doctorDisplay: string) => {
    saveRecentSearch(query || doctorDisplay);
    closeSearch();
    onRegisterDepartment(deptName, doctorDisplay);
  };

  const handleSelectService = (svc: ServiceShortcut) => {
    saveRecentSearch(query || svc.name);
    closeSearch();
    if (svc.actionType === 'prescriptions') {
      onOpenPrescriptions();
    } else if (svc.actionType === 'messages') {
      onOpenDoctorMessages();
    } else {
      onServiceSelect(svc.name);
    }
  };

  const showDepartments =
    (activeTab === 'all' || activeTab === 'departments') && results.departments.length > 0;
  const showDoctors =
    (activeTab === 'all' || activeTab === 'doctors') && results.doctors.length > 0;
  const showDiseases =
    (activeTab === 'all' || activeTab === 'diseases') && results.diseases.length > 0;
  const showServices = activeTab === 'all' && results.services.length > 0;

  const hasVisibleResults = showDepartments || showDoctors || showDiseases || showServices;

  const filterTabs: Array<{ id: SearchFilterTab; label: string; count: number }> = [
    { id: 'all', label: '全部', count: results.totalCount },
    { id: 'departments', label: '科室', count: results.departments.length },
    { id: 'doctors', label: '医生', count: results.doctors.length },
    { id: 'diseases', label: '疾病', count: results.diseases.length },
  ];

  const openSearch = () => {
    setIsOpen(true);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 50);
  };

  return (
    <>
      {/* Home Header Search Trigger */}
      <button
        type="button"
        onClick={openSearch}
        aria-label="搜索科室、医生、疾病"
        className="w-full min-h-[52px] px-4 py-3.5 bg-slate-50 hover:bg-slate-100/80 rounded-2xl border-2 border-transparent focus-visible:border-blue-500 transition-all flex items-center gap-3 text-left"
      >
        <Search className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
        <span className="text-sm font-medium text-slate-400 truncate">
          搜索科室、医生、疾病...
        </span>
      </button>

      {/* Full-Viewport Mobile Search Sheet */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-[95] max-w-[440px] mx-auto bg-slate-50 flex flex-col"
          >
            {/* Sticky Search Input Header */}
            <div className="bg-white px-5 pt-12 pb-4 border-b border-slate-100 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="relative flex-1">
                  <Search
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    ref={inputRef}
                    autoFocus
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && query.trim()) {
                        saveRecentSearch(query);
                      }
                    }}
                    placeholder="搜索科室、医生、疾病或服务..."
                    aria-label="搜索科室、医生、疾病或服务"
                    className="w-full min-h-[48px] pl-11 pr-10 py-3 bg-slate-50 rounded-2xl border-2 border-blue-500 focus:bg-white focus:outline-none transition-all text-sm font-medium text-slate-800 placeholder:text-slate-400"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => {
                        setQuery('');
                        setActiveTab('all');
                        inputRef.current?.focus();
                      }}
                      aria-label="清空搜索内容"
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={closeSearch}
                  className="min-h-[44px] px-2.5 text-sm font-bold text-slate-600 hover:text-slate-900 whitespace-nowrap shrink-0"
                >
                  取消
                </button>
              </div>
            </div>

            {/* Scrollable Search Content */}
            <div className="flex-1 overflow-y-auto px-6 pt-5 pb-12">
            {!query.trim() ? (
              <div className="space-y-8">
                {/* Recent Searches */}
                {recentSearches.length > 0 && (
                  <section className="space-y-3">
                    <div className="flex items-center justify-between px-1">
                      <h3 className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                        <span>最近搜索</span>
                      </h3>
                      <button
                        type="button"
                        onClick={clearRecentSearches}
                        className="min-h-[32px] px-2 text-xs font-bold text-slate-400 hover:text-rose-500 flex items-center gap-1 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>清空</span>
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {recentSearches.map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => handleQuickTermClick(term)}
                          className="min-h-[40px] px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:border-blue-300 hover:text-blue-600 active:scale-95 transition-all whitespace-nowrap"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </section>
                )}

                {/* Popular Searches */}
                <section className="space-y-3">
                  <h3 className="text-xs font-bold text-slate-500 px-1">热门搜索</h3>
                  <div className="flex flex-wrap gap-2">
                    {HOT_SEARCH_TERMS.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => handleQuickTermClick(term)}
                        className="min-h-[40px] px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:border-blue-300 hover:text-blue-600 active:scale-95 transition-all whitespace-nowrap"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </section>

                {/* Quick Browse Directory Shortcut */}
                <section className="bg-white rounded-[28px] border border-slate-100 p-5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-sm font-black text-slate-900">不确定挂哪个科室？</p>
                    <p className="text-xs font-medium text-slate-500 mt-1">
                      可输入症状（如“头晕”“胃痛”），或使用智能导诊
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      closeSearch();
                      onServiceSelect('智能导诊');
                    }}
                    className="min-h-[40px] px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-black whitespace-nowrap shrink-0 active:scale-95 transition-transform"
                  >
                    智能导诊
                  </button>
                </section>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Interactive Filter Tabs */}
                <div className="grid grid-cols-4 gap-1.5 p-1 bg-slate-200/70 rounded-2xl">
                  {filterTabs.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`min-h-[40px] rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1 whitespace-nowrap ${
                          isActive
                            ? 'bg-white text-slate-900 shadow-sm'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        <span>{tab.label}</span>
                        <span className="tabular-nums opacity-70">{tab.count}</span>
                      </button>
                    );
                  })}
                </div>

                {!hasVisibleResults ? (
                  <div className="bg-white rounded-[32px] border border-slate-100 p-8 text-center space-y-4">
                    <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300 mx-auto">
                      <Search className="w-7 h-7" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-base font-black text-slate-800">
                        未找到与“{query.trim()}”相关的结果
                      </p>
                      <p className="text-xs font-medium text-slate-500">
                        试试搜索科室简称、常见症状或医生姓氏
                      </p>
                    </div>
                    <div className="flex items-center justify-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          closeSearch();
                          onServiceSelect('智能导诊');
                        }}
                        className="min-h-[44px] px-4 py-2 bg-blue-600 text-white rounded-2xl text-xs font-black whitespace-nowrap active:scale-95 transition-transform"
                      >
                        使用智能导诊
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          closeSearch();
                          onShowAllCategories();
                        }}
                        className="min-h-[44px] px-4 py-2 bg-slate-100 text-slate-700 rounded-2xl text-xs font-black whitespace-nowrap active:scale-95 transition-transform"
                      >
                        浏览全部科室
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Matched Departments */}
                    {showDepartments && (
                      <section className="space-y-2.5">
                        <h3 className="text-xs font-bold text-slate-500 px-1">
                          相关科室（<span className="tabular-nums">{results.departments.length}</span>）
                        </h3>
                        <div className="bg-white rounded-[28px] border border-slate-100 divide-y divide-slate-100 overflow-hidden">
                          {results.departments.map((dept) => (
                            <button
                              key={dept.id}
                              type="button"
                              onClick={() => handleSelectDepartment(dept.name)}
                              className="w-full p-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50 active:bg-slate-100 transition-colors"
                            >
                              <div className="flex items-center gap-3.5 min-w-0">
                                <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                                  <Stethoscope className="w-5 h-5" aria-hidden="true" />
                                </div>
                                <div className="min-w-0">
                                  <div className="flex items-center gap-2">
                                    <span className="text-base font-black text-slate-900 truncate">
                                      {dept.name}
                                    </span>
                                    <span className="text-xs font-bold text-slate-400 whitespace-nowrap shrink-0">
                                      {dept.group}
                                    </span>
                                  </div>
                                  <p className="text-xs font-medium text-slate-500 truncate mt-0.5">
                                    {dept.description}
                                  </p>
                                </div>
                              </div>
                              <span className="text-xs font-black text-blue-600 flex items-center gap-0.5 whitespace-nowrap shrink-0">
                                去挂号
                                <ChevronRight className="w-4 h-4" aria-hidden="true" />
                              </span>
                            </button>
                          ))}
                        </div>
                      </section>
                    )}

                    {/* Matched Doctors */}
                    {showDoctors && (
                      <section className="space-y-2.5">
                        <h3 className="text-xs font-bold text-slate-500 px-1">
                          相关医生（<span className="tabular-nums">{results.doctors.length}</span>）
                        </h3>
                        <div className="bg-white rounded-[28px] border border-slate-100 divide-y divide-slate-100 overflow-hidden">
                          {results.doctors.map((doc) => (
                            <button
                              key={doc.id}
                              type="button"
                              onClick={() =>
                                handleSelectDoctor(doc.department, `${doc.name} ${doc.title}`)
                              }
                              className="w-full p-4 flex items-start justify-between gap-3 text-left hover:bg-slate-50 active:bg-slate-100 transition-colors"
                            >
                              <div className="flex items-start gap-3.5 min-w-0">
                                <div className="w-11 h-11 rounded-2xl bg-slate-900 text-white font-black text-base flex items-center justify-center shrink-0">
                                  {doc.name[0]}
                                </div>
                                <div className="min-w-0 space-y-1">
                                  <div className="flex items-center gap-2 text-xs text-slate-500 font-bold">
                                    <span className="text-base font-black text-slate-900 whitespace-nowrap">
                                      {doc.name}
                                    </span>
                                    <span className="truncate">
                                      {doc.title} · {doc.department}
                                    </span>
                                  </div>
                                  <p className="text-xs font-medium text-slate-500 line-clamp-2 leading-relaxed">
                                    {doc.specialty}
                                  </p>
                                  <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                                    <span className="inline-flex items-center gap-0.5 text-amber-600 tabular-nums">
                                      <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                                      {doc.rating}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <span className="text-emerald-700">{doc.scheduleNote}</span>
                                  </div>
                                </div>
                              </div>
                              <span className="min-h-[36px] px-3 py-1.5 bg-blue-600 text-white rounded-xl text-xs font-black whitespace-nowrap shrink-0 flex items-center mt-0.5">
                                预约
                              </span>
                            </button>
                          ))}
                        </div>
                      </section>
                    )}

                    {/* Matched Diseases & Symptoms */}
                    {showDiseases && (
                      <section className="space-y-2.5">
                        <h3 className="text-xs font-bold text-slate-500 px-1">
                          疾病与症状建议（<span className="tabular-nums">{results.diseases.length}</span>）
                        </h3>
                        <div className="bg-white rounded-[28px] border border-slate-100 divide-y divide-slate-100 overflow-hidden">
                          {results.diseases.map((dis) => (
                            <button
                              key={dis.id}
                              type="button"
                              onClick={() => handleSelectDepartment(dis.department)}
                              className="w-full p-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50 active:bg-slate-100 transition-colors"
                            >
                              <div className="flex items-start gap-3.5 min-w-0">
                                <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                                  <Activity className="w-5 h-5" aria-hidden="true" />
                                </div>
                                <div className="min-w-0 space-y-1">
                                  <p className="text-sm font-black text-slate-900">
                                    {dis.name}
                                  </p>
                                  <p className="text-xs font-medium text-slate-500 leading-relaxed">
                                    {dis.brief}
                                  </p>
                                  <p className="text-xs font-bold text-blue-600">
                                    推荐科室：{dis.department}
                                  </p>
                                </div>
                              </div>
                              <ChevronRight className="w-5 h-5 text-slate-300 shrink-0" aria-hidden="true" />
                            </button>
                          ))}
                        </div>
                      </section>
                    )}

                    {/* Matched Quick Services */}
                    {showServices && (
                      <section className="space-y-2.5">
                        <h3 className="text-xs font-bold text-slate-500 px-1">
                          相关服务（<span className="tabular-nums">{results.services.length}</span>）
                        </h3>
                        <div className="bg-white rounded-[28px] border border-slate-100 divide-y divide-slate-100 overflow-hidden">
                          {results.services.map((svc) => (
                            <button
                              key={svc.id}
                              type="button"
                              onClick={() => handleSelectService(svc)}
                              className="w-full p-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50 active:bg-slate-100 transition-colors"
                            >
                              <div className="flex items-center gap-3.5 min-w-0">
                                <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                                  <Compass className="w-5 h-5" aria-hidden="true" />
                                </div>
                                <div className="min-w-0">
                                  <p className="text-sm font-black text-slate-900">{svc.name}</p>
                                  <p className="text-xs font-medium text-slate-500 truncate mt-0.5">
                                    {svc.description}
                                  </p>
                                </div>
                              </div>
                              <ChevronRight className="w-5 h-5 text-slate-300 shrink-0" aria-hidden="true" />
                            </button>
                          ))}
                        </div>
                      </section>
                    )}
                  </div>
                )}
              </div>
            )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
