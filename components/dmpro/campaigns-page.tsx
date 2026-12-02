'use client'

import { useState, type Dispatch, type SetStateAction } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  Copy,
  Eye,
  Layers3,
  MoreHorizontal,
  Pause,
  Play,
  Plus,
  Send,
  ShieldCheck,
  Trash2,
  Sparkles,
  X,
} from 'lucide-react'
import { account, type Campaign, type PageId } from './mock-data'
import { ConfirmDeleteModal } from './modals'
import { Avatar, Badge, Button, EmptyState, PageHeading, Panel, ProgressBar } from './ui'

type CampaignStatus = 'Active' | 'Paused' | 'Completed'

const steps = ['Campaign details', 'Sending account', 'Message setup', 'Follow-up plan', 'Review & launch']
const statuses = ['All campaigns', 'Active', 'Paused', 'Completed']

export function CampaignsPage({
  rows,
  setRows,
  onOpenCampaign,
  onToast,
  onNavigate,
  accountConnected,
}: {
  rows: Campaign[]
  setRows: Dispatch<SetStateAction<Campaign[]>>
  onOpenCampaign: (id: string) => void
  onToast: (message: string) => void
  onNavigate: (page: PageId) => void
  accountConnected: boolean
}) {
  const [deletingCampaign, setDeletingCampaign] = useState<Campaign | null>(null)
  const [filter, setFilter] = useState('All campaigns')
  const [wizardOpen, setWizardOpen] = useState(false)
  const [step, setStep] = useState(1)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [campaignName, setCampaignName] = useState('Founder conversations — December')
  const [audience, setAudience] = useState('SaaS founders')
  const [message, setMessage] = useState('Hey {{first_name}}, I’ve been following {{company}}’s work and had a quick question about how you’re approaching growth this year. Open to connecting?')
  const [followupsEnabled, setFollowupsEnabled] = useState(true)
  const [menuId, setMenuId] = useState<string | null>(null)
  const filtered = rows.filter((row) => filter === 'All campaigns' || row.status === filter)

  const startWizard = (campaign?: Campaign) => {
    setStep(1)
    if (campaign) {
      setEditingId(campaign.id)
      setCampaignName(campaign.name)
      setAudience(campaign.audience)
    } else {
      setEditingId(null)
      setCampaignName('Founder conversations — December')
      setAudience('SaaS founders')
    }
    setWizardOpen(true)
  }

  const closeWizard = () => setWizardOpen(false)

  const saveCampaign = () => {
    const accountHandle = account.handle
    if (editingId) {
      setRows((current) => current.map((item) => item.id === editingId ? { ...item, name: campaignName, audience, account: accountHandle } : item))
      onToast('Campaign changes saved')
    } else {
      const next = { id: `camp-${Date.now()}`, name: campaignName, audience, account: accountHandle, status: 'Active' as CampaignStatus, sent: 0, replies: 0, rate: '—', updated: 'Created just now', color: 'violet' }
      setRows((current) => [next, ...current])
      onToast('Your new campaign is ready to go')
    }
    setWizardOpen(false)
  }

  const continueWizard = () => {
    if (step === 2 && !accountConnected) {
      onToast('Connect your Twitter account in Profile to continue')
      return
    }
    if (step < 5) setStep((current) => current + 1)
    else saveCampaign()
  }

  const runAction = (campaign: Campaign, action: string) => {
    setMenuId(null)
    if (action === 'Edit') {
      startWizard(campaign)
      return
    }
    if (action === 'Duplicate') {
      setRows((current) => [{ ...campaign, id: `camp-${Date.now()}`, name: `${campaign.name} copy`, status: 'Paused', sent: 0, replies: 0, rate: '—', updated: 'Duplicated just now' }, ...current])
      onToast('Campaign duplicated as a paused draft')
      return
    }
    if (action === 'Delete') {
      setDeletingCampaign(campaign)
      return
    }
    const nextStatus: CampaignStatus = campaign.status === 'Active' ? 'Paused' : 'Active'
    setRows((current) => current.map((item) => item.id === campaign.id ? { ...item, status: nextStatus, updated: nextStatus === 'Active' ? 'Resumed just now' : 'Paused just now' } : item))
    onToast(`Campaign ${nextStatus === 'Active' ? 'resumed' : 'paused'}`)
  }

  return (
    <div className="dm-page-stack">
      <PageHeading eyebrow="WORKSPACE / OUTREACH" title="Campaigns" description="Plan a considered sequence, reach the right people, and learn from every reply." actions={<Button icon={Plus} onClick={() => startWizard()}>New campaign</Button>} />
      <div className="dm-campaign-stats"><div><span>Active campaigns</span><strong>{rows.filter((row) => row.status === 'Active').length}</strong><small>Sending from {account.handle}</small></div><div><span>Messages sent this month</span><strong>2,846</strong><small className="dm-positive">+18.6% from last month</small></div><div><span>Average reply rate</span><strong>14.8%</strong><small className="dm-positive">+2.4% from last month</small></div><div><span>Interested conversations</span><strong>186</strong><small>Across all campaigns</small></div></div>
      <Panel className="dm-campaign-table-panel">
        <div className="dm-campaign-tabs" role="tablist" aria-label="Campaign status">{statuses.map((status) => <button role="tab" aria-selected={filter === status} className={filter === status ? 'is-active' : ''} key={status} onClick={() => setFilter(status)}>{status}<span>{status === 'All campaigns' ? rows.length : rows.filter((row) => row.status === status).length}</span></button>)}</div>
        {filtered.length ? <div className="dm-table-scroll"><table className="dm-table"><thead><tr><th>CAMPAIGN</th><th>STATUS</th><th>ACCOUNT</th><th>MESSAGES</th><th>REPLY RATE</th><th>LAST UPDATED</th><th aria-label="Actions" /></tr></thead><tbody>
          {filtered.map((campaign) => <tr key={campaign.id}><td><div className="dm-campaign-name-cell"><span className={`dm-campaign-symbol dm-campaign-symbol--${campaign.color}`}>{campaign.name.charAt(0)}</span><span><button type="button" className="dm-row-link" onClick={() => onOpenCampaign(campaign.id)}>{campaign.name}</button><span>{campaign.audience}</span></span></div></td><td><Badge tone={campaign.status}>{campaign.status}</Badge></td><td><span className="dm-account-handle">{campaign.account}</span></td><td><strong className="dm-table-number">{campaign.sent.toLocaleString()}</strong><span className="dm-subcell">{campaign.replies} replies</span></td><td><strong className="dm-table-number">{campaign.rate}</strong><span className="dm-subcell">reply rate</span></td><td><span className="dm-last-activity">{campaign.updated}</span></td><td className="dm-row-menu-cell"><button className="dm-icon-action" aria-label={`Campaign actions: ${campaign.name}`} aria-expanded={menuId === campaign.id} onClick={() => setMenuId(menuId === campaign.id ? null : campaign.id)}><MoreHorizontal aria-hidden="true" /></button>{menuId === campaign.id && <div className="dm-row-menu"><button onClick={() => { setMenuId(null); onOpenCampaign(campaign.id) }}><Eye aria-hidden="true" />View details</button><button onClick={() => runAction(campaign, 'Edit')}>Edit campaign</button><button onClick={() => runAction(campaign, campaign.status === 'Active' ? 'Pause' : 'Resume')}>{campaign.status === 'Active' ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}{campaign.status === 'Active' ? 'Pause campaign' : 'Resume campaign'}</button><button onClick={() => runAction(campaign, 'Duplicate')}><Copy aria-hidden="true" />Duplicate</button><button className="is-danger" onClick={() => runAction(campaign, 'Delete')}><Trash2 aria-hidden="true" />Delete</button></div>}</td></tr>)}
        </tbody></table></div> : <EmptyState title="No campaigns in this view" description="Switch status tabs or create a new campaign to get started." action={<Button icon={Plus} onClick={() => startWizard()}>Create a campaign</Button>} />}
        <div className="dm-table-footer"><span>Showing {filtered.length} of {rows.length} campaigns</span><button className="dm-inline-link" onClick={() => onToast('Campaign report exported')}>Export report <ArrowRight aria-hidden="true" /></button></div>
      </Panel>
      <div className="dm-campaign-tip"><div className="dm-tip-icon"><Sparkles aria-hidden="true" /></div><div><strong>Small, personal messages get better replies</strong><p>Try one simple question, reference something specific, and let the conversation take it from there.</p></div><button className="dm-inline-link" onClick={() => onNavigate('writer')}>Get help writing <ArrowRight aria-hidden="true" /></button></div>
      {deletingCampaign && <ConfirmDeleteModal title={`Delete ${deletingCampaign.name}?`} description="This campaign and its performance history will be removed from your workspace." confirmLabel="Delete campaign" onClose={() => setDeletingCampaign(null)} onConfirm={() => { setRows((current) => current.filter((item) => item.id !== deletingCampaign.id)); setDeletingCampaign(null); onToast('Campaign removed from your workspace') }} />}
      {wizardOpen && <div className="dm-modal-backdrop dm-wizard-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeWizard() }}><section className="dm-wizard-modal" role="dialog" aria-modal="true" aria-labelledby="wizard-title">
        <header className="dm-wizard-header"><div className="dm-wizard-brand"><span className="dm-wizard-logo"><Layers3 aria-hidden="true" /></span><div><span className="dm-eyebrow">CAMPAIGN BUILDER</span><h2 id="wizard-title">{editingId ? 'Edit campaign' : 'Create a campaign'}</h2></div></div><button className="dm-modal-close" aria-label="Close campaign builder" onClick={closeWizard}><X aria-hidden="true" /></button></header>
        <nav className="dm-wizard-progress" aria-label="Campaign setup progress">{steps.map((label, index) => <button className={`dm-wizard-step ${step === index + 1 ? 'is-current' : ''} ${step > index + 1 ? 'is-done' : ''}`} key={label} onClick={() => { if (index + 1 < step) setStep(index + 1) }} aria-current={step === index + 1 ? 'step' : undefined}><span>{step > index + 1 ? <Check aria-hidden="true" /> : index + 1}</span><small>{label}</small></button>)}</nav>
        <div className="dm-wizard-body">
          {step === 1 && <div className="dm-wizard-content"><p className="dm-eyebrow">STEP 01 · CAMPAIGN DETAILS</p><h3>Start with a clear goal</h3><p>Give your campaign a name and define who you want to meet.</p><label className="dm-field"><span>Campaign name</span><input value={campaignName} onChange={(event) => setCampaignName(event.target.value)} placeholder="e.g. SaaS founders — December" /></label><label className="dm-field"><span>Who would you like to reach?</span><input value={audience} onChange={(event) => setAudience(event.target.value)} placeholder="e.g. Product-minded founders" /></label><div className="dm-wizard-tip"><Sparkles aria-hidden="true" />A specific audience makes it easier to write a message that feels relevant.</div></div>}
          {step === 2 && <div className="dm-wizard-content"><p className="dm-eyebrow">STEP 02 · SENDING ACCOUNT</p><h3>Send from your Twitter account</h3><p>Every campaign sends from the Twitter account connected to your workspace.</p>{accountConnected ? <><div className="dm-account-choice is-selected"><Avatar initials={account.initials} color={account.color} /><span><strong>{account.handle}</strong><small>{account.name} · {account.niche}</small></span><Badge tone="Connected">Connected</Badge></div><div className="dm-wizard-tip"><CircleHelp aria-hidden="true" />One account keeps your outreach consistent and easy to measure.</div></> : <EmptyState title="No Twitter account connected" description="Connect your account in Profile to choose where this campaign sends from." action={<Button onClick={() => onNavigate('accounts')}>Go to Profile</Button>} />}</div>}
          {step === 3 && <div className="dm-wizard-content"><p className="dm-eyebrow">STEP 03 · MESSAGE CONFIGURATION</p><h3>Write a message worth replying to</h3><p>Keep your opener concise, specific, and easy to answer. You can personalize every message.</p><label className="dm-field"><span>Opening message</span><textarea rows={5} value={message} onChange={(event) => setMessage(event.target.value)} /><small className="dm-character-count">{message.length} characters · personalization variables supported</small></label><div className="dm-variable-row"><button onClick={() => setMessage((current) => `${current} {{first_name}}`)}>{'{{first_name}}'}</button><button onClick={() => setMessage((current) => `${current} {{company}}`)}>{'{{company}}'}</button><button onClick={() => onToast('AI message studio opened')}> <Sparkles aria-hidden="true" /> Generate with AI</button></div></div>}
          {step === 4 && <div className="dm-wizard-content"><p className="dm-eyebrow">STEP 04 · FOLLOW-UP CONFIGURATION</p><h3>Give the conversation space</h3><p>Set a gentle follow-up cadence for people who may have missed your first message.</p><label className="dm-followup-toggle"><span className="dm-followup-toggle-icon"><Clock3 aria-hidden="true" /></span><span><strong>Enable thoughtful follow-ups</strong><small>Stop automatically if someone replies or opts out.</small></span><button type="button" className={`dm-toggle ${followupsEnabled ? 'is-on' : ''}`} role="switch" aria-checked={followupsEnabled} aria-label="Enable thoughtful follow-ups" onClick={() => setFollowupsEnabled(!followupsEnabled)}><span /></button></label><div className="dm-wizard-schedule"><span>Follow-up 1</span><strong>After 3 days</strong><span>Share something useful</span></div><div className="dm-wizard-schedule"><span>Follow-up 2</span><strong>After 7 days</strong><span>One final, low-pressure note</span></div><label className="dm-field"><span>Daily send limit</span><select defaultValue="20"><option value="10">10 messages / day</option><option value="20">20 messages / day</option><option value="30">30 messages / day</option></select></label></div>}
          {step === 5 && <div className="dm-wizard-content"><p className="dm-eyebrow">STEP 05 · REVIEW & LAUNCH</p><h3>Everything looks good</h3><p>Here’s a quick summary before you start reaching out.</p><div className="dm-review-card"><div><span>Campaign</span><strong>{campaignName || 'Untitled campaign'}</strong></div><div><span>Audience</span><strong>{audience || 'Not specified'}</strong></div><div><span>Sending from</span><strong>{account.handle}</strong></div><div><span>Message</span><p>{message}</p></div><div><span>Follow-ups</span><Badge tone={followupsEnabled ? 'Active' : 'neutral'}>{followupsEnabled ? '2 follow-ups enabled' : 'Disabled'}</Badge></div></div><div className="dm-wizard-tip"><ShieldCheck aria-hidden="true" />Zeno sends within your selected limits and pauses when a lead replies.</div></div>}
        </div>
        <footer className="dm-wizard-footer"><span>Step {step} of 5 <ProgressBar value={step / 5 * 100} /></span><div>{step > 1 && <Button variant="outline" icon={ArrowLeft} onClick={() => setStep((current) => current - 1)}>Back</Button>}<Button variant={step === 5 ? 'primary' : 'primary'} icon={step === 5 ? Send : ArrowRight} onClick={continueWizard}>{step === 5 ? (editingId ? 'Save changes' : 'Launch campaign') : 'Continue'}</Button></div></footer>
      </section></div>}
    </div>
  )
}
