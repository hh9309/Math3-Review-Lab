import React, { useState, useRef, useEffect, useMemo } from 'react'
import { Card, SectionHeader, Tag, M, Empty } from '../ui'
import { AI_QA } from '../data/practice'
import { MODELS, loadConfig, saveConfig, callLLM } from '../llm'

const GREETING = {
  role: 'ai',
  id: 'g',
  text: '你好，我是数学三 AI 辅导员 👋\n\n我可以帮你：拆解解题思路、推导公式定理、针对薄弱点给复习建议。\n\n⚠️ 首次使用请先点击右上角 ⚙ 配置大模型（手工输入 API-Key → 选择模型 → 确认），未配置前无法调用大模型。',
}

const QUICK = ['极限怎么算快？', '中值定理证明没思路', '二重积分何时用极坐标？', '含参方程组怎么讨论？', '二次型正定怎么判？', '最大似然一定求导吗？', '贝叶斯公式怎么用？', '幂级数求和套路？']

// —— 富文本：$...$ / $$...$$ 走 KaTeX ——
function RichText({ text }) {
  const parts = useMemo(() => String(text || '').split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g), [text])
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith('$$') && p.endsWith('$$') && p.length > 4) return <M key={i} tex={p.slice(2, -2)} block />
        if (p.startsWith('$') && p.endsWith('$') && p.length > 2) return <M key={i} tex={p.slice(1, -1)} />
        return <span key={i} className="whitespace-pre-wrap">{p}</span>
      })}
    </>
  )
}

function GearIcon({ className = 'w-[18px] h-[18px]' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3.1" />
      <path d="M12 2.2v2.4M12 19.4v2.4M2.2 12h2.4M19.4 12h2.4M5 5l1.7 1.7M17.3 17.3L19 19M19 5l-1.7 1.7M6.7 17.3L5 19" />
    </svg>
  )
}

// —— 大模型设置弹窗 ——
function LLMSettings({ open, onClose, cfg, onConfirm }) {
  const [draftModel, setDraftModel] = useState(cfg.model)
  const [draftKeys, setDraftKeys] = useState({ ...cfg.keys })
  const [showKey, setShowKey] = useState(false)
  const [err, setErr] = useState('')

  useEffect(() => {
    if (open) {
      setDraftModel(cfg.model)
      setDraftKeys({ ...cfg.keys })
      setErr('')
    }
  }, [open]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!open) return null
  const active = MODELS[draftModel]

  function confirm() {
    const key = (draftKeys[draftModel] || '').trim()
    if (!key) {
      setErr('请先输入 API-Key（必填，未配置前禁止调用）')
      return
    }
    onConfirm({ model: draftModel, keys: { ...draftKeys, [draftModel]: key } })
  }

  return (
    <div className="fixed inset-0 z-[60] bg-black/35 flex items-start justify-center p-4 overflow-y-auto" onClick={onClose}>
      <div
        className="bg-card rounded-2xl shadow-lift w-full max-w-[580px] mt-[7vh] fade-up"
        onClick={e => e.stopPropagation()}
      >
        {/* 标题 */}
        <div className="flex items-center gap-2.5 px-6 pt-6 pb-1">
          <span className="text-ink"><GearIcon className="w-5 h-5" /></span>
          <h3 className="text-lg font-semibold text-ink">大模型设置（浏览器直连调用）</h3>
          <button
            onClick={onClose}
            className="ml-auto w-8 h-8 rounded-lg text-muted hover:bg-paper hover:text-ink flex items-center justify-center text-lg"
            aria-label="关闭"
          >
            ×
          </button>
        </div>

        <div className="px-6 pb-6 space-y-5">
          {/* 1. API-Key */}
          <div>
            <div className="text-sm font-medium text-ink">1. 手工输入 API-Key<span className="text-calc">（必填，未配置前禁止调用）</span></div>
            <div className="mt-2.5 relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={draftKeys[draftModel] || ''}
                onChange={e => { setDraftKeys(k => ({ ...k, [draftModel]: e.target.value })); setErr('') }}
                placeholder={active.placeholder}
                className="w-full px-4 py-3 pr-11 rounded-xl border border-line bg-paper/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#16796c]/30 focus:border-[#16796c]/50"
                autoComplete="off"
              />
              <button
                type="button"
                onClick={() => setShowKey(s => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
                title={showKey ? '隐藏' : '显示'}
              >
                <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z" />
                  <circle cx="12" cy="12" r="2.8" />
                </svg>
              </button>
            </div>
            {err && <div className="mt-1.5 text-xs text-calc">{err}</div>}
            <div className="mt-1.5 text-[11px] text-muted">
              切换模型时此处会显示对应模型的 Key（两个模型的 Key 分别记忆）。
            </div>
          </div>

          {/* 2. 选择大模型 */}
          <div>
            <div className="text-sm font-medium text-ink">2. 选择大模型</div>
            <div className="mt-2.5 space-y-2.5">
              {Object.values(MODELS).map(m => {
                const sel = draftModel === m.id
                return (
                  <button
                    key={m.id}
                    onClick={() => { setDraftModel(m.id); setErr('') }}
                    className={`w-full text-left rounded-xl border px-4 py-3.5 transition-all flex items-start gap-3 ${
                      sel ? 'border-[#3c9e8c] bg-[#f0faf7]' : 'border-line bg-card hover:border-[#3c9e8c]/50'
                    }`}
                  >
                    <div className="flex-1">
                      <div className="font-medium text-ink">{m.name}</div>
                      <div className="mt-1 text-xs text-muted num">{m.model} · {m.endpoint}</div>
                    </div>
                    {sel && (
                      <span className="text-[#16796c] text-lg leading-none mt-0.5">✓</span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* 安全提示 */}
          <div className="rounded-xl bg-paper border border-line px-4 py-3 text-xs text-muted leading-relaxed">
            安全提示：API-Key 仅保存于当前浏览器会话（sessionStorage），由浏览器直接向所选模型官方接口发起 HTTPS 请求，不会经过或存储于第三方服务器。
          </div>
        </div>

        {/* 底部按钮 */}
        <div className="flex items-center justify-end gap-2.5 px-6 pb-6">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-line text-sm text-muted hover:border-primary/40 hover:text-ink"
          >
            取消
          </button>
          <button
            onClick={confirm}
            className="px-6 py-2.5 rounded-xl bg-[#16796c] text-white text-sm font-medium hover:bg-[#12655a] transition-colors"
          >
            3. 确认大模型
          </button>
        </div>
      </div>
    </div>
  )
}

export default function AITutor() {
  const [cfg, setCfg] = useState(loadConfig)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [msgs, setMsgs] = useState([GREETING])
  const [history, setHistory] = useState([]) // 发给大模型的上下文
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [notice, setNotice] = useState('')
  const bottomRef = useRef(null)

  const hasKey = !!((cfg.keys || {})[cfg.model] || '').trim()
  const active = MODELS[cfg.model]

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [msgs, loading])

  function confirmCfg(next) {
    setCfg(next)
    saveConfig(next)
    setSettingsOpen(false)
    setNotice('')
    setMsgs(m => [...m, {
      role: 'ai',
      id: `sys${Date.now()}`,
      text: `✅ 已确认大模型：${MODELS[next.model].name}（${MODELS[next.model].model}）\nAPI-Key 已保存于当前浏览器会话，现在可以直接提问了。`,
    }])
  }

  async function ask(text) {
    const t = (text || '').trim()
    if (!t || loading) return

    // 未配置 API-Key → 禁止调用，引导配置
    if (!hasKey) {
      setNotice('尚未配置大模型 API-Key，无法调用大模型。请先完成「手工输入 API-Key → 选择大模型 → 确认大模型」。')
      setSettingsOpen(true)
      return
    }

    setNotice('')
    const userMsg = { role: 'user', id: `u${Date.now()}`, text: t }
    setMsgs(m => [...m, userMsg])
    setInput('')
    setLoading(true)

    const payload = [...history.slice(-6), { role: 'user', content: t }]
    const res = await callLLM(cfg, payload)

    setLoading(false)
    if (res.ok) {
      setHistory(h => [...h.slice(-6), { role: 'user', content: t }, { role: 'assistant', content: res.text }])
      setMsgs(m => [...m, { role: 'ai', id: `a${Date.now()}`, llm: true, text: res.text }])
    } else {
      setMsgs(m => [...m, { role: 'error', id: `e${Date.now()}`, text: res.error }])
    }
  }

  return (
    <div className="fade-up space-y-6">
      <SectionHeader
        no="10"
        title="AI 数学解题与个性化辅导"
        sub="大模型解题思路提示、公式推导、步骤解析与个性化答疑 —— 浏览器直连调用，先配 Key 再提问"
        right={
          <div className="flex items-center gap-2.5">
            {/* 模型状态切片 */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border border-line bg-card text-xs">
              <span className={`w-1.5 h-1.5 rounded-full ${hasKey ? 'bg-[#16796c]' : 'bg-gray-300'}`} />
              <span className="text-muted">
                {hasKey ? `${active.name} · 已配置` : '未配置大模型'}
              </span>
            </div>
            {/* 小齿轮设置图标（标题最右侧） */}
            <button
              onClick={() => setSettingsOpen(true)}
              title="大模型设置"
              className="w-9 h-9 rounded-lg border border-line bg-card text-muted hover:text-[#16796c] hover:border-[#16796c]/50 flex items-center justify-center transition-colors"
            >
              <GearIcon />
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* 对话框 */}
        <Card className="lg:col-span-2 flex flex-col overflow-hidden" style={{ minHeight: 580 }}>
          <div className="px-5 py-3.5 border-b border-line flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center text-sm">AI</div>
            <div className="flex-1">
              <div className="text-sm font-medium text-ink">数学三 · AI 辅导员</div>
              <div className="text-xs text-muted flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${hasKey ? 'bg-[#16796c]' : 'bg-gray-300'}`} />
                {hasKey ? `${active.name}（${active.model}）· 直连就绪` : '未配置 · 点击右上角 ⚙ 配置大模型'}
              </div>
            </div>
            <button
              onClick={() => setSettingsOpen(true)}
              className="px-3 py-1.5 rounded-lg border border-line text-xs text-muted hover:text-[#16796c] hover:border-[#16796c]/50 flex items-center gap-1.5"
            >
              <GearIcon className="w-3.5 h-3.5" /> 大模型设置
            </button>
          </div>

          {/* 消息流 */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4" style={{ maxHeight: 470 }}>
            {msgs.map(m => {
              if (m.role === 'user') {
                return (
                  <div key={m.id} className="flex justify-end">
                    <div className="max-w-[85%] rounded-2xl rounded-br-md px-4 py-3 text-sm leading-relaxed bg-primary text-white">
                      <div className="whitespace-pre-wrap">{m.text}</div>
                    </div>
                  </div>
                )
              }
              if (m.role === 'error') {
                return (
                  <div key={m.id} className="flex justify-start">
                    <div className="max-w-[85%] rounded-2xl rounded-bl-md px-4 py-3 text-sm leading-relaxed bg-[#faeeee] border border-[#f0d7d6] text-[#b0524f]">
                      <div className="font-medium mb-1">⚠ 调用失败</div>
                      <div className="whitespace-pre-wrap">{m.text}</div>
                    </div>
                  </div>
                )
              }
              return (
                <div key={m.id} className="flex justify-start">
                  <div className="max-w-[88%] rounded-2xl rounded-bl-md px-4 py-3 text-sm leading-relaxed bg-paper border border-line text-ink">
                    {m.llm && (
                      <div className="flex items-center gap-1.5 text-[10px] text-[#16796c] mb-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16796c]" />
                        {active.name} · 大模型回答
                      </div>
                    )}
                    {m.llm ? <RichText text={m.text} /> : <div className="whitespace-pre-wrap">{m.text}</div>}
                  </div>
                </div>
              )
            })}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-md px-4 py-3 text-sm bg-paper border border-line text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16796c] animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16796c] animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16796c] animate-bounce" style={{ animationDelay: '300ms' }} />
                    <span className="ml-1">{active.name} 正在思考…</span>
                  </span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* 快捷提问切片 */}
          <div className="px-5 py-3 border-t border-line">
            <div className="text-xs text-muted mb-2">高频提问</div>
            <div className="flex flex-wrap gap-1.5">
              {QUICK.map(q => (
                <Tag key={q} tone="default" onClick={() => ask(q)}>{q}</Tag>
              ))}
            </div>
          </div>

          {/* 提示条 */}
          {notice && (
            <div className="mx-5 mt-1 mb-1 flex items-start gap-2 rounded-lg bg-[#faf3e7] border border-[#efdfc3] px-3.5 py-2.5 text-xs text-[#9a6c2c] fade-up">
              <span>{notice}</span>
              <button onClick={() => setNotice('')} className="ml-auto text-[#9a6c2c]/70 hover:text-[#9a6c2c]">×</button>
            </div>
          )}

          {/* 输入 */}
          <div className="px-5 py-3.5 border-t border-line flex gap-2">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && ask(input)}
              placeholder={hasKey ? `向 ${active.name} 提问，例如：极限 1^∞ 怎么处理？` : '请先点击右上角 ⚙ 配置 API-Key 后提问'}
              className="flex-1 px-4 py-2.5 rounded-xl border border-line bg-paper/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary/25 disabled:opacity-60"
            />
            <button
              onClick={() => ask(input)}
              disabled={loading}
              className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary-dark transition-colors disabled:opacity-50"
            >
              {loading ? '发送中…' : '发送'}
            </button>
          </div>
        </Card>

        {/* 侧栏 */}
        <div className="space-y-5">
          {/* 配置状态卡片 */}
          <Card className="p-5">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium text-ink">⚙ 大模型连接</div>
              <button
                onClick={() => setSettingsOpen(true)}
                className="text-xs text-primary hover:underline"
              >
                {hasKey ? '修改配置' : '去配置'}
              </button>
            </div>
            <div className={`mt-3 rounded-xl border px-3.5 py-3 text-xs leading-relaxed ${hasKey ? 'border-[#d5e7dc] bg-[#f6faf8]' : 'border-line bg-paper/60'}`}>
              {hasKey ? (
                <>
                  <div className="flex items-center gap-1.5 text-[#16796c] font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16796c]" /> 已连接：{active.name}
                  </div>
                  <div className="mt-1.5 text-muted num">{active.model} · {active.endpoint}</div>
                  <div className="mt-1.5 text-muted">API-Key：{'•'.repeat(8)}{((cfg.keys || {})[cfg.model] || '').slice(-4)}</div>
                </>
              ) : (
                <>
                  <div className="text-muted font-medium">未配置，调用已锁定 🔒</div>
                  <div className="mt-1.5 text-muted">
                    三步启用：① 手工输入 API-Key ② 选择大模型 ③ 确认大模型。
                  </div>
                </>
              )}
            </div>
            <div className="mt-3 text-[11px] text-muted leading-relaxed">
              安全提示：Key 仅存 sessionStorage，浏览器直连官方 HTTPS 接口，不经过第三方服务器。
            </div>
          </Card>

          <Card className="p-5">
            <div className="text-sm font-medium text-ink mb-3">🎓 苏格拉底式提问法</div>
            <p className="text-xs text-muted leading-relaxed">提问前先完成这三步，辅导效果翻倍：</p>
            <div className="mt-3 space-y-2">
              {['这道题考的是哪一章？', '我卡在哪一步？是概念还是计算？', '类似的题我见过吗？当时怎么做的？'].map((t, i) => (
                <div key={i} className="flex items-start gap-2 text-xs">
                  <span className="w-5 h-5 rounded-full bg-primary-soft text-primary flex items-center justify-center num shrink-0">{i + 1}</span>
                  <span className="text-muted leading-relaxed">{t}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <div className="text-sm font-medium text-ink mb-3">📚 提问灵感索引</div>
            <div className="space-y-1.5 max-h-[240px] overflow-y-auto">
              {AI_QA.map(qa => (
                <button
                  key={qa.id}
                  onClick={() => ask(qa.title)}
                  className="w-full text-left px-3 py-2 rounded-lg border border-line/70 text-xs text-ink hover:border-primary/40 hover:bg-primary-softer/40 transition-colors"
                >
                  {qa.title}
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* 大模型设置弹窗 */}
      <LLMSettings
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        cfg={cfg}
        onConfirm={confirmCfg}
      />
    </div>
  )
}
