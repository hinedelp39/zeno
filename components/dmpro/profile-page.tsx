'use client'

import { ExternalLink, Link2, RefreshCw, ShieldCheck, Unlink } from 'lucide-react'
import { account, accountHealthChecks } from './mock-data'
import { Avatar, Button, EmptyState, PageHeading, Panel, ProgressBar } from './ui'

type ProfilePageProps = {
  connected: boolean
  onConnect: () => void
  onDisconnect: () => void
  onToast: (message: string) => void
}

export function ProfilePage({ connected, onConnect, onDisconnect, onToast }: ProfilePageProps) {
  return (
    <div className="dm-page-stack">
      <PageHeading
        eyebrow="WORKSPACE / PROFILE"
        title="Your Twitter account"
        description="The Twitter account Zeno uses for all of your outreach. Every message and reply runs through it."
        actions={connected ? <Button variant="outline" icon={ExternalLink} onClick={() => onToast(`Opened ${account.handle} on Twitter`)}>View on Twitter</Button> : undefined}
      />

      {connected ? <ConnectedProfile onToast={onToast} onDisconnect={onDisconnect} /> : <DisconnectedProfile onConnect={onConnect} />}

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

function ConnectedProfile({ onToast, onDisconnect }: { onToast: (message: string) => void; onDisconnect: () => void }) {
  return (
    <>
      <Panel className="dm-profile-hero">
        <div className="dm-profile-identity">
          <Avatar initials={account.initials} color={account.color} size="large" />
          <div>
            <strong>{account.name}</strong>
            <span>{account.handle}<i aria-hidden="true">·</i>{account.niche}</span>
          </div>
        </div>
        <div className="dm-profile-status">
          <span className="dm-status-online"><i aria-hidden="true" />Connected</span>
          <Button variant="outline" icon={RefreshCw} onClick={() => onToast('Connection refreshed')}>Reconnect</Button>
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
            <div><dt>Display name</dt><dd>{account.name}</dd></div>
            <div><dt>Username</dt><dd>{account.handle}</dd></div>
            <div><dt>Focus</dt><dd>{account.niche}</dd></div>
            <div><dt>Connection</dt><dd><span className="dm-status-online"><i aria-hidden="true" />Connected</span></dd></div>
          </dl>
        </Panel>
      </div>
    </>
  )
}
