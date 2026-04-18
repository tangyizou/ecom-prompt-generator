// history.js — 历史记录数据层（LocalStorage，最多100条，含完整参数配置）

const HISTORY_KEY = 'prompt_history_v2'
const HISTORY_MAX = 100

const HistoryStore = (() => {

  function getAll() {
    try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]') }
    catch (e) { return [] }
  }

  function _persist(list) {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(list))
  }

  /**
   * 创建一条新记录（尚未存储）
   */
  function createRecord({ type, imageTypeLabel, prompt, negativePrompt, fieldValues }) {
    const now = new Date()
    const dateStr = now.toLocaleString('zh-CN', {
      month: '2-digit', day: '2-digit',
      hour:  '2-digit', minute: '2-digit'
    })
    return {
      id:             `${now.getTime()}_${Math.random().toString(36).slice(2, 6)}`,
      name:           `${imageTypeLabel} · ${dateStr}`,
      type,
      imageTypeLabel: imageTypeLabel || type,
      prompt:         prompt         || '',
      negativePrompt: negativePrompt || '',
      fieldValues:    JSON.parse(JSON.stringify(fieldValues || {})),
      timestamp:      now.getTime(),
      starred:        false
    }
  }

  /** 保存一条记录（插入头部，超出100条截断） */
  function save(record) {
    const list = getAll()
    // 若与最新一条 prompt 完全相同则跳过（防止重复保存）
    if (list.length && list[0].prompt === record.prompt &&
        list[0].type === record.type) return list[0]
    list.unshift(record)
    if (list.length > HISTORY_MAX) list.splice(HISTORY_MAX)
    _persist(list)
    return record
  }

  /** 更新某条记录的任意字段 */
  function update(id, updates) {
    const list = getAll()
    const idx  = list.findIndex(r => r.id === id)
    if (idx < 0) return null
    list[idx] = { ...list[idx], ...updates }
    _persist(list)
    return list[idx]
  }

  /** 删除 */
  function remove(id) {
    _persist(getAll().filter(r => r.id !== id))
  }

  /** 切换收藏，返回新的 starred 值 */
  function toggleStar(id) {
    const list = getAll()
    const idx  = list.findIndex(r => r.id === id)
    if (idx < 0) return false
    list[idx].starred = !list[idx].starred
    _persist(list)
    return list[idx].starred
  }

  return { getAll, createRecord, save, update, remove, toggleStar }
})()

if (typeof module !== 'undefined') module.exports = { HistoryStore }
