'use client'

import { ExternalLink, RefreshCw, ShieldCheck } from 'lucide-react'
import { account, accountHealthChecks } from './mock-data'
import { Avatar, Button, PageHeading, Panel, ProgressBar } from './ui'

export function ProfilePage({ onToast }: { onToast: (message: string) => void }) {
  return (
    <div className="dm-page-stack">
      <PageHeading
        eyebrow="WORKSPACE / PROFILE"
        title="Your X profile"
        description="The X account Zeeno uses for all of your outreach. Every message and reply runs through it."
        actions={<Button variant="outline" icon={ExternalLink} onClick={() => onToast(`Opened ${account.handle} on X`)}>View on X</Button>}
      />

      <Panel className="dm-profile-hero">
        <div className="dm-profile-identity">
          <Avatar initials={account.initials} color={account.color} size="large" />
          <div>
            <strong>{account.name}</strong>
            <span>{account.handle}<i aria-hidden="true">·</i>{account.niche}</span>
          </div>
        </div>
        <div className="dm-profile-status">
          <span className="dm-status-online"><i aria-hidden="true" />{account.status}</span>
          <Button variant="outline" icon={RefreshCw} onClick={() => onToast('Connection refreshed')}>Reconnect</Button>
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

        <Panel title="Profile details" description="How this account appears in Zeeno.">
          <dl className="dm-profile-details">
            <div><dt>Display name</dt><dd>{account.name}</dd></div>
            <div><dt>Username</dt><dd>{account.handle}</dd></div>
            <div><dt>Focus</dt><dd>{account.niche}</dd></div>
            <div><dt>Connection</dt><dd><span className="dm-status-online"><i aria-hidden="true" />{account.status}</span></dd></div>
          </dl>
        </Panel>
      </div>

      <Panel className="dm-safety-banner">
        <div className="dm-safety-inner">
          <div className="dm-safety-mark"><ShieldCheck aria-hidden="true" /></div>
          <div>
            <strong>Built for thoughtful, sustainable outreach</strong>
            <p>Zeeno spaces messages throughout the day and respects conservative daily limits. You stay in control of this account.</p>
          </div>
          <Button variant="outline" onClick={() => onToast('Sending guidelines opened')}>Read our guidelines <ExternalLink aria-hidden="true" data-icon="inline-end" /></Button>
        </div>
      </Panel>
    </div>
  )
}
