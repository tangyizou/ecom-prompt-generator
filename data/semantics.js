// semantics.js — 字段 → 语义组映射
// 语义组: 'subject' | 'style' | 'shot' | 'constraint'

const SEMANTIC_GROUP = {
  // Subject（主体）— 这张图在拍什么
  photo_method:        'subject',
  photo_method_model:  'subject',
  photo_method_scene:  'subject',
  photo_method_detail: 'subject',
  fabric_feel:         'subject',
  silhouette:          'subject',
  garment_length:      'subject',
  garment_notes:       'subject',
  skin_tone:           'subject',
  face_shape:          'subject',
  hair_color:          'subject',
  body_type:           'subject',
  pose_stance:         'subject',
  hand_action:         'subject',
  garment_state:       'subject',
  detail_parts:        'subject',
  detail_notes:        'subject',

  // Style（风格氛围）— 这张图要什么感觉
  photo_style:         'style',
  photo_usage:         'style',
  bg_type:             'style',
  bg_color:            'style',
  scene_type:          'style',
  scene_time:          'style',
  scene_color_tone:    'style',
  scene_narrative:     'style',
  scene_core_elements: 'style',
  scene_source:        'style',

  // Shot（拍摄方式）— 这张图怎么拍
  light_source:        'shot',
  light_source_scene:  'shot',
  light_source_detail: 'shot',
  light_intensity:     'shot',
  light_mood:          'shot',
  framing:             'shot',
  shot_scale:          'shot',
  dof:                 'shot',
  subject_fill:        'shot',
  photo_ratio:         'shot',
  props:               'shot',
  scene_space_feel:    'shot',

  // Constraint（约束）— 这张图不能出什么问题
  head_expression:     'constraint',
  overall_vibe:        'constraint',
  face_direction:      'constraint',
  model_vibe:          'constraint',
  transfer_strictness: 'constraint',
  wearing_state:       'constraint',
  prohibited_changes:  'constraint',
  blend_quality:       'constraint',
  sharpness:           'constraint',
  color_accuracy:      'constraint',
  human_quality:       'constraint',
  overall_quality:     'constraint',
  strict_prohibit:     'constraint'
}

// 各图类型语义组排列顺序
const GROUP_ORDER = {
  main:   ['subject', 'shot', 'style', 'constraint'],
  model:  ['subject', 'shot', 'style', 'constraint'],
  scene:  ['style', 'subject', 'shot', 'constraint'],
  detail: ['subject', 'shot', 'style', 'constraint']
}

// 语义组颜色（用于UI高亮）
const GROUP_COLORS = {
  subject:    '#2563EB',   // 蓝色
  style:      '#16A34A',   // 绿色
  shot:       '#374151',   // 默认深灰
  constraint: '#EA580C'    // 橙色
}

const GROUP_LABELS = {
  subject:    '主体',
  style:      '风格氛围',
  shot:       '拍摄方式',
  constraint: '约束'
}

if (typeof module !== 'undefined') {
  module.exports = { SEMANTIC_GROUP, GROUP_ORDER, GROUP_COLORS, GROUP_LABELS }
}
