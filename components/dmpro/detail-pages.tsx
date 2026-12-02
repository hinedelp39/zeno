'use client'

import { useState } from 'react'
import { ArrowLeft, MessageCircle, Pause, Pencil, Play, Plus, Send, Users } from 'lucide-react'
import { account, conversations, followUpSteps, leadStatuses, type Campaign, type Lead, type LeadStatus, type PageId } from './mock-data'
import { AddNoteModal, EditCampaignModal, EditLeadModal } from './modals'
import { Avatar, Badge, Button, EmptyState, PageHeading, Panel } from './ui'

type DetailProps = {
  onBack: () => void
  onToast: (message: string) => void
  onNavigate: (page: PageId) => void
}

export function CampaignDetailPage({
  campaign,
  onUpdate,
  onBack,
  onToast,
  onNavigate,
}: DetailProps & {
  campaign: Campaign
  onUpdate: (changes: Partial<Campaign>) => void
}) {
  const [editOpen, setEditOpen] = useState(false)
  const isActive = campaign.status === 'Active'

  const togglePause = () => {
    const nextStatus = isActive ? 'Paused' : 'Active'
    onUpdate({ status: nextStatus, updated: isActive ? 'Paused just now' : 'Resumed just now' })
    onToast(`Campaign ${isActive ? 'paused' : 'resumed'}`)
  }

  return (
    <div className="dm-page-stack">
      <PageHeading
        eyebrow="WORKSPACE / CAMPAIGNS"
        title={campaign.name}
        description={`Reaching ${campaign.audience.toLowerCase()} from ${campaign.account}`}
        actions={<>
          <Button variant="outline" icon={ArrowLeft} onClick={onBack}>All campaigns</Button>
          <Button variant="outline" icon={Pencil} onClick={() => setEditOpen(true)}>Edit details</Button>
          {campaign.status !== 'Completed' && <Button icon={isActive ? Pause : Play} onClick={togglePause}>{isActive ? 'Pause campaign' : 'Resume campaign'}</Button>}
        </>}
      />
      <div className="dm-campaign-stats">
        <div><span>Status</span><strong><Badge tone={campaign.status}>{campaign.status}</Badge></strong><small>{campaign.updated}</small></div>
        <div><span>Messages sent</span><strong>{campaign.sent.toLocaleString()}</strong><small>From {campaign.account}</small></div>
        <div><span>Replies</span><strong>{campaign.replies.toLocaleString()}</strong><small>Conversations started</small></div>
        <div><span>Reply rate</span><strong>{campaign.rate}</strong><small>Across all messages</small></div>
      </div>
      <div className="dm-detail-layout">
        <div className="dm-detail-stack">
          <Panel title="Message sequence" description="The steps this campaign sends, in order">
            {followUpSteps.map((step) => (
              <div className="dm-sequence-step" key={step.id}>
                <small>{step.type} · {step.delay}</small>
                <strong>{step.title}</strong>
                <p>{step.body}</p>
              </div>
            ))}
          </Panel>
          <Panel title="Activity" description="Recent changes for this campaign">
            <ul className="dm-detail-list">
              <li><span>Last updated</span><strong>{campaign.updated}</strong></li>
              <li><span>Messages sent</span><strong>{campaign.sent.toLocaleString()}</strong></li>
              <li><span>Replies received</span><strong>{campaign.replies.toLocaleString()}</strong></li>
            </ul>
          </Panel>
        </div>
        <div className="dm-detail-stack">
          <Panel title="Sending account" description="Every message in this campaign goes out from here">
            <div className="dm-detail-profile"><Avatar initials={account.initials} color={account.color} /><div><strong>{account.name}</strong><span>{campaign.account}</span></div></div>
          </Panel>
          <Panel title="Audience" description="Who this campaign reaches">
            <ul className="dm-detail-list">
              <li><span>Segment</span><strong>{campaign.audience}</strong></li>
              <li><span>Reply rate</span><strong>{campaign.rate}</strong></li>
            </ul>
            <Button variant="outline" icon={Users} className="dm-full-button" onClick={() => onNavigate('leads')}>View lead manager</Button>
          </Panel>
        </div>
      </div>
      {editOpen && (
        <EditCampaignModal
          campaign={campaign}
          onSave={(changes) => {
            onUpdate({ ...changes, updated: 'Updated just now' })
            setEditOpen(false)
            onToast('Campaign changes saved')
          }}
          onClose={() => setEditOpen(false)}
        />
      )}
    </div>
  )
}

export function LeadDetailPage({
  lead,
  onUpdate,
  onBack,
  onToast,
  onNavigate,
}: DetailProps & {
  lead: Lead
  onUpdate: (changes: Partial<Lead>) => void
}) {
  const [editOpen, setEditOpen] = useState(false)
  const [noteOpen, setNoteOpen] = useState(false)
  const firstName = lead.name.split(' ')[0]
  const conversation = conversations.find((item) => item.name === lead.name)
  const messages = conversation ? (conversation.messages as readonly { from: string; text: string; time: string }[]) : []

  const addNote = (text: string) => {
    onUpdate({ notes: [text, ...lead.notes] })
    setNoteOpen(false)
    onToast('Note saved to this lead')
  }

  const changeStatus = (status: LeadStatus) => {
    onUpdate({ status })
    onToast(`Lead status updated to ${status}`)
  }

  return (
    <div className="dm-page-stack">
      <PageHeading
        eyebrow="WORKSPACE / LEADS"
        title={lead.name}
        description={`${lead.role} at ${lead.company}`}
        actions={<>
          <Button variant="outline" icon={ArrowLeft} onClick={onBack}>All leads</Button>
          <Button variant="outline" icon={Pencil} onClick={() => setEditOpen(true)}>Edit lead</Button>
          <Button icon={MessageCircle} onClick={() => onNavigate('inbox')}>Open inbox</Button>
        </>}
      />
      <div className="dm-detail-layout">
        <div className="dm-detail-stack">
          <Panel title="Conversation" description={conversation ? `Last active ${lead.lastActivity}` : 'No messages with this lead yet'}>
            {conversation ? (
              <ul className="dm-note-list">
                {messages.map((message, index) => (
                  <li key={`${conversation.id}-${index}`}>
                    <span className="dm-note-meta">{message.from === 'you' ? 'You' : firstName} · {message.time}</span>
                    <p>{message.text}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState title="No conversation yet" description={`Send ${firstName} a thoughtful first message to start the thread.`} action={<Button icon={Send} onClick={() => onNavigate('writer')}>Write a message</Button>} />
            )}
          </Panel>
        </div>
        <div className="dm-detail-stack">
          <Panel title="Lead profile" description="Who they are and where they came from">
            <div className="dm-detail-profile"><Avatar initials={lead.initials} color={lead.color} size="large" /><div><strong>{lead.name}</strong><span>{lead.handle}</span></div></div>
            <ul className="dm-detail-list">
              <li><span>Company</span><strong>{lead.company}</strong></li>
              <li><span>Followers</span><strong>{lead.followers}</strong></li>
              <li><span>Source</span><strong>{lead.source}</strong></li>
              <li><span>Last activity</span><strong>{lead.lastActivity}</strong></li>
            </ul>
          </Panel>
          <Panel title="Status" description="Where this lead is in your outreach">
            <label className="dm-field"><span>Lead status</span><select value={lead.status} onChange={(event) => changeStatus(event.target.value as LeadStatus)}>{leadStatuses.map((status) => <option key={status}>{status}</option>)}</select></label>
            <Button variant="outline" icon={Plus} className="dm-full-button" onClick={() => onNavigate('campaigns')}>Add to campaign</Button>
          </Panel>
          <Panel title="Notes" description="Private notes only your workspace can see" action={<Button variant="outline" icon={Plus} onClick={() => setNoteOpen(true)}>Add note</Button>}>
            {lead.notes.length > 0 ? (
              <ul className="dm-note-list">{lead.notes.map((note, index) => <li key={`${lead.id}-note-${index}`}>{note}</li>)}</ul>
            ) : (
              <p className="dm-muted-note">No notes yet. Add context to remember why this lead matters.</p>
            )}
          </Panel>
        </div>
      </div>
      {editOpen && (
        <EditLeadModal
          lead={lead}
          onSave={(changes) => {
            onUpdate(changes)
            setEditOpen(false)
            onToast('Lead details updated')
          }}
          onClose={() => setEditOpen(false)}
        />
      )}
      {noteOpen && <AddNoteModal leadName={firstName} onSave={addNote} onClose={() => setNoteOpen(false)} />}
    </div>
  )
}
