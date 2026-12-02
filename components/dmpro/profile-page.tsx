'use client'

import { useState } from 'react'
import { Check, ExternalLink, Link2, Pencil, RefreshCw, ShieldCheck, Unlink } from 'lucide-react'
import { account, accountHealthChecks } from './mock-data'
import { ConfirmDeleteModal } from './modals'
import { Avatar, Button, EmptyState, Modal, PageHeading, Panel, ProgressBar } from './ui'

type ProfilePageProps = {
  connected: boolean
  onConnect: () => void
  onDisconnect: () => void
  onToast: (message: string) => void
}

type ProfileDetails = { name: string; niche: string }
type ProfileDialog = 'edit' | 'disconnect' | null

export function ProfilePage({ connected, onConnect, onDisconnect, onToast }: ProfilePageProps) {
  const [profile, setProfile] = useState<ProfileDetails>({ name: account.name, niche: account.niche })
  const [dialog, setDialog] = useState<ProfileDialog>(null)
  const closeDialog = () => setDialog(null)

  const saveProfile = (changes: ProfileDetails) => {
    setProfile(changes)
    setDialog(null)
    onToast('Profile details saved')
  }

  const disconnect = () => {
    setDialog(null)
    onDisconnect()
    onToast('Twitter account disconnected')
  }

  return (
    <div className="dm-page-stack">
      <PageHeading
        eyebrow="WORKSPACE / PROFILE"
        title="Your Twitter account"
        description="The Twitter account Zeno uses for all of your outreach. Every message and reply runs through it."
        actions={connected ? <Button variant="outline" icon={ExternalLink} onClick={() => onToast(`Opened ${account.handle} on Twitter`)}>View on Twitter</Button> : undefined}
      />

      {connected ? (
        <ConnectedProfile
          profile={profile}
          onEdit={() => setDialog('edit')}
          onReconnect={() => onToast('Connection refreshed')}
          onDisconnect={() => setDialog('disconnect')}
        />
      ) : (
        <DisconnectedProfile onConnect={onConnect} />
      )}

      <Panel className="dm-safety-banner">
        <div className="dm-safety-inner">
          <div className="dm-safety-mark"><ShieldCheck aria-hidden="true" /></div>
          <div>
            <strong>Built for thoughtful, sustainable outreach</strong>
            <p>Zeno spaces messages throughout the day and respects conservative daily limits. You stay in control of this account.</p>
          </div>
          <Button variant="outline" onClick={() => onToast('Sending guidelines opened')}>Read our guidelines <ExternalLink aria-hidden="true" data-icon="inline-end" /></Button>
        </div>
      </Panel>

      {dialog === 'edit' && <EditProfileModal profile={profile} onSave={saveProfile} onClose={closeDialog} />}
      {dialog === 'disconnect' && (
        <ConfirmDeleteModal
          title="Disconnect Twitter account?"
          description="Zeno will stop sending messages and reading replies from this account until you reconnect it."
          confirmLabel="Disconnect account"
          onConfirm={disconnect}
          onClose={closeDialog}
        />
      )}
    </div>
  )
}

function DisconnectedProfile({ onConnect }: { onConnect: () => void }) {
  return (
    <Panel className="dm-profile-connect">
      <EmptyState
        title="Connect your Twitter account"
        description="Authorize Zeno to send messages and read replies from one account. You can disconnect at any time from this page."
        action={<Button icon={Link2} onClick={onConnect}>Connect Twitter account</Button>}
      />
    </Panel>
  )
}

function ConnectedProfile({
  profile,
  onEdit,
  onReconnect,
  onDisconnect,
}: {
  profile: ProfileDetails
  onEdit: () => void
  onReconnect: () => void
  onDisconnect: () => void
}) {
  return (
    <>
      <Panel className="dm-profile-hero">
        <div className="dm-profile-identity">
          <Avatar initials={account.initials} color={account.color} size="large" />
          <div>
            <strong>{profile.name}</strong>
            <span>{account.handle}<i aria-hidden="true">·</i>{profile.niche}</span>
          </div>
        </div>
        <div className="dm-profile-status">
          <span className="dm-status-online"><i aria-hidden="true" />Connected</span>
          <Button variant="outline" icon={Pencil} onClick={onEdit}>Edit profile</Button>
          <Button variant="outline" icon={RefreshCw} onClick={onReconnect}>Reconnect</Button>
          <Button variant="outline" icon={Unlink} onClick={onDisconnect}>Disconnect</Button>
        </div>
      </Panel>

      <div className="dm-lead-kpis">
        <div><span>Messages sent</span><strong>{account.sent}</strong><small>All time</small></div>
        <div><span>Replies</span><strong>{account.replies}</strong><small>From your outreach</small></div>
        <div><span>Reply rate</span><strong>{account.rate}</strong><small>Across all campaigns</small></div>
        <div><span>Account health</span><strong>{account.health}%</strong><small className="dm-positive">Excellent</small></div>
      </div>

      <div className="dm-profile-layout">
        <Panel title="Account health" description="Gentle, human-first limits keep this account in good standing.">
          <div className="dm-health-list">
            {accountHealthChecks.map((check) => (
              <div className="dm-health-item" key={check.label}>
                <div>
                  <strong>{check.label}</strong>
                  <small>{check.detail}</small>
                </div>
                <ProgressBar value={check.value} />
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Profile details" description="How this account appears in Zeno.">
          <dl className="dm-profile-details">
            <div><dt>Display name</dt><dd>{profile.name}</dd></div>
            <div><dt>Username</dt><dd>{account.handle}</dd></div>
            <div><dt>Focus</dt><dd>{profile.niche}</dd></div>
            <div><dt>Connection</dt><dd><span className="dm-status-online"><i aria-hidden="true" />Connected</span></dd></div>
          </dl>
          <Button variant="outline" icon={Pencil} onClick={onEdit}>Edit details</Button>
        </Panel>
      </div>
    </>
  )
}

function EditProfileModal({
  profile,
  onSave,
  onClose,
}: {
  profile: ProfileDetails
  onSave: (changes: ProfileDetails) => void
  onClose: () => void
}) {
  const [name, setName] = useState(profile.name)
  const [niche, setNiche] = useState(profile.niche)
  const canSave = name.trim().length > 0

  const save = () => {
    if (!canSave) return
    onSave({ name: name.trim(), niche: niche.trim() || profile.niche })
  }

  return (
    <Modal
      titleId="edit-profile-title"
      eyebrow="PROFILE DETAILS"
      title="Edit profile"
      description="Update how this account appears in Zeno. The username is managed on Twitter."
      onClose={onClose}
      footer={<><Button variant="outline" onClick={onClose}>Cancel</Button><Button icon={Check} onClick={save}>Save changes</Button></>}
    >
      <div className="dm-profile-form">
        <label className="dm-field">
          <span>Display name</span>
          <input value={name} onChange={(event) => setName(event.target.value)} autoFocus />
        </label>
        <label className="dm-field">
          <span>Username</span>
          <input value={account.handle} readOnly />
        </label>
        <label className="dm-field">
          <span>Focus</span>
          <input value={niche} onChange={(event) => setNiche(event.target.value)} placeholder="e.g. Founder · SaaS" />
        </label>
      </div>
    </Modal>
  )
}
