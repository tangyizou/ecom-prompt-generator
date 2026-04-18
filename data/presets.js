// data/presets.js — 一键预设数据（§16）
// 参数键名与 data/options.js 中的 field.id 完全对应

const CUSTOM_PRESETS_KEY = 'custom_presets_v1'
const CUSTOM_PRESETS_MAX = 10

// ── 四套官方预设 ─────────────────────────────────────────────────

const OFFICIAL_PRESETS = [
  {
    id:          'minimal_white',
    name:        '极简白',
    icon:        '⬜',
    description: '电商标准款，适合所有平台，转化率最稳定',
    badge:       '🏆 最通用',
    isCustom:    false,
    params: {
      main: {
        photo_style:    'standard',
        bg_type:        'pure_color',
        bg_color:       'pure_white',
        light_source:   'front_flat',
        light_intensity:'soft_diffused',
        light_mood:     'accurate',
        photo_ratio:    '1:1',
        framing:        'center_sym',
        dof:            'all_sharp'
      },
      model: {
        photo_style:    'standard',
        bg_type:        'pure_color',
        bg_color:       'light_grey',
        light_source:   'front_flat',
        light_intensity:'soft_diffused',
        light_mood:     'accurate',
        pose_stance:    'natural_front',
        overall_vibe:   'model_pose',
        photo_ratio:    '3:4'
      },
      scene: {
        photo_style:         'minimal',
        scene_type:          'minimal_space',
        light_source_scene:  'mixed_light',
        light_mood:          'accurate',
        scene_color_tone:    'cool_white',
        photo_ratio:         '3:4'
      },
      detail: {
        bg_type:             'pure_color',
        bg_color:            'pure_white',
        light_source:        'top_light',
        dof:                 'all_sharp',
        photo_ratio:         '1:1'
      }
    }
  },

  {
    id:          'moody_morandi',
    name:        '莫兰迪',
    icon:        '🌿',
    description: '小红书爆款，治愈系，适合女装棉麻设计师品牌',
    badge:       '📱 小红书首选',
    isCustom:    false,
    params: {
      main: {
        photo_style:    'minimal',
        bg_type:        'pure_color',
        bg_color:       'off_white',
        light_source:   'window_natural',
        light_intensity:'soft_diffused',
        light_mood:     'slightly_over',
        photo_ratio:    '3:4'
      },
      model: {
        photo_style:    'minimal',
        bg_type:        'pure_color',
        bg_color:       'off_white',
        light_source:   'window_natural',
        light_intensity:'soft_diffused',
        light_mood:     'slightly_over',
        pose_stance:    'natural_3q',
        overall_vibe:   'natural_effortless',
        head_expression:'slight_down',
        photo_ratio:    '3:4'
      },
      scene: {
        photo_style:         'minimal',
        scene_type:          'cafe',
        scene_time:          'afternoon',
        light_source_scene:  'mixed_light',
        light_mood:          'slightly_over',
        scene_color_tone:    'morandi',
        scene_narrative:     'healing_calm',
        photo_ratio:         '3:4'
      },
      detail: {
        bg_type:             'pure_color',
        bg_color:            'off_white',
        light_source_detail: 'micro_side',
        light_mood:          'slightly_over',
        photo_ratio:         '1:1'
      }
    }
  },

  {
    id:          'street_editorial',
    name:        '高街大片',
    icon:        '🏙️',
    description: '潮流爆款，高对比强光影，社交媒体传播力强',
    badge:       '🔥 潮流首选',
    isCustom:    false,
    params: {
      main: {
        photo_style:    'streetwear',
        bg_type:        'pure_color',
        bg_color:       'dark_bg',
        light_source:   'side_45',
        light_intensity:'high_contrast',
        light_mood:     'accurate',
        photo_ratio:    '1:1'
      },
      model: {
        photo_style:    'streetwear',
        bg_type:        'real_outdoor',
        light_source:   'side_45',
        light_intensity:'high_contrast',
        light_mood:     'accurate',
        pose_stance:    'walking',
        overall_vibe:   'confident',
        head_expression:'neutral',
        dof:            'bg_slight',
        photo_ratio:    '3:4'
      },
      scene: {
        photo_style:         'streetwear',
        scene_type:          'urban_street',
        light_source_scene:  'harsh_direct',
        light_intensity:     'high_contrast',
        light_mood:          'accurate',
        scene_narrative:     'urban_confidence',
        photo_ratio:         '3:4'
      },
      detail: {
        bg_type:             'pure_color',
        bg_color:            'dark_bg',
        light_source_detail: 'focused_spot',
        light_intensity:     'high_contrast',
        light_mood:          'accurate',
        photo_ratio:         '1:1'
      }
    }
  },

  {
    id:          'luxury_refined',
    name:        '轻奢质感',
    icon:        '💎',
    description: '高端品牌款，克制优雅，高客单价首选',
    badge:       '✨ 高端定位',
    isCustom:    false,
    params: {
      main: {
        photo_style:    'light_luxury',
        bg_type:        'pure_color',
        bg_color:       'warm_taupe',
        light_source:   'side_45',
        light_intensity:'medium',
        light_mood:     'slightly_under',
        framing:        'rule_of_3',
        photo_ratio:    '3:4'
      },
      model: {
        photo_style:    'light_luxury',
        bg_type:        'minimal_arch',
        light_source:   'side_45',
        light_intensity:'medium',
        light_mood:     'slightly_under',
        overall_vibe:   'elegant',
        head_expression:'neutral',
        dof:            'bg_slight',
        photo_ratio:    '2:3'
      },
      scene: {
        photo_style:         'light_luxury',
        scene_type:          'minimal_space',
        light_source_scene:  'mixed_light',
        light_mood:          'slightly_under',
        scene_color_tone:    'morandi',
        scene_narrative:     'luxury_distance',
        photo_ratio:         '2:3'
      },
      detail: {
        bg_type:             'pure_color',
        bg_color:            'warm_taupe',
        light_source_detail: 'micro_side',
        light_intensity:     'medium',
        light_mood:          'slightly_under',
        photo_ratio:         '1:1'
      }
    }
  }
]

// ── 自定义预设 Storage ───────────────────────────────────────────

function loadCustomPresets() {
  try { return JSON.parse(localStorage.getItem(CUSTOM_PRESETS_KEY) || '[]') }
  catch (e) { return [] }
}

function _persistCustomPresets(list) {
  localStorage.setItem(CUSTOM_PRESETS_KEY, JSON.stringify(list))
}

function saveCustomPreset(name, imageType, fieldValues) {
  const list = loadCustomPresets()
  if (list.length >= CUSTOM_PRESETS_MAX) return false  // 超限
  const preset = {
    id:        `custom_${Date.now()}`,
    name,
    icon:      '⭐',
    isCustom:  true,
    createdAt: new Date().toLocaleString('zh-CN'),
    params:    { [imageType]: JSON.parse(JSON.stringify(fieldValues)) }
  }
  list.push(preset)
  _persistCustomPresets(list)
  return preset
}

function deleteCustomPreset(id) {
  _persistCustomPresets(loadCustomPresets().filter(p => p.id !== id))
}

function getAllPresets() {
  return [...OFFICIAL_PRESETS, ...loadCustomPresets()]
}

if (typeof module !== 'undefined') {
  module.exports = { OFFICIAL_PRESETS, loadCustomPresets, saveCustomPreset, deleteCustomPreset, getAllPresets }
}
