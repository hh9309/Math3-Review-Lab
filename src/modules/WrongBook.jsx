import React, { useState, useMemo } from 'react'
import { Card, SectionHeader, Tag, Tabs, M, DonutChart, MasteryRadar, Progress, StatStrip, Empty, subjectTone, Stars } from '../ui'

const CAUSES = ['概念混淆', '计算失误', '公式遗忘', '方法缺失', '审题不清', '时间不足']
const CAUSE_COLORS = {
  '概念混淆': '#c1705f', '计算失误': '#c08a3e', '公式遗忘': '#5b7fa6',
  '方法缺失': '#6a9b7e', '审题不清': '#8b7bb8', '时间不足': '#b0524f',
}

export default function WrongBook({ wrongs, setWrongs }) {
  const [cause, setCause] = useState('全部')
  const [sub, setSub] = useState('all')
  const [mastered, setMastered] = useState(new Set())

  const list = wrongs.filter(w => {
    if (cause !== '全部' && w.cause !== cause) return false
    if (sub !== 'all' && w.subject !== sub) return false
    return true
  })

  const causeData = useMemo(() => {
    const counts = {}
    wrongs.forEach(w => { counts[w.cause] = (counts[w.cause] || 0) + 1 })
    return Object.entries(counts).map(([name, value]) => ({ name, value, color: CAUSE_COLORS[name] || '#999' }))
  }, [wrongs])

  const weakRadar = useMemo(() => {
    const m = {}
    wrongs.forEach(w => {
      if (!m[w.chapter]) m[w.chapter] = 0
      m[w.chapter] += 1
    })
    return Object.entries(m)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([subject, v]) => ({ subject: subject.length > 5 ? subject.slice(0, 5) + '…' : subject, value: Math.min(100, v * 22) }))
  }, [wrongs])

  function markMastered(id) {
    setMastered(s => {
      const n = new Set(s)
      n.has(id) ? n.delete(id) : n.add(id)
      return n
    })
    setWrongs(ws => ws.filter(w => w.id !== id))
  }

  return (
    <div className="fade-up space-y-6">
      <SectionHeader
        no="09"
        title="错题管理与薄弱知识诊断"
        sub="记录错题、分析错误原因，形成个人知识薄弱点报告 —— 模拟考试的错题将自动汇入此处"
        right={
          <StatStrip items={[
            { label: '待攻克错题', value: String(wrongs.length) },
            { label: '已掌握', value: String(mastered.size) },
            { label: '错因类型', value: String(new Set(wrongs.map(w => w.cause)).size) },
          ]} />
        }
      />

      {/* 诊断图表切片 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="p-5">
          <SectionHeader no="A" title="错因构成" sub="按错误原因分类统计" />
          {causeData.length ? (
            <DonutChart data={causeData} height={220} centerLabel={{ value: String(wrongs.length), label: '错题总数' }} />
          ) : <Empty text="暂无错题，太棒了" />}
        </Card>
        <Card className="p-5">
          <SectionHeader no="B" title="薄弱章节雷达" sub="错题聚集的章节即为薄弱点" />
          {weakRadar.length ? <MasteryRadar data={weakRadar} height={220} /> : <Empty text="暂无数据" />}
        </Card>
        <Card className="p-5">
          <SectionHeader no="C" title="复习优先级" sub="建议按此顺序安排复习" />
          <div className="space-y-3">
            {[...new Set(wrongs.map(w => w.chapter))]
              .map(ch => ({ ch, n: wrongs.filter(w => w.chapter === ch).length }))
              .sort((a, b) => b.n - a.n)
              .slice(0, 5)
              .map((it, i) => (
                <div key={it.ch} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-lg bg-primary text-white text-xs flex items-center justify-center num">{i + 1}</span>
                  <div className="flex-1">
                    <div className="text-sm text-ink">{it.ch}</div>
                    <Progress value={it.n * 20} color="#c1705f" height={5} />
                  </div>
                  <span className="text-xs text-muted num">{it.n} 题</span>
                </div>
              ))}
          </div>
          <div className="mt-4 rounded-lg bg-primary-softer/60 border border-primary-soft p-3 text-xs text-muted leading-relaxed">
            💡 复习策略：先清"概念混淆"类错题（需要重学概念），再刷"计算失误"类（限时重算即可）。
          </div>
        </Card>
      </div>

      {/* 筛选 */}
      <Card className="p-5 space-y-3.5">
        <Tabs
          tabs={[
            { id: 'all', label: '全部学科', count: wrongs.length },
            { id: 'calculus', label: '微积分', count: wrongs.filter(w => w.subject === 'calculus').length },
            { id: 'linalg', label: '线代', count: wrongs.filter(w => w.subject === 'linalg').length },
            { id: 'prob', label: '概率', count: wrongs.filter(w => w.subject === 'prob').length },
          ]}
          active={sub}
          onChange={setSub}
        />
        <div className="flex flex-wrap gap-1.5">
          <Tag tone={cause === '全部' ? 'default' : 'gray'} onClick={() => setCause('全部')} active={cause === '全部'}>全部错因</Tag>
          {CAUSES.map(c => (
            <Tag key={c} tone={cause === c ? 'default' : 'gray'} onClick={() => setCause(c)} active={cause === c}>{c}</Tag>
          ))}
        </div>
      </Card>

      {/* 错题切片列表 */}
      {list.length === 0 ? <Empty text="该筛选条件下暂无错题" /> : (
        <div className="space-y-3">
          {list.map(w => (
            <Card key={w.id} className="p-4">
              <div className="flex flex-wrap items-center gap-2">
                <Tag tone="danger">{w.cause}</Tag>
                <Tag tone={subjectTone(w.subject)}>{w.chapter}</Tag>
                <span className="text-xs text-muted num">{w.date}</span>
                <button
                  onClick={() => markMastered(w.id)}
                  className="ml-auto px-3 py-1 rounded-lg text-xs bg-[#ecf4ef] text-[#4d7a63] border border-[#d5e7dc] hover:bg-[#dcebe2] transition-colors"
                >
                  ✓ 标记已掌握
                </button>
              </div>

              <div className="mt-3 rounded-lg bg-paper/60 border border-line/70 px-4 py-3">
                <div className="text-sm text-ink"><M tex={w.stem} /></div>
              </div>

              <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="rounded-lg border border-[#f0d7d6] bg-[#fdf7f6] px-3 py-2">
                  <span className="text-[#b0524f]">我的答案：</span>
                  <M tex={w.myAnswer} />
                </div>
                <div className="rounded-lg border border-[#d5e7dc] bg-[#f6faf8] px-3 py-2">
                  <span className="text-[#4d7a63]">正确答案：</span>
                  <M tex={w.rightAnswer} />
                </div>
              </div>

              {w.note && (
                <div className="mt-2 rounded-lg bg-primary-softer/50 border border-primary-soft px-3 py-2 text-xs">
                  <span className="text-primary font-medium">错因笔记：</span>
                  <span className="text-muted">{w.note}</span>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      {/* 诊断小结 */}
      <Card className="p-6">
        <SectionHeader no="REPORT" title="薄弱知识诊断小结" sub="基于当前错题数据自动生成" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="rounded-xl border border-line p-4">
            <div className="font-medium text-ink mb-2">🔥 最需优先复习</div>
            <div className="text-muted leading-relaxed">
              {(() => {
                const top = [...new Set(wrongs.map(w => w.chapter))]
                  .map(ch => ({ ch, n: wrongs.filter(w => w.chapter === ch).length }))
                  .sort((a, b) => b.n - a.n)[0]
                return top ? `「${top.ch}」相关错题 ${top.n} 道，建议先回到模块 01/03 过一遍章节知识与公式。` : '暂无数据。'
              })()}
            </div>
          </div>
          <div className="rounded-xl border border-line p-4">
            <div className="font-medium text-ink mb-2">📌 最主要错因</div>
            <div className="text-muted leading-relaxed">
              {(() => {
                const top = causeData.sort((a, b) => b.value - a.value)[0]
                return top ? `「${top.name}」占比最高（${top.value} 题）。${
                  top.name === '概念混淆' ? '建议重学概念并配合基础题巩固。'
                    : top.name === '计算失误' ? '建议每天 15 分钟限时计算训练。'
                    : '建议回到公式卡与方法模板做定向复习。'
                }` : '暂无数据。'
              })()}
            </div>
          </div>
          <div className="rounded-xl border border-line p-4">
            <div className="font-medium text-ink mb-2">📈 复习节奏建议</div>
            <div className="text-muted leading-relaxed">
              采用"1-3-7"复习法：错题当天订正、3 天后重做、7 天后三刷。三刷仍错的题目升级为"顽固错题"，进入每日必看清单。
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
