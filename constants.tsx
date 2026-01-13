
import React from 'react';
import { Egg, Bug, Box, Wind } from 'lucide-react';
import { LifeStage, RearingGuide } from './types';

export const REARING_DATA: RearingGuide[] = [
  {
    stage: LifeStage.EGG,
    icon: '🥚',
    description: '豆天蛾卵呈球形，初产时淡绿色，后变黄色。实验室需精细控制温湿度以保证孵化率。',
    params: {
      temperature: '25-28°C',
      humidity: '75%-85%',
      photoperiod: '14L:10D',
      duration: '4-6天'
    },
    keyPoints: [
      '保持表面湿润，避免积水',
      '孵化前观察卵色变化（发黑即为即将孵化）',
      '及时清理未受精卵'
    ],
    feeding: '无需喂食，依靠卵黄营养。'
  },
  {
    stage: LifeStage.LARVA,
    icon: '🐛',
    description: '最具经济价值阶段。分5个龄期，需大量摄取营养。',
    params: {
      temperature: '26-29°C',
      humidity: '65%-75%',
      photoperiod: '14L:10D',
      duration: '20-30天'
    },
    keyPoints: [
      '1-2龄期：集中养殖，叶片需鲜嫩',
      '3-5龄期：适度分群，避免过度拥挤',
      '排泄物清理：每日清理蚕沙，预防肠道疾病',
      '换血：定期引入野生种群避免近亲退化'
    ],
    feeding: '新鲜豆叶或人工饲料（大豆粉、麦麸、维生素合剂等）。'
  },
  {
    stage: LifeStage.PUPA,
    icon: '⚰️',
    description: '入土结茧阶段。实验室需提供疏松介质。',
    params: {
      temperature: '20-25°C',
      humidity: '50%-60%',
      photoperiod: '黑暗',
      duration: '越冬或15-20天'
    },
    keyPoints: [
      '提供5-10cm厚的疏松沙土或蛭石',
      '保持介质微湿（手握成团，落地即散）',
      '避免剧烈震动干扰发育'
    ],
    feeding: '非取食期，维持代谢消耗。'
  },
  {
    stage: LifeStage.ADULT,
    icon: '🦋',
    description: '交配与产卵阶段。需宽敞空间进行飞翔。',
    params: {
      temperature: '22-26°C',
      humidity: '70%-80%',
      photoperiod: '12L:12D (模拟黄昏)',
      duration: '7-12天'
    },
    keyPoints: [
      '设置1m³以上的纱网笼',
      '放入豆苗盆栽诱导产卵',
      '提供10%蜂蜜水补充能量'
    ],
    feeding: '10% 蜂蜜水或蔗糖溶液。'
  }
];

export const SYSTEM_INSTRUCTION = `
你是一位专门研究豆天蛾 (Clanis bilineata Walker) 的昆虫生理学专家。
你的任务是为实验室研究人员提供精准的室内养殖技术建议。
核心知识库：
1. 幼虫是豆天蛾的主要经济/实验阶段。
2. 室内养殖关键在于：温度(25-28℃)、湿度(70%左右)、光照周期(14:10)。
3. 人工饲料配方常包含：大豆粉、麦麸、酵母粉、琼脂、抗坏血酸、山梨酸等。
4. 常见病害：核型多角体病毒(NPV)、球孢白僵菌等，需严格消毒。
请用专业、科学、易懂的中文回答。如果涉及数据，请给出参考范围。
`;
