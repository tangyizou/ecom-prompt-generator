// conflict.js — §12 冲突检测、自动解决与日志渲染

/**
 * detectConflicts(fieldValues)
 *
 * 扫描当前已选字段值，返回所有触发的冲突规则。
 *
 * @param {Object} fieldValues — { fieldId: value, ... }（来自 state.fieldValues）
 * @returns {Array} 触发的冲突条目数组，每条含原始 rule + 触发双方信息
 */
function detectConflicts(fieldValues) {
  if (!window.CONFLICT_RULES || !window.CONFLICT_RULES.length) return []

  const triggered = []

  for (const rule of window.CONFLICT_RULES) {
    // 每条规则所有字段都必须在当前选中值中存在，且值命中规则值列表
    const allMatch = rule.fields.every((fieldId, idx) => {
      const selectedValue = fieldValues[fieldId]
      if (!selectedValue) return false
      return rule.values[idx].includes(selectedValue)
    })

    if (allMatch) {
      triggered.push({
        rule,
        // 收集触发字段的当前值，便于后续 resolve 和日志
        triggeredFields: rule.fields.map((fieldId, idx) => ({
          fieldId,
          value:      fieldValues[fieldId],
          ruleValues: rule.values[idx]
        }))
      })
    }
  }

  return triggered
}

/**
 * resolveConflicts(conflicts, fieldValues)
 *
 * 对 hard 冲突进行自动解决：移除低优先级字段值。
 * Soft / Semantic 冲突只记录日志，不修改 fieldValues。
 *
 * 优先级原则（hard 冲突 resolve.keep 指定保留哪个字段）：
 *  - 保留 resolve.keep 指定字段
 *  - 移除 rule.fields 中其余字段
 *
 * @param {Array}  conflicts  — detectConflicts() 返回值
 * @param {Object} fieldValues — { fieldId: value, ... }（会被拷贝，原对象不变）
 * @returns {{ newFieldValues: Object, log: Array }}
 *   newFieldValues — 解决后的新字段值对象
 *   log            — 操作日志条目数组，每条：{ type, ruleId, message, removed?: fieldId[] }
 */
function resolveConflicts(conflicts, fieldValues) {
  const newFieldValues = { ...fieldValues }
  const log = []

  for (const { rule, triggeredFields } of conflicts) {
    if (rule.type === 'hard') {
      // 找出需要移除的字段（除 keep 以外的所有触发字段）
      const toRemove = rule.resolve?.keep
        ? rule.fields.filter(f => f !== rule.resolve.keep)
        : rule.fields.slice(1)  // 若无 keep 指定，保留第一个，移除其余

      const actuallyRemoved = toRemove.filter(f => newFieldValues[f] !== undefined)
      actuallyRemoved.forEach(f => delete newFieldValues[f])

      if (actuallyRemoved.length) {
        log.push({
          type:    'hard',
          ruleId:  rule.id,
          message: rule.message,
          kept:    rule.resolve?.keep || rule.fields[0],
          removed: actuallyRemoved
        })
      }
    } else if (rule.type === 'soft') {
      log.push({
        type:    'soft',
        ruleId:  rule.id,
        message: rule.message
      })
    } else if (rule.type === 'semantic') {
      log.push({
        type:    'semantic',
        ruleId:  rule.id,
        message: rule.message
      })
    }
  }

  return { newFieldValues, log }
}

/**
 * buildConflictLogHTML(log)
 *
 * 将 resolveConflicts 返回的 log 数组渲染为 HTML 字符串。
 * 注入到 #conflict-log-area 中。
 *
 * @param {Array} log — resolveConflicts() 返回的 log 数组
 * @returns {string} HTML 字符串（若无日志返回空串）
 */
function buildConflictLogHTML(log) {
  if (!log || !log.length) return ''

  const items = log.map(entry => {
    let badge, msg

    if (entry.type === 'hard') {
      badge = '⚡ 已自动优化'
      const kept    = entry.kept    ? `「${entry.kept}」` : ''
      const removed = entry.removed?.length ? `「${entry.removed.join('」「')}」` : ''
      msg = `保留${kept}（${entry.message}），移除${removed}`
    } else if (entry.type === 'soft') {
      badge = '💡 已自动调整'
      msg   = entry.message
    } else if (entry.type === 'semantic') {
      badge = '🎨 风格提示'
      msg   = entry.message
    } else {
      badge = '提示'
      msg   = entry.message
    }

    return `<div class="conflict-item conflict-item--${entry.type}">
      <span class="conflict-badge">${badge}：</span>
      <span class="conflict-msg">${msg}</span>
    </div>`
  }).join('')

  return `<div class="conflict-log">${items}</div>`
}

if (typeof module !== 'undefined') {
  module.exports = { detectConflicts, resolveConflicts, buildConflictLogHTML }
}
