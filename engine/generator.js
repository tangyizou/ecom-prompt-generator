// generator.js — 三层表达引擎 + Prompt组装
// 实现说明书 10.6 / 10.8 / 13.1 完整规范（双语结构升级）

// ── 参考图前缀（第五步：参考图注入，仅 subject 组使用）────
const REFERENCE_PREFIX = {
  main:   'Based on the provided garment image,',
  model:  'Based on the provided garment image and model reference images,',
  scene:  'Based on the provided garment image and model reference images,',
  detail: 'Based on the provided garment image,'
}

const REFERENCE_PREFIX_ZH = {
  main:   '基于提供的服装图片，',
  model:  '基于提供的服装和模特参考图，',
  scene:  '基于提供的服装和模特参考图，',
  detail: '基于提供的服装图片，'
}

// ── 第一层 / 第二层：语义前缀映射 ──────────────────────────
//
// ROLE_PREFIX：各语义组的默认前缀（当 TONE_SCALE 无适用时兜底）
const ROLE_PREFIX = {
  subject:    'The main subject is',
  style:      'The image conveys',
  shot:       'Shot using',
  constraint: 'Ensure'
}

// TONE_SCALE：主体组（subject）按权重级别叠加语气强度词
const TONE_SCALE = {
  highest: 'Must be identical to',
  high:    'Accurately representing',
  medium:  'Shot using',
  low:     'Featuring'
}

// ZH_TONE_SCALE：中文语气前缀，用于 subject 组非 highest 级别
const ZH_TONE_SCALE = {
  high:   '精准呈现',
  medium: '呈现',
  low:    '包含'
}

// 根据语义组和权重级别选取正确前缀
function getGroupPrefix(groupName, primaryWeightLevel) {
  if (groupName === 'style')  return ROLE_PREFIX.style
  if (groupName === 'shot')   return ROLE_PREFIX.shot
  return TONE_SCALE[primaryWeightLevel] || ROLE_PREFIX.subject
}

// ── Negative Prompt 常量 ────────────────────────────────────

const NEGATIVE_FIXED = [
  'watermark', 'logo', 'text overlay', 'brand name',
  'blurry', 'out of focus', 'noise', 'grain',
  'deformed hands', 'extra fingers', 'missing fingers',
  'unrealistic proportions', 'distorted body',
  'oversaturated', 'overexposed', 'artificial looking',
  'plastic skin', 'heavy retouching'
]

const NEGATIVE_TYPE_SPECIFIC = {
  main:   ['mannequin', 'model', 'person', 'shadow', 'background objects', 'props'],
  model:  ['changed garment color', 'different clothing', 'wrong outfit', 'missing buttons', 'altered design details'],
  scene:  ['studio background', 'plain white background', 'obvious compositing', 'fake scene'],
  detail: ['full body', 'wide shot', 'blurry details', 'smoothed texture', 'over-processed fabric']
}

// ══════════════════════════════════════════════════════════════
// 第一步：评分
// ══════════════════════════════════════════════════════════════

function getWeightLevel(score) {
  if (score >= 5) return 'highest'
  if (score >= 3) return 'high'
  if (score >= 1.5) return 'medium'
  return 'low'
}

// ══════════════════════════════════════════════════════════════
// 第三步：每个参数取 text（双语语义内容，无前缀）
// ══════════════════════════════════════════════════════════════

/**
 * 对单个参数提取 text:{en,zh}（可被随机替换的纯语义内容）和 synonymPool
 * 不加任何前缀 ——前缀由 buildGroupExpression 统一附加
 *
 * §13.2：所有 pickSynonym 调用均传入 level，启用权重锁机制
 *
 * @returns {text:{en,zh}, synonymPool, fieldId, type, level, opt} | null
 */
function extractParamBody(param, level) {
  // 用户自由输入框
  if (param.type === 'input') {
    const v = param.value?.trim() || ''
    return v ? { text: { en: v, zh: v }, synonymPool: [], fieldId: param.fieldId, type: 'input', level } : null
  }

  // checkbox 多选 → 拼成逗号列表
  if (param.type === 'checkbox') {
    if (!param.value?.length) return null
    const phrases   = param.value.map(v => {
      const opt = param.options?.find(o => o.value === v)
      return opt ? opt.en : v
    })
    const zhPhrases = param.value.map(v => {
      const opt = param.options?.find(o => o.value === v)
      return opt ? opt.label : v
    })
    return {
      text: { en: phrases.join(', '), zh: zhPhrases.join('、') },
      synonymPool: [],
      fieldId: param.fieldId,
      type: 'checkbox',
      level
    }
  }

  // radio 单选
  const opt = param.selectedOption
  if (!opt) return null

  // §13.2：pickSynonym 返回 {en,zh}，highest/lockPhrase 返回固定值，high 用 safe 池，其余用 full 池
  const picked     = pickSynonym(opt, level)
  const bodyEn     = picked.en
  const bodyZh     = picked.zh
  const synonymPool = level === 'high'
    ? (opt.synonyms?.safe || [])
    : (opt.synonyms?.full || [])

  return { text: { en: bodyEn, zh: bodyZh }, synonymPool, fieldId: param.fieldId, type: 'radio', level, opt }
}

// ══════════════════════════════════════════════════════════════
// 第四步：三层表达引擎（组内分层 + 句式组装）
// ══════════════════════════════════════════════════════════════

/** 增强预处理：过滤低分 + 去重 + 按得分降序 + 截断至5个 */
function preprocessGroupItems(items) {
  const seen = new Set()
  return items
    .filter(i => i.score >= 1.5)
    .filter(i => {
      if (seen.has(i.text.en)) return false
      seen.add(i.text.en)
      return true
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
}

/** 分为 Primary / Secondary / Tertiary 三级 */
function splitLevels(items) {
  if (items.length === 0) return { primary: [], secondary: [], tertiary: [] }
  if (items.length === 1) return { primary: [items[0]], secondary: [], tertiary: [] }
  if (items.length === 2) return { primary: [items[0]], secondary: [items[1]], tertiary: [] }
  return { primary: [items[0]], secondary: [items[1]], tertiary: items.slice(2) }
}

/**
 * 主句生成（Primary + Secondary + 语气前缀）
 * 返回 {en, zh} 双语对象
 *
 * §13.1 升级：subject 组 + highest 权重 → 强制约束句式
 *   "The garment must be X" 替代描述式 "It features X"
 *   让 Gemini 把服装细节理解为不可违背的约束，而非可参考的描述
 *
 * @param {Object} primary          - 主级条目
 * @param {Array}  secondary        - 次级条目数组
 * @param {string} prefix           - 语气前缀（已由 getGroupPrefix 生成）
 * @param {string} groupName        - 语义组名称（§13.1 判断用）
 * @param {string} groupWeightLevel - 主级权重级别（§13.1 判断用）
 * @returns {{en: string, zh: string}}
 */
function buildPrimarySentence(primary, secondary, prefix, groupName, groupWeightLevel) {
  // input 类型特殊处理
  if (primary.type === 'input') {
    const en = secondary.length
      ? `Specifically focus on the following details: ${primary.text.en}, with ${secondary[0].text.en}.`
      : `Specifically focus on the following details: ${primary.text.en}.`
    const zh = secondary.length
      ? `特别关注以下细节：${primary.text.zh}，并包含${secondary[0].text.zh}。`
      : `特别关注以下细节：${primary.text.zh}。`
    return { en, zh }
  }

  // §13.1 核心升级：subject + highest → 强制约束句式
  if (groupName === 'subject' && groupWeightLevel === 'highest') {
    const en = secondary.length
      ? `The garment must be ${primary.text.en} with ${secondary[0].text.en}.`
      : `The garment must be ${primary.text.en}.`
    const zh = secondary.length
      ? `该服装必须是${primary.text.zh}，并包含${secondary[0].text.zh}。`
      : `该服装必须是${primary.text.zh}。`
    return { en, zh }
  }

  // 其他组 → 普通语气前缀句式（英文）
  const en = secondary.length
    ? `${prefix} ${primary.text.en} with ${secondary[0].text.en}.`
    : `${prefix} ${primary.text.en}.`

  // 中文：按语义组选择合适句式
  let zh
  if (groupName === 'style') {
    zh = secondary.length
      ? `画面传递${primary.text.zh}，并带有${secondary[0].text.zh}。`
      : `画面传递${primary.text.zh}。`
  } else if (groupName === 'shot') {
    zh = secondary.length
      ? `使用${primary.text.zh}拍摄，并配合${secondary[0].text.zh}。`
      : `使用${primary.text.zh}拍摄。`
  } else {
    // subject 非 highest（high / medium / low）
    const zhPfx = ZH_TONE_SCALE[groupWeightLevel] || '包含'
    zh = secondary.length
      ? `${zhPfx}${primary.text.zh}，并包含${secondary[0].text.zh}。`
      : `${zhPfx}${primary.text.zh}。`
  }

  return { en, zh }
}

/**
 * 补充句（Tertiary）
 * 返回 {en, zh} 双语对象，无内容时返回 null
 */
function buildTertiarySentence(tertiary) {
  if (!tertiary.length) return null
  return {
    en: `Additional details include ${tertiary.map(i => i.text.en).join(', ')}.`,
    zh: `其他细节包括${tertiary.map(i => i.text.zh).join('、')}。`
  }
}

/**
 * 完整组表达构建（三层叠加）
 * 返回 {en, zh} 双语对象，供 generatePrompt 组装 segments
 */
function buildGroupExpression(items, groupName, imageType) {
  const processed = preprocessGroupItems(items)
  if (!processed.length) return null

  const { primary, secondary, tertiary } = splitLevels(processed)
  const primaryWeightLevel = getWeightLevel(primary[0].score)
  const prefix = getGroupPrefix(groupName, primaryWeightLevel)

  // 第五步：参考图注入（subject 组在主句前加参考图指令）
  const refPartEn = groupName === 'subject' ? REFERENCE_PREFIX[imageType]    + ' ' : ''
  const refPartZh = groupName === 'subject' ? REFERENCE_PREFIX_ZH[imageType]       : ''

  // §13.1：传入 groupName 和 primaryWeightLevel
  const mainSentence  = buildPrimarySentence(primary[0], secondary, prefix, groupName, primaryWeightLevel)
  const extraSentence = buildTertiarySentence(tertiary)

  return {
    en: [refPartEn + mainSentence.en, extraSentence?.en].filter(Boolean).join('\n\n'),
    zh: [refPartZh  + mainSentence.zh, extraSentence?.zh].filter(Boolean).join('\n\n')
  }
}

// ══════════════════════════════════════════════════════════════
// 第六步：约束段生成（固定末尾，强制约束句式）
// ══════════════════════════════════════════════════════════════

/**
 * 返回 {en, zh} 双语约束段，均为空串时表示无约束
 */
function generateConstraintSegment(constraintParams) {
  if (!constraintParams?.length) return { en: '', zh: '' }

  const ensures    = [], ensuresZh    = []
  const prohibits  = [], prohibitsZh  = []
  const others     = [], othersZh     = []

  for (const p of constraintParams) {
    if (p.type === 'checkbox' && Array.isArray(p.value) && p.value.length) {
      const phrases   = p.value.map(v => { const o = p.options?.find(x => x.value === v); return o ? o.en    : v })
      const zhPhrases = p.value.map(v => { const o = p.options?.find(x => x.value === v); return o ? o.label : v })
      if (p.fieldId === 'strict_prohibit' || p.fieldId === 'prohibited_changes') {
        prohibits.push(...phrases);   prohibitsZh.push(...zhPhrases)
      } else if (p.fieldId === 'color_accuracy' || p.fieldId === 'sharpness') {
        ensures.push(...phrases);     ensuresZh.push(...zhPhrases)
      } else {
        others.push(...phrases);      othersZh.push(...zhPhrases)
      }
    } else if (p.type === 'radio' && p.selectedOption) {
      const opt  = p.selectedOption
      const text = opt.fullSentence || opt.normalSentence || opt.en || opt.label
      others.push(text)
      othersZh.push(opt.label || text)
    }
  }

  const enParts = [], zhParts = []
  if (ensures.length)   { enParts.push(`Ensure ${ensures.join(', ')}.`);              zhParts.push(`确保${ensuresZh.join('、')}。`) }
  if (others.length)    { enParts.push(others.join(' '));                              zhParts.push(othersZh.join(' ')) }
  if (prohibits.length) { enParts.push(`STRICTLY PROHIBITED: ${prohibits.join(', ')}.`); zhParts.push(`严格禁止：${prohibitsZh.join('、')}。`) }

  return { en: enParts.join(' '), zh: zhParts.join(' ') }
}

// ══════════════════════════════════════════════════════════════
// 第七步：Negative Prompt 生成
// ══════════════════════════════════════════════════════════════

function generateNegativePrompt(imageType, selectedParams) {
  const userProhibits = []
  for (const p of selectedParams) {
    if (p.fieldId === 'strict_prohibit' && Array.isArray(p.value)) {
      p.value.forEach(v => {
        const opt = p.options?.find(o => o.value === v)
        if (opt) userProhibits.push(opt.en)
      })
    }
  }
  return [
    ...NEGATIVE_FIXED,
    ...(NEGATIVE_TYPE_SPECIFIC[imageType] || []),
    ...userProhibits
  ].join(', ')
}

// ══════════════════════════════════════════════════════════════
// 主生成函数（返回 segments 供热点渲染 + 复制）
// ══════════════════════════════════════════════════════════════

/**
 * generatePrompt：返回语义段数组，每段包含热点渲染所需的 parts
 * @returns [{groupName, text:{en,zh}, color, parts}]
 *   parts = [{text:{en,zh}, synonymPool, fieldId, type, level, score}]
 */
function generatePrompt(imageType, selectedParams) {
  // 第一步：评分
  const scored = scoreParams(selectedParams, imageType)
  if (!scored.length) return []

  // 第二步：语义分组
  const grouped = groupBySemantics(scored)

  // 第三步：按图类型排序语义组（约束固定末尾）
  const order    = GROUP_ORDER[imageType]
  const segments = []

  for (const groupName of order) {
    const params = grouped[groupName]
    if (!params?.length) continue

    // 约束组走独立路径
    if (groupName === 'constraint') {
      const textObj = generateConstraintSegment(params)
      if (textObj.en) segments.push({ groupName, text: textObj, color: GROUP_COLORS.constraint, parts: [] })
      continue
    }

    // 第四步：提取每个参数的 text（parts 用于热点渲染）
    const parts = []
    for (const p of params) {
      const level  = getWeightLevel(p.score)
      const result = extractParamBody(p, level)
      if (result) parts.push({ ...result, score: p.score })
    }

    if (!parts.length) continue

    // 三层表达引擎生成段落文本（双语）
    const textObj = buildGroupExpression(parts, groupName, imageType)
    if (textObj) {
      segments.push({ groupName, text: textObj, color: GROUP_COLORS[groupName], parts })
    }
  }

  return segments
}

// ══════════════════════════════════════════════════════════════
// generateFullOutput — 统一输出入口（10.8）
// 返回 { positivePrompt: string, negativePrompt: string, segments }
// ══════════════════════════════════════════════════════════════

function generateFullOutput(imageType, selectedParams) {
  const segments       = generatePrompt(imageType, selectedParams)
  const positivePrompt = segments.map(s => s.text.en).join('\n\n')
  const negativePrompt = selectedParams.length
    ? generateNegativePrompt(imageType, selectedParams)
    : ''
  return { positivePrompt, negativePrompt, segments }
}

// ══════════════════════════════════════════════════════════════
// 热点渲染：buildGroupHotspotsHTML
// 与 buildGroupExpression 结构完全对应，但词段包裹在 <span> 中
// ══════════════════════════════════════════════════════════════

function _esc(str) {
  return String(str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function makeHotspotSpan(item, groupName, lockedFields) {
  const isLocked  = lockedFields?.has(item.fieldId) || false
  const poolJSON  = encodeURIComponent(JSON.stringify(item.synonymPool || []))
  const cls       = `hotspot${isLocked ? ' locked' : ''}`
  return `<span class="${cls}" ` +
    `data-field-id="${item.fieldId}" ` +
    `data-group="${groupName}" ` +
    `data-locked="${isLocked}" ` +
    `data-pool="${poolJSON}" ` +
    `data-body="${_esc(item.text.en)}"` +
    `>${_esc(item.text.en)}</span>`
}

/**
 * 与 buildGroupExpression 完全镜像，但词段用热点 span 包裹
 * 固定文字（前缀、"with"、"Additional details include"）不包裹
 * §13.1：镜像相同的强制约束句式逻辑
 */
function buildGroupHotspotsHTML(parts, groupName, imageType, lockedFields) {
  const processed = preprocessGroupItems(parts)
  if (!processed.length) return ''

  const { primary, secondary, tertiary } = splitLevels(processed)
  const primaryWeightLevel = getWeightLevel(primary[0].score)
  const prefix = getGroupPrefix(groupName, primaryWeightLevel)
  const refPart = groupName === 'subject' ? _esc(REFERENCE_PREFIX[imageType]) + ' ' : ''

  const primarySpan   = makeHotspotSpan(primary[0], groupName, lockedFields)
  const secondaryHTML = secondary.length
    ? ` with ${makeHotspotSpan(secondary[0], groupName, lockedFields)}`
    : ''

  let mainHTML = ''
  if (primary[0].type === 'input') {
    // input 类型
    mainHTML = `${refPart}Specifically focus on the following details: ${primarySpan}${secondaryHTML}.`
  } else if (groupName === 'subject' && primaryWeightLevel === 'highest') {
    // §13.1：subject + highest → 强制约束句式热点渲染
    mainHTML = `${refPart}The garment must be ${primarySpan}${secondaryHTML}.`
  } else {
    // 普通句式
    mainHTML = `${refPart}${_esc(prefix)} ${primarySpan}${secondaryHTML}.`
  }

  // 补充句：Additional details include <span>a</span>, <span>b</span>.
  let extraHTML = ''
  if (tertiary.length) {
    const tertiarySpans = tertiary.map(i => makeHotspotSpan(i, groupName, lockedFields)).join(', ')
    extraHTML = `Additional details include ${tertiarySpans}.`
  }

  return [mainHTML, extraHTML].filter(Boolean).join('\n\n')
}

// ══════════════════════════════════════════════════════════════
// 兼容工具函数
// ══════════════════════════════════════════════════════════════

/**
 * 将 segments 转为双语纯文本对象
 * @returns {{en: string, zh: string}}
 */
function segmentsToPlainText(segments) {
  return {
    en: segments.map(s => s.text.en).join('\n\n'),
    zh: segments.map(s => s.text.zh).join('\n\n')
  }
}

if (typeof module !== 'undefined') {
  module.exports = {
    generatePrompt,
    generateFullOutput,
    generateNegativePrompt,
    buildGroupHotspotsHTML,
    segmentsToPlainText,
    getWeightLevel,
    ROLE_PREFIX,
    TONE_SCALE
  }
}
