// data/steps.js — 步骤化模块配置（§4.13）
// modules 数组中的 id 必须与 data/options.js 中的 MODULES[*].id 完全对应

const STEPS = {
  main: [
    { step: 1, name: '画面风格',   icon: '📸', desc: '选择图片的整体基调',       modules: ['photography'] },
    { step: 2, name: '商品信息',   icon: '👕', desc: '描述服装的类型与特征',     modules: ['garment'] },
    { step: 3, name: '背景与光线', icon: '💡', desc: '设置画面的环境和打光',     modules: ['environment', 'lighting'] },
    { step: 4, name: '构图规格',   icon: '📐', desc: '确定画面的构图和比例',     modules: ['composition'] },
    { step: 5, name: '质量约束',   icon: '🎯', desc: '设定输出的质量标准',       modules: ['tech_spec'] }
  ],
  model: [
    { step: 1, name: '画面风格',   icon: '📸', desc: '选择拍摄风格与用途',       modules: ['photography'] },
    { step: 2, name: '服装信息',   icon: '👕', desc: '描述服装特征与穿搭指导',   modules: ['garment', 'outfit_instruction'] },
    { step: 3, name: '模特形象',   icon: '🧍', desc: '设置模特外形与姿态动作',   modules: ['model_desc', 'posing'] },
    { step: 4, name: '背景与光线', icon: '💡', desc: '设置画面的环境和打光',     modules: ['environment', 'lighting'] },
    { step: 5, name: '构图规格',   icon: '📐', desc: '确定画面的构图和比例',     modules: ['composition'] },
    { step: 6, name: '质量约束',   icon: '🎯', desc: '设定输出的质量标准',       modules: ['tech_spec'] }
  ],
  scene: [
    { step: 1, name: '画面风格',   icon: '📸', desc: '选择拍摄风格与用途',       modules: ['photography'] },
    { step: 2, name: '服装与穿搭', icon: '👕', desc: '描述服装特征与穿搭方式',   modules: ['garment', 'outfit_instruction'] },
    { step: 3, name: '模特动作',   icon: '🧍', desc: '设置模特外形与动作姿态',   modules: ['model_desc', 'posing'] },
    { step: 4, name: '场景设定',   icon: '🏙️', desc: '描述场景类型与氛围基调',   modules: ['scene_desc'] },
    { step: 5, name: '光线构图',   icon: '💡', desc: '设置光线打法与画面构图',   modules: ['lighting', 'composition'] },
    { step: 6, name: '质量约束',   icon: '🎯', desc: '设定输出的质量标准',       modules: ['tech_spec'] }
  ],
  detail: [
    { step: 1, name: '画面风格',   icon: '📸', desc: '选择图片的整体基调',       modules: ['photography'] },
    { step: 2, name: '商品细节',   icon: '🔍', desc: '描述服装面料与细节区域',   modules: ['garment', 'detail_area'] },
    { step: 3, name: '背景与光线', icon: '💡', desc: '设置画面的环境和打光',     modules: ['environment', 'lighting'] },
    { step: 4, name: '构图规格',   icon: '📐', desc: '确定画面的构图和比例',     modules: ['composition'] },
    { step: 5, name: '质量约束',   icon: '🎯', desc: '设定输出的质量标准',       modules: ['tech_spec'] }
  ]
}

if (typeof module !== 'undefined') {
  module.exports = { STEPS }
}
