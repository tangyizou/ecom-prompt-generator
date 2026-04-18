// grouper.js — 将评分后的参数按语义组分组

/**
 * 将评分后的参数重新归入4个语义组
 * @param {Array} scoredParams
 * @returns {Object} { subject:[], style:[], shot:[], constraint:[] }
 */
function groupBySemantics(scoredParams) {
  const groups = { subject: [], style: [], shot: [], constraint: [] }
  for (const p of scoredParams) {
    const group = SEMANTIC_GROUP[p.fieldId]
    if (group && groups[group]) {
      groups[group].push(p)
    }
  }
  return groups
}

if (typeof module !== 'undefined') {
  module.exports = { groupBySemantics }
}
