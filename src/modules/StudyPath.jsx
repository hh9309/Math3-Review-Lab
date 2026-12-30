import React, { useState, useMemo } from 'react'
import { Card, SectionHeader, Tag, Progress, StatStrip, TrendLine, MasteryRadar, MultiBar } from '../ui'
import { PATH_PHASES } from '../data/practice'
import { SUBJECTS } from '../data/core'

const WEEK_PLAN = [
  { day: '周一', am: '微积分 · 极限与连续专题', pm: '错题重做（30 分钟）', eve: '公式卡默写 F01-F05' },
  { day: '周二', am: '线代 · 含参方程组训练', pm: '真题分类练（方程组）', eve: 'AI 辅导答疑 20 分钟' },
  { day: '周三', am: '概率 · 数字特征专项', pm: '常见分布数字特征速刷', eve: '错题笔记整理' },
  { day: '周四', am: '微积分 · 定积分应用', pm: '经济应用建模题 ×3', eve: '章节知识图谱回顾' },
  { day: '周五', am: '线代 · 特征值与二次型', pm: '综合题 1 道（限时 35 分钟）', eve: '对答案 + 重写解析' },
  { day: '周六', am: '限时模拟考试（全卷）', pm: '试卷分析与错因归类', eve: '薄弱点定向补强' },
  { day: '周日', am: '复盘本周错题本', pm: '自由安排 / 机动缓冲', eve: '制定下周计划' },
]

export default function StudyPath({ wrongs }) {
  const [done, setDone] = useState(new Set())
  const [targetScore, setTargetScore] = useState(120)
  const [weeksLeft, setWeeksLeft] = useState(20)

  const toggle = (id) => setDone(s => {
    const n = new Set(s)
    n.has(id) ? n.delete(id) : n.add(id)
    return n
  })

  const taskList = useMemo(() => PATH_PHASES.flatMap((p, pi) =>
    p.tasks.map((t, ti) => ({ id: `${pi}-${ti}`, phase: p.name, color: p.color, text: t }))
  ), [])
  const doneRate = Math.round((done.size / taskList.length) * 100)

  function exportReport() {
    const lines = [
      '# 研究生数学三 · 阶段复习报告',
      '',
      `导出时间：${new Date().toLocaleString('zh-CN')}`,
      `目标分数：${targetScore} / 150　　剩余周数：${weeksLeft} 周`,
      `任务完成度：${doneRate}%（${done.size}/${taskList.length}）`,
      `当前错题数：${wrongs.length} 道`,
      '',
      '## 一、学科分值与目标分解',
      ...SUBJECTS.map(s => `- ${s.name}（${s.weight}% · ${Math.round(s.weight * 1.5)} 分）：目标得分 ${Math.round(targetScore * s.weight / 100)} 分`),
      '',
      '## 二、四阶段复习路线',
      ...PATH_PHASES.flatMap(p => [
        `### ${p.name}（${p.weeks}）`,
        `目标：${p.goal}`,
        `KPI：${p.kpi}`,
        ...p.tasks.map(t => `- [${done.has(`${PATH_PHASES.indexOf(p)}-${p.tasks.indexOf(t)}`) ? 'x' : ' '}] ${t}`),
        '',
      ]),
      '## 三、本周计划',
      ...WEEK_PLAN.map(w => `- ${w.day}：上午 ${w.am}｜下午 ${w.pm}｜晚上 ${w.eve}`),
      '',
      '## 四、薄弱环节提醒',
      ...(wrongs.length
        ? [...new Set(wrongs.map(w => w.chapter))].map(ch => `- ${ch}（错题 ${wrongs.filter(w => w.chapter === ch).length} 道）`)
        : ['- 暂无错题记录']),
      '',
      '---',
      '*本报告由「研究生数学三·综合复习与AI智能辅导实验室」自动生成*',
    ]
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `数学三复习报告_${new Date().toISOString().slice(0, 10)}.md`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  return (
    <div className="fade-up space-y-6">
      <SectionHeader
        no="11"
        title="学习路径与复习报告导出"
        sub="根据学习进度和测评结果，生成阶段复习计划与学习报告"
        right={
          <button
            onClick={exportReport}
            className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-medium shadow-soft hover:bg-primary-dark transition-colors"
          >
            ⬇ 导出复习报告（Markdown）
          </button>
        }
      />

      {/* 目标设定切片 */}
      <Card className="p-6">
        <SectionHeader no="GOAL" title="目标设定" sub="调整参数，实时更新计划节奏" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted">目标分数</span>
              <span className="font-semibold num text-primary">{targetScore} / 150</span>
            </div>
            <input
              type="range" min="90" max="150" value={targetScore}
              onChange={e => setTargetScore(+e.target.value)}
              className="w-full accent-[#44618d]"
            />
            <div className="mt-1 text-xs text-muted">
              {targetScore >= 135 ? '冲刺顶尖院校水平 · 需要证明题高得分率' : targetScore >= 120 ? '稳妥上岸区间 · 综合题需稳定输出' : '基础过线区间 · 优先保选择填空正确率'}
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted">距考试周数</span>
              <span className="font-semibold num text-primary">{weeksLeft} 周</span>
            </div>
            <input
              type="range" min="4" max="40" value={weeksLeft}
              onChange={e => setWeeksLeft(+e.target.value)}
              className="w-full accent-[#44618d]"
            />
            <div className="mt-1 text-xs text-muted">
              当前建议阶段：{weeksLeft > 18 ? '基础梳理期' : weeksLeft > 12 ? '专题强化期' : weeksLeft > 6 ? '真题演练期' : '冲刺模考期'}
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted">任务完成度</span>
              <span className="font-semibold num text-primary">{doneRate}%</span>
            </div>
            <Progress value={doneRate} color="#6a9b7e" height={10} />
            <div className="mt-2 text-xs text-muted">已完成 {done.size} / {taskList.length} 项路径任务</div>
          </div>
        </div>
      </Card>

      {/* 四阶段路线甘特式切片 */}
      <Card className="p-6">
        <SectionHeader no="ROAD" title="四阶段复习路线" sub="点击任务可标记完成，进度将写入导出报告" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {PATH_PHASES.map((p, pi) => (
            <div key={p.id} className="rounded-xl border border-line overflow-hidden">
              <div className="px-4 py-3" style={{ background: `${p.color}14`, borderBottom: `2px solid ${p.color}` }}>
                <div className="flex items-center justify-between">
                  <span className="font-medium text-ink">{p.name}</span>
                  <span className="text-xs num" style={{ color: p.color }}>{p.weeks}</span>
                </div>
                <div className="mt-1 text-xs text-muted">{p.goal}</div>
              </div>
              <div className="p-3 space-y-2">
                {p.tasks.map((t, ti) => {
                  const id = `${pi}-${ti}`
                  const ok = done.has(id)
                  return (
                    <button
                      key={id}
                      onClick={() => toggle(id)}
                      className={`w-full text-left flex items-start gap-2 rounded-lg border px-2.5 py-2 text-xs transition-all ${
                        ok ? 'border-[#d5e7dc] bg-[#f6faf8] text-muted line-through' : 'border-line hover:border-primary/40 text-ink'
                      }`}
                    >
                      <span className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 mt-0.5 text-[10px] ${
                        ok ? 'bg-prob border-prob text-white' : 'border-gray-300'
                      }`}>✓</span>
                      <span className="leading-relaxed">{t}</span>
                    </button>
                  )
                })}
                <div className="rounded-lg bg-paper/70 px-2.5 py-2 text-[11px] text-muted">
                  <span className="font-medium text-ink">KPI：</span>{p.kpi}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* 周计划 + 趋势 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card className="p-6">
          <SectionHeader no="WEEK" title="本周复习计划模板" sub="按天切片的训练安排，可按自身进度调整" />
          <div className="space-y-2">
            {WEEK_PLAN.map(w => (
              <div key={w.day} className="flex items-stretch gap-3 rounded-lg border border-line overflow-hidden">
                <div className="w-16 flex items-center justify-center bg-primary-softer text-primary text-xs font-medium shrink-0">{w.day}</div>
                <div className="flex-1 grid grid-cols-3 divide-x divide-line text-xs">
                  <div className="px-3 py-2.5">
                    <div className="text-muted text-[10px]">上午</div>
                    <div className="mt-0.5 text-ink">{w.am}</div>
                  </div>
                  <div className="px-3 py-2.5">
                    <div className="text-muted text-[10px]">下午</div>
                    <div className="mt-0.5 text-ink">{w.pm}</div>
                  </div>
                  <div className="px-3 py-2.5">
                    <div className="text-muted text-[10px]">晚上</div>
                    <div className="mt-0.5 text-ink">{w.eve}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <SectionHeader no="TREND" title="能力成长轨迹" sub="综合各模块训练数据的学习曲线" />
          <TrendLine
            data={[
              { name: '9月', 微积分: 45, 线代: 40, 概率: 35 },
              { name: '10月', 微积分: 55, 线代: 52, 概率: 44 },
              { name: '11月', 微积分: 63, 线代: 60, 概率: 52 },
              { name: '12月', 微积分: 72, 线代: 68, 概率: 61 },
              { name: '1月', 微积分: 78, 线代: 74, 概率: 68 },
            ]}
            yDomain={[0, 100]}
            lines={[
              { key: '微积分', name: '微积分', color: '#c1705f' },
              { key: '线代', name: '线代', color: '#5b7fa6' },
              { key: '概率', name: '概率', color: '#6a9b7e' },
            ]}
            height={220}
          />
          <div className="mt-4 rounded-xl bg-primary-softer/60 border border-primary-soft p-4 text-xs text-muted leading-relaxed">
            📈 按当前节奏，预计考前模考可达 <span className="text-primary font-semibold num">120-128</span> 分区间。
            建议保持"真题 + 错题复盘"的双轮驱动，把证明题得分率提升 15% 可再上一个台阶。
          </div>
        </Card>
      </div>

      {/* 报告预览 */}
      <Card className="p-6">
        <SectionHeader no="EXPORT" title="报告内容预览" sub="导出为 Markdown 文件，可自行粘贴至 Notion / 金山文档 / 打印" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          {[
            ['目标分解', `总分目标 ${targetScore} 分拆解到三大学科，明确每科保底得分。`],
            ['路径与进度', `四阶段任务清单 + 完成度 ${doneRate}%，KPI 可量化跟踪。`],
            ['薄弱点清单', `${wrongs.length} 道错题按章节归类，附"1-3-7"复习节奏建议。`],
          ].map(([t, d]) => (
            <div key={t} className="rounded-xl border border-line p-4">
              <div className="font-medium text-ink">{t}</div>
              <div className="mt-1.5 text-xs text-muted leading-relaxed">{d}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
