import React, { useState, useEffect, useRef } from 'react'
import { Card, SectionHeader, Tag, M, StatStrip, MasteryRadar, subjectTone, Empty, Progress } from '../ui'
import { MOCK_QUESTIONS } from '../data/practice'
import { SUBJECTS } from '../data/core'

const TOTAL_MIN = 25

function fmt(sec) {
  const m = Math.floor(sec / 60), s = sec % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export default function MockExam({ onWrong }) {
  const [phase, setPhase] = useState('intro') // intro | exam | result
  const [answers, setAnswers] = useState({})
  const [cur, setCur] = useState(0)
  const [left, setLeft] = useState(TOTAL_MIN * 60)
  const [flagged, setFlagged] = useState(new Set())
  const timerRef = useRef(null)
  const submittedRef = useRef(false)

  useEffect(() => {
    if (phase === 'exam') {
      timerRef.current = setInterval(() => {
        setLeft(t => {
          if (t <= 1) {
            clearInterval(timerRef.current)
            if (!submittedRef.current) {
              submittedRef.current = true
              setTimeout(() => submit(true), 0)
            }
            return 0
          }
          return t - 1
        })
      }, 1000)
      return () => clearInterval(timerRef.current)
    }
  }, [phase])

  const totalScore = MOCK_QUESTIONS.reduce((s, q) => s + q.score, 0)

  function submit(auto = false) {
    clearInterval(timerRef.current)
    submittedRef.current = true
    // 记录错题
    MOCK_QUESTIONS.forEach(q => {
      const mine = answers[q.id]
      if (mine !== undefined && mine !== q.answer && onWrong) {
        onWrong({
          id: `mock-${q.id}-${Date.now()}`,
          qid: q.id,
          stem: q.stem,
          myAnswer: q.options[mine] || '（未作答）',
          rightAnswer: q.options[q.answer],
          cause: auto ? '时间不足' : '概念混淆',
          subject: q.subject,
          chapter: q.chapter,
          date: new Date().toISOString().slice(0, 10),
          note: q.analysis,
        })
      }
    })
    setPhase('result')
  }

  function restart() {
    setAnswers({}); setCur(0); setLeft(TOTAL_MIN * 60); setFlagged(new Set())
    submittedRef.current = false
    setPhase('intro')
  }

  // —— 开考说明 ——
  if (phase === 'intro') {
    return (
      <div className="fade-up space-y-6">
        <SectionHeader
          no="08"
          title="限时模拟考试与智能评测"
          sub="支持模拟组卷、在线答题、自动判分和成绩分析 —— 全程限时，交卷后即时生成评测报告"
        />
        <Card className="p-7">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-white text-2xl">📝</div>
            <h3 className="mt-4 text-xl font-semibold text-ink">数学三 · 限时模拟卷（A 卷）</h3>
            <p className="mt-2 text-sm text-muted">建议在安静环境中一次性完成，严格计时，中途不查资料。</p>

            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                ['题量', `${MOCK_QUESTIONS.length} 题`],
                ['总分', `${totalScore} 分`],
                ['限时', `${TOTAL_MIN} 分钟`],
                ['题型', '单选 + 填空'],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl border border-line bg-paper/50 py-4">
                  <div className="text-xs text-muted">{k}</div>
                  <div className="mt-1 text-lg font-semibold text-ink num">{v}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 text-left rounded-xl border border-line bg-primary-softer/50 p-5">
              <div className="text-sm font-medium text-primary mb-2.5">考试规则</div>
              <ul className="text-sm text-muted space-y-1.5 leading-relaxed list-disc list-inside">
                <li>开考后计时自动开始，时间归零将自动交卷</li>
                <li>可自由切换题号，未作答题目在导航中标记</li>
                <li>支持题目标记（不确定题先跳过）</li>
                <li>交卷后自动判分，错题自动进入错题本（模块 09）</li>
                <li>按学科生成掌握度雷达图与个性化提分建议</li>
              </ul>
            </div>

            <button
              onClick={() => setPhase('exam')}
              className="mt-6 px-8 py-3 rounded-xl bg-primary text-white font-medium shadow-soft hover:bg-primary-dark transition-colors"
            >
              开始考试 · {TOTAL_MIN} 分钟倒计时
            </button>
          </div>
        </Card>
      </div>
    )
  }

  // —— 考试中 ——
  if (phase === 'exam') {
    const q = MOCK_QUESTIONS[cur]
    const answeredCount = Object.keys(answers).length
    return (
      <div className="fade-up space-y-5">
        {/* 状态条 */}
        <Card className="px-5 py-3.5">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${left < 300 ? 'bg-red-500 animate-pulse' : 'bg-prob'}`} />
              <span className="text-sm text-muted">剩余时间</span>
              <span className={`text-xl font-semibold num ${left < 300 ? 'text-red-500' : 'text-ink'}`}>{fmt(left)}</span>
            </div>
            <div className="flex-1 min-w-[180px]">
              <Progress value={(answeredCount / MOCK_QUESTIONS.length) * 100} color="#44618d" height={6} label={`作答进度 ${answeredCount}/${MOCK_QUESTIONS.length}`} />
            </div>
            <button
              onClick={() => submit(false)}
              className="px-5 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-dark transition-colors"
            >
              交卷并判分
            </button>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
          {/* 答题区 */}
          <Card className="lg:col-span-3 p-6">
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-1 rounded-lg bg-primary text-white text-sm font-semibold num">
                {String(cur + 1).padStart(2, '0')}
              </span>
              <Tag tone={subjectTone(q.subject)}>{SUBJECTS.find(s => s.id === q.subject)?.short}</Tag>
              <Tag tone="gray">{q.type} · {q.point}</Tag>
              <span className="ml-auto text-xs text-muted num">{q.score} 分</span>
            </div>

            <div className="mt-5 text-[15px] text-ink leading-relaxed">
              <M tex={q.stem} block={q.stem.length > 30} />
            </div>

            <div className="mt-5 space-y-2.5">
              {q.options.map((op, i) => {
                const sel = answers[q.id] === i
                return (
                  <button
                    key={i}
                    onClick={() => setAnswers(a => ({ ...a, [q.id]: i }))}
                    className={`w-full flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all ${
                      sel ? 'border-primary bg-primary-soft shadow-soft' : 'border-line hover:border-primary/40'
                    }`}
                  >
                    <span className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs font-medium shrink-0 ${
                      sel ? 'bg-primary text-white border-primary' : 'border-gray-300 text-muted'
                    }`}>
                      {'ABCD'[i]}
                    </span>
                    <span className="text-sm text-ink"><M tex={op} /></span>
                  </button>
                )
              })}
            </div>

            <div className="mt-6 flex items-center justify-between">
              <button
                onClick={() => setCur(c => Math.max(0, c - 1))}
                disabled={cur === 0}
                className="px-4 py-2 rounded-lg border border-line text-sm text-muted disabled:opacity-40 hover:border-primary/40"
              >
                ← 上一题
              </button>
              <button
                onClick={() => {
                  setFlagged(f => {
                    const n = new Set(f)
                    n.has(q.id) ? n.delete(q.id) : n.add(q.id)
                    return n
                  })
                }}
                className={`px-4 py-2 rounded-lg border text-sm ${
                  flagged.has(q.id) ? 'border-amber bg-[#faf3e7] text-[#9a6c2c]' : 'border-line text-muted'
                }`}
              >
                {flagged.has(q.id) ? '★ 已标记' : '☆ 标记此题'}
              </button>
              <button
                onClick={() => setCur(c => Math.min(MOCK_QUESTIONS.length - 1, c + 1))}
                disabled={cur === MOCK_QUESTIONS.length - 1}
                className="px-4 py-2 rounded-lg bg-primary text-white text-sm disabled:opacity-40 hover:bg-primary-dark"
              >
                下一题 →
              </button>
            </div>
          </Card>

          {/* 题号导航切片 */}
          <Card className="p-5 h-fit">
            <div className="text-sm font-medium text-ink mb-3">答题卡</div>
            <div className="grid grid-cols-4 gap-2">
              {MOCK_QUESTIONS.map((mq, i) => {
                const done = answers[mq.id] !== undefined
                const isCur = i === cur
                return (
                  <button
                    key={mq.id}
                    onClick={() => setCur(i)}
                    className={`relative h-10 rounded-lg text-sm font-medium num transition-all ${
                      isCur ? 'bg-primary text-white shadow-soft'
                        : done ? 'bg-primary-soft text-primary border border-primary/30'
                        : 'bg-paper border border-line text-muted'
                    }`}
                  >
                    {i + 1}
                    {flagged.has(mq.id) && (
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber" />
                    )}
                  </button>
                )
              })}
            </div>
            <div className="mt-4 space-y-1.5 text-xs text-muted">
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-primary" /> 当前题</div>
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-primary-soft border border-primary/30" /> 已作答</div>
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-paper border border-line" /> 未作答</div>
              <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-amber" /> 已标记</div>
            </div>
          </Card>
        </div>
      </div>
    )
  }

  // —— 成绩分析 ——
  const results = MOCK_QUESTIONS.map(q => ({
    ...q,
    mine: answers[q.id],
    correct: answers[q.id] === q.answer,
  }))
  const gotScore = results.filter(r => r.correct).reduce((s, r) => s + r.score, 0)
  const rate = Math.round((gotScore / totalScore) * 100)
  const bySubject = SUBJECTS.map(s => {
    const qs = results.filter(r => r.subject === s.id)
    const got = qs.filter(r => r.correct).length
    return { subject: s.short, value: qs.length ? Math.round((got / qs.length) * 100) : 0, full: qs.length, got }
  })

  return (
    <div className="fade-up space-y-6">
      <SectionHeader
        no="08"
        title="模拟考试 · 成绩报告"
        sub={`用时 ${TOTAL_MIN * 60 - left > 0 ? fmt(TOTAL_MIN * 60 - left) : fmt(TOTAL_MIN * 60)} / ${TOTAL_MIN}:00 · 自动判分完成`}
        right={
          <button onClick={restart} className="px-4 py-2 rounded-lg border border-line text-sm text-muted hover:border-primary/40 hover:text-primary">
            ↺ 重新考试
          </button>
        }
      />

      {/* 总分切片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-5 text-center">
          <div className="text-xs text-muted">总得分</div>
          <div className="mt-1 text-4xl font-semibold num" style={{ color: rate >= 60 ? '#6a9b7e' : '#c1705f' }}>
            {gotScore}<span className="text-lg text-muted">/{totalScore}</span>
          </div>
          <div className="mt-2"><Progress value={rate} color={rate >= 60 ? '#6a9b7e' : '#c1705f'} height={6} /></div>
        </Card>
        <Card className="p-5 text-center">
          <div className="text-xs text-muted">正确率</div>
          <div className="mt-1 text-4xl font-semibold num text-primary">{rate}%</div>
          <div className="mt-1 text-xs text-muted">答对 {results.filter(r => r.correct).length} / {results.length} 题</div>
        </Card>
        <Card className="p-5">
          <div className="text-xs text-muted text-center">分学科掌握度</div>
          <MasteryRadar data={bySubject} height={130} />
        </Card>
        <Card className="p-5">
          <div className="text-xs text-muted mb-2.5">学科正确率</div>
          {bySubject.map(b => (
            <div key={b.subject} className="mb-2">
              <Progress value={b.value} label={`${b.subject}（${b.got}/${b.full}）`} height={6} />
            </div>
          ))}
        </Card>
      </div>

      {/* 逐题解析切片 */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-ink">逐题解析</h3>
          <div className="flex gap-2 text-xs">
            <Tag tone="prob">✓ 正确 {results.filter(r => r.correct).length}</Tag>
            <Tag tone="danger">✗ 错误 {results.filter(r => !r.correct).length}</Tag>
          </div>
        </div>
        <div className="space-y-3">
          {results.map((r, i) => (
            <div key={r.id} className={`rounded-xl border p-4 ${r.correct ? 'border-[#d5e7dc] bg-[#f6faf8]' : 'border-[#f0d7d6] bg-[#fdf7f6]'}`}>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`w-7 h-7 rounded-full text-white text-xs font-semibold flex items-center justify-center num ${r.correct ? 'bg-prob' : 'bg-calc'}`}>
                  {i + 1}
                </span>
                <Tag tone={subjectTone(r.subject)}>{r.point}</Tag>
                <span className="text-xs text-muted num">{r.score} 分</span>
                <span className={`ml-auto text-xs font-medium ${r.correct ? 'text-prob' : 'text-calc'}`}>
                  {r.correct ? '✓ 正确' : `✗ 错误 · 得 0 分`}
                </span>
              </div>
              <div className="mt-2.5 text-sm text-ink"><M tex={r.stem} /></div>
              <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="rounded-lg bg-white/70 border border-line px-3 py-2">
                  <span className="text-muted">你的答案：</span>
                  <M tex={r.mine !== undefined ? r.options[r.mine] : '（未作答）'} />
                </div>
                <div className="rounded-lg bg-white/70 border border-line px-3 py-2">
                  <span className="text-prob font-medium">正确答案：</span>
                  <M tex={r.options[r.answer]} />
                </div>
              </div>
              <div className="mt-2 rounded-lg bg-white/70 border border-line px-3 py-2 text-xs">
                <span className="text-primary font-medium">解析：</span>
                <M tex={r.analysis} />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* 提分建议 */}
      <Card className="p-6">
        <h3 className="text-base font-semibold text-ink mb-4">智能提分建议</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          {[...bySubject].sort((a, b) => a.value - b.value).slice(0, 3).map((b, i) => (
            <div key={b.subject} className="rounded-xl border border-line p-4">
              <div className="flex items-center justify-between">
                <span className="font-medium text-ink">{b.subject}</span>
                <span className={`text-lg font-semibold num ${b.value >= 60 ? 'text-prob' : 'text-calc'}`}>{b.value}%</span>
              </div>
              <p className="mt-2 text-xs text-muted leading-relaxed">
                {b.value >= 80 ? '掌握良好，保持训练频率即可。建议在跨章节综合题中进一步提升熟练度。'
                  : b.value >= 60 ? '基础尚可但不稳定，建议针对错题涉及的章节做专项小练习。'
                  : '本学科是当前薄弱环节，优先安排系统复习，配合公式卡片与专题训练。'}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
