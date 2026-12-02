'use client'

import { useEffect, useState } from 'react'
import {
  Bell,
  Check,
  Command,
  HelpCircle,
  LogOut,
  Menu,
  MessageSquareText,
  Search,
  Send,
  Settings2,
  X,
} from 'lucide-react'
import type { Campaign, Lead, PageId } from './mock-data'
import { initialCampaignRows, initialLeadRows, navigation } from './mock-data'
import { OverviewPage } from './overview-page'
import { DiscoveryPage, FollowupsPage, LeadsPage } from './workspace-pages'
import { ProfilePage } from './profile-page'
import { CampaignsPage } from './campaigns-page'
import { InboxPage, TemplatesPage, WriterPage } from './engagement-pages'
import { AnalyticsPage, IntegrationsPage, SettingsPage } from './insights-pages'
import { CampaignDetailPage, LeadDetailPage } from './detail-pages'
import './detail.css'

type DetailView = { kind: 'lead' | 'campaign'; id: string }

const pageNames: Record<PageId, string> = {
  overview: 'Overview',
  accounts: 'Profile',
  discover: 'Discover leads',
  leads: 'Lead manager',
  campaigns: 'Campaigns',
  inbox: 'Inbox',
  followups: 'Follow-up flows',
  writer: 'AI message studio',
  templates: 'Templates',
  analytics: 'Analytics',
  integrations: 'Integrations',
  settings: 'Settings',
}

export function DmproApp() {
  const [activePage, setActivePage] = useState<PageId>('overview')
  const [toast, setToast] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [twitterConnected, setTwitterConnected] = useState(false)
  const [leadRows, setLeadRows] = useState<Lead[]>(initialLeadRows)
  const [campaignRows, setCampaignRows] = useState<Campaign[]>(initialCampaignRows)
  const [detailView, setDetailView] = useState<DetailView | null>(null)

  const notify = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast((current) => current === message ? '' : current), 3200)
  }

  const navigate = (page: PageId) => {
    setActivePage(page)
    setDetailView(null)
    setMobileNavOpen(false)
    setSearchOpen(false)
    setSearch('')
  }

  const updateLead = (id: string, changes: Partial<Lead>) => {
    setLeadRows((current) => current.map((lead) => lead.id === id ? { ...lead, ...changes } : lead))
  }

  const updateCampaign = (id: string, changes: Partial<Campaign>) => {
    setCampaignRows((current) => current.map((campaign) => campaign.id === id ? { ...campaign, ...changes } : campaign))
  }

  const openLead = (id: string) => {
    setActivePage('leads')
    setDetailView({ kind: 'lead', id })
  }

  const openCampaign = (id: string) => {
    setActivePage('campaigns')
    setDetailView({ kind: 'campaign', id })
  }

  const connectTwitter = () => {
    setTwitterConnected(true)
    notify('Twitter account connected')
  }

  const disconnectTwitter = () => {
    setTwitterConnected(false)
    notify('Twitter account disconnected')
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen((current) => !current)
      }
      if (event.key === 'Escape') {
        setSearchOpen(false)
        setNotificationsOpen(false)
        setMobileNavOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const renderPage = () => {
    const leadDetail = detailView?.kind === 'lead' ? leadRows.find((lead) => lead.id === detailView.id) : undefined
    const campaignDetail = detailView?.kind === 'campaign' ? campaignRows.find((campaign) => campaign.id === detailView.id) : undefined

    if (activePage === 'leads' && leadDetail) {
      return <LeadDetailPage lead={leadDetail} onUpdate={(changes) => updateLead(leadDetail.id, changes)} onBack={() => setDetailView(null)} onToast={notify} onNavigate={navigate} />
    }
    if (activePage === 'campaigns' && campaignDetail) {
      return <CampaignDetailPage campaign={campaignDetail} onUpdate={(changes) => updateCampaign(campaignDetail.id, changes)} onBack={() => setDetailView(null)} onToast={notify} onNavigate={navigate} />
    }

    switch (activePage) {
      case 'overview': return <OverviewPage onNavigate={navigate} onToast={notify} />
      case 'accounts': return <ProfilePage onToast={notify} connected={twitterConnected} onConnect={connectTwitter} onDisconnect={disconnectTwitter} />
      case 'discover': return <DiscoveryPage onToast={notify} onNavigate={navigate} />
      case 'leads': return <LeadsPage rows={leadRows} setRows={setLeadRows} onOpenLead={openLead} onToast={notify} onNavigate={navigate} />
      case 'campaigns': return <CampaignsPage rows={campaignRows} setRows={setCampaignRows} onOpenCampaign={openCampaign} onToast={notify} onNavigate={navigate} accountConnected={twitterConnected} />
      case 'inbox': return <InboxPage leads={leadRows} setLeads={setLeadRows} onOpenLead={openLead} onNavigate={navigate} onToast={notify} />
      case 'followups': return <FollowupsPage onToast={notify} />
      case 'writer': return <WriterPage onToast={notify} onNavigate={navigate} />
      case 'templates': return <TemplatesPage onToast={notify} onNavigate={navigate} />
      case 'analytics': return <AnalyticsPage onToast={notify} />
      case 'integrations': return <IntegrationsPage onToast={notify} />
      case 'settings': return <SettingsPage onToast={notify} />
    }
  }

  const filteredNavigation = navigation.map((group) => ({
    ...group,
    items: group.items.filter((item) => `${item.label} ${group.section}`.toLowerCase().includes(search.toLowerCase())),
  }))

  return (
    <div className="dm-app">
      {mobileNavOpen && <button className="dm-mobile-scrim" aria-label="Close navigation" onClick={() => setMobileNavOpen(false)} />}
      <aside className={`dm-sidebar ${mobileNavOpen ? 'is-open' : ''}`}>
        <div className="dm-brand-row"><div className="dm-brand-mark"><Send aria-hidden="true" /></div><span className="dm-brand-name">Zeno</span><button className="dm-mobile-close" aria-label="Close navigation" onClick={() => setMobileNavOpen(false)}><X aria-hidden="true" /></button></div>
        
        <nav className="dm-sidebar-nav" aria-label="Main navigation">{navigation.map((group) => <div className="dm-nav-group" key={group.section}><span className="dm-nav-section-label">{group.section}</span>{group.items.map((item) => {
          const Icon = item.icon
          return <button key={item.id} className={`dm-nav-item ${activePage === item.id ? 'is-active' : ''}`} aria-current={activePage === item.id ? 'page' : undefined} onClick={() => navigate(item.id as PageId)}><Icon aria-hidden="true" /><span>{item.label}</span>{'count' in item && <small>{item.count}</small>}</button>
        })}</div>)}</nav>
        <div className="dm-sidebar-spacer" />
        
        <button className="dm-sidebar-help" onClick={() => notify('Help center opened')}><HelpCircle aria-hidden="true" /><span>Help & support</span><span className="dm-help-shortcut">?</span></button>
        <div className="dm-sidebar-profile"><span className="dm-profile-avatar">OC</span><span className="dm-profile-info"><strong>Olivia Chen</strong><small>olivia@layerstudio.co</small></span><button aria-label="Profile and account options" onClick={() => notify('Profile options opened')}><Settings2 aria-hidden="true" /></button></div>
      </aside>

      <div className="dm-main-shell">
        <header className="dm-topbar"><div className="dm-topbar-left"><button className="dm-mobile-menu" aria-label="Open navigation" onClick={() => setMobileNavOpen(true)}><Menu aria-hidden="true" /></button><div className="dm-breadcrumb"><span>Layer Studio</span><span className="dm-breadcrumb-slash">/</span><strong>{pageNames[activePage]}</strong></div></div><div className="dm-topbar-actions"><button className="dm-global-search" onClick={() => setSearchOpen(true)}><Search aria-hidden="true" /><span>Search anything...</span><kbd>⌘ K</kbd></button><div className="dm-notification-wrap"><button className={`dm-topbar-icon ${notificationsOpen ? 'is-active' : ''}`} aria-label="Notifications" aria-expanded={notificationsOpen} onClick={() => setNotificationsOpen((current) => !current)}><Bell aria-hidden="true" /><i /></button>{notificationsOpen && <div className="dm-notification-popover"><div className="dm-popover-head"><strong>Notifications</strong><button onClick={() => { setNotificationsOpen(false); notify('All notifications marked as read') }}>Mark all read</button></div><div className="dm-notification-item"><span className="dm-notification-mark dm-notification-mark--mint"><MessageSquareText aria-hidden="true" /></span><span><strong>Sarah Park replied</strong><small>She&apos;s interested in learning more · 12m</small></span></div><div className="dm-notification-item"><span className="dm-notification-mark dm-notification-mark--violet"><Check aria-hidden="true" /></span><span><strong>Campaign is performing well</strong><small>SaaS founders is up 18% this week · 1h</small></span></div><button className="dm-notifications-link" onClick={() => { setNotificationsOpen(false); navigate('inbox') }}>Open inbox <span>→</span></button></div>}</div><button className="dm-topbar-avatar" aria-label="Open Olivia Chen profile" onClick={() => navigate('settings')}>OC</button></div></header>
        <main className="dm-main-content">{renderPage()}</main>
      </div>

      {searchOpen && <div className="dm-modal-backdrop dm-command-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSearchOpen(false) }}><section className="dm-command-modal" role="dialog" aria-modal="true" aria-label="Search Zeno"><label className="dm-command-input"><Search aria-hidden="true" /><span className="sr-only">Search pages and tools</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search pages, tools, and more..." autoFocus /><kbd>ESC</kbd></label><div className="dm-command-results"><span className="dm-command-section">PAGES</span>{filteredNavigation.map((group) => group.items.map((item) => { const Icon = item.icon; return <button key={item.id} onClick={() => navigate(item.id as PageId)}><Icon aria-hidden="true" /><span>{item.label}</span><small>{group.section}</small><span className="dm-command-enter">↵</span></button> }))}{filteredNavigation.every((group) => group.items.length === 0) && <div className="dm-command-empty">No pages match your search.</div>}</div><div className="dm-command-footer"><span><kbd>↑</kbd><kbd>↓</kbd> to navigate</span><span><kbd>↵</kbd> to open</span><span><kbd>ESC</kbd> to close</span><span className="dm-command-brand"><Command aria-hidden="true" /> Zeno</span></div></section></div>}
      <div className={`dm-toast ${toast ? 'is-visible' : ''}`} role="status" aria-live="polite"><Check aria-hidden="true" /><span>{toast}</span></div>
    </div>
  )
}
