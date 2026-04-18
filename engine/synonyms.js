// synonyms.js — 双语同义词随机抽取（§13.2 升级：权重锁 + 词组锁，返回 {en,zh}）

/**
 * 从参数对象中随机抽取某个层级的同义词，返回双语对象 {en, zh}
 *
 * §13.2 规则：
 *  - weightLevel === 'highest'  → 权重锁：绝不替换，返回固定值
 *  - param.lockPhrase === true  → 词组锁：任意权重级别都不替换
 *  - weightLevel === 'high'     → 半开放：只从 synonyms.safe 安全池替换
 *  - weightLevel === 'medium'/'low' → 开放：从 synonyms.full 完整词库替换
 *
 * @param {Object} param       - 参数对象（来自 options.js 的 option 条目）
 * @param {string} weightLevel - 权重级别：'highest'|'high'|'medium'|'low'
 * @returns {{en: string, zh: string}}
 */
function pickSynonym(param, weightLevel) {
  const fixed = param.text || { en: param.en || param.label || '', zh: param.label || '' }

  // ── 权重锁：highest 级别绝不替换 ──────────────────────────
  if (weightLevel === 'highest') return fixed

  // ── 词组锁：lockPhrase=true 任何权重都不替换 ──────────────
  if (param.lockPhrase) return fixed

  // ── high 权重：只从 safe 安全池替换 ──────────────────────
  if (weightLevel === 'high') {
    if (param.synonyms?.safe?.length) {
      const pool = param.synonyms.safe
      return pool[Math.floor(Math.random() * pool.length)]
    }
    return fixed
  }

  // ── medium / low：从 full 完整词库随机替换 ────────────────
  if (param.synonyms?.full?.length) {
    const pool = param.synonyms.full
    return pool[Math.floor(Math.random() * pool.length)]
  }

  return fixed
}

if (typeof module !== 'undefined') {
  module.exports = { pickSynonym }
}
