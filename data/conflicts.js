// conflicts.js — §12 冲突检测规则表

/**
 * CONFLICT_RULES：冲突规则列表
 *
 * 每条规则结构：
 * {
 *   id:       string         — 规则唯一 ID（用于去重）
 *   type:     'hard'         — 互斥冲突，自动移除低优先级项
 *           | 'soft'         — 警告冲突，提示用户注意
 *           | 'semantic'     — 语义偏差，弱提示
 *   fields:   [fieldId, fieldId, ...]  — 涉及字段（≥2）
 *   values:   [[v1, v2, ...], ...]     — 每个字段触发此规则的值列表（AND 逻辑，每个字段满足其中之一即触发）
 *   message:  string         — 显示给用户的冲突描述（中文）
 *   resolve?: { keep: fieldId }  — hard 冲突时保留哪个字段（另一个被移除）
 * }
 *
 * 注：仅包含在同一图类型下字段会同时出现的规则（可实际触发）。
 *   main 特有字段：photo_method, subject_fill, bg_type/bg_color, light_source
 *   model/scene 特有字段：pose_stance, hand_action, head_expression, shot_scale
 *   scene 特有字段：light_source_scene, scene_type/time/color_tone/narrative
 *   detail 特有字段：photo_method_detail, light_source_detail, detail_parts
 */
const CONFLICT_RULES = [

  // ══ HARD 冲突 ══════════════════════════════════════════════════════════

  // ── main 图类型：平铺 + 任何景深效果 ─────────────────────────────────
  // （平铺场景无前后纵深，虚化背景效果无法呈现）
  {
    id: 'hard_flatlat_dof',
    type: 'hard',
    fields: ['photo_method', 'dof'],
    values: [['flat_lay'], ['bg_slight', 'bg_deep', 'layered']],
    message: '平铺拍摄（flat lay）与景深效果不兼容：平铺场景无前后纵深，虚化背景无法呈现',
    resolve: { keep: 'photo_method' }
  },

  // ── main/model/detail：纯色背景 + 自然窗光 ───────────────────────────
  // （无缝纯色背景天然排斥窗光环境感）
  {
    id: 'hard_purebg_windowlight',
    type: 'hard',
    fields: ['bg_type', 'light_source'],
    values: [['pure_color', 'gradient'], ['window_natural']],
    message: '纯色/渐变背景与自然窗光冲突：无缝背景无法呈现真实窗光的环境感，建议改用室内场景背景',
    resolve: { keep: 'bg_type' }
  },

  // ── model/scene：户外实景拍 + 纯色背景 ───────────────────────────────
  // （户外拍摄方式与纯色棚拍背景完全矛盾）
  {
    id: 'hard_outdoor_purebg',
    type: 'hard',
    fields: ['photo_method_model', 'bg_type'],
    values: [['outdoor'], ['pure_color', 'gradient']],
    message: '户外实景拍摄与纯色棚拍背景冲突：户外拍摄方式下无法使用无缝背景纸',
    resolve: { keep: 'photo_method_model' }
  },

  // ══ SOFT 冲突 ══════════════════════════════════════════════════════════

  // ── 全类型：暗黑/editorial 风格 + 轻微过曝 ───────────────────────────
  {
    id: 'soft_dark_overexposed',
    type: 'soft',
    fields: ['photo_style', 'light_mood'],
    values: [['dark_chic', 'editorial'], ['slightly_over']],
    message: '暗黑/editorial 风格与过曝光感存在视觉矛盾，建议改用准确曝光或轻微欠曝'
  },

  // ── scene 图类型：度假/清新风 + 暗色调 ──────────────────────────────
  {
    id: 'soft_vacation_moody',
    type: 'soft',
    fields: ['photo_style', 'scene_color_tone'],
    values: [['vacation', 'korean', 'french'], ['dark_moody']],
    message: '度假/清新风格与深暗色调存在视觉矛盾，建议将场景色调调整为暖米色或亮色系'
  },

  // ── main/model/detail：纯白背景色 + 窗光 ───────────────────────────
  {
    id: 'soft_purebg_windowlight',
    type: 'soft',
    fields: ['bg_color', 'light_source'],
    values: [['pure_white', 'light_grey'], ['window_natural']],
    message: '纯色无缝背景与窗光自然光效搭配可能显得不自然，建议搭配真实室内场景背景'
  },

  // ── main/model/detail：极简风 + 多种道具 ────────────────────────────
  {
    id: 'soft_minimal_props',
    type: 'soft',
    fields: ['photo_style', 'props'],
    values: [['minimal'], ['flowers', 'wooden_objects', 'stone', 'coffee_cup', 'book', 'scene_fixed']],
    message: '极简风格与复杂道具搭配存在风格矛盾，建议选择无道具或仅保留单一极简道具'
  },

  // ══ SEMANTIC 冲突 ══════════════════════════════════════════════════════

  // ── scene 图类型：极简风 + 强叙事场景 ──────────────────────────────
  {
    id: 'semantic_minimal_story',
    type: 'semantic',
    fields: ['photo_style', 'scene_narrative'],
    values: [['minimal'], ['urban_confidence', 'free_vacation', 'story_evocative']],
    message: '极简视觉风格与叙事性场景调性不一致：极简美学偏向静态呈现而非故事叙述'
  },

  // ── 全类型：标准商拍风格 + 高对比强光 ──────────────────────────────
  {
    id: 'semantic_commercial_moodlight',
    type: 'semantic',
    fields: ['photo_style', 'light_intensity'],
    values: [['standard'], ['high_contrast']],
    message: '标准商业棚拍风格与高对比强光调性偏差：商拍通常使用柔和均匀光线'
  },

  // ── scene 图类型：黄金时段光 + 暗色调 ──────────────────────────────
  {
    id: 'semantic_goldenhour_dark',
    type: 'semantic',
    fields: ['light_source_scene', 'scene_color_tone'],
    values: [['golden_hour'], ['dark_moody']],
    message: '黄金时段暖光与深暗色调存在语义偏差：黄金时段以温暖金色为主，不适合深暗色调处理'
  }

]

/**
 * PARAM_TAGS：字段值的语义标签（用于 tag-based 冲突扩展）
 */
const PARAM_TAGS = {
  photo_method: {
    flat_lay:  ['no_model', 'top_down', 'no_depth'],
    hanging:   ['no_model', 'upright'],
    mannequin: ['no_model', 'upright']
  },
  photo_style: {
    dark_chic:  ['dark', 'moody', 'editorial'],
    editorial:  ['editorial', 'fashion'],
    minimal:    ['bright', 'minimal', 'studio'],
    vacation:   ['bright', 'casual', 'outdoor'],
    standard:   ['commercial', 'studio', 'neutral']
  },
  bg_type: {
    pure_color:   ['studio', 'no_scene', 'seamless'],
    gradient:     ['studio', 'no_scene', 'seamless'],
    texture:      ['indoor', 'has_texture'],
    real_outdoor: ['outdoor', 'has_scene'],
    real_indoor:  ['indoor', 'has_scene'],
    blurred_scene:['has_scene'],
    minimal_arch: ['indoor', 'minimal']
  },
  dof: {
    bg_slight: ['bokeh', 'depth', 'focus_subject'],
    bg_deep:   ['bokeh', 'depth', 'focus_subject', 'extreme_blur'],
    all_sharp: ['no_bokeh', 'all_sharp'],
    layered:   ['depth', 'cinematic']
  }
}

if (typeof module !== 'undefined') {
  module.exports = { CONFLICT_RULES, PARAM_TAGS }
}
