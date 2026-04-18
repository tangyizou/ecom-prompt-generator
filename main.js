// main.js — 主逻辑

// ═══════════════════════════════════════════
// 状态
// ═══════════════════════════════════════════
let state = {
  imageType:       'model',
  fieldValues:     {},
  segments:        [],
  negativePrompt:  '',
  showChinese:     false,
  apiKey:          '',
  dynamicLoading:  false,
  activePresetId:  null,   // §16 当前激活预设 ID（切换图类型时自动重新应用）
  // 热点交互
  lockedFields:         new Set(),   // 已锁定的 fieldId
  lockedTexts:          {},          // fieldId → 锁定时的文字（re-render 后恢复）
  activeHotspot:        null,        // 当前聚焦的热点 span 元素
  hotspotZhOverrides:   {},          // fieldId → 用户手动替换后的中文覆盖文本
  // §4.7 负向词勾选状态
  negTypeChecked:       {},          // 图类型专属词 value → bool（默认 true）
  negUserChecked:       {}           // 用户可选词 value → bool（默认 false）
}

// radio 点击前的值，用于实现反选
const _radioPreClick = {}

// 撤销历史（静态随机/动态变体操作前快照，最多5条）
const _promptHistory = []

// ═══════════════════════════════════════════
// 初始化
// ═══════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  state.apiKey     = localStorage.getItem('gemini_api_key') || ''
  renderTypeSelector()
  renderPresets()
  renderModules()
  // §4.1.1 Cold Start：自动应用极简白预设，避免首屏空白
  _coldStart()
  setupEventListeners()
  setupHotspotMenu()
  updateUndoBtn()
  HistoryDrawer.init()
  HistoryCompare.init()
})

// ═══════════════════════════════════════════
// 图类型选择
// ═══════════════════════════════════════════
function renderTypeSelector() {
  const container = document.getElementById('type-selector')
  container.innerHTML = IMAGE_TYPES.map(t => `
    <button class="type-btn ${state.imageType === t.id ? 'active' : ''}" data-type="${t.id}">
      ${t.label}
    </button>
  `).join('')
}

// ═══════════════════════════════════════════
// 左侧模块渲染（§4.13 步骤化）
// ═══════════════════════════════════════════

function _getCurrentSteps() {
  return (typeof STEPS !== 'undefined' && STEPS[state.imageType]) || []
}

function _isStepComplete(step) {
  for (const modId of step.modules) {
    const mod = MODULES.find(m => m.id === modId)
    if (!mod || !mod.appliesTo.includes(state.imageType)) continue
    for (const field of mod.fields) {
      if (field.appliesTo && !field.appliesTo.includes(state.imageType)) continue
      if (field.type !== 'radio') continue
      if (!state.fieldValues[field.id]) return false
    }
  }
  return true
}

function _getStepFilledCount(step) {
  let count = 0
  for (const modId of step.modules) {
    const mod = MODULES.find(m => m.id === modId)
    if (!mod) continue
    count += getModuleFilledCount(mod)
  }
  return count
}

function _renderStepFields(step) {
  const parts = []
  const visibleMods = step.modules.filter(id => {
    const mod = MODULES.find(m => m.id === id)
    return mod && mod.appliesTo.includes(state.imageType)
  })
  for (const modId of visibleMods) {
    const mod = MODULES.find(m => m.id === modId)
    if (visibleMods.length > 1) {
      parts.push(`<div class="step-module-divider">${mod.name}</div>`)
    }
    parts.push(renderModuleFields(mod))
  }
  return parts.join('')
}

function _getStepItem(moduleId) {
  return Array.from(document.querySelectorAll('.accordion-item[data-modules]')).find(el =>
    el.dataset.modules.split(',').includes(moduleId)
  ) || null
}

function _updateProgressBar() {
  const steps          = _getCurrentSteps()
  const completedCount = steps.filter(s => _isStepComplete(s)).length
  const fill           = document.querySelector('.step-progress-fill')
  const label          = document.querySelector('.step-progress-label')
  if (fill)  fill.style.width = completedCount > 0 ? `${(completedCount / steps.length * 100).toFixed(0)}%` : '0%'
  if (label) label.textContent = `${completedCount}/${steps.length} 已完成`
}

function renderModules(preserveOpenModuleId) {
  const container = document.getElementById('modules-panel')
  const steps     = _getCurrentSteps()
  if (!steps.length) { container.innerHTML = ''; return }

  // Decide which step to open: step containing preserveOpenModuleId, else step 0
  let openStepIdx = 0
  if (preserveOpenModuleId) {
    const idx = steps.findIndex(s => s.modules.includes(preserveOpenModuleId))
    if (idx >= 0) openStepIdx = idx
  }

  const completedCount = steps.filter(s => _isStepComplete(s)).length

  container.innerHTML =
    `<div class="step-progress-bar">
       <div class="step-progress-track">
         <div class="step-progress-fill" style="width:${(completedCount / steps.length * 100).toFixed(0)}%"></div>
       </div>
       <span class="step-progress-label">${completedCount}/${steps.length} 已完成</span>
     </div>` +
    steps.map((s, si) => {
      const isOpen     = si === openStepIdx
      const isComplete = _isStepComplete(s)
      const count      = _getStepFilledCount(s)
      const stateClass = isComplete ? 'step--complete' : (isOpen ? 'step--active' : 'step--empty')
      const numHtml    = isComplete
        ? `<span class="step-num-circle step-num--complete">✓</span>`
        : `<span class="step-num-circle ${isOpen ? 'step-num--active' : ''}">${s.step}</span>`
      return `
      <div class="accordion-item step-item ${stateClass} ${isOpen ? 'open' : ''}"
           data-step="${si}" data-modules="${s.modules.join(',')}">
        <div class="accordion-header-row">
          <button class="accordion-header" data-step="${si}">
            ${numHtml}
            <span class="step-icon-text">${s.icon}</span>
            <span class="step-info">
              <span class="step-name">${s.name}</span>
              <span class="step-desc">${s.desc}</span>
            </span>
            <span class="accordion-meta">
              <span class="accordion-badge" ${count === 0 ? 'style="display:none"' : ''}>${count}</span>
              <span class="accordion-icon">${isOpen ? '▾' : '▸'}</span>
            </span>
          </button>
          <button class="module-clear-btn" data-step="${si}" title="清空此步骤"
                  style="${count === 0 ? 'opacity:0;pointer-events:none' : ''}">×</button>
        </div>
        <div class="accordion-body">
          ${_renderStepFields(s)}
        </div>
      </div>`
    }).join('')
}

function renderModuleFields(mod) {
  return mod.fields
    .filter(f => !f.appliesTo || f.appliesTo.includes(state.imageType))
    .map(f => renderField(f))
    .join('')
}

function renderField(field) {
  const val = state.fieldValues[field.id]

  if (field.type === 'radio') {
    return `
      <div class="field-group" data-field="${field.id}">
        <div class="field-label">${field.name}</div>
        <div class="radio-group">
          ${field.options.map(opt => {
            const hint = (typeof OPTION_HINTS !== 'undefined' && OPTION_HINTS[field.id]?.[opt.value]) || ''
            const titleAttr = hint ? ` title="${hint.replace(/"/g, '&quot;')}"` : ''
            return `
            <label class="radio-tag ${val === opt.value ? 'selected' : ''}"${titleAttr}>
              <input type="radio" name="${field.id}" value="${opt.value}"
                     ${val === opt.value ? 'checked' : ''}>
              ${opt.label}
            </label>`
          }).join('')}
        </div>
      </div>`
  }

  if (field.type === 'checkbox') {
    const checked = Array.isArray(val) ? val : []
    return `
      <div class="field-group" data-field="${field.id}">
        <div class="field-label">${field.name}</div>
        <div class="checkbox-group">
          ${field.options.map(opt => {
            const hint = (typeof OPTION_HINTS !== 'undefined' && OPTION_HINTS[field.id]?.[opt.value]) || ''
            const titleAttr = hint ? ` title="${hint.replace(/"/g, '&quot;')}"` : ''
            return `
            <label class="checkbox-tag ${checked.includes(opt.value) ? 'selected' : ''}"${titleAttr}>
              <input type="checkbox" name="${field.id}" value="${opt.value}"
                     ${checked.includes(opt.value) ? 'checked' : ''}>
              ${opt.label}
            </label>`
          }).join('')}
        </div>
      </div>`
  }

  if (field.type === 'input') {
    return `
      <div class="field-group" data-field="${field.id}">
        <div class="field-label">${field.name}</div>
        <textarea class="field-input" name="${field.id}"
                  placeholder="${field.placeholder || ''}"
                  rows="2">${val || ''}</textarea>
      </div>`
  }

  return ''
}

// ═══════════════════════════════════════════
// 模块已填数量 / 角标更新
// ═══════════════════════════════════════════
function getModuleFilledCount(mod) {
  let count = 0
  for (const field of mod.fields) {
    if (field.appliesTo && !field.appliesTo.includes(state.imageType)) continue
    const val = state.fieldValues[field.id]
    if (val && val !== '' && (!Array.isArray(val) || val.length > 0)) count++
  }
  return count
}

function updateAccordionBadges() {
  const steps = _getCurrentSteps()
  document.querySelectorAll('.accordion-item[data-step]').forEach(item => {
    const si        = parseInt(item.dataset.step)
    const step      = steps[si]
    if (!step) return
    const count      = _getStepFilledCount(step)
    const isComplete = _isStepComplete(step)
    const isOpen     = item.classList.contains('open')
    const badge      = item.querySelector('.accordion-badge')
    const clearBtn   = item.querySelector('.module-clear-btn')
    const numCircle  = item.querySelector('.step-num-circle')
    if (badge)    { badge.textContent = count; badge.style.display = count > 0 ? '' : 'none' }
    if (clearBtn) { clearBtn.style.opacity = count > 0 ? '' : '0'; clearBtn.style.pointerEvents = count > 0 ? '' : 'none' }
    if (numCircle) {
      numCircle.textContent = isComplete ? '✓' : step.step
      numCircle.className   = `step-num-circle ${isComplete ? 'step-num--complete' : (isOpen ? 'step-num--active' : '')}`
    }
    item.classList.toggle('step--complete', isComplete)
    item.classList.toggle('step--active',   !isComplete && isOpen)
    item.classList.toggle('step--empty',    !isComplete && !isOpen)
  })
  _updateProgressBar()
}

function clearModule(moduleId) {
  const mod = MODULES.find(m => m.id === moduleId)
  if (!mod) return
  for (const field of mod.fields) delete state.fieldValues[field.id]
  clearRelationSuggestions()
  // Re-render the step body that contains this module
  const stepItem = _getStepItem(moduleId)
  if (stepItem) {
    const si   = parseInt(stepItem.dataset.step)
    const step = _getCurrentSteps()[si]
    if (step) stepItem.querySelector('.accordion-body').innerHTML = _renderStepFields(step)
  }
  updateAccordionBadges()
  collectAndGenerate()
}

function clearStep(stepIdx) {
  const steps = _getCurrentSteps()
  const step  = steps[stepIdx]
  if (!step) return
  for (const modId of step.modules) {
    const mod = MODULES.find(m => m.id === modId)
    if (!mod) continue
    for (const field of mod.fields) delete state.fieldValues[field.id]
  }
  clearRelationSuggestions()
  const item = document.querySelector(`.accordion-item[data-step="${stepIdx}"]`)
  if (item) item.querySelector('.accordion-body').innerHTML = _renderStepFields(step)
  updateAccordionBadges()
  collectAndGenerate()
}

// ═══════════════════════════════════════════
// 右侧预览渲染（带热点 span）
// ═══════════════════════════════════════════
function renderPromptPreview() {
  // 每次重新渲染时清除中文覆盖，避免旧 override 污染新 render
  state.hotspotZhOverrides = {}

  const preview           = document.getElementById('prompt-preview')
  const copyMainBtn       = document.getElementById('copy-main-btn')
  const copyToggleBtn     = document.getElementById('copy-dropdown-toggle')
  const structuralBtn     = document.getElementById('dynamic-structural-btn')
  const compositionalBtn  = document.getElementById('dynamic-compositional-btn')
  const staticBtn         = document.getElementById('static-random-btn')

  if (!state.segments || !state.segments.length) {
    preview.innerHTML = `
      <div class="preview-empty">
        <div class="preview-empty-icon">✦</div>
        <div>在左侧选择参数，提示词将实时生成</div>
      </div>`
    copyMainBtn.disabled       = true
    copyToggleBtn.disabled     = true
    structuralBtn.disabled     = true
    compositionalBtn.disabled  = true
    staticBtn.disabled         = true
    renderNegativePrompt()
    return
  }

  // 渲染每个语义组 —— constraint 纯文本，其余带热点 span
  preview.innerHTML = state.segments.map(s => {
    const label = GROUP_LABELS[s.groupName] || s.groupName
    let content
    if (s.groupName === 'constraint' || !s.parts || !s.parts.length) {
      const esc = s.text.en.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      content = `<span class="seg-text">${esc}</span>`
    } else {
      const hotHtml = buildGroupHotspotsHTML(s.parts, s.groupName, state.imageType, state.lockedFields)
      content = `<span class="seg-text">${hotHtml}</span>`
    }
    const zhText = s.text?.zh
      ? `<div class="prompt-zh">→ ${s.text.zh.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n\n/g,'<br>')}</div>`
      : ''
    return `<div class="prompt-seg-block seg-${s.groupName}">
      <span class="seg-type-label">${label}</span>
      ${content}
      ${zhText}
    </div>`
  }).join('')

  // 恢复锁定文字（re-render 后保持锁定词不变）
  restoreLockedTexts()

  copyMainBtn.disabled       = false
  copyToggleBtn.disabled     = false
  structuralBtn.disabled     = false
  compositionalBtn.disabled  = false
  staticBtn.disabled         = false

  preview.classList.remove('updated')
  void preview.offsetWidth
  preview.classList.add('updated')

  if (state.showChinese) renderChineseRef()
  renderNegativePrompt()
}

// ═══════════════════════════════════════════
// Negative Prompt 渲染
// ── §4.7 用户可选负向词 ──────────────────────────────────────
const NEG_USER_OPTIONS = [
  { value: 'wrinkles',      label: '褶皱过多',   en: 'excessive wrinkles, too many creases' },
  { value: 'oversaturated', label: '颜色过饱和', en: 'oversaturated colors, unrealistic color' },
  { value: 'over_retouch',  label: '过度美颜',   en: 'heavy beauty filter, over-retouched skin' },
  { value: 'ai_artifact',   label: 'AI感明显',   en: 'obvious AI artifacts, uncanny valley' },
  { value: 'harsh_shadow',  label: '阴影过重',   en: 'harsh shadows, heavy cast shadows' },
  { value: 'bg_clutter',    label: '背景杂乱',   en: 'cluttered background, messy environment' }
]

// ── §4.7 固定词分组展示标签 ──────────────────────────────────
const NEG_FIXED_LABELS = [
  '水印/logo/文字',
  '模糊/噪点/变形'
]

// ── §4.7 Negative Prompt 区域渲染 ────────────────────────────
function renderNegativePrompt() {
  const area        = document.getElementById('neg-prompt-area')
  const fixedEl     = document.getElementById('neg-fixed-chips')
  const typeEl      = document.getElementById('neg-type-chips')
  const typeSection = document.getElementById('neg-type-section')
  const userEl      = document.getElementById('neg-user-chips')

  if (!state.segments?.length) {
    area.style.display = 'none'
    return
  }
  area.style.display = 'block'

  // ── 固定词（置灰，不可删） ──────────────────────────────
  fixedEl.innerHTML = NEG_FIXED_LABELS.map(lbl =>
    `<span class="neg-chip neg-chip--fixed">${lbl}</span>`
  ).join('')

  // ── 图类型专属词（默认勾选，可取消） ───────────────────
  const typeWords = NEGATIVE_TYPE_SPECIFIC[state.imageType] || []
  if (typeWords.length) {
    typeSection.style.display = ''
    typeEl.innerHTML = typeWords.map(word => {
      if (!(word in state.negTypeChecked)) state.negTypeChecked[word] = true
      const on = state.negTypeChecked[word]
      return `<span class="neg-chip ${on ? 'neg-chip--on' : 'neg-chip--off'}" data-neg-type="${word}">${word}</span>`
    }).join('')
  } else {
    typeSection.style.display = 'none'
  }

  // ── 用户可选词（默认不勾选） ────────────────────────────
  userEl.innerHTML = NEG_USER_OPTIONS.map(opt => {
    const on = state.negUserChecked[opt.value] || false
    return `<span class="neg-chip ${on ? 'neg-chip--on' : 'neg-chip--off'}" data-neg-user="${opt.value}">${opt.label}</span>`
  }).join('')

  // 同步更新 state.negativePrompt（供复制使用）
  _rebuildNegativePrompt()
}

// ═══════════════════════════════════════════
// 参数收集 → 生成
// 将 fieldId 转为中文字段名，供冲突日志展示使用
function getFieldLabel(fieldId) {
  for (const mod of MODULES) {
    for (const field of mod.fields) {
      if (field.id === fieldId) return field.name
    }
  }
  return fieldId
}

// ── 根据勾选状态重建 negativePrompt 字符串 ────────────────────
function _rebuildNegativePrompt() {
  const typeWords = (NEGATIVE_TYPE_SPECIFIC[state.imageType] || [])
    .filter(w => state.negTypeChecked[w] !== false)
  const userWords = NEG_USER_OPTIONS
    .filter(o => state.negUserChecked[o.value])
    .map(o => o.en)
  state.negativePrompt = [...NEGATIVE_FIXED, ...typeWords, ...userWords].join(', ')
}

// ═══════════════════════════════════════════
function collectAndGenerate() {
  // ── 冲突检测与自动解决 ─────────────────────────────────────
  const conflicts = detectConflicts(state.fieldValues)
  let hadHardResolve = false

  if (conflicts.length) {
    const { newFieldValues, log } = resolveConflicts(conflicts, state.fieldValues)
    hadHardResolve = log.some(l => l.type === 'hard' && l.removed?.length)
    if (hadHardResolve) state.fieldValues = newFieldValues
    // 将移除字段的 ID 转为中文名，提升冲突日志可读性
    const enrichedLog = log.map(entry => {
      const e = { ...entry }
      if (e.removed) e.removed = e.removed.map(getFieldLabel)
      if (e.kept)    e.kept    = getFieldLabel(e.kept)
      return e
    })
    document.getElementById('conflict-log-area').innerHTML = buildConflictLogHTML(enrichedLog)
  } else {
    document.getElementById('conflict-log-area').innerHTML = ''
  }

  const selectedParams = []

  for (const mod of MODULES) {
    if (!mod.appliesTo.includes(state.imageType)) continue
    for (const field of mod.fields) {
      if (field.appliesTo && !field.appliesTo.includes(state.imageType)) continue
      const val = state.fieldValues[field.id]
      if (!val || (Array.isArray(val) && !val.length) || val === '') continue

      const param = {
        fieldId: field.id,
        type:    field.type,
        value:   val,
        options: field.options || null,
        selectedOption: null
      }
      if (field.type === 'radio' && field.options) {
        param.selectedOption = field.options.find(o => o.value === val) || null
      }
      selectedParams.push(param)
    }
  }

  state.segments = generatePrompt(state.imageType, selectedParams)
  // 负向词由 UI 勾选状态控制，_rebuildNegativePrompt 在 renderNegativePrompt 里调用

  // hard 冲突自动移除了字段 → 重渲染左侧以同步复选状态，同时保留当前打开的手风琴
  if (hadHardResolve) {
    const openItem     = document.querySelector('.accordion-item.open')
    const openModuleId = openItem
      ? (openItem.dataset.modules?.split(',')[0] ?? openItem.dataset.module ?? null)
      : null
    renderModules(openModuleId)
  }

  renderPromptPreview()
  updateAccordionBadges()
  updateConflictWarnings()
}

// ── §4.11 实时冲突预警：冲突选项变灰 + tooltip ──────────────────
function updateConflictWarnings() {
  const panel = document.getElementById('modules-panel')
  if (!panel) return

  // 清除上一轮所有预警，并恢复 title 为原始选项说明
  panel.querySelectorAll('.conflict-warn').forEach(el => {
    el.classList.remove('conflict-warn')
    const input = el.querySelector('input')
    if (input) {
      const originalHint = (typeof OPTION_HINTS !== 'undefined' && OPTION_HINTS[input.name]?.[input.value]) || ''
      if (originalHint) el.title = originalHint
      else el.removeAttribute('title')
    } else {
      el.removeAttribute('title')
    }
  })

  for (const rule of CONFLICT_RULES) {
    // 找出规则中已被选中并触发的字段索引
    const triggeredIdx = []
    for (let i = 0; i < rule.fields.length; i++) {
      const fieldId = rule.fields[i]
      const triggerValues = rule.values[i]
      const curVal = state.fieldValues[fieldId]
      // radio：单值；checkbox：数组，只要有一个值在列表里就触发
      const matched = Array.isArray(curVal)
        ? curVal.some(v => triggerValues.includes(v))
        : (curVal && triggerValues.includes(curVal))
      if (matched) triggeredIdx.push(i)
    }

    if (!triggeredIdx.length) continue

    // 拼装 tooltip（取第一个触发字段的名称）
    const triggerFieldLabel = getFieldLabel(rule.fields[triggeredIdx[0]])
    const tip = `与「${triggerFieldLabel}」冲突：${rule.message}`

    // 对规则中未触发的字段，将冲突选项值变灰
    for (let i = 0; i < rule.fields.length; i++) {
      if (triggeredIdx.includes(i)) continue
      const fieldId     = rule.fields[i]
      const warnValues  = rule.values[i]

      warnValues.forEach(val => {
        // radio
        const radioInput = panel.querySelector(`input[type="radio"][name="${fieldId}"][value="${val}"]`)
        if (radioInput && !radioInput.checked) {
          const lbl = radioInput.closest('label')
          if (lbl) { lbl.classList.add('conflict-warn'); lbl.title = tip }
        }
        // checkbox
        const cbInput = panel.querySelector(`input[type="checkbox"][name="${fieldId}"][value="${val}"]`)
        if (cbInput && !cbInput.checked) {
          const lbl = cbInput.closest('label')
          if (lbl) { lbl.classList.add('conflict-warn'); lbl.title = tip }
        }
      })
    }
  }
}

// ═══════════════════════════════════════════
// 热点交互
// ═══════════════════════════════════════════

// 恢复锁定词文字（re-render 后保持不变）
function restoreLockedTexts() {
  Object.entries(state.lockedTexts).forEach(([fieldId, savedText]) => {
    const span = document.querySelector(`.hotspot[data-field-id="${fieldId}"]`)
    if (span) span.textContent = savedText
  })
}

// 设置热点浮动菜单事件
function setupHotspotMenu() {
  const menu   = document.getElementById('hotspot-menu')
  const swapBtn = document.getElementById('hm-swap')
  const lockBtn = document.getElementById('hm-lock')
  const editBtn = document.getElementById('hm-edit')

  // 点击热点 → 显示菜单
  document.getElementById('prompt-preview').addEventListener('click', e => {
    const span = e.target.closest('.hotspot')
    if (!span) { closeHotspotMenu(); return }

    e.stopPropagation()
    state.activeHotspot = span
    openHotspotMenu(span)
  })

  // 点击页面其他地方 → 关闭菜单（除非点在菜单上）
  document.addEventListener('click', e => {
    if (!menu.contains(e.target) && e.target !== state.activeHotspot) {
      closeHotspotMenu()
    }
  })

  // 🎲 随机替换
  swapBtn.addEventListener('click', () => {
    const span = state.activeHotspot
    if (!span) return
    const pool = getPoolFromSpan(span)
    if (pool.length) {
      playSlotMachineOnSpan(span, pool, () => {
        const picked   = pool[Math.floor(Math.random() * pool.length)]
        const enText   = typeof picked === 'object' ? picked.en : picked
        const prefix   = span.dataset.prefix || ''
        span.textContent = prefix + enText
        // 如果是锁定状态，同步更新锁定文字
        const fieldId = span.dataset.fieldId
        if (state.lockedFields.has(fieldId)) {
          state.lockedTexts[fieldId] = span.textContent
        }
        // 保存中文覆盖（双语池条目）
        if (typeof picked === 'object' && picked.zh) {
          state.hotspotZhOverrides[fieldId] = picked.zh
          if (state.showChinese) renderChineseRef()
        }
      })
    }
    closeHotspotMenu()
  })

  // 🔒 锁定 / 解锁
  lockBtn.addEventListener('click', () => {
    const span = state.activeHotspot
    if (!span) return
    const fieldId = span.dataset.fieldId
    if (state.lockedFields.has(fieldId)) {
      // 解锁
      state.lockedFields.delete(fieldId)
      delete state.lockedTexts[fieldId]
      span.classList.remove('locked')
      span.dataset.locked = 'false'
    } else {
      // 锁定：保存当前文字
      state.lockedFields.add(fieldId)
      state.lockedTexts[fieldId] = span.textContent
      span.classList.add('locked')
      span.dataset.locked = 'true'
    }
    closeHotspotMenu()
  })

  // ✏️ 手动编辑
  editBtn.addEventListener('click', () => {
    const span = state.activeHotspot
    if (!span) return
    enableInlineEdit(span)
    closeHotspotMenu()
  })
}

function openHotspotMenu(span) {
  const menu    = document.getElementById('hotspot-menu')
  const lockBtn = document.getElementById('hm-lock')
  const swapBtn = document.getElementById('hm-swap')

  // 更新锁定按钮文字
  const fieldId  = span.dataset.fieldId
  const isLocked = state.lockedFields.has(fieldId)
  lockBtn.textContent = isLocked ? '🔓 解锁' : '🔒 锁定'
  lockBtn.classList.toggle('hm-lock-active', isLocked)

  // 随机替换：无词库时禁用
  const pool = getPoolFromSpan(span)
  swapBtn.disabled = pool.length === 0
  swapBtn.style.opacity = pool.length === 0 ? '0.4' : ''

  // 定位菜单（避免超出视口）
  const rect = span.getBoundingClientRect()
  let left   = rect.left
  let top    = rect.bottom + 6

  menu.classList.add('visible')

  const mw = menu.offsetWidth
  const mh = menu.offsetHeight
  if (left + mw > window.innerWidth - 8) left = window.innerWidth - mw - 8
  if (top  + mh > window.innerHeight - 8) top  = rect.top - mh - 6

  menu.style.left = left + 'px'
  menu.style.top  = top  + 'px'
}

function closeHotspotMenu() {
  document.getElementById('hotspot-menu').classList.remove('visible')
  state.activeHotspot = null
}

function getPoolFromSpan(span) {
  try {
    return JSON.parse(decodeURIComponent(span.dataset.pool || '[]'))
  } catch (e) {
    return []
  }
}

// 内联编辑
function enableInlineEdit(span) {
  const fieldId = span.dataset.fieldId
  span.contentEditable = 'true'
  span.focus()

  // 选中全部文字
  const range = document.createRange()
  range.selectNodeContents(span)
  const sel = window.getSelection()
  sel.removeAllRanges()
  sel.addRange(range)

  const finish = () => {
    span.contentEditable = 'false'
    // 如果是锁定状态，同步更新锁定文字
    if (state.lockedFields.has(fieldId)) {
      state.lockedTexts[fieldId] = span.textContent
    }
    span.removeEventListener('blur',    finish)
    span.removeEventListener('keydown', onKey)
  }

  const onKey = e => {
    if (e.key === 'Enter') { e.preventDefault(); span.blur() }
    if (e.key === 'Escape') { span.blur() }
  }

  span.addEventListener('blur',    finish)
  span.addEventListener('keydown', onKey)
}

// ═══════════════════════════════════════════
// 老虎机动画（单个 span）
// ═══════════════════════════════════════════
function playSlotMachineOnSpan(span, pool, onComplete) {
  const frames   = 8
  const interval = 55
  let   count    = 0
  const prefix   = span.dataset.prefix || ''

  const timer = setInterval(() => {
    span.classList.add('slot-spinning')
    const rnd  = pool[Math.floor(Math.random() * pool.length)]
    const text = typeof rnd === 'object' ? rnd.en : rnd
    span.textContent = prefix + text
    count++
    if (count >= frames) {
      clearInterval(timer)
      span.classList.remove('slot-spinning')
      if (onComplete) onComplete()
    }
  }, interval)
}

// ═══════════════════════════════════════════
// 静态随机（所有未锁定热点批量随机）
// ═══════════════════════════════════════════
function triggerStaticRandom() {
  const hotspots = document.querySelectorAll('#prompt-preview .hotspot:not(.locked)')
  if (!hotspots.length) return

  pushUndoSnapshot()

  // 为每个热点预先选好最终词（避免 collectAndGenerate 重渲染覆盖 highest 级别的词）
  hotspots.forEach(span => {
    const pool = getPoolFromSpan(span)
    if (!pool.length) return

    const prefix    = span.dataset.prefix || ''
    const finalPick = pool[Math.floor(Math.random() * pool.length)]
    const finalText = typeof finalPick === 'object' ? finalPick.en : finalPick

    let count = 0
    const timer = setInterval(() => {
      span.classList.add('slot-spinning')
      const rnd  = pool[Math.floor(Math.random() * pool.length)]
      const text = typeof rnd === 'object' ? rnd.en : rnd
      span.textContent = prefix + text
      count++
      if (count >= 6) {
        clearInterval(timer)
        span.classList.remove('slot-spinning')
        // 动画结束后写入预选词，不调用 collectAndGenerate 避免 highest 级别被还原
        span.textContent = prefix + finalText
        if (typeof finalPick === 'object' && finalPick.zh) {
          state.hotspotZhOverrides[span.dataset.fieldId] = finalPick.zh
        }
      }
    }, 55)
  })

  // 动画结束后更新中文对照（如果已展开）
  if (state.showChinese) {
    setTimeout(() => renderChineseRef(), 420)
  }
}

// ═══════════════════════════════════════════
// 撤销（随机/动态变体操作快照）
// ═══════════════════════════════════════════
function pushUndoSnapshot() {
  if (!state.segments?.length) return
  _promptHistory.push({
    segments:       JSON.parse(JSON.stringify(state.segments)),
    negativePrompt: state.negativePrompt
  })
  if (_promptHistory.length > 5) _promptHistory.shift()
  updateUndoBtn()
}

function undoLastGenerate() {
  if (!_promptHistory.length) return
  const snap = _promptHistory.pop()
  state.segments       = snap.segments
  state.negativePrompt = snap.negativePrompt
  // 清除动态变体可能留下的临时复制处理器，恢复为普通复制模式
  document.getElementById('copy-main-btn').onclick = null
  renderPromptPreview()
  updateUndoBtn()
}

function updateUndoBtn() {
  const btn = document.getElementById('undo-btn')
  if (!btn) return
  btn.disabled    = _promptHistory.length === 0
  btn.textContent = _promptHistory.length
    ? `⬅ 撤销（还可撤销 ${_promptHistory.length} 次）`
    : '⬅ 撤销'
}

// ═══════════════════════════════════════════
// §4.6 热点脉冲高亮
// ═══════════════════════════════════════════
function pulseHotspot(fieldId) {
  // 渲染完成后再查找（renderPromptPreview 是同步的，但 DOM 更新需要下一帧）
  requestAnimationFrame(() => {
    const span = document.querySelector(`.hotspot[data-field-id="${fieldId}"]`)
    if (!span) return
    span.classList.remove('pulse-highlight')
    void span.offsetWidth   // 强制重排，确保动画重新触发
    span.classList.add('pulse-highlight')
  })
}

// ═══════════════════════════════════════════
// §4.13 步骤自动前进
// ═══════════════════════════════════════════
function _checkStepCompletion(changedFieldId) {
  const steps = _getCurrentSteps()

  // Find which step contains this field
  let stepIdx = -1
  outer: for (let si = 0; si < steps.length; si++) {
    for (const modId of steps[si].modules) {
      const mod = MODULES.find(m => m.id === modId)
      if (mod && mod.fields.some(f => f.id === changedFieldId)) { stepIdx = si; break outer }
    }
  }
  if (stepIdx < 0 || stepIdx >= steps.length - 1) return
  if (!_isStepComplete(steps[stepIdx])) return

  const nextIdx  = stepIdx + 1
  const checkNow = document.querySelector(`.accordion-item[data-step="${nextIdx}"]`)
  if (!checkNow || checkNow.classList.contains('open')) return

  setTimeout(() => {
    const nextItem = document.querySelector(`.accordion-item[data-step="${nextIdx}"]`)
    if (!nextItem || nextItem.classList.contains('open')) return
    document.querySelectorAll('.accordion-item').forEach(el => {
      el.classList.remove('open')
      const icon = el.querySelector('.accordion-icon')
      if (icon) icon.textContent = '▸'
    })
    nextItem.classList.add('open')
    const icon = nextItem.querySelector('.accordion-icon')
    if (icon) icon.textContent = '▾'
    nextItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    updateAccordionBadges()
  }, 300)
}

// ═══════════════════════════════════════════
// §7.5 时段 → 光线自动搭配
// ═══════════════════════════════════════════
// scene_time 仅出现在 scene 图类型；light_source 在 scene 下权重系数为0（不输出），
// 因此所有映射须指向 light_source_scene 字段。无明确对应的时段不作自动建议（null）。
const SCENE_TIME_LIGHT_MAP = {
  morning:      null,   // 无对应的 light_source_scene 选项，不自动建议
  daytime:      { field: 'light_source_scene', value: 'mixed_light',  label: '混合光' },
  afternoon:    { field: 'light_source_scene', value: 'mixed_light',  label: '混合光' },
  golden_hour:  { field: 'light_source_scene', value: 'golden_hour',  label: '黄金时段光感' },
  rainy_day:    null,   // 无对应的 light_source_scene 选项，不自动建议
  night_indoor: { field: 'light_source_scene', value: 'indoor_lamp',  label: '室内灯光' }
}

function applySceneTimeLightSuggestion(timeValue) {
  const suggestion = SCENE_TIME_LIGHT_MAP[timeValue]
  if (!suggestion) return
  // 仅在目标光线字段未设置时才自动填入
  if (state.fieldValues[suggestion.field]) return
  state.fieldValues[suggestion.field] = suggestion.value

  // 同步左侧面板 UI（重渲染包含 lighting 的步骤表单体，使 radio 显示为已选中）
  const stepItem = _getStepItem('lighting')
  if (stepItem) {
    const si   = parseInt(stepItem.dataset.step)
    const step = _getCurrentSteps()[si]
    if (step) stepItem.querySelector('.accordion-body').innerHTML = _renderStepFields(step)
    updateAccordionBadges()
  }

  collectAndGenerate()
  showToast(`已自动搭配光线：${suggestion.label}`)
}

// ═══════════════════════════════════════════
// 动态变体（structural / compositional）
// ═══════════════════════════════════════════
async function triggerDynamicVariant(mode, btnEl) {
  if (state.dynamicLoading) return
  const key = getApiKey()
  if (!key) { showApiKeyModal(); return }

  pushUndoSnapshot()

  const baseText = getPromptTextFromPreview()
  const preview  = document.getElementById('prompt-preview')
  const origLabel = btnEl.textContent

  try {
    state.dynamicLoading = true
    btnEl.textContent    = '生成中…'
    btnEl.disabled       = true
    preview.classList.add('scanning')
    showStatusTip('✨ AI 重组中…（约 2-3 秒）')

    const result = await generateDynamicVariant(baseText, key, mode)

    preview.classList.remove('scanning')
    hideStatusTip()

    const escaped = result
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/\n\n/g, '</span><span class="seg-text" style="display:block;margin-top:14px">')
      .replace(/\n/g, '<br>')
    preview.innerHTML = `
      <div class="prompt-seg-block seg-dynamic">
        <span class="seg-type-label">动态变体</span>
        <span class="seg-text">${escaped}</span>
      </div>`

    const copyMainBtn = document.getElementById('copy-main-btn')
    copyMainBtn.disabled = false
    copyMainBtn.onclick  = () => {
      writeToClipboard(result)
      _flashCopyMain('✅ 已复制')
      saveCurrentToHistory()
      copyMainBtn.onclick = null   // 清除临时处理器
    }
  } catch (err) {
    preview.classList.remove('scanning')
    hideStatusTip()
    showToast('错误: ' + err.message, true)
    _promptHistory.pop()
    updateUndoBtn()
  } finally {
    state.dynamicLoading = false
    btnEl.textContent    = origLabel
    btnEl.disabled       = false
  }
}

// ═══════════════════════════════════════════
// 关联推荐（Relations）
// ═══════════════════════════════════════════

function clearRelationSuggestions() {
  document.querySelectorAll('.relation-suggestions').forEach(el => el.remove())
}

/**
 * 当用户选择 fieldId=value 后，查找 RELATIONS 中的推荐项，
 * 过滤掉已填项 & 当前图类型不可见的字段，然后在字段组下方插入建议条。
 */
function showRelationSuggestions(fieldId, value) {
  clearRelationSuggestions()

  if (typeof RELATIONS === 'undefined') return
  const suggestions = RELATIONS?.[fieldId]?.[value]
  if (!suggestions?.length) return

  // 只显示：目标字段当前图类型可见 且 尚未填写
  const applicable = suggestions.filter(s => {
    if (state.fieldValues[s.field] != null && state.fieldValues[s.field] !== '' &&
        !(Array.isArray(state.fieldValues[s.field]) && !state.fieldValues[s.field].length)) return false
    for (const mod of MODULES) {
      if (!mod.appliesTo.includes(state.imageType)) continue
      const f = mod.fields.find(f => f.id === s.field)
      if (f && (!f.appliesTo || f.appliesTo.includes(state.imageType))) return true
    }
    return false
  })

  if (!applicable.length) return

  // 找到触发字段的 DOM 节点，在其后插入建议条
  const panel    = document.getElementById('modules-panel')
  const fieldGrp = panel.querySelector(`.field-group[data-field="${fieldId}"]`)
  if (!fieldGrp) return

  const container = document.createElement('div')
  container.className = 'relation-suggestions'
  container.innerHTML =
    '<span class="relation-hint">💡 推荐搭配</span>' +
    applicable.map(s =>
      `<button class="relation-chip" data-field="${s.field}" data-value="${s.value}" data-label="${s.label}" title="${s.reason}">
        ${getFieldLabel(s.field)}&nbsp;→&nbsp;<strong>${s.label}</strong>
      </button>`
    ).join('')

  fieldGrp.after(container)

  container.addEventListener('click', e => {
    const chip = e.target.closest('.relation-chip')
    if (!chip || chip.disabled) return
    applyRelationSuggestion(chip.dataset.field, chip.dataset.value, chip.dataset.label)
    chip.classList.add('relation-chip--applied')
    chip.disabled = true
    chip.textContent = chip.textContent.trim() + ' ✓'
  })
}

/**
 * 将建议值写入 state 并同步左侧面板 UI。
 */
function applyRelationSuggestion(fieldId, value, label) {
  state.fieldValues[fieldId] = value

  // 重渲染该字段所在模块的表单体，使 radio 显示为已选中
  // （先清除建议条，防止 innerHTML 替换后残留悬空 DOM 引用）
  clearRelationSuggestions()
  for (const mod of MODULES) {
    if (!mod.appliesTo.includes(state.imageType)) continue
    const field = mod.fields.find(f => f.id === fieldId)
    if (!field) continue
    const stepItem = _getStepItem(mod.id)
    if (stepItem) {
      const si   = parseInt(stepItem.dataset.step)
      const step = _getCurrentSteps()[si]
      if (step) stepItem.querySelector('.accordion-body').innerHTML = _renderStepFields(step)
      updateAccordionBadges()
    }
    break
  }

  collectAndGenerate()
  pulseHotspot(fieldId)
  showToast(`已应用：${getFieldLabel(fieldId)} → ${label || value}`)
}

// ═══════════════════════════════════════════
// 事件绑定
// ═══════════════════════════════════════════
function setupEventListeners() {
  const panel = document.getElementById('modules-panel')

  // ── 图类型切换 ──
  document.getElementById('type-selector').addEventListener('click', e => {
    const btn = e.target.closest('.type-btn')
    if (!btn) return
    state.imageType    = btn.dataset.type
    state.fieldValues  = {}
    state.segments     = []
    state.lockedFields = new Set()
    state.lockedTexts  = {}
    clearRelationSuggestions()
    renderTypeSelector()
    renderModules()
    if (state.activePresetId) {
      // 切换图类型后自动重新应用激活预设（不清 activePresetId）
      _applyPresetParams(state.activePresetId)
    } else {
      renderPromptPreview()
    }
  })

  // ── 记录 radio 点击前的值（用于反选） ──
  panel.addEventListener('mousedown', e => {
    const input = e.target.closest('input[type="radio"]')
    if (!input) return
    _radioPreClick[input.name] = input.checked ? input.value : null
  }, true)

  // ── 手风琴 + 清空按钮 + radio 反选 ──
  panel.addEventListener('click', e => {
    const clearBtn = e.target.closest('.module-clear-btn')
    if (clearBtn) {
      e.stopPropagation()
      if (clearBtn.dataset.step !== undefined) { clearStep(parseInt(clearBtn.dataset.step)) }
      else if (clearBtn.dataset.module)        { clearModule(clearBtn.dataset.module) }
      return
    }

    const header = e.target.closest('.accordion-header')
    if (header) {
      const item   = header.closest('.accordion-item')
      const wasOpen = item.classList.contains('open')
      document.querySelectorAll('.accordion-item').forEach(el => {
        el.classList.remove('open')
        const ic = el.querySelector('.accordion-icon')
        if (ic) ic.textContent = '▸'
      })
      if (!wasOpen) {
        item.classList.add('open')
        const ic = item.querySelector('.accordion-icon')
        if (ic) ic.textContent = '▾'
      }
      updateAccordionBadges()
      return
    }

    const radioInput = e.target.closest('input[type="radio"]')
    if (radioInput) {
      const preVal = _radioPreClick[radioInput.name]
      if (preVal === radioInput.value) {
        requestAnimationFrame(() => {
          radioInput.checked = false
          state.fieldValues[radioInput.name] = null
          radioInput.closest('.radio-group').querySelectorAll('.radio-tag').forEach(t => t.classList.remove('selected'))
          collectAndGenerate()
          clearRelationSuggestions()
        })
      }
      _radioPreClick[radioInput.name] = null
    }
  })

  // ── 字段值变更 ──
  panel.addEventListener('change', e => {
    const el      = e.target
    const fieldId = el.name
    if (!fieldId) return

    if (el.type === 'radio') {
      if (!el.checked) return
      _onParamManualChange()
      state.fieldValues[fieldId] = el.value
      el.closest('.radio-group').querySelectorAll('.radio-tag').forEach(tag => {
        tag.classList.toggle('selected', tag.querySelector('input').value === el.value)
      })
      collectAndGenerate()
      pulseHotspot(fieldId)
      _checkStepCompletion(fieldId)
      if (fieldId === 'scene_time') applySceneTimeLightSuggestion(el.value)
      showRelationSuggestions(fieldId, el.value)
    } else if (el.type === 'checkbox') {
      _onParamManualChange()
      const current = Array.isArray(state.fieldValues[fieldId]) ? state.fieldValues[fieldId] : []
      if (el.checked) { if (!current.includes(el.value)) current.push(el.value) }
      else            { const idx = current.indexOf(el.value); if (idx > -1) current.splice(idx, 1) }
      state.fieldValues[fieldId] = [...current]
      el.closest('label').classList.toggle('selected', el.checked)
      collectAndGenerate()
      pulseHotspot(fieldId)
    }
  })

  // ── textarea 输入 ──
  panel.addEventListener('input', e => {
    if (e.target.tagName !== 'TEXTAREA') return
    const fieldId = e.target.name
    if (fieldId) {
      _onParamManualChange()
      state.fieldValues[fieldId] = e.target.value
      collectAndGenerate()
    }
  })

  // ── 主复制按钮 ──
  document.getElementById('copy-main-btn').addEventListener('click', function() {
    if (this.onclick) return   // 动态变体临时处理器优先
    copyPrompt('all')
  })

  // ── 下拉开关（position:fixed 定位，向上展开，避免被 overflow:hidden 裁切）──
  document.getElementById('copy-dropdown-toggle').addEventListener('click', e => {
    e.stopPropagation()
    const dropdown = document.getElementById('copy-dropdown')
    const toggleEl = document.getElementById('copy-dropdown-toggle')
    const mainBtn  = document.getElementById('copy-main-btn')
    const isOpen   = dropdown.classList.contains('open')
    if (isOpen) {
      dropdown.classList.remove('open')
      return
    }
    // 计算宽度与位置：与整个 copy-split-group 等宽，向上弹出
    const group = document.getElementById('copy-split-group')
    const rect  = group.getBoundingClientRect()
    dropdown.style.left   = rect.left + 'px'
    dropdown.style.width  = rect.width + 'px'
    dropdown.style.bottom = (window.innerHeight - rect.top + 8) + 'px'
    dropdown.style.top    = ''
    dropdown.classList.add('open')
  })

  // ── 下拉选项 ──
  document.getElementById('copy-dropdown').addEventListener('click', e => {
    const item = e.target.closest('.copy-dropdown-item')
    if (!item) return
    document.getElementById('copy-dropdown').classList.remove('open')
    copyPrompt(item.dataset.copyType)
  })

  // 点击任意位置关闭下拉
  document.addEventListener('click', () => {
    document.getElementById('copy-dropdown')?.classList.remove('open')
  })

  // ── 静态随机 ──
  document.getElementById('static-random-btn').addEventListener('click', triggerStaticRandom)

  // ── §4.7 负向词折叠/展开 ──
  document.getElementById('neg-header').addEventListener('click', () => {
    const body = document.getElementById('neg-body')
    const icon = document.getElementById('neg-toggle-icon')
    const collapsed = body.classList.toggle('collapsed')
    icon.classList.toggle('collapsed', collapsed)
    icon.textContent = collapsed ? '▼' : '▲'
  })

  // ── §4.7 负向词勾选（事件代理） ──
  document.getElementById('neg-prompt-area').addEventListener('click', e => {
    const chip = e.target.closest('.neg-chip')
    if (!chip) return
    if (chip.classList.contains('neg-chip--fixed')) return

    if (chip.dataset.negType) {
      const word = chip.dataset.negType
      state.negTypeChecked[word] = !state.negTypeChecked[word]
      chip.className = `neg-chip ${state.negTypeChecked[word] ? 'neg-chip--on' : 'neg-chip--off'}`
      chip.dataset.negType = word
      chip.textContent = word
    } else if (chip.dataset.negUser) {
      const val = chip.dataset.negUser
      state.negUserChecked[val] = !state.negUserChecked[val]
      const opt = NEG_USER_OPTIONS.find(o => o.value === val)
      chip.className = `neg-chip ${state.negUserChecked[val] ? 'neg-chip--on' : 'neg-chip--off'}`
      chip.dataset.negUser = val
      chip.textContent = opt ? opt.label : val
    }
    _rebuildNegativePrompt()
  })

  // ── 动态变体（结构变体 / 构图变体）──
  document.getElementById('dynamic-structural-btn').addEventListener('click', e => {
    triggerDynamicVariant('structural', e.currentTarget)
  })
  document.getElementById('dynamic-compositional-btn').addEventListener('click', e => {
    triggerDynamicVariant('compositional', e.currentTarget)
  })

  // ── 撤销 ──
  document.getElementById('undo-btn').addEventListener('click', undoLastGenerate)

  // ── 中英对照 ──
  document.getElementById('lang-toggle').addEventListener('click', () => {
    state.showChinese = !state.showChinese
    document.getElementById('lang-toggle').textContent = state.showChinese ? '隐藏中文对照' : '显示中文对照'
    renderChineseRef()
  })

  // ── API Key ──
  document.getElementById('api-key-save').addEventListener('click', () => {
    const key = document.getElementById('api-key-input').value.trim()
    state.apiKey = key
    localStorage.setItem('gemini_api_key', key)
    document.getElementById('api-key-modal').classList.remove('show')
    showToast('API Key 已保存')
  })
  document.getElementById('api-key-modal-close').addEventListener('click', () => {
    document.getElementById('api-key-modal').classList.remove('show')
  })
  document.getElementById('open-api-settings').addEventListener('click', showApiKeyModal)
}

// ═══════════════════════════════════════════
// 动态变体状态提示
// ═══════════════════════════════════════════
let _statusTipEl = null
function showStatusTip(msg) {
  if (!_statusTipEl) {
    _statusTipEl = document.createElement('div')
    _statusTipEl.style.cssText = 'position:absolute;top:8px;right:12px;font-size:.72rem;color:#6366F1;background:rgba(255,255,255,.9);padding:3px 8px;border-radius:4px;pointer-events:none;z-index:10'
    document.querySelector('.prompt-card').style.position = 'relative'
    document.querySelector('.prompt-card').appendChild(_statusTipEl)
  }
  _statusTipEl.textContent = msg
  _statusTipEl.style.display = 'block'
}
function hideStatusTip() {
  if (_statusTipEl) _statusTipEl.style.display = 'none'
}

// ═══════════════════════════════════════════
// 从 DOM 读取当前正向 Prompt（含手动编辑）
// ═══════════════════════════════════════════
function getPromptTextFromPreview() {
  const blocks = document.querySelectorAll('#prompt-preview .prompt-seg-block')
  return Array.from(blocks).map(b => {
    const t = b.querySelector('.seg-text')
    return t ? t.innerText.trim() : ''
  }).filter(Boolean).join('\n\n')
}

// ═══════════════════════════════════════════
// 中文对照
// ═══════════════════════════════════════════
function renderChineseRef() {
  const ref = document.getElementById('chinese-ref')
  if (!state.showChinese || !state.segments.length) {
    ref.style.display = 'none'
    ref.innerHTML     = ''
    return
  }

  const lines = []
  for (const mod of MODULES) {
    if (!mod.appliesTo.includes(state.imageType)) continue
    for (const field of mod.fields) {
      if (field.appliesTo && !field.appliesTo.includes(state.imageType)) continue
      const val = state.fieldValues[field.id]
      if (!val || (Array.isArray(val) && !val.length) || val === '') continue

      if (field.type === 'radio') {
        const opt = field.options && field.options.find(o => o.value === val)
        if (opt) {
          const zhOverride = state.hotspotZhOverrides?.[field.id]
          lines.push(`${field.name}：${zhOverride || opt.label}`)
        }
      } else if (field.type === 'checkbox' && Array.isArray(val)) {
        const labels = val.map(v => {
          const opt = field.options && field.options.find(o => o.value === v)
          return opt ? opt.label : v
        })
        lines.push(`${field.name}：${labels.join('、')}`)
      } else if (field.type === 'input' && val) {
        lines.push(`${field.name}：${val}`)
      }
    }
  }

  ref.innerHTML     = lines.map(l => `<div class="cn-line">${l}</div>`).join('')
  ref.style.display = 'block'
}

// ═══════════════════════════════════════════
// 历史记录（新版 HistoryStore 桥接）
// ═══════════════════════════════════════════
function saveCurrentToHistory() {
  const prompt = getPromptTextFromPreview()
  if (!prompt) return
  const imageType = IMAGE_TYPES.find(t => t.id === state.imageType)
  // 若当前有激活预设，记录预设名称
  const presetLabel = state.activePresetId
    ? (() => {
        const p = (typeof getAllPresets !== 'undefined' ? getAllPresets() : [])
          .find(p => p.id === state.activePresetId)
        return p ? `${p.icon}${p.name}预设` : null
      })()
    : null
  const label = presetLabel
    ? `${imageType?.label || state.imageType} · ${presetLabel}`
    : null
  const record = HistoryStore.createRecord({
    type:           state.imageType,
    imageTypeLabel: label || imageType?.label || state.imageType,
    prompt,
    negativePrompt: state.negativePrompt || '',
    fieldValues:    { ...state.fieldValues }
  })
  HistoryStore.save(record)
}

window.restoreFromHistory = function(record) {
  if (!record) return
  // 切换图类型
  if (record.type && record.type !== state.imageType) {
    state.imageType = record.type
    renderTypeSelector()
  }
  // 还原字段值
  state.fieldValues = JSON.parse(JSON.stringify(record.fieldValues || {}))
  state.segments    = []
  state.lockedFields = new Set()
  state.lockedTexts  = {}
  clearRelationSuggestions()
  renderModules()
  collectAndGenerate()
  showToast(`已恢复：${record.name}`)
}

// ═══════════════════════════════════════════
// 工具函数
// ═══════════════════════════════════════════
// 复制逻辑
// ═══════════════════════════════════════════
function copyPrompt(type = 'all') {
  const pos = getPromptTextFromPreview()
  const neg = state.negativePrompt

  const texts = {
    all:      pos && neg ? `${pos}\n\nNegative: ${neg}` : (pos || neg || ''),
    positive: pos || '',
    negative: neg || ''
  }

  const text = texts[type] || texts.all
  if (!text) return

  writeToClipboard(text)
  _flashCopyMain('✅ 已复制')

  if (type !== 'negative') saveCurrentToHistory()
}

function _flashCopyMain(label) {
  const btn = document.getElementById('copy-main-btn')
  if (!btn) return
  const orig = btn.textContent
  btn.textContent = label
  setTimeout(() => { btn.textContent = orig }, 1500)
}

function copyCurrentPrompt() {
  copyPrompt('all')
}

function writeToClipboard(text) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).catch(() => fallbackCopy(text))
  } else {
    fallbackCopy(text)
  }
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea')
  ta.value = text
  ta.style.cssText = 'position:fixed;opacity:0'
  document.body.appendChild(ta)
  ta.select()
  document.execCommand('copy')
  document.body.removeChild(ta)
}

function showToast(msg, isError = false) {
  const toast = document.getElementById('toast')
  toast.textContent = msg
  toast.className   = 'toast show' + (isError ? ' error' : '')
  setTimeout(() => toast.classList.remove('show'), 2500)
}

function showApiKeyModal() {
  document.getElementById('api-key-input').value = state.apiKey
  document.getElementById('api-key-modal').classList.add('show')
}

function getApiKey() {
  return state.apiKey || localStorage.getItem('gemini_api_key') || ''
}

// ═══════════════════════════════════════════
// §16 一键预设
// ═══════════════════════════════════════════

/** 渲染预设面板（官方 + 自定义） */
function renderPresets() {
  // 官方预设 2×2 宫格
  const grid = document.getElementById('preset-official-grid')
  if (!grid) return

  grid.innerHTML = OFFICIAL_PRESETS.map(p => `
    <button class="preset-btn${state.activePresetId === p.id ? ' active' : ''}"
            data-preset-id="${p.id}" title="${p.description}">
      <div class="preset-btn-top">
        <span class="preset-icon">${p.icon}</span>
        <span class="preset-name">${p.name}</span>
        <span class="preset-badge">${p.badge}</span>
      </div>
      <div class="preset-desc">${p.description}</div>
    </button>`).join('')

  grid.addEventListener('click', e => {
    const btn = e.target.closest('.preset-btn')
    if (!btn) return
    applyPreset(btn.dataset.presetId)
  })

  // 自定义预设
  _renderCustomPresets()

  // 保存按钮
  const saveBtn = document.getElementById('preset-save-btn')
  if (saveBtn) {
    saveBtn.onclick = _promptSaveCustomPreset
  }
}

/** 渲染自定义预设列表 */
function _renderCustomPresets() {
  const list = document.getElementById('preset-custom-list')
  if (!list) return
  const customs = loadCustomPresets()

  if (!customs.length) {
    list.innerHTML = '<span style="font-size:.66rem;color:var(--text-secondary);opacity:.6">（暂无）</span>'
    return
  }

  list.innerHTML = customs.map(p => `
    <span class="preset-custom-chip${state.activePresetId === p.id ? ' active' : ''}"
          data-preset-id="${p.id}" title="应用「${p.name}」自定义预设">
      ${p.icon} ${p.name}
      <button class="preset-custom-del" data-del-id="${p.id}" title="删除此预设">×</button>
    </span>`).join('')

  list.addEventListener('click', e => {
    const del = e.target.closest('.preset-custom-del')
    if (del) {
      e.stopPropagation()
      deleteCustomPreset(del.dataset.delId)
      if (state.activePresetId === del.dataset.delId) state.activePresetId = null
      _renderCustomPresets()
      return
    }
    const chip = e.target.closest('.preset-custom-chip')
    if (!chip) return
    applyPreset(chip.dataset.presetId)
  })
}

/** 弹出命名对话框并保存自定义预设 */
function _promptSaveCustomPreset() {
  const customs = loadCustomPresets()
  if (customs.length >= 10) {
    showToast('自定义预设已达 10 个上限，请先删除旧的', true)
    return
  }
  const prompt = getPromptTextFromPreview()
  if (!prompt) {
    showToast('请先生成 Prompt 再保存预设', true)
    return
  }
  const name = window.prompt('请输入预设名称（最多10字）：', '')
  if (!name || !name.trim()) return
  const preset = saveCustomPreset(name.trim().slice(0, 10), state.imageType, state.fieldValues)
  if (!preset) { showToast('保存失败', true); return }
  _renderCustomPresets()
  showToast(`✅ 已保存为「${preset.name}」预设`)
}

/**
 * 应用预设：先在官方预设中查找，再在自定义预设中查找。
 * 支持 imageType 切换后重新应用（_applyPresetParams 内部逻辑）。
 */
function applyPreset(presetId) {
  const all = getAllPresets()
  const preset = all.find(p => p.id === presetId)
  if (!preset) return

  // §4.1.2：若点击的是当前已激活预设，不重复执行
  if (state.activePresetId === presetId) return

  state.activePresetId = presetId

  _applyPresetParams(presetId)

  // 更新预设按钮高亮
  document.querySelectorAll('.preset-btn, .preset-custom-chip').forEach(el => {
    el.classList.toggle('active', el.dataset.presetId === presetId)
  })

  showPresetStatus(presetId, 'switch')
}

/** 将预设参数写入 state.fieldValues 并刷新面板 + Prompt */
function _applyPresetParams(presetId) {
  const all = getAllPresets()
  const preset = all.find(p => p.id === presetId)
  if (!preset) return

  const params = preset.params?.[state.imageType]
  if (!params) {
    collectAndGenerate()
    return
  }

  state.fieldValues = { ...params }

  const openItem     = document.querySelector('.accordion-item.open')
  const openModuleId = openItem
    ? (openItem.dataset.modules?.split(',')[0] ?? openItem.dataset.module ?? null)
    : null
  renderModules(openModuleId)
  collectAndGenerate()
}

// ── §4.1.1 Cold Start ───────────────────────────────────────────
/** 首屏自动生成：应用极简白预设，显示 init 状态提示 */
function _coldStart() {
  _applyPresetParams('minimal_white')
  state.activePresetId = 'minimal_white'
  // 同步预设按钮高亮
  requestAnimationFrame(() => {
    document.querySelectorAll('.preset-btn, .preset-custom-chip').forEach(el => {
      el.classList.toggle('active', el.dataset.presetId === 'minimal_white')
    })
  })
  showPresetStatus('minimal_white', 'init')
}

// ── §4.1.2 预设状态提示 ─────────────────────────────────────────
/**
 * 更新右侧预览区顶部的状态提示条。
 * trigger: 'init' | 'switch' | 'custom'
 */
function showPresetStatus(presetId, trigger) {
  const el = document.getElementById('prompt-status')
  if (!el) return

  if (trigger === 'custom') {
    el.textContent = '🎯 自定义模式，已手动调整参数'
    el.className   = 'prompt-status prompt-status--custom'
    el.style.display = 'flex'
    return
  }

  const all    = (typeof getAllPresets !== 'undefined') ? getAllPresets() : []
  const preset = all.find(p => p.id === presetId)
  if (!preset) { el.style.display = 'none'; return }

  el.textContent = trigger === 'init'
    ? `✅ 已为你生成专业Prompt（基于「${preset.name}」预设，可直接使用或继续微调）`
    : `✨ 已切换到「${preset.name}」预设`
  el.className   = `prompt-status prompt-status--${trigger}`
  el.style.display = 'flex'
}

/**
 * 用户手动修改参数时调用：清除激活预设，切换为自定义模式状态。
 * 仅在有激活预设时才触发状态变更（避免已是自定义模式时重复刷新）。
 */
function _onParamManualChange() {
  if (!state.activePresetId) return
  state.activePresetId = null
  document.querySelectorAll('.preset-btn.active, .preset-custom-chip.active').forEach(el => {
    el.classList.remove('active')
  })
  showPresetStatus(null, 'custom')
}
