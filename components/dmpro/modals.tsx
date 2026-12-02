'use client'

import { useState, type FormEvent } from 'react'
import { Check, Pencil, Send, Trash2, UserPlus } from 'lucide-react'
import { leadStatuses, type LeadStatus } from './mock-data'
import { Badge, Button, Modal, ProgressBar } from './ui'

const advancedFilterOptions = [
  'Active in the last 7 days',
  'Public bio',
  'Has a website link',
  'Verified account',
  'Posts weekly',
  'Based in North America',
]

const followUpDelayOptions = [0, 1, 2, 3, 5, 7, 10, 14]

type TemplateItem = { id: string; title: string; category: string; tone: string; uses: number; text: string }

export function ConfirmDeleteModal({
  title,
  description,
  confirmLabel,
  onConfirm,
  onClose,
}: {
  title: string
  description: string
  confirmLabel: string
  onConfirm: () => void
  onClose: () => void
}) {
  return (
    <Modal
      titleId="confirm-delete-title"
      eyebrow="CONFIRM REMOVAL"
      title={title}
      description={description}
      onClose={onClose}
      footer={<><Button variant="outline" onClick={onClose}>Cancel</Button><Button variant="danger" icon={Trash2} onClick={onConfirm}>{confirmLabel}</Button></>}
    />
  )
}

export function EditCampaignModal({
  campaign,
  onSave,
  onClose,
}: {
  campaign: { name: string; audience: string }
  onSave: (changes: { name: string; audience: string }) => void
  onClose: () => void
}) {
  const [name, setName] = useState(campaign.name)
  const [audience, setAudience] = useState(campaign.audience)
  const canSave = name.trim().length > 0

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!canSave) return
    onSave({ name: name.trim(), audience: audience.trim() || campaign.audience })
  }

  return (
    <Modal
      titleId="edit-campaign-title"
      eyebrow="CAMPAIGN DETAILS"
      title="Edit campaign"
      description="Update the name and audience for this campaign."
      onClose={onClose}
      footer={<><Button variant="outline" onClick={onClose}>Cancel</Button><Button type="submit" form="edit-campaign-form" icon={Check} disabled={!canSave}>Save changes</Button></>}
    >
      <form id="edit-campaign-form" className="dm-dialog-form" onSubmit={submit}>
        <label className="dm-field"><span>Campaign name</span><input value={name} onChange={(event) => setName(event.target.value)} autoFocus /></label>
        <label className="dm-field"><span>Audience</span><input value={audience} onChange={(event) => setAudience(event.target.value)} placeholder="e.g. Product-minded founders" /></label>
      </form>
    </Modal>
  )
}

export function EditLeadModal({
  lead,
  onSave,
  onClose,
}: {
  lead: { role: string; company: string; status: LeadStatus }
  onSave: (changes: { role: string; company: string; status: LeadStatus }) => void
  onClose: () => void
}) {
  const [role, setRole] = useState(lead.role)
  const [company, setCompany] = useState(lead.company)
  const [status, setStatus] = useState<LeadStatus>(lead.status)
  const canSave = role.trim().length > 0 && company.trim().length > 0

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!canSave) return
    onSave({ role: role.trim(), company: company.trim(), status })
  }

  return (
    <Modal
      titleId="edit-lead-title"
      eyebrow="LEAD DETAILS"
      title="Edit lead"
      description="Keep the role, company, and status up to date for this lead."
      onClose={onClose}
      footer={<><Button variant="outline" onClick={onClose}>Cancel</Button><Button type="submit" form="edit-lead-form" icon={Check} disabled={!canSave}>Save lead</Button></>}
    >
      <form id="edit-lead-form" className="dm-dialog-form" onSubmit={submit}>
        <label className="dm-field"><span>Role</span><input value={role} onChange={(event) => setRole(event.target.value)} autoFocus /></label>
        <label className="dm-field"><span>Company</span><input value={company} onChange={(event) => setCompany(event.target.value)} /></label>
        <label className="dm-field"><span>Status</span><select value={status} onChange={(event) => setStatus(event.target.value as LeadStatus)}>{leadStatuses.map((item) => <option key={item}>{item}</option>)}</select></label>
      </form>
    </Modal>
  )
}

export function AddNoteModal({
  leadName,
  onSave,
  onClose,
}: {
  leadName: string
  onSave: (text: string) => void
  onClose: () => void
}) {
  const [note, setNote] = useState('')
  const canSave = note.trim().length > 0

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (canSave) onSave(note.trim())
  }

  return (
    <Modal
      titleId="add-note-title"
      eyebrow="PRIVATE NOTE"
      title={`Add a note about ${leadName}`}
      description="Only people in your workspace can see notes."
      onClose={onClose}
      footer={<><Button variant="outline" onClick={onClose}>Cancel</Button><Button type="submit" form="add-note-form" icon={Check} disabled={!canSave}>Save note</Button></>}
    >
      <form id="add-note-form" className="dm-dialog-form" onSubmit={submit}>
        <label className="dm-field"><span>Note</span><textarea rows={4} value={note} onChange={(event) => setNote(event.target.value)} placeholder="Why this lead matters, what they care about, or what to mention next…" autoFocus /></label>
      </form>
    </Modal>
  )
}

export function TemplateModal({
  template,
  onSave,
  onDelete,
  onUse,
  onClose,
}: {
  template: TemplateItem
  onSave: (changes: { title: string; text: string }) => void
  onDelete: () => void
  onUse: () => void
  onClose: () => void
}) {
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(template.title)
  const [text, setText] = useState(template.text)
  const variables = Array.from(new Set(template.text.match(/\{\{[^}]+\}\}/g) ?? []))
  const canSave = title.trim().length > 0 && text.trim().length > 0

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!canSave) return
    onSave({ title: title.trim(), text: text.trim() })
    setEditing(false)
  }

  return (
    <Modal
      titleId="template-title"
      eyebrow="MESSAGE TEMPLATE"
      title={editing ? 'Edit template' : template.title}
      description={editing ? 'Adjust the wording. Keep variables like {{first_name}} so messages stay personal.' : undefined}
      onClose={onClose}
      footerStart={editing ? undefined : <Button variant="ghost" icon={Trash2} onClick={onDelete}>Delete</Button>}
      footer={editing ? (
        <><Button variant="outline" onClick={() => { setTitle(template.title); setText(template.text); setEditing(false) }}>Cancel</Button><Button type="submit" form="template-edit-form" icon={Check} disabled={!canSave}>Save changes</Button></>
      ) : (
        <><Button variant="outline" icon={Pencil} onClick={() => setEditing(true)}>Edit</Button><Button icon={Send} onClick={onUse}>Use template</Button></>
      )}
    >
      {editing ? (
        <form id="template-edit-form" className="dm-dialog-form" onSubmit={submit}>
          <label className="dm-field"><span>Template name</span><input value={title} onChange={(event) => setTitle(event.target.value)} autoFocus /></label>
          <label className="dm-field"><span>Message</span><textarea rows={6} value={text} onChange={(event) => setText(event.target.value)} /></label>
        </form>
      ) : (
        <>
          <div className="dm-dialog-meta"><Badge tone="neutral">{template.category}</Badge><span>{template.tone} tone · {template.uses} uses</span></div>
          <div className="dm-template-body">{template.text}</div>
          {variables.length > 0 && <div className="dm-template-variables">{variables.map((variable) => <code key={variable}>{variable}</code>)}</div>}
        </>
      )}
    </Modal>
  )
}

export function FollowupStepModal({
  step,
  onSave,
  onClose,
}: {
  step: { type: string; title: string; body: string; delayNumber: number }
  onSave: (values: { title: string; body: string; delayNumber: number }) => void
  onClose: () => void
}) {
  const [title, setTitle] = useState(step.title)
  const [body, setBody] = useState(step.body)
  const [delay, setDelay] = useState(String(step.delayNumber))
  const delayOptions = Array.from(new Set([...followUpDelayOptions, step.delayNumber])).sort((a, b) => a - b)
  const canSave = title.trim().length > 0 && body.trim().length > 0

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!canSave) return
    onSave({ title: title.trim(), body: body.trim(), delayNumber: Number(delay) })
  }

  return (
    <Modal
      titleId="followup-step-title"
      eyebrow={step.type.toUpperCase()}
      title="Edit follow-up step"
      description="Choose when this message is sent and what it says."
      onClose={onClose}
      footer={<><Button variant="outline" onClick={onClose}>Cancel</Button><Button type="submit" form="followup-step-form" icon={Check} disabled={!canSave}>Save step</Button></>}
    >
      <form id="followup-step-form" className="dm-dialog-form" onSubmit={submit}>
        <label className="dm-field"><span>Step title</span><input value={title} onChange={(event) => setTitle(event.target.value)} autoFocus /></label>
        <label className="dm-field"><span>Message idea</span><textarea rows={4} value={body} onChange={(event) => setBody(event.target.value)} /></label>
        <label className="dm-field"><span>Send timing</span><select value={delay} onChange={(event) => setDelay(event.target.value)}>{delayOptions.map((days) => <option key={days} value={days}>{days === 0 ? 'Day 0 · Immediately' : `Day ${days} · If no reply`}</option>)}</select></label>
      </form>
    </Modal>
  )
}

export function IntegrationConfigModal({
  integration,
  onToast,
  onToggleConnection,
  onClose,
}: {
  integration: { name: string; label: string; connected: boolean; usage: number }
  onToast: (message: string) => void
  onToggleConnection: () => void
  onClose: () => void
}) {
  const [syncFrequency, setSyncFrequency] = useState('Real time')
  const [notifyReplies, setNotifyReplies] = useState(true)

  return (
    <Modal
      titleId="integration-config-title"
      eyebrow="INTEGRATION SETTINGS"
      title={integration.name}
      description={integration.label}
      onClose={onClose}
      footerStart={<Button variant={integration.connected ? 'ghost' : 'outline'} onClick={onToggleConnection}>{integration.connected ? 'Disconnect' : 'Connect'}</Button>}
      footer={<><Button variant="outline" onClick={onClose}>Cancel</Button><Button icon={Check} onClick={() => { onToast(`${integration.name} settings saved`); onClose() }}>Save settings</Button></>}
    >
      {integration.connected && <ProgressBar value={integration.usage} label={`${integration.usage}% of monthly sync volume used`} />}
      <label className="dm-field"><span>Sync frequency</span><select value={syncFrequency} onChange={(event) => setSyncFrequency(event.target.value)}><option>Real time</option><option>Every hour</option><option>Once a day</option></select></label>
      <ul className="dm-check-list">
        <li><label className="dm-check-row"><input type="checkbox" checked={notifyReplies} onChange={(event) => setNotifyReplies(event.target.checked)} />Send a Slack-style alert when a lead replies</label></li>
      </ul>
    </Modal>
  )
}

export function AdvancedFiltersModal({
  selected,
  onApply,
  onClose,
}: {
  selected: string[]
  onApply: (next: string[]) => void
  onClose: () => void
}) {
  const [draft, setDraft] = useState(selected)
  const toggle = (option: string) => setDraft((current) => current.includes(option) ? current.filter((item) => item !== option) : [...current, option])

  return (
    <Modal
      titleId="advanced-filters-title"
      eyebrow="DISCOVERY FILTERS"
      title="Refine your matches"
      description="Narrow who appears in your search results."
      onClose={onClose}
      footerStart={<Button variant="ghost" onClick={() => setDraft([])}>Clear all</Button>}
      footer={<><Button variant="outline" onClick={onClose}>Cancel</Button><Button icon={Check} onClick={() => onApply(draft)}>Apply filters</Button></>}
    >
      <ul className="dm-check-list">
        {advancedFilterOptions.map((option) => (
          <li key={option}><label className="dm-check-row"><input type="checkbox" checked={draft.includes(option)} onChange={() => toggle(option)} />{option}</label></li>
        ))}
      </ul>
    </Modal>
  )
}

export function InviteTeammateModal({
  onInvite,
  onClose,
}: {
  onInvite: (email: string) => void
  onClose: () => void
}) {
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('Member')
  const canInvite = /\S+@\S+\.\S+/.test(email)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (canInvite) onInvite(email.trim())
  }

  return (
    <Modal
      titleId="invite-teammate-title"
      eyebrow="WORKSPACE TEAM"
      title="Invite a teammate"
      description="They will get an email with a link to join your workspace."
      onClose={onClose}
      footer={<><Button variant="outline" onClick={onClose}>Cancel</Button><Button type="submit" form="invite-teammate-form" icon={UserPlus} disabled={!canInvite}>Send invite</Button></>}
    >
      <form id="invite-teammate-form" className="dm-dialog-form" onSubmit={submit}>
        <label className="dm-field"><span>Email address</span><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="teammate@company.com" autoFocus /></label>
        <label className="dm-field"><span>Role</span><select value={role} onChange={(event) => setRole(event.target.value)}><option>Admin</option><option>Member</option><option>Viewer</option></select></label>
      </form>
    </Modal>
  )
}
