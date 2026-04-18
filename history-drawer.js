// history-drawer.js — 历史记录右侧抽屉面板

const HistoryDrawer = (() => {

  let _compareSet   = new Set()   // 选中用于对比的记录 id（最多 2 个）
  let _searchQuery  = ''
  let _typeFilter   = 'all'
  let _starFilter   = false

  // ── 打开 / 关闭 ────────────────────────────────────────────────
  function open() {
    document.getElementById('history-drawer').classList.add('open')
    document.getElementById('history-drawer-overlay').classList.add('visible')
    render()
  }

  function close() {
    document.getElementById('history-drawer').classList.remove('open')
    document.getElementById('history-drawer-overlay').classList.remove('visible')
  }

  // ── 过滤逻辑 ────────────────────────────────────────────────────
  function _filter(list) {
    return list.filter(r => {
      if (_starFilter && !r.starred) return false
      if (_typeFilter !== 'all' && r.type !== _typeFilter) return false
      if (_searchQuery) {
        const q = _searchQuery.toLowerCase()
        if (!r.name.toLowerCase().includes(q) &&
            !r.prompt.toLowerCase().includes(q)) return false
      }
      return true
    })
  }

  // ── 渲染整个列表 ────────────────────────────────────────────────
  function render() {
    const all  = HistoryStore.getAll()
    const list = _filter(all)

    // 计数
    const countEl = document.getElementById('hd-count')
    if (countEl) countEl.textContent = all.length ? `${all.length} 条` : ''

    // 对比按钮可见性
    const compareBtn = document.getElementById('hd-compare-btn')
    if (compareBtn) compareBtn.style.display = _compareSet.size === 2 ? 'inline-flex' : 'none'

    const container = document.getElementById('hd-list')
    if (!container) return

    if (!list.length) {
      container.innerHTML = '<div class="hd-empty">暂无记录</div>'
      return
    }
    container.innerHTML = list.map(_renderItem).join('')
    _bindItemEvents(container)
  }

  // ── 单条记录 HTML ────────────────────────────────────────────────
  function _renderItem(r) {
    const checked  = _compareSet.has(r.id)
    const preview  = r.prompt.replace(/\n+/g, ' ').slice(0, 72)
    const timeStr  = new Date(r.timestamp).toLocaleString('zh-CN', {
      month: '2-digit', day: '2-digit',
      hour:  '2-digit', minute: '2-digit'
    })
    return `
      <div class="hd-item${checked ? ' hd-item--checked' : ''}" data-id="${r.id}">
        <div class="hd-item-top">
          <label class="hd-cb-wrap" title="选中后可A/B对比（最多2条）">
            <input type="checkbox" class="hd-cb" data-id="${r.id}"${checked ? ' checked' : ''}>
          </label>
          <button class="hd-star${r.starred ? ' starred' : ''}" data-id="${r.id}"
                  title="${r.starred ? '取消收藏' : '收藏'}">${r.starred ? '⭐' : '☆'}</button>
          <span class="hd-name" data-id="${r.id}" title="点击可重命名"
                contenteditable="false">${_esc(r.name)}</span>
          <span class="hd-type-badge hd-type-${r.type}">${_esc(r.imageTypeLabel || r.type)}</span>
        </div>
        <div class="hd-preview">${_esc(preview)}…</div>
        <div class="hd-item-bottom">
          <span class="hd-time">${timeStr}</span>
          <div class="hd-actions">
            <button class="hd-btn hd-restore" data-id="${r.id}" title="恢复此配置到左侧面板">↩ 恢复</button>
            <button class="hd-btn hd-copy"    data-id="${r.id}" title="复制 Prompt">📋</button>
            <button class="hd-btn hd-delete"  data-id="${r.id}" title="删除">🗑</button>
          </div>
        </div>
      </div>`
  }

  function _esc(str) {
    return String(str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  }

  // ── 绑定列表内事件 ──────────────────────────────────────────────
  function _bindItemEvents(container) {

    // 星标
    container.querySelectorAll('.hd-star').forEach(el => {
      el.addEventListener('click', () => {
        const starred = HistoryStore.toggleStar(el.dataset.id)
        el.textContent = starred ? '⭐' : '☆'
        el.classList.toggle('starred', starred)
        el.title = starred ? '取消收藏' : '收藏'
        if (_starFilter) render()   // 收藏筛选开启时需刷新列表
      })
    })

    // 复选框（A/B 选择，最多 2 个）
    container.querySelectorAll('.hd-cb').forEach(cb => {
      cb.addEventListener('change', () => {
        const id = cb.dataset.id
        if (cb.checked) {
          if (_compareSet.size >= 2) {
            // 超过则移除最早选中的
            _compareSet.delete([..._compareSet][0])
          }
          _compareSet.add(id)
        } else {
          _compareSet.delete(id)
        }
        render()
      })
    })

    // 重命名（点击 name 进入 contenteditable）
    container.querySelectorAll('.hd-name').forEach(el => {
      el.addEventListener('click', () => {
        el.contentEditable = 'true'
        el.focus()
        const range = document.createRange()
        range.selectNodeContents(el)
        window.getSelection().removeAllRanges()
        window.getSelection().addRange(range)
      })

      const finishEdit = () => {
        el.contentEditable = 'false'
        const newName = el.textContent.trim()
        if (newName) {
          HistoryStore.update(el.dataset.id, { name: newName })
        } else {
          // 还原
          const rec = HistoryStore.getAll().find(r => r.id === el.dataset.id)
          if (rec) el.textContent = rec.name
        }
      }

      el.addEventListener('blur', finishEdit)
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter')  { e.preventDefault(); el.blur() }
        if (e.key === 'Escape') { el.contentEditable = 'false' }
      })
    })

    // 恢复
    container.querySelectorAll('.hd-restore').forEach(btn => {
      btn.addEventListener('click', () => {
        const rec = HistoryStore.getAll().find(r => r.id === btn.dataset.id)
        if (rec && typeof window.restoreFromHistory === 'function') {
          window.restoreFromHistory(rec)
          close()
        }
      })
    })

    // 复制 Prompt
    container.querySelectorAll('.hd-copy').forEach(btn => {
      btn.addEventListener('click', () => {
        const rec = HistoryStore.getAll().find(r => r.id === btn.dataset.id)
        if (!rec) return
        const text = rec.negativePrompt
          ? `${rec.prompt}\n\nNegative: ${rec.negativePrompt}`
          : rec.prompt
        if (navigator.clipboard) {
          navigator.clipboard.writeText(text)
        } else {
          const ta = document.createElement('textarea')
          ta.value = text
          ta.style.cssText = 'position:fixed;opacity:0'
          document.body.appendChild(ta)
          ta.select()
          document.execCommand('copy')
          document.body.removeChild(ta)
        }
        const orig = btn.textContent
        btn.textContent = '✅'
        setTimeout(() => { btn.textContent = orig }, 1500)
      })
    })

    // 删除
    container.querySelectorAll('.hd-delete').forEach(btn => {
      btn.addEventListener('click', () => {
        HistoryStore.remove(btn.dataset.id)
        _compareSet.delete(btn.dataset.id)
        render()
      })
    })
  }

  // ── 初始化（DOMContentLoaded 后调用一次）──────────────────────
  function init() {
    // 打开按钮（topnav）
    const openBtn = document.getElementById('open-history-btn')
    if (openBtn) openBtn.addEventListener('click', open)

    // 关闭按钮 + 遮罩点击
    document.getElementById('hd-close').addEventListener('click', close)
    document.getElementById('history-drawer-overlay').addEventListener('click', close)

    // 搜索
    document.getElementById('hd-search').addEventListener('input', e => {
      _searchQuery = e.target.value.trim()
      render()
    })

    // 图类型筛选标签
    document.getElementById('hd-type-filter').addEventListener('click', e => {
      const btn = e.target.closest('.hd-filter-btn')
      if (!btn) return
      document.querySelectorAll('#hd-type-filter .hd-filter-btn').forEach(b => b.classList.remove('active'))
      btn.classList.add('active')
      _typeFilter = btn.dataset.type
      render()
    })

    // 收藏筛选切换
    document.getElementById('hd-star-filter').addEventListener('click', () => {
      _starFilter = !_starFilter
      document.getElementById('hd-star-filter').classList.toggle('active', _starFilter)
      render()
    })

    // A/B 对比
    document.getElementById('hd-compare-btn').addEventListener('click', () => {
      if (_compareSet.size !== 2) return
      const ids = [..._compareSet]
      const all = HistoryStore.getAll()
      const a   = all.find(r => r.id === ids[0])
      const b   = all.find(r => r.id === ids[1])
      if (a && b && typeof HistoryCompare !== 'undefined') {
        HistoryCompare.open(a, b)
      }
    })
  }

  return { open, close, render, init }
})()

if (typeof module !== 'undefined') module.exports = { HistoryDrawer }
