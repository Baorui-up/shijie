/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface DepartmentRecord {
  id: string;
  name: string;
  group: string;
  description: string;
  keywords: string[];
}

export interface DoctorRecord {
  id: string;
  name: string;
  title: string;
  department: string;
  specialty: string;
  rating: string;
  scheduleNote: string;
  fee: number;
  remainingSlots: number;
  keywords: string[];
}

export interface DiseaseRecord {
  id: string;
  name: string;
  department: string;
  brief: string;
  keywords: string[];
}

export interface ServiceShortcut {
  id: string;
  name: string;
  description: string;
  actionType: 'service' | 'prescriptions' | 'messages';
  keywords: string[];
}

export const DEPARTMENTS_DIRECTORY: DepartmentRecord[] = [
  { id: 'cardio', name: '心血管内科', group: '内科系统', description: '高血压、冠心病、心律失常及胸闷心悸诊治', keywords: ['心脏', '高血压', '血压', '胸闷', '心悸', '冠心病', '内科'] },
  { id: 'neuro', name: '神经内科', group: '内科系统', description: '头晕头痛、失眠、脑血管及神经系统慢病管理', keywords: ['头晕', '头痛', '偏头痛', '失眠', '睡眠', '脑梗', '记忆', '内科'] },
  { id: 'digest', name: '消化内科', group: '内科系统', description: '胃炎、胃食管反流、腹痛腹泻及肝胆消化问题', keywords: ['胃痛', '胃炎', '胃胀', '反酸', '拉肚子', '腹痛', '肠胃', '内科'] },
  { id: 'endo', name: '内分泌科', group: '内科系统', description: '糖尿病、甲状腺疾病、高尿酸及代谢综合征', keywords: ['糖尿病', '血糖', '控糖', '甲状腺', '甲亢', '痛风', '尿酸', '内科'] },
  { id: 'resp', name: '呼吸与危重症', group: '内科系统', description: '咳嗽哮喘、支气管炎、肺部感染及慢阻肺', keywords: ['咳嗽', '哮喘', '发烧', '肺', '感冒', '气喘', '支气管', '呼吸'] },
  { id: 'nephro', name: '肾内科', group: '内科系统', description: '慢性肾病、水肿、蛋白尿及肾功能评估', keywords: ['肾', '水肿', '蛋白尿', '浮肿', '尿检'] },
  { id: 'gen-surg', name: '普通外科', group: '外科系统', description: '胆囊结石、阑尾炎、甲状腺结节及外科微创', keywords: ['结石', '阑尾', '结节', '手术', '外科', '外伤'] },
  { id: 'ortho', name: '骨科', group: '外科系统', description: '关节炎、腰椎颈椎疼痛、骨折及运动损伤', keywords: ['骨头', '关节痛', '膝盖', '腰痛', '颈椎', '腰椎', '骨折', '风湿', '骨质疏松'] },
  { id: 'uro', name: '泌尿外科', group: '外科系统', description: '泌尿系结石、前列腺增生及尿路感染', keywords: ['结石', '前列腺', '尿频', '尿痛', '泌尿'] },
  { id: 'neuro-surg', name: '神经外科', group: '外科系统', description: '颅脑外伤、脊髓及神经外科精准诊疗', keywords: ['脑外伤', '脑肿瘤', '神经外科'] },
  { id: 'gyn', name: '妇科', group: '妇儿系统', description: '妇科常见炎症、内分泌调理及定期体检', keywords: ['妇科', '月经', '更年期', '女性'] },
  { id: 'obs', name: '产科', group: '妇儿系统', description: '孕期产检、高危妊娠管理与产后康复', keywords: ['产检', '怀孕', '孕妇', '产科'] },
  { id: 'ped', name: '儿科', group: '妇儿系统', description: '儿童发热咳嗽、生长发育评估与常见儿科病', keywords: ['小孩', '儿童', '宝宝', '发烧', '儿科'] },
  { id: 'oph', name: '眼科', group: '五官与其他', description: '白内障、青光眼、干眼症及视力屈光检查', keywords: ['眼睛', '干眼', '白内障', '青光眼', '视力', '近视', '模糊'] },
  { id: 'ent', name: '耳鼻咽喉科', group: '五官与其他', description: '过敏性鼻炎、咽炎、耳鸣及听力评估', keywords: ['鼻炎', '咽炎', '喉咙痛', '耳鸣', '中耳炎', '打呼噜', '五官'] },
  { id: 'derm', name: '皮肤科', group: '五官与其他', description: '湿疹、荨麻疹、皮肤过敏及痤疮诊治', keywords: ['湿疹', '皮炎', '过敏', '痒', '痘痘', '荨麻疹', '皮肤'] },
  { id: 'dental', name: '口腔科', group: '五官与其他', description: '牙痛补牙、智齿拔除、牙周护理与种植修复', keywords: ['牙痛', '牙齿', '智齿', '蛀牙', '牙龈', '口腔'] },
  { id: 'tcm', name: '中医科', group: '五官与其他', description: '体质辨识、亚健康调理、针灸推拿与慢病扶正', keywords: ['中医', '中药', '针灸', '推拿', '调理', '养生', '脾虚'] },
];

export const DOCTORS_DIRECTORY: DoctorRecord[] = [
  { id: 'doc-wang', name: '王建设', title: '主任医师', department: '心血管内科', specialty: '擅长高血压个体化调压、冠心病及老年心血管慢病管理', rating: '4.9', scheduleNote: '今日有号', fee: 50, remainingSlots: 4, keywords: ['高血压', '心脏', '胸闷', '心血管', '王医生'] },
  { id: 'doc-he', name: '何志明', title: '副主任医师', department: '心血管内科', specialty: '擅长心律失常、高血脂综合干预及心功能康复评估', rating: '4.8', scheduleNote: '今日有号', fee: 30, remainingSlots: 8, keywords: ['心律失常', '高血脂', '心血管', '何医生'] },
  { id: 'doc-yang', name: '杨晓梅', title: '主治医师', department: '心血管内科', specialty: '擅长常见心血管慢病复诊续方及日常血压随访管理', rating: '4.8', scheduleNote: '号源充足', fee: 15, remainingSlots: 14, keywords: ['复诊', '高血压', '心血管', '杨医生'] },
  { id: 'doc-zhou', name: '周明远', title: '副主任医师', department: '内分泌科', specialty: '擅长糖尿病综合控糖、甲状腺结节与痛风代谢管理', rating: '4.9', scheduleNote: '今日有号', fee: 30, remainingSlots: 6, keywords: ['糖尿病', '血糖', '甲状腺', '痛风', '周医生'] },
  { id: 'doc-xu', name: '许芳华', title: '主任医师', department: '内分泌科', specialty: '擅长疑难血糖波动调理、骨质疏松与老年代谢慢病诊治', rating: '4.9', scheduleNote: '今日有号', fee: 50, remainingSlots: 3, keywords: ['糖尿病', '骨质疏松', '内分泌', '许医生'] },
  { id: 'doc-zhang', name: '张国强', title: '专家医师', department: '骨科', specialty: '擅长膝关节退行性病变、腰椎间盘突出及骨质疏松防治', rating: '5.0', scheduleNote: '明日可约', fee: 60, remainingSlots: 3, keywords: ['关节', '腰椎', '颈椎', '膝盖', '骨科', '张医生'] },
  { id: 'doc-ma', name: '马建军', title: '副主任医师', department: '骨科', specialty: '擅长肩周炎、运动损伤保守治疗及关节康复指导', rating: '4.8', scheduleNote: '今日有号', fee: 30, remainingSlots: 9, keywords: ['肩周炎', '骨科', '关节', '马医生'] },
  { id: 'doc-li', name: '李美华', title: '副主任医师', department: '儿科', specialty: '擅长小儿呼吸道感染、发热护理及儿童过敏体质调理', rating: '4.8', scheduleNote: '今日有号', fee: 30, remainingSlots: 7, keywords: ['儿科', '发烧', '咳嗽', '儿童', '李医生'] },
  { id: 'doc-chen', name: '陈静', title: '主任医师', department: '眼科', specialty: '擅长中老年白内障、干眼症及糖尿病视网膜病变筛查', rating: '4.9', scheduleNote: '今日有号', fee: 50, remainingSlots: 5, keywords: ['白内障', '干眼', '视力', '眼睛', '陈医生'] },
  { id: 'doc-gao', name: '高宇轩', title: '主治医师', department: '眼科', specialty: '擅长屈光检查、结膜炎及日常视疲劳规范诊治', rating: '4.8', scheduleNote: '号源充足', fee: 15, remainingSlots: 12, keywords: ['眼科', '视力', '结膜炎', '高医生'] },
  { id: 'doc-lin', name: '林致远', title: '主任医师', department: '神经内科', specialty: '擅长慢性失眠、偏头痛、眩晕及脑血管病二级预防', rating: '4.9', scheduleNote: '明日可约', fee: 50, remainingSlots: 4, keywords: ['失眠', '头晕', '头痛', '偏头痛', '神经', '林医生'] },
  { id: 'doc-zhao', name: '赵淑芬', title: '主任医师', department: '消化内科', specialty: '擅长慢性胃炎、幽门螺杆菌诊治及胃食管反流调理', rating: '4.8', scheduleNote: '今日有号', fee: 50, remainingSlots: 6, keywords: ['胃炎', '胃痛', '反酸', '消化', '肠胃', '赵医生'] },
  { id: 'doc-wu', name: '吴德明', title: '专家医师', department: '中医科', specialty: '擅长体质调理、失眠乏力及中老年慢病中西医结合康复', rating: '4.9', scheduleNote: '今日有号', fee: 50, remainingSlots: 5, keywords: ['中医', '调理', '失眠', '养生', '吴医生'] },
  { id: 'doc-sun', name: '孙晓雯', title: '副主任医师', department: '皮肤科', specialty: '擅长湿疹、荨麻疹、接触性皮炎及敏感肌规范治疗', rating: '4.8', scheduleNote: '明日可约', fee: 30, remainingSlots: 7, keywords: ['湿疹', '过敏', '皮炎', '皮肤', '孙医生'] },
  { id: 'doc-liu', name: '刘振华', title: '主任医师', department: '呼吸与危重症', specialty: '擅长慢性咳嗽、支气管哮喘及肺部结节随访评估', rating: '4.9', scheduleNote: '今日有号', fee: 50, remainingSlots: 5, keywords: ['咳嗽', '哮喘', '肺', '呼吸', '刘医生'] },
];

export const DISEASES_DIRECTORY: DiseaseRecord[] = [
  { id: 'dis-htn', name: '高血压 / 血压偏高', department: '心血管内科', brief: '建议定期记录晨起与睡前血压，规范调压复诊', keywords: ['高血压', '血压高', '头胀', '心悸'] },
  { id: 'dis-dm', name: '糖尿病 / 血糖控制', department: '内分泌科', brief: '建议监测空腹及餐后2小时血糖，制定饮食与用药方案', keywords: ['糖尿病', '高血糖', '口渴', '控糖'] },
  { id: 'dis-insomnia', name: '失眠 / 偏头痛 / 头晕', department: '神经内科', brief: '持续入睡困难、早醒或反复头晕建议神经内科评估', keywords: ['失眠', '睡不着', '头晕', '头痛', '偏头痛'] },
  { id: 'dis-joint', name: '膝关节痛 / 腰颈椎不适', department: '骨科', brief: '关节酸胀、活动受限或腰背放射痛建议骨科拍片检查', keywords: ['膝盖痛', '关节炎', '腰痛', '颈椎病', '骨质疏松'] },
  { id: 'dis-gastritis', name: '慢性胃炎 / 胃反酸胀气', department: '消化内科', brief: '餐后上腹隐痛、反酸烧心建议消化内科规范检查', keywords: ['胃痛', '胃炎', '反酸', '胃胀', '消化不良'] },
  { id: 'dis-cough', name: '慢性咳嗽 / 支气管哮喘', department: '呼吸与危重症', brief: '咳嗽超过两周或夜间喘息胸闷建议及时呼吸科就诊', keywords: ['咳嗽', '哮喘', '胸闷', '气喘', '感冒'] },
  { id: 'dis-eye', name: '视物模糊 / 干眼症 / 白内障', department: '眼科', brief: '视力下降、眼干畏光或重影建议眼科裂隙灯检查', keywords: ['干眼', '白内障', '青光眼', '视力模糊', '眼睛痛'] },
  { id: 'dis-rhinitis', name: '过敏性鼻炎 / 咽喉不适', department: '耳鼻咽喉科', brief: '打喷嚏、流清涕、鼻塞或咽干异物感建议五官科诊治', keywords: ['鼻炎', '花粉过敏', '打喷嚏', '喉咙痛', '耳鸣'] },
  { id: 'dis-eczema', name: '湿疹 / 皮肤过敏瘙痒', department: '皮肤科', brief: '皮肤红斑、丘疹或反复瘙痒请勿抓挠，及时皮肤科就诊', keywords: ['湿疹', '皮炎', '皮肤过敏', '瘙痒', '荨麻疹'] },
  { id: 'dis-tooth', name: '牙痛 / 牙龈肿痛 / 智齿', department: '口腔科', brief: '牙齿冷热敏感、夜间痛或牙龈出血建议尽快口腔科处理', keywords: ['牙痛', '智齿', '蛀牙', '牙龈出血', '补牙'] },
];

export const SERVICES_DIRECTORY: ServiceShortcut[] = [
  { id: 'svc-triage', name: '智能导诊', description: '不知道挂什么科？描述症状快速推荐科室', actionType: 'service', keywords: ['导诊', '分诊', '症状', '挂什么科'] },
  { id: 'svc-consult', name: '在线咨询', description: '图文与线上专家一对一沟通', actionType: 'service', keywords: ['咨询', '问诊', '线上医生'] },
  { id: 'svc-reports', name: '报告查询', description: '查看检验化验单与影像检查结果', actionType: 'service', keywords: ['报告', '化验', '检验', '体检', '影像'] },
  { id: 'svc-payment', name: '挂号缴费', description: '门诊费用在线结算与账单明细', actionType: 'service', keywords: ['缴费', '支付', '账单', '费用'] },
  { id: 'svc-rx', name: '我的处方', description: '查看用药清单、每日服药打卡与续方申请', actionType: 'prescriptions', keywords: ['处方', '开药', '用药', '续方', '吃药'] },
  { id: 'svc-msg', name: '医生消息', description: '查看诊后随访医嘱与医生回复', actionType: 'messages', keywords: ['消息', '医嘱', '随访', '留言'] },
];

export const HOT_SEARCH_TERMS = [
  '心血管内科',
  '王建设',
  '高血压',
  '骨科',
  '失眠',
  '眼科',
  '我的处方',
  '报告查询',
];

export type SearchFilterTab = 'all' | 'departments' | 'doctors' | 'diseases';

export interface SearchResults {
  departments: DepartmentRecord[];
  doctors: DoctorRecord[];
  diseases: DiseaseRecord[];
  services: ServiceShortcut[];
  totalCount: number;
}

export function searchMedicalDirectory(rawQuery: string): SearchResults {
  const q = rawQuery.trim().toLowerCase();
  if (!q) {
    return { departments: [], doctors: [], diseases: [], services: [], totalCount: 0 };
  }

  const terms = q.split(/\s+/).filter(Boolean);
  const matchesAll = (fields: string[]) => {
    const haystack = fields.join(' ').toLowerCase();
    return terms.every((term) => haystack.includes(term));
  };

  const departments = DEPARTMENTS_DIRECTORY.filter((d) =>
    matchesAll([d.name, d.group, d.description, ...d.keywords])
  );
  const doctors = DOCTORS_DIRECTORY.filter((doc) =>
    matchesAll([doc.name, doc.title, doc.department, doc.specialty, ...doc.keywords])
  );
  const diseases = DISEASES_DIRECTORY.filter((dis) =>
    matchesAll([dis.name, dis.department, dis.brief, ...dis.keywords])
  );
  const services = SERVICES_DIRECTORY.filter((svc) =>
    matchesAll([svc.name, svc.description, ...svc.keywords])
  );

  return {
    departments,
    doctors,
    diseases,
    services,
    totalCount: departments.length + doctors.length + diseases.length + services.length,
  };
}

export function getDoctorsForDepartment(department: string): DoctorRecord[] {
  const exactMatches = DOCTORS_DIRECTORY.filter((d) => d.department === department);

  // Support Elderly Mode's simplified "内科" by surfacing top internal medicine specialists
  const broadMatches =
    exactMatches.length > 0
      ? exactMatches
      : department === '内科'
      ? DOCTORS_DIRECTORY.filter((d) =>
          ['心血管内科', '内分泌科', '消化内科', '神经内科'].includes(d.department)
        ).slice(0, 4)
      : DOCTORS_DIRECTORY.filter((d) => d.department.includes(department) || department.includes(d.department));

  const result = [...broadMatches];

  // Ensure every department always offers 3 selectable doctors (Chief, Associate, Attending)
  const fallbackTemplates: Array<{
    suffix: string;
    name: string;
    title: string;
    specialty: string;
    rating: string;
    fee: number;
    remainingSlots: number;
  }> = [
    {
      suffix: 'chief',
      name: '沈明远',
      title: '主任医师',
      specialty: `擅长${department}疑难病症评估、综合诊疗方案制定与慢病长期随访`,
      rating: '4.9',
      fee: 50,
      remainingSlots: 4,
    },
    {
      suffix: 'assoc',
      name: '唐雅琪',
      title: '副主任医师',
      specialty: `擅长${department}常见病规范诊治、精准用药调整及诊后康复指导`,
      rating: '4.8',
      fee: 30,
      remainingSlots: 8,
    },
    {
      suffix: 'attend',
      name: '顾文博',
      title: '主治医师',
      specialty: `擅长${department}日常初诊筛查、定期复诊开药及健康管理咨询`,
      rating: '4.8',
      fee: 15,
      remainingSlots: 15,
    },
  ];

  for (const tpl of fallbackTemplates) {
    if (result.length >= 3) break;
    if (!result.some((d) => d.title === tpl.title)) {
      result.push({
        id: `fallback-${department}-${tpl.suffix}`,
        name: tpl.name,
        title: tpl.title,
        department,
        specialty: tpl.specialty,
        rating: tpl.rating,
        scheduleNote: '可预约',
        fee: tpl.fee,
        remainingSlots: tpl.remainingSlots,
        keywords: [department],
      });
    }
  }

  return result;
}

