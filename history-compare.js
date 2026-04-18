// history-compare.js — A/B 对比弹窗

const HistoryCompare = (() => {

  // ── 文本词级 diff ───────────────────────────────────────────────
  /**
   * 将文本按「词」拆分（中文单字 + 英文/数字连续块 + 标点）
   */
  function _tokenize(text) {
    // 匹配：连续英文数字、单个中文字符、单个其他字符
    return text.match(/[A-Za-z0-9]+|[\u4e00-\u9fa5]|[^\s]/g) || []
  }

  /**
   * 词级 diff：返回带 <mark> 高亮的 HTML 字符串对
   * 相同部分不高亮，不同部分用 <mark> 包裹
   */
  function _diffWords(textA, textB) {
    const tokA = _tokenize(textA)
    const tokB = _tokenize(textB)

    // 最长公共子序列（LCS）— 简化为行级 DP，n ≤ 500 时完全可接受
    const la = tokA.length, lb = tokB.length
    const dp = Array.from({ length: la + 1 }, () => new Array(lb + 1).fill(0))
    for (let i = 1; i <= la; i++) {
      for (let j = 1; j <= lb; j++) {
        dp[i][j] = tokA[i - 1] === tokB[j - 1]
          ? dp[i - 1][j - 1] + 1
          : Math.max(dp[i - 1][j], dp[i][j - 1])
      }
    }

    // 回溯公共序列位置
    const commonA = new Array(la).fill(false)
    const commonB = new Array(lb).fill(false)
    let i = la, j = lb
    while (i > 0 && j > 0) {
      if (tokA[i - 1] === tokB[j - 1]) {
        commonA[i - 1] = true
        commonB[j - 1] = true
        i--; j--
      } else if (dp[i - 1][j] >= dp[i][j - 1]) {
        i--
      } else {
        j--
      }
    }

    const _build = (toks, flags) =>
      toks.map((t, idx) => {
        const safe = t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        return flags[idx] ? safe : `<mark>${safe}</mark>`
      }).join('')

    return {
      hlA: _build(tokA, commonA),
      hlB: _build(tokB, commonB)
    }
  }

  // ── 参数对比表 ──────────────────────────────────────────────────
  function _renderParamDiff(a, b) {
    const fvA = a.fieldValues || {}
    const fvB = b.fieldValues || {}
    const allKeys = new Set([...Object.keys(fvA), ...Object.keys(fvB)])

    const rows = []
    for (const key of allKeys) {
      const vA = fvA[key]
      const vB = fvB[key]
      if (vA === vB) continue   // 相同则跳过
      const valA = Array.isArray(vA) ? vA.join(', ') : (vA || '—')
      const valB = Array.isArray(vB) ? vB.join(', ') : (vB || '—')
      rows.push(`
        <tr>
          <td class="hc-param-key">${_esc(key)}</td>
          <td class="hc-param-a">${_esc(valA)}</td>
          <td class="hc-param-b">${_esc(valB)}</td>
        </tr>`)
    }

    if (!rows.length) {
      return '<p class="hc-no-diff">参数配置完全相同</p>'
    }

    return `
      <table class="hc-param-table">
        <thead>
          <tr>
            <th>参数</th>
            <th class="hc-col-a">版本 A</th>
            <th class="hc-col-b">版本 B</th>
          </tr>
        </thead>
        <tbody>${rows.join('')}</tbody>
      </table>`
  }

  function _esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  }

  // ── 打开弹窗 ────────────────────────────────────────────────────
  function open(recordA, recordB) {
    const modal = document.getElementById('history-compare-modal')
    if (!modal) return

    // 填标题
    const titleEl = modal.querySelector('.hc-title')
    if (titleEl) {
      titleEl.textContent = `对比：${recordA.name}  vs  ${recordB.name}`
    }

    // Prompt diff
    const { hlA, hlB } = _diffWords(recordA.prompt, recordB.prompt)
    const promptA = modal.querySelector('.hc-prompt-a')
    const promptB = modal.querySelector('.hc-prompt-b')
    if (promptA) promptA.innerHTML = hlA
    if (promptB) promptB.innerHTML = hlB

    // Negative prompt diff（可选）
    const negSection = modal.querySelector('.hc-neg-section')
    if (negSection) {
      if (recordA.negativePrompt || recordB.negativePrompt) {
        const { hlA: nA, hlB: nB } = _diffWords(
          recordA.negativePrompt || '',
          recordB.negativePrompt || ''
        )
        const negA = modal.querySelector('.hc-neg-a')
        const negB = modal.querySelector('.hc-neg-b')
        if (negA) negA.innerHTML = nA || '<em class="hc-none">（无）</em>'
        if (negB) negB.innerHTML = nB || '<em class="hc-none">（无）</em>'
        negSection.style.display = ''
      } else {
        negSection.style.display = 'none'
      }
    }

    // 参数差异表
    const paramArea = modal.querySelector('.hc-param-area')
    if (paramArea) paramArea.innerHTML = _renderParamDiff(recordA, recordB)

    // 恢复按钮绑定（每次 open 重新绑定）
    const restoreA = modal.querySelector('.hc-restore-a')
    const restoreB = modal.querySelector('.hc-restore-b')
    if (restoreA) {
      restoreA.onclick = () => {
        if (typeof window.restoreFromHistory === 'function') {
          window.restoreFromHistory(recordA)
        }
        close()
        if (typeof HistoryDrawer !== 'undefined') HistoryDrawer.close()
      }
    }
    if (restoreB) {
      restoreB.onclick = () => {
        if (typeof window.restoreFromHistory === 'function') {
          window.restoreFromHistory(recordB)
        }
        close()
        if (typeof HistoryDrawer !== 'undefined') HistoryDrawer.close()
      }
    }

    modal.classList.add('open')
    document.getElementById('history-compare-overlay')?.classList.add('visible')
  }

  // ── 关闭弹窗 ────────────────────────────────────────────────────
  function close() {
    document.getElementById('history-compare-modal')?.classList.remove('open')
    document.getElementById('history-compare-overlay')?.classList.remove('visible')
  }

  // ── 初始化 ──────────────────────────────────────────────────────
  function init() {
    document.getElementById('hc-close')?.addEventListener('click', close)
    document.getElementById('history-compare-overlay')?.addEventListener('click', close)
  }

  return { open, close, init }
})()

if (typeof module !== 'undefined') module.exports = { HistoryCompare }
