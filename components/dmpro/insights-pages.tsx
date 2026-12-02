'use client'

import { useMemo, useState } from 'react'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Check,
  ChevronDown,
  CircleHelp,
  ExternalLink,
  Link2,
  MoreHorizontal,
  Plus,
  Settings2,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { campaignPerformance, integrations as initialIntegrations, outreachSeries, weeklyPerformance } from './mock-data'
import { IntegrationConfigModal, InviteTeammateModal } from './modals'
import { Avatar, Badge, Button, MetricCard, PageHeading, Panel, ProgressBar } from './ui'

export function AnalyticsPage({ onToast }: { onToast: (message: string) => void }) {
  const [period, setPeriod] = useState('Last 30 days')
  const [metric, setMetric] = useState('Replies')
  const topSources = useMemo(() => [
    { name: 'Product Hunt', count: 428, percent: 38, color: 'violet' },
    { name: 'Keyword search', count: 376, percent: 32, color: 'blue' },
    { name: 'Competitor followers', count: 214, percent: 19, color: 'mint' },
    { name: 'Engagement search', count: 138, percent: 11, color: 'amber' },
  ], [])

  return (
    <div className="dm-page-stack">
      <PageHeading eyebrow="AI & INSIGHTS / PERFORMANCE" title="Analytics" description="Understand what’s working, where conversations start, and what to try next." actions={<><Button variant="outline" icon={ChevronDown} onClick={() => setPeriod(period === 'Last 30 days' ? 'Last 7 days' : 'Last 30 days')}>{period}</Button><Button variant="outline" icon={ArrowDownRight} onClick={() => onToast('Your analytics report is ready to export')}>Export report</Button></>} />
      <div className="dm-metrics-grid dm-analytics-metrics"><MetricCard label="Messages sent" value="2,846" change="+18.6%" detail="vs. previous period" icon={ArrowUpRight} tone="violet" /><MetricCard label="Replies received" value="421" change="+12.4%" detail="14.8% reply rate" icon={ArrowDownRight} tone="blue" /><MetricCard label="Positive replies" value="186" change="+24.8%" detail="44% of total replies" icon={Sparkles} tone="green" /><MetricCard label="Meetings booked" value="38" change="+8.2%" detail="9.0% of replies" icon={Users} tone="amber" /></div>
      <div className="dm-analytics-grid">
        <Panel title="Outreach over time" description="Compare messages sent, replies, and positive responses" className="dm-analytics-chart-main" action={<div className="dm-chart-legend"><span><i className="dm-dot dm-dot--violet" /> Sent</span><span><i className="dm-dot dm-dot--blue" /> Replies</span><span><i className="dm-dot dm-dot--mint" /> Positive</span></div>}>
          <div className="dm-chart-wrap dm-chart-wrap--analytics"><ResponsiveContainer width="100%" height="100%"><LineChart data={outreachSeries} margin={{ top: 12, right: 12, bottom: 0, left: -20 }}><CartesianGrid vertical={false} stroke="#eff0f4" strokeDasharray="3 5" /><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#9699a8', fontSize: 11 }} dy={10} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#9699a8', fontSize: 11 }} /><Tooltip contentStyle={{ border: '1px solid #ececf1', borderRadius: 10, boxShadow: '0 8px 28px #19202b12', fontSize: 12 }} /><Line type="monotone" dataKey="sent" name="Sent" stroke="#7765e8" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} /><Line type="monotone" dataKey="replies" name="Replies" stroke="#7297ed" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} /><Line type="monotone" dataKey="positive" name="Positive replies" stroke="#48b89a" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} /></LineChart></ResponsiveContainer></div>
          <div className="dm-chart-foot"><span><span className="dm-inbox-live" /> Data refreshes as conversations happen</span><button onClick={() => onToast('Performance report opened')}>View full report <ArrowRight aria-hidden="true" /></button></div>
        </Panel>
        <Panel title="Conversation funnel" description="From first touch to meaningful next steps" className="dm-funnel-panel"><div className="dm-funnel-list"><div className="dm-funnel-row"><div className="dm-funnel-head"><span>Messages sent</span><strong>2,846</strong></div><div className="dm-funnel-bar"><span style={{ width: '100%' }} /></div><small>100% of outreach</small></div><div className="dm-funnel-row"><div className="dm-funnel-head"><span>Replies received</span><strong>421</strong></div><div className="dm-funnel-bar dm-funnel-bar--blue"><span style={{ width: '64%' }} /></div><small>14.8% reply rate</small></div><div className="dm-funnel-row"><div className="dm-funnel-head"><span>Positive replies</span><strong>186</strong></div><div className="dm-funnel-bar dm-funnel-bar--mint"><span style={{ width: '42%' }} /></div><small>44% of replies</small></div><div className="dm-funnel-row"><div className="dm-funnel-head"><span>Meetings booked</span><strong>38</strong></div><div className="dm-funnel-bar dm-funnel-bar--amber"><span style={{ width: '25%' }} /></div><small>20% of positive replies</small></div></div><button className="dm-inline-link" onClick={() => onToast('Conversion analysis opened')}>Explore conversion insights <ArrowRight aria-hidden="true" /></button></Panel>
      </div>
      <div className="dm-analytics-grid dm-analytics-grid--bottom">
        <Panel title="Campaign performance" description="Compare reply volume across your campaigns" action={<label className="dm-select-field dm-compact-select"><span className="sr-only">Choose performance metric</span><select value={metric} onChange={(event) => setMetric(event.target.value)}><option>Replies</option><option>Sent</option><option>Positive</option></select><ChevronDown aria-hidden="true" /></label>}>
          <div className="dm-chart-wrap dm-chart-wrap--bars"><ResponsiveContainer width="100%" height="100%"><BarChart data={campaignPerformance} margin={{ top: 8, right: 5, bottom: 0, left: -18 }}><CartesianGrid vertical={false} stroke="#eff0f4" strokeDasharray="3 5" /><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9699a8', fontSize: 10 }} dy={9} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#9699a8', fontSize: 11 }} /><Tooltip cursor={{ fill: '#f6f5fc' }} contentStyle={{ border: '1px solid #ececf1', borderRadius: 10, boxShadow: '0 8px 28px #19202b12', fontSize: 12 }} /><Bar dataKey={metric === 'Replies' ? 'replies' : metric === 'Sent' ? 'sent' : 'positive'} name={metric} fill="#7968e7" radius={[5, 5, 0, 0]} barSize={28}>{campaignPerformance.map((entry, index) => <Cell key={entry.name} fill={['#7968e7', '#8b9deb', '#54b99a', '#f1ad6c'][index]} />)}</Bar></BarChart></ResponsiveContainer></div>
          <div className="dm-campaign-performance-list">{campaignPerformance.slice(0, 3).map((item, index) => <div key={item.name}><span className={`dm-ranking-dot dm-ranking-dot--${index}`} />{item.name}<strong>{item.replies} replies</strong><span className="dm-positive">{Math.round(item.replies / item.sent * 100)}%</span></div>)}</div>
        </Panel>
        <Panel title="Where leads come from" description="Your most effective discovery sources"><div className="dm-source-list">{topSources.map((source) => <div className="dm-source-row" key={source.name}><div className="dm-source-head"><span><i className={`dm-source-dot dm-source-dot--${source.color}`} />{source.name}</span><strong>{source.count}</strong></div><div className={`dm-source-progress dm-source-progress--${source.color}`}><span style={{ width: `${source.percent}%` }} /></div><span className="dm-source-percent">{source.percent}% of new leads</span></div>)}</div><Button variant="outline" className="dm-full-button" onClick={() => onToast('Lead source report opened')}>Explore lead sources <ArrowRight aria-hidden="true" data-icon="inline-end" /></Button></Panel>
      </div>
      <div className="dm-insight-callout"><span><Sparkles aria-hidden="true" /></span><div><strong>Your best-performing opener has a 19% reply rate</strong><p>Messages that mention a recent launch are getting 1.6× more responses this month.</p></div><Button variant="outline" onClick={() => onToast('Top message insights opened')}>See what works <ArrowRight aria-hidden="true" data-icon="inline-end" /></Button></div>
    </div>
  )
}

export function IntegrationsPage({ onToast }: { onToast: (message: string) => void }) {
  const [rows, setRows] = useState([...initialIntegrations])
  const [showBrowse, setShowBrowse] = useState(false)
  const [category, setCategory] = useState('All tools')
  const [configuringId, setConfiguringId] = useState<string | null>(null)
  const configuring = rows.find((item) => item.id === configuringId)
  const connectionCount = rows.filter((item) => item.connected).length
  const toggleConnection = (id: string) => {
    const current = rows.find((item) => item.id === id)
    if (!current) return
    const next = !current.connected
    setRows((items) => items.map((item) => item.id === id ? { ...item, connected: next, label: next ? `Connected to ${item.name}` : 'Not connected', usage: next ? 12 : 0 } : item))
    onToast(next ? `${current.name} connected in demo mode` : `${current.name} disconnected`)
  }

  return (
    <div className="dm-page-stack">
      <PageHeading eyebrow="PREFERENCES / CONNECTED TOOLS" title="Integrations" description="Bring the tools you already use into your outreach workflow." actions={<Button icon={Plus} onClick={() => setShowBrowse(!showBrowse)}>{showBrowse ? 'Hide directory' : 'Browse integrations'}</Button>} />
      <div className="dm-integration-overview"><div><span className="dm-integration-overview-icon"><Link2 aria-hidden="true" /></span><div><strong>{connectionCount} tools connected</strong><span>Keep your workflow in sync</span></div></div><span className="dm-integration-sync"><i /> All connections healthy</span></div>
      {showBrowse && <Panel className="dm-integration-browser"><div><span className="dm-browse-icon"><Sparkles aria-hidden="true" /></span><div><strong>Find your next connection</strong><p>Choose a category to see more ways to make your workflow feel seamless.</p></div></div><div className="dm-filter-tabs">{['All tools', 'CRM', 'Communication', 'Productivity'].map((item) => <button key={item} className={category === item ? 'is-active' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div><Button variant="outline" onClick={() => onToast(`${category} integrations are coming soon`)}>Explore {category.toLowerCase()} tools <ArrowRight aria-hidden="true" data-icon="inline-end" /></Button></Panel>}
      <div className="dm-integration-grid">{rows.map((item) => <Panel className="dm-integration-card" key={item.id}><div className="dm-integration-card-top"><span className={`dm-integration-brand dm-integration-brand--${item.color}`}>{item.initials}</span><button className="dm-icon-action" aria-label={`More ${item.name} integration options`} onClick={() => setConfiguringId(item.id)}><MoreHorizontal aria-hidden="true" /></button></div><h2>{item.name}</h2><p>{item.description}</p><div className="dm-integration-status"><span className={item.connected ? 'is-connected' : ''}><i />{item.label}</span>{item.connected && <button onClick={() => setConfiguringId(item.id)}>Configure</button>}</div>{item.connected && <div className="dm-integration-usage"><ProgressBar value={item.usage} /><span>{item.usage}% of monthly sync volume used</span></div>}<Button variant={item.connected ? 'outline' : 'primary'} className="dm-full-button" onClick={() => toggleConnection(item.id)}>{item.connected ? 'Disconnect' : 'Connect'} {item.connected ? <X aria-hidden="true" data-icon="inline-end" /> : <ArrowRight aria-hidden="true" data-icon="inline-end" />}</Button></Panel>)}</div>
      {configuring && <IntegrationConfigModal integration={configuring} onToast={onToast} onToggleConnection={() => toggleConnection(configuring.id)} onClose={() => setConfiguringId(null)} />}
      <div className="dm-security-callout"><ShieldCheck aria-hidden="true" /><div><strong>Your connections stay in your control</strong><p>Zeno uses encrypted connections and only syncs the data needed to keep your workspace up to date.</p></div><button className="dm-inline-link" onClick={() => onToast('Privacy and security details opened')}>Learn more <ExternalLink aria-hidden="true" /></button></div>
    </div>
  )
}

const settingsTabs = ['Profile', 'Workspace', 'Sending', 'Notifications']

export function SettingsPage({ onToast }: { onToast: (message: string) => void }) {
  const [active, setActive] = useState('Profile')
  const [name, setName] = useState('Olivia Chen')
  const [email, setEmail] = useState('olivia@layerstudio.co')
  const [workspace, setWorkspace] = useState('Layer Studio')
  const [timezone, setTimezone] = useState('America/Los_Angeles')
  const [dailyLimit, setDailyLimit] = useState('30')
  const [switches, setSwitches] = useState<Record<string, boolean>>({ 'reply-notification': true, 'campaign-summary': true, 'weekly-digest': false, 'pause-on-reply': true, 'weekend-pause': true, 'quiet-hours': false })
  const toggle = (key: string) => setSwitches((current) => ({ ...current, [key]: !current[key] }))
  const [inviteOpen, setInviteOpen] = useState(false)

  return (
    <div className="dm-page-stack">
      <PageHeading eyebrow="PREFERENCES / WORKSPACE" title="Settings" description="Make Zeno work the way you and your team like to work." actions={<Button variant="outline" icon={CircleHelp} onClick={() => onToast('Settings help opened')}>Settings guide</Button>} />
      <div className="dm-settings-layout"><aside className="dm-settings-sidebar"><span className="dm-sidebar-title">YOUR WORKSPACE</span>{settingsTabs.map((tab) => <button key={tab} className={active === tab ? 'is-selected' : ''} onClick={() => setActive(tab)}>{tab === 'Profile' ? <Users aria-hidden="true" /> : tab === 'Workspace' ? <Settings2 aria-hidden="true" /> : tab === 'Sending' ? <ShieldCheck aria-hidden="true" /> : <Bell aria-hidden="true" />}{tab}<ArrowRight aria-hidden="true" className="dm-settings-nav-arrow" /></button>)}<div className="dm-settings-sidebar-note"><span className="dm-settings-avatar">OC</span><div><strong>Olivia Chen</strong><small>Workspace owner</small></div><button className="dm-icon-action" aria-label="Account options" onClick={() => onToast('Account options opened')}><MoreHorizontal aria-hidden="true" /></button></div></aside>
        <section className="dm-settings-content">
          {active === 'Profile' && <Panel title="Your profile" description="Update the personal details associated with your account."><div className="dm-profile-preview"><Avatar initials="OC" color="lilac" size="large" /><div><strong>{name}</strong><span>Workspace owner</span></div><Button variant="outline" onClick={() => onToast('Profile photo upload opened')}>Change photo</Button></div><label className="dm-field"><span>Full name</span><input value={name} onChange={(event) => setName(event.target.value)} /></label><label className="dm-field"><span>Email address</span><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} /></label><label className="dm-field"><span>Role</span><select defaultValue="Founder"><option>Founder</option><option>Growth lead</option><option>Marketing</option><option>Team member</option></select></label><div className="dm-settings-footer"><span>Last updated just now</span><Button icon={Check} onClick={() => onToast('Profile settings saved')}>Save changes</Button></div></Panel>}
          {active === 'Workspace' && <Panel title="Workspace details" description="Manage how your team appears across Zeno."><label className="dm-field"><span>Workspace name</span><input value={workspace} onChange={(event) => setWorkspace(event.target.value)} /></label><label className="dm-field"><span>Default timezone</span><select value={timezone} onChange={(event) => setTimezone(event.target.value)}><option value="America/Los_Angeles">Pacific Time (US & Canada)</option><option value="America/New_York">Eastern Time (US & Canada)</option><option value="Europe/London">London</option><option value="Europe/Paris">Central European Time</option></select></label><div className="dm-setting-line"><div><strong>Invite your team</strong><p>Work together on leads, campaigns, and conversations.</p></div><Button variant="outline" icon={Plus} onClick={() => setInviteOpen(true)}>Invite teammate</Button></div><div className="dm-settings-footer"><span>Workspace ID · dmpro-layer-studio</span><Button icon={Check} onClick={() => onToast('Workspace details saved')}>Save changes</Button></div></Panel>}
          {active === 'Sending' && <Panel title="Thoughtful sending" description="Set comfortable limits that protect your account and your reputation."><div className="dm-settings-callout"><ShieldCheck aria-hidden="true" /><div><strong>We recommend starting low and increasing gradually.</strong><p>Zeno spaces messages throughout the day and respects platform limits.</p></div></div><label className="dm-field"><span>Maximum DMs per day</span><select value={dailyLimit} onChange={(event) => setDailyLimit(event.target.value)}><option value="15">15 messages per day</option><option value="20">20 messages per day</option><option value="30">30 messages per day</option><option value="40">40 messages per day</option></select><small>Current average: 18 messages per account each day</small></label><div className="dm-setting-line"><div><strong>Pause campaigns when someone replies</strong><p>Make space for a human response before follow-ups continue.</p></div><button className={`dm-toggle ${switches['pause-on-reply'] ? 'is-on' : ''}`} role="switch" aria-checked={switches['pause-on-reply']} aria-label="Pause campaigns on reply" onClick={() => toggle('pause-on-reply')}><span /></button></div><div className="dm-setting-line"><div><strong>Pause sending on weekends</strong><p>Only send messages during your work week.</p></div><button className={`dm-toggle ${switches['weekend-pause'] ? 'is-on' : ''}`} role="switch" aria-checked={switches['weekend-pause']} aria-label="Pause on weekends" onClick={() => toggle('weekend-pause')}><span /></button></div><div className="dm-settings-footer"><span>Changes apply to active and new campaigns</span><Button icon={Check} onClick={() => onToast('Sending preferences saved')}>Save changes</Button></div></Panel>}
          {active === 'Notifications' && <Panel title="Notification preferences" description="Choose what you’d like to hear about and when."><div className="dm-notification-options">{[{ id: 'reply-notification', label: 'New replies', text: 'Get notified when a lead responds to your message.' }, { id: 'campaign-summary', label: 'Campaign activity', text: 'Know when a campaign is paused, completed, or needs attention.' }, { id: 'weekly-digest', label: 'Weekly performance digest', text: 'A short summary of your outreach performance every Monday.' }, { id: 'quiet-hours', label: 'Quiet hours', text: 'Pause notifications outside your work hours.' }].map((item) => <div className="dm-setting-line" key={item.id}><div><strong>{item.label}</strong><p>{item.text}</p></div><button className={`dm-toggle ${switches[item.id] ? 'is-on' : ''}`} role="switch" aria-checked={switches[item.id]} aria-label={item.label} onClick={() => toggle(item.id)}><span /></button></div>)}</div><div className="dm-settings-footer"><span>Notifications go to olivia@layerstudio.co</span><Button icon={Check} onClick={() => onToast('Notification preferences saved')}>Save changes</Button></div></Panel>}
          {inviteOpen && <InviteTeammateModal onClose={() => setInviteOpen(false)} onInvite={(email) => { setInviteOpen(false); onToast(`Invitation sent to ${email}`) }} />}
          <div className="dm-settings-danger"><div><strong>Need to leave this workspace?</strong><p>Export your data or review workspace options.</p></div><button className="dm-inline-link" onClick={() => onToast('Workspace options opened')}>Workspace options <ArrowRight aria-hidden="true" /></button></div>
        </section></div>
    </div>
  )
}
