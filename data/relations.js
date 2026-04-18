// relations.js — 参数关联推荐表
// 当用户选择某字段值时，推荐同时选择的其他字段值

/**
 * 结构：{ [fieldId]: { [value]: [ { field, value, label, reason } ] } }
 *
 * 注意：
 * - field/value 均已验证与 options.js 一致
 * - 仅当 suggestion.field 在当前图类型下可见时 UI 才会展示
 * - 建议数量控制在 2-3 条，避免干扰用户
 */
const RELATIONS = {

  // ── 拍摄方式（main 类型）─────────────────────────────────────────────
  photo_method: {
    flat_lay: [
      { field: 'dof',          value: 'all_sharp',    label: '全景清晰',   reason: '平铺拍摄需要前后全部清晰，不适合虚化' },
      { field: 'light_source', value: 'top_light',    label: '顶光',       reason: '顶部均匀光源最适合平铺展示布局' },
      { field: 'framing',      value: 'center_sym',   label: '居中对称',   reason: '平铺图通常使用居中对称构图' }
    ],
    hanging: [
      { field: 'bg_type',      value: 'pure_color',   label: '纯色背景',   reason: '悬挂展示最适合干净纯色背景突出版型' },
      { field: 'dof',          value: 'all_sharp',    label: '全景清晰',   reason: '悬挂展示需要全部清晰以体现版型细节' }
    ],
    mannequin: [
      { field: 'bg_type',      value: 'pure_color',   label: '纯色背景',   reason: '人台拍摄配纯色背景最为整洁专业' },
      { field: 'light_source', value: 'front_flat',   label: '正面平光',   reason: '人台图需要均匀平光保证色彩准确还原' }
    ]
  },

  // ── 拍摄方式（model 类型）────────────────────────────────────────────
  photo_method_model: {
    studio_stand: [
      { field: 'bg_type',      value: 'pure_color',   label: '纯色背景',   reason: '棚拍站姿适合纯色干净背景' },
      { field: 'light_source', value: 'side_45',      label: '45°斜侧光', reason: '45度斜光最适合表现廓形立体感' }
    ],
    studio_active: [
      { field: 'dof',          value: 'bg_slight',    label: '背景轻微虚化', reason: '动态造型搭配轻微虚化增强主体突出感' },
      { field: 'framing',      value: 'asymmetric',   label: '不对称构图', reason: '动态造型适合不对称构图增加活力' }
    ],
    outdoor: [
      { field: 'dof',          value: 'bg_slight',    label: '背景轻微虚化', reason: '户外实景常用轻微虚化使人物突出' },
      { field: 'light_source', value: 'window_natural', label: '自然光',   reason: '户外拍摄使用自然环境光' }
    ],
    indoor_scene: [
      { field: 'light_source', value: 'window_natural', label: '自然窗光', reason: '室内场景最适合窗光营造真实氛围感' },
      { field: 'dof',          value: 'bg_slight',    label: '背景轻微虚化', reason: '室内场景图配轻微虚化保持真实感' }
    ]
  },

  // ── 画面风格基调（所有类型）──────────────────────────────────────────
  photo_style: {
    minimal: [
      { field: 'bg_type',        value: 'pure_color',   label: '纯色背景',   reason: '极简风格需要干净背景突出服装本身' },
      { field: 'light_intensity', value: 'soft_diffused', label: '柔和漫射光', reason: '极简拍摄使用均匀柔光避免杂乱阴影' },
      { field: 'framing',        value: 'negative',     label: '留白构图',   reason: '极简风格搭配大留白构图提升呼吸感' }
    ],
    editorial: [
      { field: 'framing',        value: 'asymmetric',   label: '不对称构图', reason: 'Editorial 风格偏爱不对称构图增加张力' },
      { field: 'dof',            value: 'bg_deep',      label: '浅景深虚化', reason: '杂志风常用浅景深虚化背景突出主体' },
      { field: 'light_intensity', value: 'high_contrast', label: '强对比光', reason: '戏剧性对比光为 editorial 增添视觉冲击' }
    ],
    dark_chic: [
      { field: 'light_mood',     value: 'slightly_under', label: '轻微欠曝', reason: '暗黑风格搭配轻微欠曝增强沉郁质感' },
      { field: 'bg_color',       value: 'dark_bg',       label: '深色背景',  reason: '暗系风格配深色背景保持整体调性一致' }
    ],
    korean: [
      { field: 'light_mood',     value: 'slightly_over', label: '轻微过曝',  reason: '韩系清淡风用轻微过曝营造空气感' },
      { field: 'light_intensity', value: 'soft_diffused', label: '柔和漫射光', reason: '韩系风格需要均匀柔光营造自然通透感' }
    ],
    light_luxury: [
      { field: 'light_source',   value: 'side_45',      label: '45°斜侧光', reason: '轻奢风用斜侧光展现面料质感与层次' },
      { field: 'bg_color',       value: 'warm_taupe',   label: '莫兰迪色调', reason: '轻奢风常搭配莫兰迪色调背景提升品质感' }
    ],
    french: [
      { field: 'light_intensity', value: 'soft_diffused', label: '柔和漫射光', reason: '法式浪漫风用柔和自然光营造慵懒氛围' },
      { field: 'dof',            value: 'bg_slight',    label: '背景轻微虚化', reason: '法式风格常用轻微虚化增添朦胧诗意感' }
    ],
    streetwear: [
      { field: 'framing',        value: 'rule_of_3',    label: '黄金分割构图', reason: '街头风格用黄金构图增强视觉张力' },
      { field: 'light_intensity', value: 'high_contrast', label: '强对比光', reason: '街头潮流风格适合高对比度光线增强个性' }
    ],
    vacation: [
      { field: 'light_mood',     value: 'slightly_over', label: '轻微过曝',  reason: '度假风格用轻微过曝营造阳光明亮感' },
      { field: 'dof',            value: 'bg_slight',    label: '背景轻微虚化', reason: '度假场景常用轻微虚化保持主体突出' }
    ],
    new_chinese: [
      { field: 'light_source',   value: 'side_45',      label: '45°斜侧光', reason: '新中式用斜侧光塑造东方韵味的光影层次' },
      { field: 'framing',        value: 'negative',     label: '留白构图',   reason: '新中式东方美学强调留白的意境' }
    ]
  },

  // ── 场景类型（scene 类型）────────────────────────────────────────────
  scene_type: {
    cafe: [
      { field: 'scene_time',       value: 'afternoon',    label: '午后',       reason: '咖啡馆场景最常见于慵懒午后时光' },
      { field: 'scene_color_tone', value: 'warm_rice',    label: '暖米色调',   reason: '咖啡馆氛围与暖米色调高度契合' }
    ],
    library: [
      { field: 'scene_time',       value: 'morning',      label: '清晨',       reason: '书房/图书馆在清晨安静的光线下最有气质' },
      { field: 'scene_color_tone', value: 'morandi',      label: '莫兰迪色调', reason: '书香氛围与低饱和莫兰迪色系最为相称' }
    ],
    home_indoor: [
      { field: 'scene_time',       value: 'morning',      label: '清晨',       reason: '家居室内晨光场景最具生活温馨感' },
      { field: 'scene_color_tone', value: 'warm_rice',    label: '暖米色调',   reason: '家居氛围与暖米色调搭配最自然温馨' },
      { field: 'light_source_scene', value: 'mixed_light', label: '混合光',    reason: '家居室内通常是自然光与室内灯混合光' }
    ],
    urban_street: [
      { field: 'scene_narrative',  value: 'urban_confidence', label: '都市自信感', reason: '城市街头场景最适合表达清晰自信的都市态度' },
      { field: 'scene_color_tone', value: 'cool_white',   label: '冷白色调',   reason: '城市街头场景与冷色调相得益彰' }
    ],
    outdoor_nature: [
      { field: 'light_source_scene', value: 'golden_hour', label: '黄金时段光', reason: '户外自然场景在黄金时段光线下最为动人' },
      { field: 'scene_color_tone', value: 'nature_green',  label: '自然绿植调', reason: '户外自然场景搭配绿植色调最为和谐' }
    ],
    beach: [
      { field: 'light_source_scene', value: 'golden_hour', label: '黄金时段光', reason: '海边场景在黄金时段阳光下最具度假感' },
      { field: 'scene_color_tone', value: 'bright_high',   label: '明亮高调',   reason: '海边度假场景需要明亮高调的色彩基调' },
      { field: 'scene_narrative',  value: 'free_vacation', label: '自由度假感', reason: '海边场景天然契合自由轻松的度假叙事' }
    ],
    european: [
      { field: 'scene_time',       value: 'afternoon',    label: '午后',       reason: '欧式建筑在午后斜阳下最显优雅气质' },
      { field: 'scene_narrative',  value: 'story_evocative', label: '耐人寻味', reason: '欧式空间最适合表达引人联想的叙事感' }
    ],
    new_chinese: [
      { field: 'scene_color_tone', value: 'morandi',      label: '莫兰迪色调', reason: '新中式空间与低饱和东方色调最为契合' },
      { field: 'scene_narrative',  value: 'healing_calm', label: '治愈开阔感', reason: '新中式空间给人治愈与宁静的东方意境' }
    ],
    minimal_space: [
      { field: 'scene_color_tone', value: 'cool_white',   label: '冷白色调',   reason: '极简建筑空间与冷白色调最具现代感' },
      { field: 'scene_narrative',  value: 'luxury_distance', label: '高级克制感', reason: '极简空间天然传递克制距离的高级美学' }
    ]
  },

  // ── 场景时间段（scene 类型）──────────────────────────────────────────
  scene_time: {
    morning: [
      { field: 'scene_color_tone',   value: 'cool_white',  label: '冷白色调',   reason: '清晨光线清透，冷白色调最能还原晨间质感' }
    ],
    golden_hour: [
      { field: 'scene_color_tone',   value: 'warm_rice',   label: '暖米色调',   reason: '黄金时段光线与暖米色调相辅相成' },
      { field: 'scene_narrative',    value: 'dreamy_life', label: '浪漫飘逸感', reason: '黄金时段最适合表达浪漫飘逸的生活态度' }
    ],
    night_indoor: [
      { field: 'scene_color_tone',   value: 'warm_rice',   label: '暖米色调',   reason: '夜间室内灯光营造暖调温馨氛围' },
      { field: 'scene_narrative',    value: 'healing_calm', label: '治愈感',    reason: '夜间室内安静的治愈感最易引发共鸣' }
    ],
    rainy_day: [
      { field: 'scene_color_tone',   value: 'morandi',     label: '莫兰迪色调', reason: '阴雨天光线柔散，低饱和莫兰迪色最匹配' },
      { field: 'scene_narrative',    value: 'story_evocative', label: '耐人寻味', reason: '阴雨天氛围天然带有耐人寻味的故事感' }
    ]
  },

  // ── 背景类型（main/model/detail 类型）───────────────────────────────
  bg_type: {
    pure_color: [
      { field: 'light_source',   value: 'front_flat',    label: '正面平光',   reason: '纯色背景最适合正面平光保证色彩准确还原' },
      { field: 'dof',            value: 'all_sharp',     label: '全景清晰',   reason: '纯色棚拍通常全景清晰，无需景深效果' }
    ],
    real_indoor: [
      { field: 'light_source',   value: 'window_natural', label: '自然窗光',  reason: '真实室内场景使用窗光最为自然真实' },
      { field: 'dof',            value: 'bg_slight',     label: '背景轻微虚化', reason: '真实室内背景用轻微虚化突出主体避免杂乱' }
    ],
    real_outdoor: [
      { field: 'light_source',   value: 'side_45',       label: '45°斜侧光', reason: '户外自然场景通常带有方向性侧光' },
      { field: 'dof',            value: 'bg_slight',     label: '背景轻微虚化', reason: '户外真实背景用轻微虚化聚焦服装主体' }
    ],
    blurred_scene: [
      { field: 'dof',            value: 'bg_deep',       label: '浅景深虚化', reason: '虚化场景背景配合浅景深效果更为自然' }
    ],
    minimal_arch: [
      { field: 'light_source',   value: 'side_45',       label: '45°斜侧光', reason: '极简建筑空间用侧光塑造空间立体感' },
      { field: 'framing',        value: 'leading_line',  label: '引导线构图', reason: '极简建筑天然形成引导线，应充分利用' }
    ]
  },

  // ── 场景氛围情绪（scene 类型）────────────────────────────────────────
  scene_narrative: {
    luxury_distance: [
      { field: 'scene_color_tone', value: 'morandi',     label: '莫兰迪色调', reason: '高级克制感与低饱和莫兰迪色系最为匹配' },
      { field: 'scene_time',       value: 'afternoon',   label: '午后',       reason: '午后的静谧光线最能传递克制距离的高级感' }
    ],
    dreamy_life: [
      { field: 'scene_color_tone', value: 'warm_rice',   label: '暖米色调',   reason: '浪漫飘逸感与暖色调搭配最显温柔梦幻' },
      { field: 'scene_time',       value: 'golden_hour', label: '黄金时段',   reason: '黄金时段暖光最能烘托浪漫飘逸的生活态度' }
    ],
    healing_calm: [
      { field: 'scene_color_tone', value: 'morandi',     label: '莫兰迪色调', reason: '治愈感与低饱和莫兰迪色系的安静质感相得益彰' }
    ]
  }

}

if (typeof module !== 'undefined') {
  module.exports = { RELATIONS }
}
