'use client'

import { useMemo, useState, type Dispatch, type SetStateAction } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCheck,
  ChevronDown,
  CircleHelp,
  Copy,
  FileText,
  Inbox,
  MoreHorizontal,
  Paperclip,
  Plus,
  Search,
  Send,
  Smile,
  Sparkles,
  WandSparkles,
  X,
} from 'lucide-react'
import { conversations, templates as initialTemplates, type Lead, type PageId } from './mock-data'
import { AddNoteModal, ConfirmDeleteModal, EditLeadModal, TemplateModal } from './modals'
import { Avatar, Badge, Button, EmptyState, PageHeading, Panel, TableSearch } from './ui'

type Message = { from: 'you' | 'them'; text: string; time: string }
type Template = (typeof initialTemplates)[number]

export function InboxPage({
  leads,
  setLeads,
  onOpenLead,
  onNavigate,
  onToast,
}: {
  leads: Lead[]
  setLeads: Dispatch<SetStateAction<Lead[]>>
  onOpenLead: (id: string) => void
  onNavigate: (page: PageId) => void
  onToast: (message: string) => void
}) {
  const [selectedId, setSelectedId] = useState<string>(conversations[0].id)
  const [search, setSearch] = useState('')
  const [composer, setComposer] = useState('')
  const [messagesByConversation, setMessagesByConversation] = useState<Record<string, Message[]>>({})
  const [unreadOnly, setUnreadOnly] = useState(false)
  const [tag, setTag] = useState('All conversations')
  const [noteOpen, setNoteOpen] = useState(false)
  const [editLeadOpen, setEditLeadOpen] = useState(false)
  const selected = conversations.find((conversation) => conversation.id === selectedId) ?? conversations[0]
  const messages = messagesByConversation[selected.id] ?? selected.messages as readonly Message[]
  const selectedLead = leads.find((lead) => lead.name === selected.name)
  const visible = conversations.filter((conversation) => {
    const termMatch = `${conversation.name} ${conversation.handle} ${conversation.preview} ${conversation.company}`.toLowerCase().includes(search.toLowerCase())
    return termMatch && (!unreadOnly || conversation.unread) && (tag === 'All conversations' || conversation.status === tag)
  })

  const sendMessage = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const text = composer.trim()
    if (!text) return
    setMessagesByConversation((current) => ({ ...current, [selected.id]: [...(current[selected.id] ?? selected.messages as readonly Message[]), { from: 'you', text, time: 'Just now' }] }))
    setComposer('')
    onToast(`Message sent to ${selected.name} in demo mode`)
  }

  return (
    <div className="dm-page-stack dm-inbox-page">
      <PageHeading eyebrow="WORKSPACE / MESSAGING" title="Inbox" description="Every conversation, thoughtfully organized in one place." actions={<Button variant="outline" icon={CircleHelp} onClick={() => onToast('Inbox help opened')}>Inbox guide</Button>} />
      <section className="dm-inbox-shell">
        <aside className="dm-inbox-sidebar">
          <div className="dm-inbox-list-header"><div><h2>Conversations</h2><span>{conversations.filter((item) => item.unread).length} unread</span></div><button className="dm-icon-action" aria-label="Inbox options" onClick={() => onToast('Inbox options opened')}><MoreHorizontal aria-hidden="true" /></button></div>
          <label className="dm-inbox-search"><Search aria-hidden="true" /><span className="sr-only">Search conversations</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search conversations" /><kbd>⌘K</kbd></label>
          <div className="dm-inbox-filter"><label className="dm-select-field"><span className="sr-only">Filter inbox status</span><select value={tag} onChange={(event) => setTag(event.target.value)}><option>All conversations</option><option>Interested</option><option>Replied</option><option>Meeting booked</option><option>Closed</option><option>New</option></select><ChevronDown aria-hidden="true" /></label><button className={`dm-icon-action ${unreadOnly ? 'is-active' : ''}`} aria-label="Toggle unread only" aria-pressed={unreadOnly} onClick={() => setUnreadOnly(!unreadOnly)}><Inbox aria-hidden="true" /></button></div>
          <div className="dm-conversation-list" role="listbox" aria-label="Conversations">
            {visible.map((conversation) => <button role="option" aria-selected={selected.id === conversation.id} className={`dm-conversation-item ${selected.id === conversation.id ? 'is-selected' : ''}`} key={conversation.id} onClick={() => setSelectedId(conversation.id)}><span className="dm-conversation-avatar-wrap"><Avatar initials={conversation.initials} color={conversation.color} size="large" />{conversation.unread && <i />}</span><span className="dm-conversation-content"><span className="dm-conversation-line"><strong>{conversation.name}</strong><small>{conversation.time}</small></span><span className="dm-conversation-handle">{conversation.handle} · {conversation.company}</span><span className="dm-conversation-preview">{conversation.preview}</span><span className="dm-conversation-status"><Badge tone={conversation.status}>{conversation.status}</Badge></span></span></button>)}
            {visible.length === 0 && <EmptyState title="No conversations found" description="Try another search or change your filters." />}
          </div>
          <div className="dm-inbox-list-footer"><span><span className="dm-inbox-live" /> Synced just now</span><button onClick={() => onToast('Inbox refreshed')}>Refresh</button></div>
        </aside>
        <section className="dm-conversation-panel" aria-label={`Conversation with ${selected.name}`}>
          <header className="dm-thread-header"><div className="dm-thread-person"><Avatar initials={selected.initials} color={selected.color} size="large" /><div><strong>{selected.name}</strong><span>{selected.handle} <i>·</i> {selected.company}</span></div><Badge tone={selected.status}>{selected.status}</Badge></div><div className="dm-thread-actions"><button className="dm-thread-quick" disabled={!selectedLead} onClick={() => { if (selectedLead) onOpenLead(selectedLead.id) }}><ArrowUpRight aria-hidden="true" /><span>Lead details</span></button><button className="dm-icon-action" aria-label="Conversation actions" onClick={() => onToast('Conversation actions opened')}><MoreHorizontal aria-hidden="true" /></button></div></header>
          <div className="dm-thread-context"><span className="dm-context-chip"><Sparkles aria-hidden="true" /> Active in SaaS founders campaign</span><button onClick={() => onNavigate('campaigns')}>View campaign <ArrowRight aria-hidden="true" /></button></div>
          <div className="dm-thread-messages"><div className="dm-message-day"><span />Today<span /></div>{messages.map((message, index) => <div className={`dm-message-row ${message.from === 'you' ? 'is-outgoing' : 'is-incoming'}`} key={`${selected.id}-${index}`}>
            {message.from === 'them' && <Avatar initials={selected.initials} color={selected.color} size="small" />}
            <div className="dm-message-body"><span className="dm-message-sender">{message.from === 'you' ? 'Olivia' : selected.name}<i>{message.time}</i></span><div className={`dm-message-bubble ${message.from === 'you' ? 'dm-message-bubble--outgoing' : ''}`}>{message.text}</div>{message.from === 'you' && <span className="dm-message-receipt"><CheckCheck aria-hidden="true" /> Sent via @oliviabuilds</span>}</div>
          </div>)}<div className="dm-message-suggestion"><Sparkles aria-hidden="true" /><span>Suggested reply</span><button onClick={() => setComposer('Absolutely! I’d love to share more. What part of your current workflow would be most helpful to explore?')}>“I’d love to share more — what would be most helpful?”</button><button className="dm-suggestion-add" aria-label="Use suggested reply" onClick={() => setComposer('Absolutely! I’d love to share more. What part of your current workflow would be most helpful to explore?')}><Plus aria-hidden="true" /></button></div></div>
          <form className="dm-composer" onSubmit={sendMessage}><label className="sr-only" htmlFor="dm-message-composer">Write a message</label><textarea id="dm-message-composer" value={composer} onChange={(event) => setComposer(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing && event.keyCode !== 229) { event.preventDefault(); event.currentTarget.form?.requestSubmit() } }} placeholder={`Write a thoughtful reply to ${selected.name.split(' ')[0]}…`} rows={2} /><div className="dm-composer-footer"><div><button type="button" aria-label="Add attachment" onClick={() => onToast('Attachment picker opened')}><Paperclip aria-hidden="true" /></button><button type="button" aria-label="Add emoji" onClick={() => setComposer((current) => `${current} 🙂`)}><Smile aria-hidden="true" /></button><button type="button" className="dm-composer-ai" onClick={() => onToast('AI reply suggestions opened')}><Sparkles aria-hidden="true" /> AI assist</button></div><div><span>Personal, always.</span><Button type="submit" icon={Send} disabled={!composer.trim()}>Send</Button></div></div></form>
        </section>
        <aside className="dm-contact-sidebar"><div className="dm-contact-profile"><Avatar initials={selected.initials} color={selected.color} size="large" /><strong>{selected.name}</strong><span>{selected.handle}</span><span className="dm-contact-company"><span className="dm-company-mark">{selected.company.slice(0, 1)}</span>{selected.company}</span><Button variant="outline" className="dm-full-button" onClick={() => onToast(`Opening ${selected.name} on Twitter`)}>View X profile <ArrowUpRight aria-hidden="true" data-icon="inline-end" /></Button></div><div className="dm-contact-section"><span className="dm-contact-section-title">LEAD DETAILS</span><dl><div><dt>Status</dt><dd><Badge tone={selected.status}>{selected.status}</Badge></dd></div><div><dt>Campaign</dt><dd>SaaS founders — Q4</dd></div><div><dt>Source</dt><dd>{selectedLead?.source ?? 'Unknown'}</dd></div><div><dt>Last active</dt><dd>12 minutes ago</dd></div></dl><button className="dm-inline-link" disabled={!selectedLead} onClick={() => setEditLeadOpen(true)}>Edit lead details <ArrowRight aria-hidden="true" /></button></div><div className="dm-contact-section"><span className="dm-contact-section-title">NOTES</span><button className="dm-add-note" disabled={!selectedLead} onClick={() => setNoteOpen(true)}><Plus aria-hidden="true" />Add a note</button><p>{selectedLead?.notes[0] ?? 'No notes yet.'}</p></div></aside>
      </section>
      {selectedLead && editLeadOpen && <EditLeadModal lead={selectedLead} onClose={() => setEditLeadOpen(false)} onSave={(changes) => { setLeads((current) => current.map((lead) => lead.id === selectedLead.id ? { ...lead, ...changes } : lead)); setEditLeadOpen(false); onToast('Lead details updated') }} />}
      {selectedLead && noteOpen && <AddNoteModal leadName={selectedLead.name.split(' ')[0]} onClose={() => setNoteOpen(false)} onSave={(text) => { setLeads((current) => current.map((lead) => lead.id === selectedLead.id ? { ...lead, notes: [text, ...lead.notes] } : lead)); setNoteOpen(false); onToast('Note saved to this lead') }} />}
    </div>
  )
}

export function WriterPage({ onToast, onNavigate }: { onToast: (message: string) => void; onNavigate: (page: PageId) => void }) {
  const [audience, setAudience] = useState('SaaS founders who recently raised a seed round')
  const [context, setContext] = useState('I noticed their company is hiring its first customer success team. We help early-stage teams keep customer conversations organized.')
  const [objective, setObjective] = useState('Start a conversation')
  const [tone, setTone] = useState('Warm & thoughtful')
  const [message, setMessage] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [variations, setVariations] = useState(1)

  const generate = () => {
    setIsGenerating(true)
    window.setTimeout(() => {
      const firstName = audience.toLowerCase().includes('founder') ? 'there' : 'Alex'
      const opening = tone === 'Direct & concise' ? `Hi ${firstName} —` : tone === 'Casual & friendly' ? `Hey ${firstName}!` : `Hi ${firstName},`
      const objectiveLine = objective === 'Book a meeting' ? 'Would you be open to a quick 15-minute chat next week?' : objective === 'Share a resource' ? 'I put together a short guide that might be useful — happy to send it over if you’re interested.' : 'How are you thinking about keeping those early customer conversations organized?'
      setMessage(`${opening} I noticed your team is building out customer success at this stage — exciting moment for ${audience.toLowerCase().includes('saas') ? 'the company' : 'your team'}. ${context.split('.')[0]}. ${objectiveLine}`)
      setIsGenerating(false)
      onToast('A new personalized message is ready')
    }, 650)
  }

  const copyMessage = async () => {
    if (!message) return
    try {
      await navigator.clipboard.writeText(message)
      onToast('Message copied to clipboard')
    } catch {
      onToast('Select the message to copy it')
    }
  }

  return (
    <div className="dm-page-stack">
      <PageHeading eyebrow="AI & INSIGHTS / MESSAGE STUDIO" title="A better first message starts here" description="Turn a little context into an opener that sounds like you, not a template." actions={<Button variant="outline" icon={FileText} onClick={() => onNavigate('templates')}>Browse templates</Button>} />
      <div className="dm-writer-layout">
        <Panel className="dm-writer-form-panel"><div className="dm-writer-intro"><span className="dm-writer-spark"><WandSparkles aria-hidden="true" /></span><div><p className="dm-eyebrow">ZEENO MESSAGE STUDIO</p><h2>Tell us a little about the person</h2><p>A useful opener is relevant, specific, and gives the other person an easy way to reply.</p></div></div>
          <label className="dm-field"><span>Who are you reaching out to?</span><input value={audience} onChange={(event) => setAudience(event.target.value)} placeholder="e.g. Product designers at early-stage startups" /></label>
          <label className="dm-field"><span>What context should we know?</span><textarea rows={5} value={context} onChange={(event) => setContext(event.target.value)} placeholder="Mention a recent post, launch, shared interest, or reason for reaching out…" /><small className="dm-field-hint">Specific details lead to more natural messages.</small></label>
          <div className="dm-field"><span>What would you like the message to do?</span><div className="dm-objective-options">{['Start a conversation', 'Book a meeting', 'Share a resource'].map((item) => <button className={objective === item ? 'is-selected' : ''} key={item} onClick={() => setObjective(item)}>{item}</button>)}</div></div>
          <div className="dm-field"><span>Choose a tone</span><div className="dm-tone-options" role="radiogroup" aria-label="Message tone">{['Warm & thoughtful', 'Casual & friendly', 'Direct & concise'].map((item) => <button role="radio" aria-checked={tone === item} className={tone === item ? 'is-selected' : ''} key={item} onClick={() => setTone(item)}><span className="dm-radio-dot" />{item}</button>)}</div></div>
          <div className="dm-writer-form-footer"><span><ShieldSparkle /> Your details stay in this workspace</span><Button icon={Sparkles} disabled={isGenerating} onClick={generate}>{isGenerating ? 'Writing your message…' : 'Generate message'}</Button></div>
        </Panel>
        <div className="dm-writer-output-stack"><Panel className="dm-writer-output-panel"><div className="dm-output-header"><div><span className="dm-output-icon"><Sparkles aria-hidden="true" /></span><div><h2>Your thoughtful opener</h2><p>Personalized for the person you&apos;re reaching out to</p></div></div><button className="dm-icon-action" aria-label="More message options" onClick={() => onToast('Message options opened')}><MoreHorizontal aria-hidden="true" /></button></div>{message ? <div className="dm-generated-message">{message}</div> : <div className="dm-generated-empty"><div className="dm-empty-ai-mark"><Sparkles aria-hidden="true" /></div><strong>Your message will appear here</strong><span>Share a little context, then let the studio help you get started.</span></div>}<div className="dm-output-meta"><span><span className="dm-tone-dot" />{tone}</span><span>{message ? message.length : 0} characters</span></div><div className="dm-output-actions"><Button variant="outline" icon={Copy} disabled={!message} onClick={copyMessage}>Copy message</Button><Button variant="outline" icon={ArrowDown} disabled={!message} onClick={() => onToast('Message saved to your drafts')}>Save draft</Button><Button icon={ArrowRight} disabled={!message} onClick={() => onNavigate('campaigns')}>Use in campaign</Button></div></Panel>
          <Panel className="dm-variation-panel"><div className="dm-variation-top"><div><h3>Need another angle?</h3><p>Generate a fresh version with the same context.</p></div><Button variant="outline" icon={Sparkles} onClick={() => { setVariations((current) => current + 1); generate() }}>Try another</Button></div><div className="dm-variation-counter">{variations} of 3 variations <span><i className={variations >= 1 ? 'is-filled' : ''} /><i className={variations >= 2 ? 'is-filled' : ''} /><i className={variations >= 3 ? 'is-filled' : ''} /></span></div></Panel>
          <div className="dm-ai-note"><span><Sparkles aria-hidden="true" /></span><p>AI gives you a helpful first draft. Always review and personalize before sending.</p></div></div>
      </div>
    </div>
  )
}

function ShieldSparkle() {
  return <Sparkles aria-hidden="true" />
}

export function TemplatesPage({ onToast, onNavigate }: { onToast: (message: string) => void; onNavigate: (page: PageId) => void }) {
  const [rows, setRows] = useState<Template[]>([...initialTemplates])
  const [activeTemplateId, setActiveTemplateId] = useState<string | null>(null)
  const [deletingTemplate, setDeletingTemplate] = useState<Template | null>(null)
  const activeTemplate = rows.find((template) => template.id === activeTemplateId)
  const [category, setCategory] = useState('All templates')
  const [search, setSearch] = useState('')
  const [createOpen, setCreateOpen] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newText, setNewText] = useState('')
  const categories = ['All templates', ...Array.from(new Set(rows.map((item) => item.category)))]
  const visible = useMemo(() => rows.filter((template) => (category === 'All templates' || template.category === category) && `${template.title} ${template.text} ${template.category}`.toLowerCase().includes(search.toLowerCase())), [rows, category, search])

  const createTemplate = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!newTitle.trim() || !newText.trim()) return
    setRows((current) => [{ id: `tpl-${Date.now()}`, title: newTitle.trim(), category: 'Introductions', tone: 'Friendly', uses: 0, text: newText.trim() }, ...current])
    setNewTitle('')
    setNewText('')
    setCreateOpen(false)
    onToast('Template saved to your library')
  }

  return (
    <div className="dm-page-stack">
      <PageHeading eyebrow="AI & INSIGHTS / LIBRARY" title="Message templates" description="A thoughtful starting point for every kind of conversation." actions={<Button icon={Plus} onClick={() => setCreateOpen(true)}>Create template</Button>} />
      <div className="dm-template-summary"><div><span className="dm-template-summary-icon"><FileText aria-hidden="true" /></span><div><strong>{rows.length} templates</strong><span>Made to help you sound like yourself</span></div></div><Button variant="outline" icon={Sparkles} onClick={() => onNavigate('writer')}>Write with AI</Button></div>
      <div className="dm-template-workspace"><aside className="dm-template-sidebar"><span className="dm-sidebar-title">CATEGORIES</span>{categories.map((item) => <button className={category === item ? 'is-selected' : ''} key={item} onClick={() => setCategory(item)}><FileText aria-hidden="true" />{item}<span>{item === 'All templates' ? rows.length : rows.filter((template) => template.category === item).length}</span></button>)}<div className="dm-template-sidebar-note"><Sparkles aria-hidden="true" /><strong>Make it yours</strong><p>Templates are a starting point, not a script. Personalize every message before sending.</p></div></aside>
        <div className="dm-template-library"><div className="dm-template-toolbar"><div><h2>{category}</h2><p>{visible.length} templates to help you get the conversation going</p></div><TableSearch value={search} onChange={setSearch} placeholder="Search templates..." /></div><div className="dm-template-grid">{visible.map((template) => <article className="dm-template-card" key={template.id}><div className="dm-template-card-top"><span className="dm-template-icon"><FileText aria-hidden="true" /></span><button className="dm-icon-action" aria-label={`More options for ${template.title}`} onClick={() => setActiveTemplateId(template.id)}><MoreHorizontal aria-hidden="true" /></button></div><div className="dm-template-title-row"><h3>{template.title}</h3><Badge tone="neutral">{template.category}</Badge></div><p className="dm-template-preview">{template.text}</p><div className="dm-template-variables">{Array.from(template.text.matchAll(/\{\{[^}]+\}\}/g)).slice(0, 3).map((match) => <code key={match[0]}>{match[0]}</code>)}</div><div className="dm-template-card-bottom"><span>{template.uses} uses · {template.tone}</span><Button variant="outline" icon={ArrowRight} onClick={() => { onToast(`“${template.title}” added to your draft`); onNavigate('writer') }}>Use template</Button></div></article>)}</div>{visible.length === 0 && <EmptyState title="No templates found" description="Try another search or category." action={<Button variant="outline" onClick={() => { setSearch(''); setCategory('All templates') }}>Clear filters</Button>} />}</div></div>
      <div className="dm-variable-guide"><div><span className="dm-variable-guide-icon"><Sparkles aria-hidden="true" /></span><div><strong>Personalize every message automatically</strong><p>Use these variables to make each message feel written for one person.</p></div></div><div className="dm-variable-pills"><code>{'{{first_name}}'}</code><code>{'{{company}}'}</code><code>{'{{recent_post}}'}</code><code>{'{{your_company}}'}</code></div></div>
      {activeTemplate && <TemplateModal template={activeTemplate} onClose={() => setActiveTemplateId(null)} onSave={(changes) => { setRows((current) => current.map((template) => template.id === activeTemplate.id ? { ...template, ...changes } : template)); onToast('Template changes saved') }} onDelete={() => { setActiveTemplateId(null); setDeletingTemplate(activeTemplate) }} onUse={() => { setActiveTemplateId(null); onToast(`“${activeTemplate.title}” added to your draft`); onNavigate('writer') }} />}
      {deletingTemplate && <ConfirmDeleteModal title={`Delete “${deletingTemplate.title}”?`} description="This template will be removed from your library." confirmLabel="Delete template" onClose={() => setDeletingTemplate(null)} onConfirm={() => { setRows((current) => current.filter((template) => template.id !== deletingTemplate.id)); setDeletingTemplate(null); onToast('Template deleted from your library') }} />}
      {createOpen && <div className="dm-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setCreateOpen(false) }}><section className="dm-modal" role="dialog" aria-modal="true" aria-labelledby="new-template-title"><button className="dm-modal-close" aria-label="Close" onClick={() => setCreateOpen(false)}><X aria-hidden="true" /></button><div className="dm-modal-icon dm-modal-icon--violet"><FileText aria-hidden="true" /></div><p className="dm-eyebrow">TEMPLATE LIBRARY</p><h2 id="new-template-title">Create a template</h2><p>Save a thoughtful message you can build on again later.</p><form onSubmit={createTemplate}><label className="dm-field"><span>Template name</span><input value={newTitle} onChange={(event) => setNewTitle(event.target.value)} placeholder="e.g. Warm introduction" autoFocus /></label><label className="dm-field"><span>Message</span><textarea rows={5} value={newText} onChange={(event) => setNewText(event.target.value)} placeholder="Write a personal message. Add variables like {{first_name}}." /></label><div className="dm-modal-actions"><Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button><Button type="submit" icon={Check} disabled={!newTitle.trim() || !newText.trim()}>Save template</Button></div></form></section></div>}
    </div>
  )
}
