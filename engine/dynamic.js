// dynamic.js — 动态模式 Gemini API 调用（§13.3 三档变体）

// ── §13.3 词汇级提示词（原有行为，仅替换词汇） ─────────────────────────────
const DYNAMIC_SYSTEM_PROMPT_LEXICAL = `You are a professional AI image generation prompt specialist for fashion e-commerce.

You will receive a structured English prompt with 4 segments (Subject, Style/Atmosphere, Shot/Technique, Constraint).

Your task:
1. Keep the exact 4-segment structure and paragraph breaks unchanged
2. Only rewrite the descriptive and atmospheric vocabulary in segments 1-3
3. The last segment (Constraint — starting with "Ensure" or "STRICTLY PROHIBITED") must be copied EXACTLY as-is, word for word
4. Do NOT change: color descriptions, garment details, model specifications, measurements, ratios, any numbers
5. Only vary: scene atmosphere words, light quality descriptions, style adjectives, posture feeling words, space mood words
6. Output only the rewritten prompt, no explanations, no preamble

The goal is natural vocabulary variation that produces different visual results while preserving all technical requirements.`

// ── §13.3 结构级提示词（重写句式结构，词汇必须显著不同） ──────────────────
const DYNAMIC_SYSTEM_PROMPT_STRUCTURAL = `You are a professional AI image generation prompt specialist for fashion e-commerce.

You will receive a structured English prompt with 4 segments (Subject, Style/Atmosphere, Shot/Technique, Constraint).

ALLOWED changes:
- Rewrite sentence structure across all segments 1-3 (e.g., change "X with Y" → "Y-accented X", invert clause order, use participial phrases)
- Change vocabulary substantially — use different synonyms, descriptors, and phrasing patterns
- Vary rhythm: mix long and short clauses differently from the original
- Reorder descriptors within a semantic group if doing so creates a new emphasis

STRICTLY PROHIBITED:
- Any garment details, color names, fabric types, or model specifications must NOT change
- Do NOT add new garment elements that weren't in the original
- The last segment (Constraint — starting with "Ensure" or "STRICTLY PROHIBITED") must be copied EXACTLY as-is
- Do NOT change: measurements, ratios, numbers, aspect ratios

Output only the rewritten prompt, no explanations, no preamble.

The goal is a prompt that reads structurally fresh — different clause ordering, different sentence rhythm — while encoding the same visual requirements.`

// ── §13.3 构图级提示词（更换镜头角度与视觉叙事） ──────────────────────────
const DYNAMIC_SYSTEM_PROMPT_COMPOSITIONAL = `You are a professional AI image generation prompt specialist for fashion e-commerce.

You will receive a structured English prompt with 4 segments (Subject, Style/Atmosphere, Shot/Technique, Constraint).

ALLOWED changes:
- Change camera angle or perspective description (e.g., "eye-level" → "slight low angle", "frontal" → "three-quarter view")
- Modify spatial depth cues and compositional framing (e.g., "centered" → "off-center rule-of-thirds placement")
- Adjust light direction or quality to match the new angle (e.g., "front-lit" → "side-lit with rim highlight")
- Shift the visual narrative tone while keeping the same scene (e.g., "editorial confidence" → "candid natural ease")
- Vary background use or negative space to create a different compositional weight

STRICTLY PROHIBITED:
- Garment identity, color, fabric, and all physical garment details must be preserved exactly
- Model specifications (if present) must remain unchanged
- Do NOT add props, locations, or elements not implied by the original
- The last segment (Constraint — starting with "Ensure" or "STRICTLY PROHIBITED") must be copied EXACTLY as-is
- Do NOT change: measurements, ratios, numbers

Output only the rewritten prompt, no explanations, no preamble.

The goal is a compositionally distinct image — different viewing angle, different spatial storytelling — that would require the AI to generate a noticeably different framing while dressing the same garment.`

// ── 模式 → 系统提示词映射 ─────────────────────────────────────────────────
const DYNAMIC_PROMPTS = {
  lexical:       DYNAMIC_SYSTEM_PROMPT_LEXICAL,
  structural:    DYNAMIC_SYSTEM_PROMPT_STRUCTURAL,
  compositional: DYNAMIC_SYSTEM_PROMPT_COMPOSITIONAL
}

// ── 模式 → temperature 映射（构图级需要更高创意度） ──────────────────────
const DYNAMIC_TEMPERATURES = {
  lexical:       0.75,
  structural:    0.85,
  compositional: 0.95
}

/**
 * 调用 Gemini API 生成动态变体（§13.3 三档模式）
 * @param {string} basePrompt - 静态模式生成的基础 prompt
 * @param {string} apiKey     - 用户提供的 Gemini API Key
 * @param {string} mode       - 变体模式：'lexical' | 'structural' | 'compositional'（默认 'structural'）
 * @returns {Promise<string>} 变体 prompt 文本
 */
async function generateDynamicVariant(basePrompt, apiKey, mode = 'structural') {
  if (!apiKey || !apiKey.trim()) {
    throw new Error('请先填入 Gemini API Key')
  }

  const systemPrompt = DYNAMIC_PROMPTS[mode] || DYNAMIC_PROMPTS.structural
  const temperature  = DYNAMIC_TEMPERATURES[mode] ?? 0.85

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey.trim()}`

  const body = {
    system_instruction: {
      parts: [{ text: systemPrompt }]
    },
    contents: [{
      parts: [{ text: basePrompt }]
    }],
    generationConfig: {
      temperature,
      maxOutputTokens: 700,
      topP: 0.9
    }
  }

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    const msg = err?.error?.message || `HTTP ${response.status}`
    throw new Error(`Gemini API 错误: ${msg}`)
  }

  const data = await response.json()
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text
  if (!text) throw new Error('Gemini 返回内容为空')
  return text.trim()
}

if (typeof module !== 'undefined') {
  module.exports = { generateDynamicVariant }
}
