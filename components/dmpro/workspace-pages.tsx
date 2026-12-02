'use client'

import { useMemo, useState, type Dispatch, type SetStateAction } from 'react'
import {
  ArrowDownUp,
  ArrowRight,
  Check,
  ChevronDown,
  Clock3,
  Eye,
  Filter,
  MessageCircle,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  UserPlus,
  Users,
} from 'lucide-react'
import { followUpSteps, leads as initialLeads, type Lead, type PageId } from './mock-data'
import { AdvancedFiltersModal, ConfirmDeleteModal, EditLeadModal, FollowupStepModal } from './modals'
import { Avatar, Badge, Button, EmptyState, PageHeading, Panel, ProgressBar, TableSearch } from './ui'

type LeadStatus = 'New' | 'Contacted' | 'Interested' | 'Not Interested'

export function DiscoveryPage({ onToast, onNavigate }: { onToast: (message: string) => void; onNavigate: (page: PageId) => void }) {
  const [mode, setMode] = useState('Keywords')
  const [query, setQuery] = useState('product design founder')
  const [industry, setIndustry] = useState('Any industry')
  const [followers, setFollowers] = useState('Any audience size')
  const [searched, setSearched] = useState(true)
  const [selected, setSelected] = useState<string[]>([])
  const [results, setResults] = useState(initialLeads.slice(0, 6))
  const [advancedFilters, setAdvancedFilters] = useState<string[]>([])
  const [advancedOpen, setAdvancedOpen] = useState(false)
  const modes = [
    { title: 'Keywords', description: 'Find people by what they post', icon: Search },
    { title: 'Followers', description: 'Explore a relevant account’s audience', icon: Users },
    { title: 'Engagement', description: 'Find people active in a conversation', icon: MessageCircle },
  ]

  const runSearch = () => {
    const filtered = initialLeads.filter((lead) => {
      const searchable = `${lead.name} ${lead.handle} ${lead.role} ${lead.company} ${lead.source}`.toLowerCase()
      return !query.trim() || query.toLowerCase().split(' ').some((part) => searchable.includes(part))
    })
    setResults(filtered.length ? filtered : initialLeads.slice(0, 3))
    setSearched(true)
    setSelected([])
    onToast(`Found ${filtered.length || 3} people matching your search`)
  }

  const addSelected = () => {
    const count = selected.length || results.length
    onToast(`${count} ${count === 1 ? 'lead' : 'leads'} added to your lead manager`)
    setSelected([])
    onNavigate('leads')
  }

  return (
    <div className="dm-page-stack">
      <PageHeading eyebrow="WORKSPACE / DISCOVERY" title="Find your next great conversation" description="Discover the right people to reach out to — starting with a little curiosity." actions={<Button variant="outline" icon={Users} onClick={() => onNavigate('leads')}>Lead manager</Button>} />
      <div className="dm-discovery-layout">
        <div className="dm-discovery-main">
          <Panel title="How would you like to find people?" description="Choose a search mode to get started.">
            <div className="dm-search-modes" role="tablist" aria-label="Lead search mode">
              {modes.map(({ title, description, icon: Icon }) => <button key={title} className={`dm-search-mode ${mode === title ? 'is-active' : ''}`} role="tab" aria-selected={mode === title} onClick={() => setMode(title)}><span className="dm-search-mode-icon"><Icon aria-hidden="true" /></span><span><strong>{title}</strong><small>{description}</small></span>{mode === title && <Check className="dm-mode-check" aria-hidden="true" />}</button>)}
            </div>
            {mode === 'Keywords' && <div className="dm-search-mode-help"><Search aria-hidden="true" /><span>Search bios, posts, and profiles by keywords</span></div>}
            {mode === 'Followers' && <div className="dm-search-mode-help"><Users aria-hidden="true" /><span>Find people who follow an account relevant to your work</span></div>}
            {mode === 'Engagement' && <div className="dm-search-mode-help"><MessageCircle aria-hidden="true" /><span>Find active voices in a post or conversation</span></div>}
            <div className="dm-discovery-query-row"><label className="dm-query-input"><Search aria-hidden="true" /><span className="sr-only">{mode === 'Keywords' ? 'Keywords' : mode === 'Followers' ? 'Account username' : 'Post URL or topic'}</span><input value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && !event.nativeEvent.isComposing && event.keyCode !== 229) runSearch() }} placeholder={mode === 'Keywords' ? 'Try “product design founder”' : mode === 'Followers' ? '@accountname' : 'Paste a post URL or describe a topic'} /></label><Button icon={Search} onClick={runSearch}>Search leads</Button></div>
            <div className="dm-filter-row"><label className="dm-select-field"><span>Industry</span><select value={industry} onChange={(event) => setIndustry(event.target.value)}><option>Any industry</option><option>Technology</option><option>Design</option><option>Marketing</option><option>Creator economy</option></select><ChevronDown aria-hidden="true" /></label><label className="dm-select-field"><span>Audience size</span><select value={followers} onChange={(event) => setFollowers(event.target.value)}><option>Any audience size</option><option>Under 5k</option><option>5k – 25k</option><option>25k – 100k</option><option>100k+</option></select><ChevronDown aria-hidden="true" /></label><button className="dm-filter-trigger" onClick={() => setAdvancedOpen(true)}><SlidersHorizontal aria-hidden="true" /> More filters{advancedFilters.length > 0 && <span>{advancedFilters.length}</span>}</button></div>
          </Panel>
          <Panel title="Your matches" description={searched ? `${results.length} people look like a good fit` : 'Run a search to see your matches'} action={<div className="dm-results-toolbar"><button className="dm-filter-trigger" onClick={() => onToast('Sort options opened')}><ArrowDownUp aria-hidden="true" /> Best match <ChevronDown aria-hidden="true" /></button><button className="dm-icon-action" aria-label="Filter search results" onClick={() => onToast('Result filters opened')}><Filter aria-hidden="true" /></button></div>}>
            {searched ? <>
              {selected.length > 0 && <div className="dm-bulk-toolbar"><span>{selected.length} selected</span><Button variant="secondary" icon={UserPlus} onClick={addSelected}>Add to leads</Button></div>}
              <div className="dm-table-scroll"><table className="dm-table"><thead><tr><th><input aria-label="Select all leads" type="checkbox" checked={results.length > 0 && selected.length === results.length} onChange={(event) => setSelected(event.target.checked ? results.map((lead) => lead.id) : [])} /></th><th>PERSON</th><th>ABOUT</th><th>FOLLOWERS</th><th>SOURCE</th><th aria-label="Actions" /></tr></thead><tbody>
                {results.map((lead) => <tr key={lead.id}><td><input aria-label={`Select ${lead.name}`} type="checkbox" checked={selected.includes(lead.id)} onChange={(event) => setSelected((current) => event.target.checked ? [...current, lead.id] : current.filter((id) => id !== lead.id))} /></td><td><div className="dm-table-person"><Avatar initials={lead.initials} color={lead.color} /><span><strong>{lead.name}</strong><span>{lead.handle}</span></span></div></td><td><strong className="dm-table-about">{lead.role}</strong><span className="dm-subcell">{lead.company}</span></td><td>{lead.followers}</td><td><Badge tone="neutral">{lead.source}</Badge></td><td><Button variant="ghost" icon={Plus} className="dm-small-action" onClick={() => { onToast(`${lead.name} added to your lead manager`); setSelected((current) => current.filter((id) => id !== lead.id)) }}>Add lead</Button></td></tr>)}
              </tbody></table></div>
              <div className="dm-table-footer"><span>Showing {results.length} of 248 potential matches</span><button className="dm-inline-link" onClick={() => onToast('More matches loaded')}>Load more <ArrowRight aria-hidden="true" /></button></div>
            </> : <EmptyState title="Ready when you are" description="Describe who you’d like to meet and Zeno will find relevant profiles." action={<Button icon={Search} onClick={runSearch}>Search leads</Button>} />}
          </Panel>
        </div>
        <aside className="dm-discovery-aside">
          <Panel className="dm-discovery-tip"><span className="dm-tip-icon"><Sparkles aria-hidden="true" /></span><p className="dm-eyebrow">A GOOD PLACE TO START</p><h2>Get specific, get better matches</h2><p>Try combining a role with a recent activity, like “founder hiring designers” or “SaaS launch”.</p><button className="dm-tip-example" onClick={() => setQuery('SaaS founder launching new product')}>SaaS founder launching a new product <ArrowRight aria-hidden="true" /></button></Panel>
          <Panel title="Search volume" description="Your monthly discovery activity"><div className="dm-search-usage"><strong>1,248 <span>/ 2,000</span></strong><ProgressBar value={62} /><p>752 searches remaining this month</p></div><Button variant="outline" className="dm-full-button" onClick={() => onToast('Plan options opened')}>Explore plans</Button></Panel>
          <Panel className="dm-privacy-note"><ShieldCheck aria-hidden="true" /><div><strong>Respectful by design</strong><p>Only public profile information is used to help you discover relevant leads.</p></div></Panel>
        </aside>
      </div>
      {advancedOpen && <AdvancedFiltersModal selected={advancedFilters} onClose={() => setAdvancedOpen(false)} onApply={(next) => { setAdvancedFilters(next); setAdvancedOpen(false); onToast(next.length ? `${next.length} ${next.length === 1 ? 'filter' : 'filters'} applied to your search` : 'Advanced filters cleared') }} />}
    </div>
  )
}

export function LeadsPage({
  rows,
  setRows,
  onOpenLead,
  onToast,
  onNavigate,
}: {
  rows: Lead[]
  setRows: Dispatch<SetStateAction<Lead[]>>
  onOpenLead: (id: string) => void
  onToast: (message: string) => void
  onNavigate: (page: PageId) => void
}) {
  const [menuId, setMenuId] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const editingLead = rows.find((lead) => lead.id === editingId)
  const deletingLead = rows.find((lead) => lead.id === deletingId)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All leads')
  const [selected, setSelected] = useState<string[]>([])
  const filters = ['All leads', 'New', 'Contacted', 'Interested', 'Not Interested']
  const filteredRows = useMemo(() => rows.filter((lead) => {
    const searchMatch = `${lead.name} ${lead.handle} ${lead.company} ${lead.role}`.toLowerCase().includes(search.toLowerCase())
    return searchMatch && (filter === 'All leads' || lead.status === filter)
  }), [rows, search, filter])

  const updateStatus = (id: string, status: LeadStatus) => {
    setRows((current) => current.map((lead) => lead.id === id ? { ...lead, status } : lead))
    onToast(`Lead status updated to ${status}`)
  }

  const addToCampaign = () => {
    onToast(`${selected.length || filteredRows.length} leads added to your campaign audience`)
    setSelected([])
    onNavigate('campaigns')
  }

  return (
    <div className="dm-page-stack">
      <PageHeading eyebrow="WORKSPACE / LEADS" title="Lead manager" description="Keep every new connection organized and know exactly where to follow up." actions={<><Button variant="outline" icon={Search} onClick={() => onNavigate('discover')}>Find leads</Button><Button icon={Plus} onClick={() => onNavigate('discover')}>Add leads</Button></>} />
      <div className="dm-lead-kpis"><div><span>All leads</span><strong>{rows.length.toLocaleString()}</strong><small>In your workspace</small></div><div><span>New this week</span><strong>42</strong><small className="dm-positive">+18% this week</small></div><div><span>Interested</span><strong>{rows.filter((lead) => lead.status === 'Interested').length}</strong><small>Ready for a conversation</small></div><div><span>To follow up</span><strong>18</strong><small>Across active campaigns</small></div></div>
      <Panel className="dm-leads-panel">
        <div className="dm-lead-toolbar"><div className="dm-filter-tabs" role="tablist" aria-label="Filter leads by status">{filters.map((item) => <button role="tab" aria-selected={filter === item} className={filter === item ? 'is-active' : ''} key={item} onClick={() => setFilter(item)}>{item}<span>{item === 'All leads' ? rows.length : rows.filter((lead) => lead.status === item).length}</span></button>)}</div><div className="dm-lead-toolbar-actions"><TableSearch value={search} onChange={setSearch} placeholder="Search leads..." /><button className="dm-filter-trigger" onClick={() => onToast('Advanced lead filters opened')}><Filter aria-hidden="true" /> Filters</button><button className="dm-icon-action" aria-label="More lead list actions" onClick={() => onToast('Lead list options opened')}><MoreHorizontal aria-hidden="true" /></button></div></div>
        {selected.length > 0 && <div className="dm-bulk-toolbar"><span>{selected.length} selected</span><Button variant="secondary" icon={MessageCircle} onClick={addToCampaign}>Add to campaign</Button><Button variant="ghost" onClick={() => { onToast(`${selected.length} leads exported`); setSelected([]) }}>Export</Button><Button variant="ghost" onClick={() => setSelected([])}>Clear</Button></div>}
        <div className="dm-table-scroll"><table className="dm-table"><thead><tr><th><input aria-label="Select all visible leads" type="checkbox" checked={filteredRows.length > 0 && selected.length === filteredRows.length} onChange={(event) => setSelected(event.target.checked ? filteredRows.map((lead) => lead.id) : [])} /></th><th>LEAD</th><th>ROLE & COMPANY</th><th>STATUS</th><th>SOURCE</th><th>LAST ACTIVITY</th><th aria-label="Actions" /></tr></thead><tbody>
          {filteredRows.map((lead) => <tr key={lead.id}><td><input aria-label={`Select ${lead.name}`} type="checkbox" checked={selected.includes(lead.id)} onChange={(event) => setSelected((current) => event.target.checked ? [...current, lead.id] : current.filter((id) => id !== lead.id))} /></td><td><div className="dm-table-person"><Avatar initials={lead.initials} color={lead.color} /><span><button type="button" className="dm-row-link" onClick={() => onOpenLead(lead.id)}>{lead.name}</button><span>{lead.handle}</span></span></div></td><td><strong className="dm-table-about">{lead.role}</strong><span className="dm-subcell">{lead.company} · {lead.followers}</span></td><td><label className="sr-only" htmlFor={`status-${lead.id}`}>Change status for {lead.name}</label><select className={`dm-status-select dm-status-select--${lead.status.toLowerCase().replaceAll(' ', '-')}`} id={`status-${lead.id}`} value={lead.status} onChange={(event) => updateStatus(lead.id, event.target.value as LeadStatus)}><option>New</option><option>Contacted</option><option>Interested</option><option>Not Interested</option></select></td><td><span className="dm-source-text">{lead.source}</span></td><td><span className="dm-last-activity">{lead.lastActivity}</span></td><td className="dm-row-menu-cell"><button className="dm-icon-action" aria-label={`More actions for ${lead.name}`} aria-expanded={menuId === lead.id} onClick={() => setMenuId(menuId === lead.id ? null : lead.id)}><MoreHorizontal aria-hidden="true" /></button>{menuId === lead.id && <div className="dm-row-menu"><button onClick={() => { setMenuId(null); onOpenLead(lead.id) }}><Eye aria-hidden="true" />View lead details</button><button onClick={() => { setMenuId(null); setEditingId(lead.id) }}><Pencil aria-hidden="true" />Edit lead</button><button className="is-danger" onClick={() => { setMenuId(null); setDeletingId(lead.id) }}><Trash2 aria-hidden="true" />Delete lead</button></div>}</td></tr>)}
        </tbody></table></div>
        {filteredRows.length === 0 ? <EmptyState title="No leads match this view" description="Try another status or adjust your search." action={<Button variant="outline" onClick={() => { setSearch(''); setFilter('All leads') }}>Clear filters</Button>} /> : <div className="dm-table-footer"><span>Showing {filteredRows.length} of {rows.length} leads</span><div className="dm-pagination"><button aria-label="Previous page" disabled>‹</button><button className="is-current">1</button><button onClick={() => onToast('Next page loaded')}>2</button><button onClick={() => onToast('Next page loaded')}>3</button><button aria-label="Next page" onClick={() => onToast('Next page loaded')}>›</button></div></div>}
      </Panel>
      {editingLead && <EditLeadModal lead={editingLead} onClose={() => setEditingId(null)} onSave={(changes) => { setRows((current) => current.map((lead) => lead.id === editingLead.id ? { ...lead, ...changes } : lead)); setEditingId(null); onToast('Lead details updated') }} />}
      {deletingLead && <ConfirmDeleteModal title={`Remove ${deletingLead.name}?`} description="This lead and its notes will be removed from your lead manager." confirmLabel="Remove lead" onClose={() => setDeletingId(null)} onConfirm={() => { setRows((current) => current.filter((lead) => lead.id !== deletingLead.id)); setDeletingId(null); onToast(`${deletingLead.name} removed from your leads`) }} />}
      <div className="dm-help-banner"><span className="dm-help-banner-icon"><Sparkles aria-hidden="true" /></span><div><strong>Make every message feel personal</strong><p>Use your lead details to turn a first touch into a real conversation.</p></div><Button variant="outline" onClick={() => onNavigate('writer')}>Open AI message studio <ArrowRight aria-hidden="true" data-icon="inline-end" /></Button></div>
    </div>
  )
}

export function FollowupsPage({ onToast }: { onToast: (message: string) => void }) {
  const [steps, setSteps] = useState(followUpSteps.map((step, index) => ({ ...step, enabled: true, delayNumber: index === 0 ? 0 : index === 1 ? 3 : 7 })))
  const [autoPause, setAutoPause] = useState(true)
  const [editingStepId, setEditingStepId] = useState<string | null>(null)
  const editingStep = steps.find((step) => step.id === editingStepId)
  const [sendWindow, setSendWindow] = useState('Weekdays · 9 AM – 5 PM')

  const addStep = () => {
    const id = `step-${Date.now()}`
    setSteps((current) => [...current, { id, type: `Follow-up ${current.length - 1}`, delay: 'Day 12 · If no reply', title: 'A gentle final check-in', body: 'Close the loop with a considerate note and leave the door open.', sent: 0, reply: '—', enabled: true, delayNumber: 12 }])
    onToast('Follow-up step added to your sequence')
  }

  return (
    <div className="dm-page-stack">
      <PageHeading eyebrow="WORKSPACE / AUTOMATION" title="Follow-up flows" description="Stay present without being pushy. Build a sequence that gives every message room to breathe." actions={<Button icon={Plus} onClick={addStep}>Add a step</Button>} />
      {editingStep && <FollowupStepModal step={editingStep} onClose={() => setEditingStepId(null)} onSave={(values) => { setSteps((current) => current.map((item) => item.id === editingStepId ? { ...item, ...values, delay: values.delayNumber === 0 ? 'Day 0 · Immediately' : `Day ${values.delayNumber} · If no reply` } : item)); setEditingStepId(null); onToast('Follow-up step updated') }} />}
      <div className="dm-flow-layout">
        <div className="dm-flow-main">
          <div className="dm-flow-summary"><div className="dm-flow-summary-icon"><Sparkles aria-hidden="true" /></div><div><strong>SaaS founder outreach</strong><span>Sequence used in 2 active campaigns</span></div><Badge tone="Active">Active flow</Badge><button className="dm-icon-action" aria-label="Edit sequence settings" onClick={() => onToast('Sequence settings opened')}><MoreHorizontal aria-hidden="true" /></button></div>
          <div className="dm-flow-timeline">
            {steps.map((step, index) => <div className={`dm-flow-step ${step.enabled ? '' : 'is-disabled'}`} key={step.id}>
              <div className="dm-flow-rail"><span className={`dm-flow-node ${index === 0 ? 'dm-flow-node--start' : ''}`}>{index === 0 ? <MessageCircle aria-hidden="true" /> : index + 1}</span>{index !== steps.length - 1 && <span className="dm-flow-line" />}</div>
              <article className="dm-flow-card"><div className="dm-flow-card-top"><Badge tone={index === 0 ? 'violet' : 'neutral'}>{step.type}</Badge><span className="dm-flow-delay"><Clock3 aria-hidden="true" />{step.delay}</span><button className="dm-icon-action" aria-label={`Edit ${step.type}`} onClick={() => setEditingStepId(step.id)}><MoreHorizontal aria-hidden="true" /></button></div><h3>{step.title}</h3><p>{step.body}</p><div className="dm-flow-card-bottom"><span><strong>{step.sent.toLocaleString()}</strong> sent</span><span><strong>{step.reply}</strong> reply rate</span><button className={`dm-toggle ${step.enabled ? 'is-on' : ''}`} role="switch" aria-checked={step.enabled} aria-label={`${step.enabled ? 'Disable' : 'Enable'} ${step.type}`} onClick={() => setSteps((current) => current.map((item) => item.id === step.id ? { ...item, enabled: !item.enabled } : item))}><span /></button></div></article>
            </div>)}
            <div className="dm-flow-add"><div className="dm-flow-rail"><span className="dm-flow-node dm-flow-node--plus"><Plus aria-hidden="true" /></span></div><button className="dm-flow-add-card" onClick={addStep}><Plus aria-hidden="true" /><span>Add another step</span><small>Give your sequence a thoughtful next touch</small></button></div>
          </div>
        </div>
        <aside className="dm-flow-side">
          <Panel title="Sequence settings" description="Keep your timing human and consistent"><label className="dm-field"><span>Send window</span><select value={sendWindow} onChange={(event) => setSendWindow(event.target.value)}><option>Weekdays · 9 AM – 5 PM</option><option>Weekdays · 10 AM – 4 PM</option><option>Every day · 9 AM – 5 PM</option></select></label><div className="dm-setting-line"><div><strong>Pause when a lead replies</strong><p>Stop the sequence as soon as a conversation starts.</p></div><button className={`dm-toggle ${autoPause ? 'is-on' : ''}`} role="switch" aria-checked={autoPause} aria-label="Pause when a lead replies" onClick={() => setAutoPause(!autoPause)}><span /></button></div><div className="dm-setting-line"><div><strong>Respect weekends</strong><p>Only follow up on business days.</p></div><button className="dm-toggle is-on" role="switch" aria-checked="true" aria-label="Respect weekends"><span /></button></div><Button className="dm-full-button" onClick={() => onToast('Sequence settings saved')}>Save settings</Button></Panel>
          <Panel title="Sequence performance" description="Across your active campaigns"><div className="dm-flow-stats"><div><span>Messages sent</span><strong>1,342</strong></div><div><span>Replies from follow-ups</span><strong>68 <small>+12%</small></strong></div><div><span>Positive response rate</span><strong>15.1%</strong></div></div><Button variant="outline" className="dm-full-button" onClick={() => onToast('Follow-up analytics opened')}>View analytics <ArrowRight aria-hidden="true" data-icon="inline-end" /></Button></Panel>
          <Panel className="dm-flow-note"><ShieldCheck aria-hidden="true" /><div><strong>Built around real conversations</strong><p>Messages stop when someone replies, opts out, or needs a human response.</p></div></Panel>
        </aside>
      </div>
    </div>
  )
}
