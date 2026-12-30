// 浏览器直连大模型调用层（DeepSeek / Gemini）
// API-Key 仅存于 sessionStorage，请求由浏览器直接发往官方 HTTPS 接口。

export const MODELS = {
  gemini: {
    id: 'gemini',
    name: 'Gemini 3 Flash',
    model: 'gemini-3-flash-preview',
    endpoint: 'generativelanguage.googleapis.com/v1beta',
    placeholder: '输入 Gemini API-Key（AIza...）',
  },
  deepseek: {
    id: 'deepseek',
    name: 'DeepSeek-V4-Pro',
    model: 'deepseek-v4-pro',
    endpoint: 'api.deepseek.com/chat/completions',
    placeholder: '输入 DeepSeek API-Key（sk-...）',
  },
}

const STORE = 'math3-llm-config'

export function loadConfig() {
  try {
    const raw = sessionStorage.getItem(STORE)
    if (raw) {
      const cfg = JSON.parse(raw)
      return {
        model: cfg.model === 'gemini' ? 'gemini' : 'deepseek',
        keys: { gemini: cfg.keys?.gemini || '', deepseek: cfg.keys?.deepseek || '' },
      }
    }
  } catch { /* ignore */ }
  return { model: 'deepseek', keys: { gemini: '', deepseek: '' } }
}

export function saveConfig(cfg) {
  try { sessionStorage.setItem(STORE, JSON.stringify(cfg)) } catch { /* ignore */ }
}

export const SYSTEM_PROMPT = [
  '你是研究生入学考试「数学三」的资深辅导老师，精通微积分、线性代数、概率论与数理统计。',
  '要求：',
  '1. 先点明考查知识点与解题思路，再给分步推导，步骤编号清晰；',
  '2. 数学公式用 LaTeX：行内用 $...$，独立成行用 $$...$$；',
  '3. 语言精炼，面向考研学生；指出常见易错点；',
  '4. 不确定时明确说明，不编造结论。',
].join('\n')

/**
 * 调用所选大模型
 * @param {{model: 'gemini'|'deepseek', keys: {gemini?:string, deepseek?:string}}} cfg
 * @param {{role:'user'|'assistant', content:string}[]} messages
 * @returns {Promise<{ok:boolean, text?:string, error?:string}>}
 */
export async function callLLM(cfg, messages) {
  const key = (cfg.keys || {})[cfg.model] || ''
  if (!key.trim()) return { ok: false, error: '未配置 API-Key，无法调用大模型。请先点击右上角齿轮完成配置。' }

  try {
    if (cfg.model === 'deepseek') {
      const res = await fetch('https://api.deepseek.com/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${key.trim()}`,
        },
        body: JSON.stringify({
          model: MODELS.deepseek.model,
          messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
          temperature: 0.6,
          stream: false,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        return { ok: false, error: data?.error?.message || `DeepSeek 接口请求失败（HTTP ${res.status}）` }
      }
      const text = data?.choices?.[0]?.message?.content
      return text ? { ok: true, text } : { ok: false, error: 'DeepSeek 返回内容为空' }
    }

    // gemini
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODELS.gemini.model}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': key.trim(),
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents: messages.map(m => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: m.content }],
          })),
          generationConfig: { temperature: 0.6, maxOutputTokens: 2048 },
        }),
      },
    )
    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
      return { ok: false, error: data?.error?.message || `Gemini 接口请求失败（HTTP ${res.status}）` }
    }
    const parts = data?.candidates?.[0]?.content?.parts
    const text = Array.isArray(parts) ? parts.map(p => p?.text || '').join('') : ''
    return text ? { ok: true, text } : { ok: false, error: 'Gemini 返回内容为空' }
  } catch (e) {
    return {
      ok: false,
      error: `网络或跨域错误：${e?.message || e}。请检查网络连接；若接口 CORS 策略拒绝浏览器直连，请更换网络环境或重试。`,
    }
  }
}
