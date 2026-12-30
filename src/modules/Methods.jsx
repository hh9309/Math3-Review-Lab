import React, { useState } from 'react'
import { Card, SectionHeader, Tag, Tabs, M, StepSlices, StatStrip, subjectTone, Fold, Empty } from '../ui'
import { METHODS, SUBJECTS } from '../data/core'

export default function Methods() {
  const [sub, setSub] = useState('all')
  const [open, setOpen] = useState(METHODS[0].id)
  const list = METHODS.filter(m => sub === 'all' || m.subject === sub)

  return (
    <div className="fade-up space-y-6">
      <SectionHeader
        no="06"
        title="典型题型与解题方法"
        sub="归纳极限、积分、矩阵、概率分布等典型题型及解题技巧 —— 形成可复用的解题模板"
        right={<StatStrip items={[{ label: '方法模板', value: '10' }, { label: '覆盖题型', value: '30+' }]} />}
      />

      <Tabs
        tabs={[
          { id: 'all', label: '全部方法', count: METHODS.length },
          ...SUBJECTS.map(s => ({ id: s.id, label: s.short, count: METHODS.filter(m => m.subject === s.id).length })),
        ]}
        active={sub}
        onChange={setSub}
      />

      {list.length === 0 ? <Empty /> : (
        <div className="space-y-4">
          {list.map((m, i) => {
            const expanded = open === m.id
            return (
              <Card key={m.id} className={`overflow-hidden transition-all ${expanded ? 'shadow-lift' : ''}`}>
                <button
                  onClick={() => setOpen(expanded ? null : m.id)}
                  className="w-full flex items-center gap-4 px-5 py-4 text-left hover:bg-paper/50 transition-colors"
                >
                  <span
                    className="w-10 h-10 rounded-xl text-white text-sm font-semibold flex items-center justify-center num shrink-0"
                    style={{ background: SUBJECTS.find(s => s.id === m.subject)?.color }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-ink">{m.title}</span>
                      <Tag tone={subjectTone(m.subject)}>{SUBJECTS.find(s => s.id === m.subject)?.short}</Tag>
                    </div>
                    <div className="mt-1 text-xs text-muted truncate">适用：{m.applicable}</div>
                  </div>
                  <span className={`text-muted text-xs transition-transform shrink-0 ${expanded ? 'rotate-180' : ''}`}>▼</span>
                </button>

                {expanded && (
                  <div className="px-5 pb-5 border-t border-line/70 fade-up">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-4">
                      <div className="lg:col-span-2">
                        <div className="text-xs text-primary font-semibold mb-3">方法步骤切片</div>
                        <div className="space-y-2">
                          {m.steps.map((s, si) => (
                            <div key={si} className="flex items-start gap-2.5 rounded-lg border border-line/70 bg-paper/40 px-3 py-2.5">
                              <span className="w-5 h-5 rounded-full bg-primary-soft text-primary text-[11px] font-semibold flex items-center justify-center num shrink-0 mt-0.5">
                                {si + 1}
                              </span>
                              <span className="text-sm text-ink leading-relaxed">{s}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="rounded-lg bg-[#faeeee] border border-[#f0d7d6] p-3.5">
                          <div className="text-xs text-[#b0524f] font-medium">⚠ 易错警示</div>
                          <div className="mt-1.5 text-xs text-muted leading-relaxed">{m.pitfall}</div>
                        </div>
                        <div className="rounded-lg border border-line p-3.5">
                          <div className="text-xs text-muted font-medium mb-2">典型示例</div>
                          <M tex={m.example} block={m.example.length > 40} />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            )
          })}
        </div>
      )}

      {/* 方法选择速查 */}
      <Card className="p-6">
        <SectionHeader no="MAP" title="方法选择速查表" sub="拿到题目 30 秒内完成「方法选型」" />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-muted border-b border-line">
                <th className="py-2.5 pr-4 font-medium">题目特征</th>
                <th className="py-2.5 pr-4 font-medium">首选方法</th>
                <th className="py-2.5 pr-4 font-medium">备选方法</th>
                <th className="py-2.5 font-medium">对应模板</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/70">
              {[
                ['0/0 或 ∞/∞ 未定式', '泰勒展开', '等价代换 / 洛必达', 'M01'],
                ['含 f\'(ξ) 的证明', '构造辅助函数 + 罗尔', '拉格朗日 / 柯西', 'M03'],
                ['圆域上的二重积分', '极坐标', '直角坐标 / 对称性', 'M04'],
                ['含参数的方程组', '秩的讨论', '行列式找分界', 'M06'],
                ['实对称矩阵标准化', '正交变换', '配方法（合同）', 'M07 / M08'],
                ['Y=g(X) 的分布', '分布函数法', '公式法（单调）', 'M09'],
                ['参数点估计', '最大似然', '矩估计', 'M10'],
                ['n 项和的极限', '夹逼 / 定积分定义', '级数求和', 'M01 / M05'],
              ].map((r, i) => (
                <tr key={i}>
                  <td className="py-2.5 pr-4 text-ink">{r[0]}</td>
                  <td className="py-2.5 pr-4 text-primary font-medium">{r[1]}</td>
                  <td className="py-2.5 pr-4 text-muted">{r[2]}</td>
                  <td className="py-2.5"><Tag tone="gray">{r[3]}</Tag></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
