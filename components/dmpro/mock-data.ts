import {
  Activity,
  BarChart3,
  Bot,
  BriefcaseBusiness,
  Building2,
  ChevronDown,
  CircleHelp,
  ContactRound,
  FileText,
  Gauge,
  Inbox,
  Layers3,
  ListChecks,
  Search,
  Settings2,
  Sparkles,
  UserRound,
  UsersRound,
  Workflow,
} from 'lucide-react'

export type PageId =
  | 'overview'
  | 'accounts'
  | 'discover'
  | 'leads'
  | 'campaigns'
  | 'inbox'
  | 'followups'
  | 'writer'
  | 'templates'
  | 'analytics'
  | 'integrations'
  | 'settings'

export const navigation = [
  {
    section: 'Workspace',
    items: [
      { id: 'overview', label: 'Overview', icon: Gauge },
      { id: 'accounts', label: 'Profile', icon: UserRound },
      { id: 'discover', label: 'Discover leads', icon: Search },
      { id: 'leads', label: 'Lead manager', icon: UsersRound },
      { id: 'campaigns', label: 'Campaigns', icon: Layers3 },
      { id: 'inbox', label: 'Inbox', icon: Inbox, count: '4' },
      { id: 'followups', label: 'Follow-up flows', icon: Workflow },
    ],
  },
  {
    section: 'AI & Insights',
    items: [
      { id: 'writer', label: 'AI message studio', icon: Sparkles },
      { id: 'templates', label: 'Templates', icon: FileText },
      { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    ],
  },
  {
    section: 'Preferences',
    items: [
      { id: 'integrations', label: 'Integrations', icon: Activity },
      { id: 'settings', label: 'Settings', icon: Settings2 },
    ],
  },
] as const

export const account = { id: 'acct-1', name: 'Olivia Chen', handle: '@oliviabuilds', initials: 'OC', color: 'lilac', niche: 'Founder · SaaS', status: 'Connected', sent: '1,284', replies: '186', rate: '14.5%', health: 92 }

export const accountHealthChecks = [
  { label: 'Daily sending limit', detail: '42 of 60 messages sent today', value: 70 },
  { label: 'Delivery rate', detail: 'Messages reaching recipients', value: 96 },
  { label: 'Pacing', detail: 'Messages spread across the day', value: 90 },
]

export const leads = [
  { id: 'lead-1', name: 'Sarah Park', handle: '@sarahpark', initials: 'SP', color: 'lilac', role: 'Founder', company: 'Layer Studio', followers: '8.2k', source: 'Product Hunt', status: 'Interested', lastActivity: '12 min ago' },
  { id: 'lead-2', name: 'James Wilson', handle: '@jwilsonbuilds', initials: 'JW', color: 'peach', role: 'Head of Growth', company: 'Orbit Labs', followers: '12.4k', source: 'Keyword search', status: 'Contacted', lastActivity: '1 hr ago' },
  { id: 'lead-3', name: 'Priya Nair', handle: '@priyanair', initials: 'PN', color: 'mint', role: 'Co-founder', company: 'Goodside', followers: '5.6k', source: 'Competitor followers', status: 'New', lastActivity: '3 hrs ago' },
  { id: 'lead-4', name: 'Ethan Brooks', handle: '@ethanbuilds', initials: 'EB', color: 'sky', role: 'Indie founder', company: 'Buildkit', followers: '3.1k', source: 'Engagement search', status: 'New', lastActivity: 'Yesterday' },
  { id: 'lead-5', name: 'Maya Thompson', handle: '@mayathinks', initials: 'MT', color: 'rose', role: 'Marketing lead', company: 'Forma', followers: '18.7k', source: 'Keyword search', status: 'Not Interested', lastActivity: '2 days ago' },
  { id: 'lead-6', name: 'Noah Kim', handle: '@noahcreates', initials: 'NK', color: 'gold', role: 'Creator', company: 'Independent', followers: '24.2k', source: 'Product Hunt', status: 'Contacted', lastActivity: '2 days ago' },
  { id: 'lead-7', name: 'Ava Martinez', handle: '@avamartinez', initials: 'AM', color: 'peach', role: 'Founder', company: 'Daybreak', followers: '9.8k', source: 'Keyword search', status: 'Interested', lastActivity: '3 days ago' },
  { id: 'lead-8', name: 'Leo Fischer', handle: '@leofischer', initials: 'LF', color: 'sky', role: 'Product designer', company: 'Newform', followers: '6.4k', source: 'Engagement search', status: 'New', lastActivity: '4 days ago' },
]

export const campaigns = [
  { id: 'camp-1', name: 'SaaS founders — Q4', audience: 'SaaS founders', account: '@oliviabuilds', status: 'Active', sent: 842, replies: 128, rate: '15.2%', updated: 'Updated 18 min ago', color: 'violet' },
  { id: 'camp-2', name: 'Design partners outreach', audience: 'Product designers', account: '@oliviabuilds', status: 'Active', sent: 516, replies: 74, rate: '14.3%', updated: 'Updated 2 hrs ago', color: 'blue' },
  { id: 'camp-3', name: 'Indie makers November', audience: 'Indie founders', account: '@oliviabuilds', status: 'Paused', sent: 294, replies: 31, rate: '10.5%', updated: 'Paused Nov 24', color: 'orange' },
  { id: 'camp-4', name: 'Product Hunt launch list', audience: 'Recent launchers', account: '@oliviabuilds', status: 'Completed', sent: 1200, replies: 192, rate: '16.0%', updated: 'Completed Nov 19', color: 'green' },
]

export const conversations = [
  { id: 'conv-1', name: 'Sarah Park', handle: '@sarahpark', initials: 'SP', color: 'lilac', company: 'Layer Studio', preview: 'That sounds really helpful, can you share a little more?', time: '12m', unread: true, status: 'Interested', messages: [
    { from: 'them', text: 'Hey Olivia! I saw your post about finding early design partners. We’re exploring a few tools in this space right now.', time: '10:24 AM' },
    { from: 'you', text: 'Hi Sarah! I noticed Layer Studio has been growing quickly — congrats on the recent launch. What are you using today to keep customer conversations organized?', time: '10:26 AM' },
    { from: 'them', text: 'That sounds really helpful, can you share a little more?', time: '10:38 AM' },
  ] },
  { id: 'conv-2', name: 'James Wilson', handle: '@jwilsonbuilds', initials: 'JW', color: 'peach', company: 'Orbit Labs', preview: 'We currently use a mix of spreadsheets and...', time: '1h', unread: true, status: 'Replied', messages: [{ from: 'them', text: 'We currently use a mix of spreadsheets and saved replies, so there is definitely room to improve.', time: '9:52 AM' }] },
  { id: 'conv-3', name: 'Priya Nair', handle: '@priyanair', initials: 'PN', color: 'mint', company: 'Goodside', preview: 'Thanks for reaching out, Olivia!', time: '3h', unread: false, status: 'New', messages: [{ from: 'them', text: 'Thanks for reaching out, Olivia! I’d love to hear what you’re building.', time: '8:14 AM' }] },
  { id: 'conv-4', name: 'Ethan Brooks', handle: '@ethanbuilds', initials: 'EB', color: 'sky', company: 'Buildkit', preview: 'Sounds good — next Tuesday works for me.', time: '1d', unread: false, status: 'Meeting booked', messages: [{ from: 'them', text: 'Sounds good — next Tuesday works for me. Send over an invite?', time: 'Yesterday' }] },
  { id: 'conv-5', name: 'Maya Thompson', handle: '@mayathinks', initials: 'MT', color: 'rose', company: 'Forma', preview: 'Appreciate the note, but we’re all set for now.', time: '2d', unread: false, status: 'Closed', messages: [{ from: 'them', text: 'Appreciate the note, but we’re all set for now.', time: 'Monday' }] },
] as const

export const outreachSeries = [
  { day: 'Nov 04', sent: 88, replies: 16, positive: 9 },
  { day: 'Nov 07', sent: 124, replies: 22, positive: 13 },
  { day: 'Nov 10', sent: 106, replies: 19, positive: 11 },
  { day: 'Nov 13', sent: 162, replies: 31, positive: 20 },
  { day: 'Nov 16', sent: 148, replies: 26, positive: 17 },
  { day: 'Nov 19', sent: 194, replies: 38, positive: 24 },
  { day: 'Nov 22', sent: 176, replies: 34, positive: 21 },
  { day: 'Nov 25', sent: 218, replies: 46, positive: 32 },
  { day: 'Nov 28', sent: 204, replies: 42, positive: 29 },
  { day: 'Dec 01', sent: 246, replies: 54, positive: 37 },
]

export const weeklyPerformance = [
  { day: 'Mon', sent: 72, replies: 15 },
  { day: 'Tue', sent: 98, replies: 23 },
  { day: 'Wed', sent: 83, replies: 18 },
  { day: 'Thu', sent: 112, replies: 29 },
  { day: 'Fri', sent: 94, replies: 26 },
  { day: 'Sat', sent: 48, replies: 9 },
  { day: 'Sun', sent: 36, replies: 7 },
]

export const campaignPerformance = [
  { name: 'SaaS founders', sent: 842, replies: 128, positive: 72 },
  { name: 'Design partners', sent: 516, replies: 74, positive: 45 },
  { name: 'Indie makers', sent: 294, replies: 31, positive: 18 },
  { name: 'Product Hunt', sent: 1200, replies: 192, positive: 108 },
]

export const followUpSteps = [
  { id: 'step-1', type: 'Initial message', delay: 'Day 0 · Immediately', title: 'Personalized introduction', body: 'Lead with a relevant observation, then ask one thoughtful question.', sent: 842, reply: '15.2%' },
  { id: 'step-2', type: 'Follow-up 1', delay: 'Day 3 · If no reply', title: 'Add a useful resource', body: 'Share one helpful idea or resource without repeating the first message.', sent: 314, reply: '8.4%' },
  { id: 'step-3', type: 'Follow-up 2', delay: 'Day 7 · If no reply', title: 'Keep it light', body: 'A short, low-pressure check-in with a clear next step.', sent: 186, reply: '5.1%' },
]

export const templates = [
  { id: 'tpl-1', title: 'Warm founder introduction', category: 'Introductions', tone: 'Friendly', uses: 248, text: 'Hey {{first_name}}, I’ve been following {{company}}’s work on {{recent_project}} — really thoughtful approach. I’m building something in this space and would love to hear how you’re thinking about {{topic}}.' },
  { id: 'tpl-2', title: 'Thoughtful product feedback', category: 'Product feedback', tone: 'Curious', uses: 186, text: 'Hi {{first_name}}, I came across {{company}} and was especially interested in {{specific_feature}}. We’ve been exploring similar ideas at {{your_company}}. Would you be open to sharing a little about your experience?' },
  { id: 'tpl-3', title: 'Creator collaboration', category: 'Partnerships', tone: 'Casual', uses: 112, text: 'Hey {{first_name}}! Your recent post about {{recent_post}} really resonated. We’re working on {{value_prop}} and thought there might be a natural fit with what you’re building at {{company}}.' },
  { id: 'tpl-4', title: 'Polite follow-up', category: 'Follow-ups', tone: 'Professional', uses: 94, text: 'Hi {{first_name}}, just wanted to gently bring this back to the top of your inbox. No rush at all — if {{topic}} is on your radar, happy to share a few more details.' },
  { id: 'tpl-5', title: 'Event follow-up', category: 'Follow-ups', tone: 'Friendly', uses: 72, text: 'Hey {{first_name}}, it was great seeing your take on {{event_topic}} at {{event_name}}. I’d love to keep the conversation going — would a quick chat next week work for you?' },
]

export const integrations = [
  { id: 'x', name: 'X / Twitter', description: 'Connect your Twitter account and send thoughtful, personalized DMs.', initials: '𝕏', color: 'dark', connected: true, label: 'Connected as @oliviabuilds', usage: 68 },
  { id: 'hubspot', name: 'HubSpot', description: 'Keep contacts and outreach activity in sync with your CRM.', initials: 'H', color: 'orange', connected: false, label: 'Not connected', usage: 0 },
  { id: 'slack', name: 'Slack', description: 'Get campaign and reply notifications in your workspace.', initials: '✣', color: 'purple', connected: true, label: 'Connected to #growth', usage: 40 },
  { id: 'sheets', name: 'Google Sheets', description: 'Import prospect lists and export campaign reports.', initials: '▦', color: 'green', connected: false, label: 'Not connected', usage: 0 },
  { id: 'zapier', name: 'Zapier', description: 'Connect Zeno to the tools your team already uses.', initials: 'ϟ', color: 'amber', connected: false, label: 'Not connected', usage: 0 },
  { id: 'calendly', name: 'Calendly', description: 'Share your availability when a lead is ready to talk.', initials: 'C', color: 'blue', connected: true, label: 'Connected', usage: 24 },
]

export const onboardingItems = [
  { id: 'accounts', title: 'Connect your Twitter account', description: 'Link your first account to start outreach', done: true, icon: Building2 },
  { id: 'leads', title: 'Find your first leads', description: 'Build a list of people worth talking to', done: true, icon: Search },
  { id: 'message', title: 'Personalize your first message', description: 'Let AI help you write a natural opener', done: false, icon: Bot },
  { id: 'campaign', title: 'Launch your first campaign', description: 'Reach out with a thoughtful sequence', done: false, icon: BriefcaseBusiness },
  { id: 'review', title: 'Review your results', description: 'Learn what resonates with your audience', done: false, icon: ListChecks },
]

export const globalShortcuts = [
  { label: 'Command menu', key: '⌘ K', icon: ChevronDown },
  { label: 'Help center', key: '?', icon: CircleHelp },
  { label: 'Contacts', key: '', icon: ContactRound },
]

export type LeadStatus = 'New' | 'Contacted' | 'Interested' | 'Not Interested'
export type CampaignStatus = 'Active' | 'Paused' | 'Completed'

export const leadStatuses: LeadStatus[] = ['New', 'Contacted', 'Interested', 'Not Interested']

export type Lead = Omit<(typeof leads)[number], 'status'> & { status: LeadStatus; notes: string[] }
export type Campaign = Omit<(typeof campaigns)[number], 'status'> & { status: CampaignStatus }

export const initialLeadRows: Lead[] = leads.map((lead) => ({ ...lead, status: lead.status as LeadStatus, notes: [] }))
export const initialCampaignRows: Campaign[] = campaigns.map((campaign) => ({ ...campaign, status: campaign.status as CampaignStatus }))
