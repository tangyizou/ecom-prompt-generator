// scorer.js — 对已选参数进行评分

/**
 * 对每个选中的参数计算最终得分
 * finalScore = baseWeight × typeCoefficient
 * @param {Array} selectedParams - [{fieldId, value, optionObj, type}]
 * @param {string} imageType - 'main'|'model'|'scene'|'detail'
 * @returns {Array} scoredParams with .score added
 */
function scoreParams(selectedParams, imageType) {
  return selectedParams
    .map(p => ({
      ...p,
      score: (BASE_WEIGHT[p.fieldId] || 1) * (TYPE_COEFFICIENT[imageType][p.fieldId] || 0)
    }))
    .filter(p => p.score > 0)
}

if (typeof module !== 'undefined') {
  module.exports = { scoreParams }
}
