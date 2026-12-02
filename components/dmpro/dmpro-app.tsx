'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  Bell,
  Check,
  ChevronDown,
  Command,
  HelpCircle,
  LogOut,
  Menu,
  MessageSquareText,
  Search,
  Send,
  Settings2,
  Sparkles,
  X,
} from 'lucide-react'
import type { PageId } from './mock-data'
import { navigation } from './mock-data'
import { OverviewPage } from './overview-page'
import { DiscoveryPage, FollowupsPage, LeadsPage } from './workspace-pages'
import { ProfilePage } from './profile-page'
import { CampaignsPage } from './campaigns-page'
import { InboxPage, TemplatesPage, WriterPage } from './engagement-pages'
import { AnalyticsPage, IntegrationsPage, SettingsPage } from './insights-pages'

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

  const notify = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast((current) => current === message ? '' : current), 3200)
  }

  const navigate = (page: PageId) => {
    setActivePage(page)
    setMobileNavOpen(false)
    setSearchOpen(false)
    setSearch('')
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

  const pages = useMemo(() => ({
    overview: <OverviewPage onNavigate={navigate} onToast={notify} />,
    accounts: <ProfilePage onToast={notify} connected={twitterConnected} onConnect={connectTwitter} onDisconnect={disconnectTwitter} />,
    discover: <DiscoveryPage onToast={notify} onNavigate={navigate} />,
    leads: <LeadsPage onToast={notify} onNavigate={navigate} />,
    campaigns: <CampaignsPage onToast={notify} onNavigate={navigate} accountConnected={twitterConnected} />,
    inbox: <InboxPage onToast={notify} />,
    followups: <FollowupsPage onToast={notify} />,
    writer: <WriterPage onToast={notify} onNavigate={navigate} />,
    templates: <TemplatesPage onToast={notify} onNavigate={navigate} />,
    analytics: <AnalyticsPage onToast={notify} />,
    integrations: <IntegrationsPage onToast={notify} />,
    settings: <SettingsPage onToast={notify} />,
  }), [activePage, twitterConnected])

  const filteredNavigation = navigation.map((group) => ({
    ...group,
    items: group.items.filter((item) => `${item.label} ${group.section}`.toLowerCase().includes(search.toLowerCase())),
  }))

  return (
    <div className="dm-app">
      {mobileNavOpen && <button className="dm-mobile-scrim" aria-label="Close navigation" onClick={() => setMobileNavOpen(false)} />}
      <aside className={`dm-sidebar ${mobileNavOpen ? 'is-open' : ''}`}>
        <div className="dm-brand-row"><div className="dm-brand-mark"><Send aria-hidden="true" /></div><span className="dm-brand-name">Zeno</span><button className="dm-mobile-close" aria-label="Close navigation" onClick={() => setMobileNavOpen(false)}><X aria-hidden="true" /></button></div>
        <button className="dm-workspace-picker" onClick={() => notify('Workspace switcher opened')}><span className="dm-workspace-avatar">L</span><span><strong>Layer Studio</strong><small>Free workspace</small></span><ChevronDown aria-hidden="true" /></button>
        <nav className="dm-sidebar-nav" aria-label="Main navigation">{navigation.map((group) => <div className="dm-nav-group" key={group.section}><span className="dm-nav-section-label">{group.section}</span>{group.items.map((item) => {
          const Icon = item.icon
          return <button key={item.id} className={`dm-nav-item ${activePage === item.id ? 'is-active' : ''}`} aria-current={activePage === item.id ? 'page' : undefined} onClick={() => navigate(item.id as PageId)}><Icon aria-hidden="true" /><span>{item.label}</span>{'count' in item && <small>{item.count}</small>}</button>
        })}</div>)}</nav>
        <div className="dm-sidebar-spacer" />
        <div className="dm-sidebar-plan"><div className="dm-plan-top"><span className="dm-plan-icon"><Sparkles aria-hidden="true" /></span><span><strong>A little more room</strong><small>Unlock more outreach</small></span></div><div className="dm-plan-usage"><span>Monthly messages</span><strong>2,846 <small>/ 5,000</small></strong><div><i /></div></div><button onClick={() => notify('Plan options opened')}>Explore plans <span>→</span></button></div>
        <button className="dm-sidebar-help" onClick={() => notify('Help center opened')}><HelpCircle aria-hidden="true" /><span>Help & support</span><span className="dm-help-shortcut">?</span></button>
        <div className="dm-sidebar-profile"><span className="dm-profile-avatar">OC</span><span className="dm-profile-info"><strong>Olivia Chen</strong><small>olivia@layerstudio.co</small></span><button aria-label="Profile and account options" onClick={() => notify('Profile options opened')}><Settings2 aria-hidden="true" /></button></div>
      </aside>

      <div className="dm-main-shell">
        <header className="dm-topbar"><div className="dm-topbar-left"><button className="dm-mobile-menu" aria-label="Open navigation" onClick={() => setMobileNavOpen(true)}><Menu aria-hidden="true" /></button><div className="dm-breadcrumb"><span>Layer Studio</span><span className="dm-breadcrumb-slash">/</span><strong>{pageNames[activePage]}</strong></div></div><div className="dm-topbar-actions"><button className="dm-global-search" onClick={() => setSearchOpen(true)}><Search aria-hidden="true" /><span>Search anything...</span><kbd>⌘ K</kbd></button><div className="dm-notification-wrap"><button className={`dm-topbar-icon ${notificationsOpen ? 'is-active' : ''}`} aria-label="Notifications" aria-expanded={notificationsOpen} onClick={() => setNotificationsOpen((current) => !current)}><Bell aria-hidden="true" /><i /></button>{notificationsOpen && <div className="dm-notification-popover"><div className="dm-popover-head"><strong>Notifications</strong><button onClick={() => { setNotificationsOpen(false); notify('All notifications marked as read') }}>Mark all read</button></div><div className="dm-notification-item"><span className="dm-notification-mark dm-notification-mark--mint"><MessageSquareText aria-hidden="true" /></span><span><strong>Sarah Park replied</strong><small>She&apos;s interested in learning more · 12m</small></span></div><div className="dm-notification-item"><span className="dm-notification-mark dm-notification-mark--violet"><Check aria-hidden="true" /></span><span><strong>Campaign is performing well</strong><small>SaaS founders is up 18% this week · 1h</small></span></div><button className="dm-notifications-link" onClick={() => { setNotificationsOpen(false); navigate('inbox') }}>Open inbox <span>→</span></button></div>}</div><button className="dm-topbar-avatar" aria-label="Open Olivia Chen profile" onClick={() => navigate('settings')}>OC</button></div></header>
        <main className="dm-main-content">{pages[activePage]}</main>
      </div>

      {searchOpen && <div className="dm-modal-backdrop dm-command-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSearchOpen(false) }}><section className="dm-command-modal" role="dialog" aria-modal="true" aria-label="Search Zeno"><label className="dm-command-input"><Search aria-hidden="true" /><span className="sr-only">Search pages and tools</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search pages, tools, and more..." autoFocus /><kbd>ESC</kbd></label><div className="dm-command-results"><span className="dm-command-section">PAGES</span>{filteredNavigation.map((group) => group.items.map((item) => { const Icon = item.icon; return <button key={item.id} onClick={() => navigate(item.id as PageId)}><Icon aria-hidden="true" /><span>{item.label}</span><small>{group.section}</small><span className="dm-command-enter">↵</span></button> }))}{filteredNavigation.every((group) => group.items.length === 0) && <div className="dm-command-empty">No pages match your search.</div>}</div><div className="dm-command-footer"><span><kbd>↑</kbd><kbd>↓</kbd> to navigate</span><span><kbd>↵</kbd> to open</span><span><kbd>ESC</kbd> to close</span><span className="dm-command-brand"><Command aria-hidden="true" /> Zeno</span></div></section></div>}
      <div className={`dm-toast ${toast ? 'is-visible' : ''}`} role="status" aria-live="polite"><Check aria-hidden="true" /><span>{toast}</span></div>
    </div>
  )
}
