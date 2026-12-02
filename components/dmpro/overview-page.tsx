'use client'

import { useState } from 'react'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Circle,
  Clock3,
  Command,
  MessageCircle,
  MoreHorizontal,
  Plus,
  Send,
  Sparkles,
  Sun,
  Users,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { campaigns, leads, onboardingItems, outreachSeries } from './mock-data'
import { Avatar, Badge, Button, MetricCard, Panel, ProgressBar } from './ui'
import type { PageId } from './mock-data'

export function OverviewPage({ onNavigate, onToast }: { onNavigate: (page: PageId) => void; onToast: (message: string) => void }) {
  const [period, setPeriod] = useState('Last 30 days')
  const [checked, setChecked] = useState<string[]>(['accounts', 'leads'])
  const completed = checked.length

  const goForItem = (id: string) => {
    const destinations: Record<string, PageId> = {
      accounts: 'accounts',
      leads: 'discover',
      message: 'writer',
      campaign: 'campaigns',
      review: 'analytics',
    }
    onNavigate(destinations[id] ?? 'overview')
  }

  const toggleItem = (id: string) => {
    setChecked((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  }

  return (
    <div className="dm-page-stack">
      <div className="dm-greeting-row">
        <div>
          <p className="dm-eyebrow">MONDAY, DECEMBER 1, 2026</p>
          <h1>Good morning, Olivia <Sun className="dm-greeting-sun" aria-hidden="true" /></h1>
          <p className="dm-page-description">Here&apos;s what&apos;s happening with your outreach today.</p>
        </div>
        <div className="dm-heading-actions">
          <Button variant="outline" icon={ChevronDown} onClick={() => setPeriod(period === 'Last 30 days' ? 'Last 7 days' : 'Last 30 days')}>{period}</Button>
          <Button icon={Plus} onClick={() => onNavigate('campaigns')}>Create campaign</Button>
        </div>
      </div>

      <div className="dm-metrics-grid">
        <MetricCard label="Messages sent" value="2,846" change="+18.6%" detail="vs. previous 30 days" icon={Send} tone="violet" />
        <MetricCard label="Replies received" value="421" change="+12.4%" detail="14.8% reply rate" icon={MessageCircle} tone="blue" />
        <MetricCard label="Interested leads" value="186" change="+24.8%" detail="44% of all replies" icon={Users} tone="green" />
        <MetricCard label="Active campaigns" value="3" change="2 running" detail="1 paused · 4 completed" icon={Sparkles} tone="amber" />
      </div>

      <section className="dm-onboarding">
        <div className="dm-onboarding-copy">
          <div className="dm-onboarding-icon"><Sparkles aria-hidden="true" /></div>
          <div>
            <div className="dm-onboarding-kicker">YOUR ZEENO STARTER PATH</div>
            <h2>You&apos;re off to a great start</h2>
            <p>Complete a few quick steps and turn thoughtful outreach into your next growth channel.</p>
            <Button variant="secondary" icon={ArrowRight} onClick={() => goForItem('message')}>Continue setup</Button>
          </div>
        </div>
        <div className="dm-onboarding-progress">
          <div className="dm-onboarding-progress-head"><strong>{completed} of 5 steps</strong><span>{Math.round(completed / 5 * 100)}%</span></div>
          <ProgressBar value={completed / 5 * 100} />
          <div className="dm-checklist">
            {onboardingItems.map((item) => {
              const done = checked.includes(item.id)
              const Icon = item.icon
              return (
                <div className={`dm-checklist-item ${done ? 'is-done' : ''}`} key={item.id}>
                  <button className="dm-check-toggle" aria-label={`${done ? 'Mark incomplete' : 'Mark complete'}: ${item.title}`} onClick={() => toggleItem(item.id)}>
                    {done ? <CheckCircle2 aria-hidden="true" /> : <Circle aria-hidden="true" />}
                  </button>
                  <Icon className="dm-check-icon" aria-hidden="true" />
                  <button className="dm-check-title" onClick={() => goForItem(item.id)}>{item.title}</button>
                  {!done && <button className="dm-check-open" onClick={() => goForItem(item.id)}>Open <ArrowRight aria-hidden="true" /></button>}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <div className="dm-overview-grid">
        <Panel
          title="Outreach performance"
          description="Your message activity and replies over time"
          className="dm-chart-panel"
          action={<div className="dm-chart-legend"><span><i className="dm-dot dm-dot--violet" /> Messages sent</span><span><i className="dm-dot dm-dot--mint" /> Replies</span></div>}
        >
          <div className="dm-chart-wrap dm-chart-wrap--overview">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={outreachSeries} margin={{ top: 8, right: 4, bottom: 0, left: -20 }}>
                <defs>
                  <linearGradient id="sentFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7562ea" stopOpacity={0.14} /><stop offset="95%" stopColor="#7562ea" stopOpacity={0} /></linearGradient>
                  <linearGradient id="replyFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#48b89a" stopOpacity={0.15} /><stop offset="95%" stopColor="#48b89a" stopOpacity={0} /></linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#eff0f4" strokeDasharray="3 5" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#9699a8', fontSize: 11 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9699a8', fontSize: 11 }} />
                <Tooltip contentStyle={{ border: '1px solid #ececf1', borderRadius: 10, boxShadow: '0 8px 28px #19202b12', fontSize: 12 }} />
                <Area type="monotone" dataKey="sent" name="Messages sent" stroke="#7765e8" strokeWidth={2.4} fill="url(#sentFill)" activeDot={{ r: 4, strokeWidth: 0 }} />
                <Area type="monotone" dataKey="replies" name="Replies" stroke="#48b89a" strokeWidth={2.4} fill="url(#replyFill)" activeDot={{ r: 4, strokeWidth: 0 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="dm-chart-foot"><span><Clock3 aria-hidden="true" /> Updated just now</span><button onClick={() => onNavigate('analytics')}>View analytics <ArrowRight aria-hidden="true" /></button></div>
        </Panel>

        <Panel title="Campaign snapshot" description="A quick look at your active outreach" action={<button className="dm-icon-action" aria-label="More campaign options" onClick={() => onToast('Campaign options opened')}><MoreHorizontal aria-hidden="true" /></button>}>
          <div className="dm-campaign-list">
            {campaigns.filter((campaign) => campaign.status === 'Active').map((campaign, index) => (
              <button className="dm-campaign-mini" key={campaign.id} onClick={() => onNavigate('campaigns')}>
                <span className={`dm-campaign-symbol dm-campaign-symbol--${campaign.color}`}>{index === 0 ? 'S' : 'D'}</span>
                <span className="dm-campaign-mini-main"><strong>{campaign.name}</strong><span>{campaign.sent.toLocaleString()} sent · {campaign.replies} replies</span></span>
                <span className="dm-rate">{campaign.rate}<small>reply rate</small></span>
              </button>
            ))}
          </div>
          <button className="dm-inline-link dm-campaign-view" onClick={() => onNavigate('campaigns')}>View all campaigns <ArrowRight aria-hidden="true" /></button>
        </Panel>
      </div>

      <div className="dm-overview-grid dm-overview-grid--bottom">
        <Panel title="Recent leads" description="People who recently entered your pipeline" action={<button className="dm-inline-link" onClick={() => onNavigate('leads')}>View all <ArrowRight aria-hidden="true" /></button>}>
          <div className="dm-lead-list">
            {leads.slice(0, 4).map((lead) => (
              <button className="dm-lead-row" key={lead.id} onClick={() => onNavigate('leads')}>
                <Avatar initials={lead.initials} color={lead.color} />
                <span className="dm-lead-person"><strong>{lead.name}</strong><span>{lead.handle} · {lead.company}</span></span>
                <Badge tone={lead.status}>{lead.status}</Badge>
              </button>
            ))}
          </div>
        </Panel>

        <Panel title="Today&apos;s activity" description="A little momentum goes a long way" className="dm-activity-panel">
          <div className="dm-activity-list">
            <div className="dm-activity-item"><span className="dm-activity-icon dm-activity-icon--mint"><MessageCircle aria-hidden="true" /></span><div><strong>Sarah Park replied</strong><p>She&apos;s interested in learning more</p><span>12 minutes ago</span></div><ArrowUpRight aria-hidden="true" className="dm-activity-arrow" /></div>
            <div className="dm-activity-item"><span className="dm-activity-icon dm-activity-icon--violet"><Send aria-hidden="true" /></span><div><strong>24 messages sent</strong><p>Across 2 active campaigns</p><span>1 hour ago</span></div><ArrowUpRight aria-hidden="true" className="dm-activity-arrow" /></div>
            <div className="dm-activity-item"><span className="dm-activity-icon dm-activity-icon--amber"><Check aria-hidden="true" /></span><div><strong>Follow-up completed</strong><p>Design partners outreach · step 2</p><span>3 hours ago</span></div><ArrowDownRight aria-hidden="true" className="dm-activity-arrow" /></div>
          </div>
        </Panel>
      </div>

      <div className="dm-dashboard-footer"><span><Command aria-hidden="true" /> Press <kbd>⌘</kbd><kbd>K</kbd> to jump anywhere</span><span>Messages are sent thoughtfully, within X&apos;s limits.</span></div>
    </div>
  )
}
