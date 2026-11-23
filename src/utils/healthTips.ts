/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Appointment, UserProfile } from '../types';

export interface HealthTip {
  id: string;
  title: string;
  advice: string;
  actionStep: string;
  reason: string;
  categoryLabel: string;
  recommendedDept?: string;
}

interface TagRule {
  id: string;
  keywords: string[];
  title: string;
  advice: string;
  actionStep: string;
  categoryLabel: string;
  recommendedDept?: string;
}

const TAG_RULES: TagRule[] = [
  {
    id: 'hypertension',
    keywords: ['高血压', '血压', '心血管', '冠心病', '心脏', 'hypertension', 'blood pressure', 'heart'],
    title: '控盐稳压，晨起慢动作',
    advice: '每日食盐摄入控制在5克以内，减少腌制食品。清晨醒来先在床边静坐2分钟再起身，避免体位性血压波动。',
    actionStep: '今日建议：早晚各测量一次血压并记录数值',
    categoryLabel: '慢病管理',
    recommendedDept: '心血管内科',
  },
  {
    id: 'diabetes',
    keywords: ['糖尿病', '血糖', '控糖', '内分泌', 'diabetes', 'sugar', 'glucose'],
    title: '餐序调整，平稳餐后血糖',
    advice: '进餐时先吃绿叶蔬菜和优质蛋白，最后吃主食，可将精白米面替换为三分之一杂粮，饭后30分钟缓步散步15分钟。',
    actionStep: '今日建议：午餐后散步15分钟，注意足部皮肤护理',
    categoryLabel: '饮食控糖',
    recommendedDept: '内分泌科',
  },
  {
    id: 'arthritis-bone',
    keywords: ['关节', '骨科', '腰椎', '颈椎', '骨质疏松', '痛风', '风湿', 'arthritis', 'bone', 'joint'],
    title: '护关节保暖，适度补钙晒背',
    advice: '避免长时间下蹲、爬陡坡或提重物，注意膝关节和腰部保暖。上午10点前温和日照15分钟有助于维生素D合成。',
    actionStep: '今日建议：做5分钟坐姿抬腿舒展，饮用一杯温牛奶或豆浆',
    categoryLabel: '骨骼养护',
    recommendedDept: '骨科',
  },
  {
    id: 'respiratory',
    keywords: ['哮喘', '支气管', '呼吸', '慢阻肺', '咳嗽', '肺', 'asthma', 'lung', 'respiratory'],
    title: '室内通风保暖，远离油烟粉尘',
    advice: '早晚温差大时外出佩戴口罩，炒菜开启抽油烟机。坚持缩唇呼吸训练，有助于改善肺部通气功能。',
    actionStep: '今日建议：上午开窗通风20分钟，练习3组慢吸慢呼',
    categoryLabel: '呼吸护理',
    recommendedDept: '呼吸与危重症',
  },
  {
    id: 'allergy',
    keywords: ['过敏', '花粉', '海鲜', '尘螨', '鼻炎', '青霉素', '湿疹', '皮肤', 'allergy', 'allergic', 'skin'],
    title: '远离致敏源，温和清洁保湿',
    advice: '外出归来及时洗脸漱口并更换外衣，减少花粉或粉尘残留。饮食优先选择熟悉食材，用药前主动向医生说明过敏史。',
    actionStep: '今日建议：用温水轻柔清洁鼻腔或皮肤，及时涂抹无香润肤乳',
    categoryLabel: '防敏提醒',
    recommendedDept: '皮肤科',
  },
  {
    id: 'digestive',
    keywords: ['胃', '消化', '肠', '肝', '胆', '反流', 'gastric', 'stomach', 'digest'],
    title: '定时温软饮食，细嚼慢咽护胃',
    advice: '三餐规律、七分饱，减少辛辣生冷及浓茶咖啡刺激。睡前2小时内避免进食，减轻夜间胃部负担。',
    actionStep: '今日建议：饮用温开水代替冷饮，每口饭咀嚼15次以上',
    categoryLabel: '脾胃调理',
    recommendedDept: '消化内科',
  },
  {
    id: 'eye-care',
    keywords: ['眼', '白内障', '青光眼', '近视', '干眼', '视力', 'eye', 'vision'],
    title: '定时远眺护眼，避免暗处用眼',
    advice: '阅读或看手机每30分钟抬头远眺20秒，保持室内光线柔和均匀。多摄入胡萝卜、蓝莓、菠菜等富含叶黄素的食物。',
    actionStep: '今日建议：用温热毛巾敷眼5分钟，缓解眼部干涩疲劳',
    categoryLabel: '视力保护',
    recommendedDept: '眼科',
  },
  {
    id: 'neuro-sleep',
    keywords: ['失眠', '睡眠', '神经', '头晕', '头痛', '记忆', '脑', 'sleep', 'insomnia', 'neuro'],
    title: '固定作息节律，睡前远离屏幕',
    advice: '尽量在每天固定时间入睡和起床，午休控制在20–30分钟以内。睡前30分钟用40℃温水泡脚，帮助神经放松助眠。',
    actionStep: '今日建议：今晚22:30前放下手机，温水泡脚10分钟',
    categoryLabel: '睡眠节律',
    recommendedDept: '神经内科',
  },
  {
    id: 'tcm-wellness',
    keywords: ['中医', '养生', '体质', '气血', '调理', 'tcm'],
    title: '顺时起居调养，温热护阳气',
    advice: '晨起喝一杯温开水唤醒脾胃，避免空腹食用生冷瓜果。闲暇时轻揉合谷穴与足三里，促进全身气血循环。',
    actionStep: '今日建议：餐后轻柔顺时针揉腹3分钟助消化',
    categoryLabel: '中医养生',
    recommendedDept: '中医科',
  },
];

function getAgeTips(profile: UserProfile): HealthTip[] {
  const { age, region, livingStatus } = profile;
  const tips: HealthTip[] = [];

  if (age >= 75) {
    tips.push({
      id: 'age-senior-plus',
      title: '防跌倒慢起身，居家通道保畅通',
      advice: '起床和如厕时坚持“三个半分钟”原则，穿防滑合脚软底鞋。夜间起身先开床头小灯，保持地面干燥无杂物。',
      actionStep: '今日建议：检查卫生间防滑垫，缓慢活动手腕脚踝3分钟',
      reason: `${age}岁 · 高龄关爱`,
      categoryLabel: '居家安全',
    });
    tips.push({
      id: 'age-senior-protein',
      title: '少食多餐补蛋白，预防肌力下降',
      advice: '每日保证一个鸡蛋、一杯奶制品及适量鱼肉或豆腐，食材切细煮软更易消化吸收，维持腿脚力量。',
      actionStep: '今日建议：今日三餐搭配一份优质蛋白与温热蔬菜汤',
      reason: `${age}岁 · 营养建议`,
      categoryLabel: '均衡营养',
    });
  } else if (age >= 60) {
    tips.push({
      id: 'age-elderly-walk',
      title: '温和有氧运动，强心护腿脚',
      advice: '每天坚持20–30分钟平路快走、太极拳或八段锦，运动强度以微微出汗、能顺畅交谈为宜，避开清晨极寒时段。',
      actionStep: '今日建议：上午或傍晚平路散步20分钟，运动前后补充温水',
      reason: `${age}岁 · 银龄定制`,
      categoryLabel: '科学运动',
    });
    tips.push({
      id: 'age-elderly-water',
      title: '少量多次喝温水，降低血液黏稠',
      advice: '不要等到口渴才喝水，晨起、两餐之间及傍晚可分次饮用150毫升温水，睡前1小时少饮以减少起夜次数。',
      actionStep: '今日建议：随身准备保温杯，全天分6次喝完约1500毫升水',
      reason: `${age}岁 · 日常养护`,
      categoryLabel: '饮水习惯',
    });
  } else if (age >= 45) {
    tips.push({
      id: 'age-midlife-check',
      title: '关注“三高”指标，保持规律体检',
      advice: '中年阶段代谢逐渐放缓，建议减少高油高糖外卖和宵夜，每周安排150分钟中等强度运动，每年定期复查血脂与血糖。',
      actionStep: '今日建议：晚餐主食减量三分之一，增加一份深色蔬菜',
      reason: `${age}岁 · 中年预防`,
      categoryLabel: '健康筛查',
    });
    tips.push({
      id: 'age-midlife-neck',
      title: '舒展肩颈腰背，久坐每小时起身',
      advice: '长时间伏案或驾车易引发颈腰椎劳损，每隔50分钟起身活动5分钟，做扩胸与轻柔转肩动作。',
      actionStep: '今日建议：今天完成3次5分钟肩颈拉伸',
      reason: `${age}岁 · 姿态养护`,
      categoryLabel: '脊柱保护',
    });
  } else if (age >= 30) {
    tips.push({
      id: 'age-adult-stress',
      title: '劳逸结合减压，守住睡眠底线',
      advice: '工作节奏快时注意情绪调节与深呼吸放松，保证每晚7小时以上高质量睡眠，避免长期熬夜透支免疫力。',
      actionStep: '今日建议：午间闭目养神15分钟，晚间提前30分钟准备入睡',
      reason: `${age}岁 · 精力管理`,
      categoryLabel: '作息调节',
    });
    tips.push({
      id: 'age-adult-hydration',
      title: '少喝含糖饮料，用白开水替代',
      advice: '每日足量饮水有助于维持专注力与代谢活力，用白开水或淡茶替代奶茶及含糖汽水，减轻肝脏与代谢负担。',
      actionStep: '今日建议：工位放置水杯，今日饮水达到1500–1700毫升',
      reason: `${age}岁 · 代谢管理`,
      categoryLabel: '日常饮食',
    });
  } else {
    tips.push({
      id: 'age-youth-eyes',
      title: '科学护眼与体态，远离“低头族”',
      advice: '保持屏幕与眼睛齐平，遵循20-20-20护眼法则（每20分钟看6米外20秒），每天保持30分钟以上户外活动。',
      actionStep: '今日建议：下班或放学后快走或慢跑20分钟',
      reason: `${age}岁 · 活力养护`,
      categoryLabel: '护眼运动',
    });
    tips.push({
      id: 'age-youth-diet',
      title: '吃好营养早餐，规律三餐不熬夜',
      advice: '长期不吃早餐易诱发胃部不适与胆结石风险，早餐搭配全麦主食、鸡蛋和果蔬，为全天提供稳定能量。',
      actionStep: '今日建议：按时吃三餐，减少深夜重油重辣宵夜',
      reason: `${age}岁 · 规律饮食`,
      categoryLabel: '营养习惯',
    });
  }

  if (region === 'rural' && age >= 60) {
    tips.push({
      id: 'rural-senior-care',
      title: '劳作量力而行，注意防晒防风寒',
      advice: '户外活动或农忙时避免正午暴晒与久弯腰，及时增减衣物防受凉，随身携带常用药品与家人紧急联系卡。',
      actionStep: '今日建议：户外活动超过30分钟后坐下歇息并补水',
      reason: `${age}岁 · 乡村长辈关怀`,
      categoryLabel: '生活防护',
    });
  }

  if (livingStatus === 'alone') {
    tips.push({
      id: 'living-alone-safety',
      title: '按时服药提醒，与家人保持联系',
      advice: '可使用分格药盒提前分装每日药品避免漏服或重服，每天与子女或亲友通一次电话报平安，遇身体不适及时就医。',
      actionStep: '今日建议：核对今日常备药数量，给家人发一条问候消息',
      reason: '独居关怀 · 安全提醒',
      categoryLabel: '居家照护',
    });
  }

  return tips;
}

export function getPersonalizedHealthTips(
  profile: UserProfile,
  history: Appointment[]
): { tips: HealthTip[]; activeTags: string[] } {
  const chronic = profile.chronicDiseases || [];
  const allergies = profile.allergies || [];
  const customTags = profile.tags || [];
  const frequentDepts = profile.frequentDepts || [];
  const historyDepts = Array.from(new Set(history.map((h) => h.department)));

  const tagSources: Array<{ value: string; sourcePrefix: string }> = [
    ...chronic.map((v) => ({ value: v, sourcePrefix: '慢性病史' })),
    ...allergies.map((v) => ({ value: v, sourcePrefix: '过敏史' })),
    ...customTags.map((v) => ({ value: v, sourcePrefix: '健康标签' })),
    ...frequentDepts.map((v) => ({ value: v, sourcePrefix: '常挂科室' })),
    ...historyDepts.map((v) => ({ value: v, sourcePrefix: '近期就诊' })),
  ];

  const matchedTips: HealthTip[] = [];
  const usedRuleIds = new Set<string>();
  const matchedDisplayTags: string[] = [];

  for (const source of tagSources) {
    const normalized = source.value.toLowerCase();
    for (const rule of TAG_RULES) {
      if (usedRuleIds.has(rule.id)) continue;
      const isMatch = rule.keywords.some((kw) => normalized.includes(kw.toLowerCase()));
      if (isMatch) {
        usedRuleIds.add(rule.id);
        const cleanTag = source.value.replace(/^优先科室:\s*/, '');
        if (!matchedDisplayTags.includes(cleanTag)) {
          matchedDisplayTags.push(cleanTag);
        }
        matchedTips.push({
          id: `tag-${rule.id}`,
          title: rule.title,
          advice: rule.advice,
          actionStep: rule.actionStep,
          reason: `${source.sourcePrefix} · ${cleanTag}`,
          categoryLabel: rule.categoryLabel,
          recommendedDept: rule.recommendedDept,
        });
      }
    }
  }

  // If the user has custom tags/chronic diseases/allergies that didn't hit a specific keyword rule,
  // generate a direct personalized monitoring tip referencing their exact recorded tag.
  const customClinicalTags = [...chronic, ...allergies, ...customTags]
    .map((t) => t.replace(/^优先科室:\s*/, '').trim())
    .filter(Boolean);

  for (const tag of customClinicalTags) {
    if (!matchedDisplayTags.includes(tag) && matchedTips.length < 4) {
      matchedDisplayTags.push(tag);
      const isAllergy = allergies.includes(tag);
      matchedTips.push({
        id: `custom-${tag}`,
        title: isAllergy ? `注意避开「${tag}」过敏风险` : `持续关注「${tag}」日常养护`,
        advice: isAllergy
          ? `日常饮食和接触物品前请仔细核对成分，避免接触「${tag}」。若出现皮肤发红、瘙痒或呼吸不适请立即就医。`
          : `针对您的「${tag}」健康记录，建议保持规律作息、清淡饮食，定期记录身体变化并按医嘱复诊。`,
        actionStep: isAllergy
          ? `今日建议：外出及用餐前留意「${tag}」相关成分提示`
          : `今日建议：留意与「${tag}」相关的身体状态并记录`,
        reason: isAllergy ? `过敏史 · ${tag}` : `健康记录 · ${tag}`,
        categoryLabel: isAllergy ? '过敏防护' : '专属提醒',
      });
    }
  }

  const ageTips = getAgeTips(profile);
  const combined = [...matchedTips, ...ageTips];

  // Ensure a crisp, digestible set of up to 5 tips
  const finalTips = combined.slice(0, 5);

  const summaryTags = [
    `${profile.age}岁`,
    ...matchedDisplayTags.slice(0, 3),
  ];

  return {
    tips: finalTips,
    activeTags: summaryTags,
  };
}
