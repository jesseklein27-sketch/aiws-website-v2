'use strict';

const divisions = [
  { id: 'academy', verb: 'Learn', name: 'Academy', icon: '▤', color: 'mint', summary: 'Practical toolkits and structured AI specialists for the work on your desk.' },
  { id: 'systems', verb: 'Deploy', name: 'Systems', icon: '⌘', color: 'blue', summary: 'Plan repeatable workflows for leads, bookings, support and reporting.' },
  { id: 'studio', verb: 'Build', name: 'Studio', icon: '◇', color: 'gold', summary: 'Commission a website, dashboard or application built around your business.' },
  { id: 'managed', verb: 'Manage', name: 'Managed', icon: '◎', color: 'plum', summary: 'Keep your website and connected workflows running with scoped ongoing care.' }
];

const toolkits = [
  { name: 'AI Customer Acquisition Toolkit', price: 17, outcome: 'Plan a repeatable process for finding and following up with prospects.', related: '/system-lead-capture.html' },
  { name: 'AI Business Launch Toolkit', price: 19, outcome: 'Turn a business idea into a first offer and a practical launch plan.', related: '/studio.html' },
  { name: 'AI Content Engine', price: 17, outcome: 'Build a publishing calendar and a repeatable review process.', related: '/system-content-production.html' },
  { name: 'Meta Ads Launch Toolkit', price: 19, outcome: 'Prepare your first ad brief, creative tests and measurement plan.', related: '/studio.html' },
  { name: 'Market Intelligence Toolkit', price: 17, outcome: 'Organize market, customer and competitor research into a decision brief.', related: '/system-business-intelligence.html' },
  { name: 'Website Conversion Toolkit', price: 19, outcome: 'Audit your website and prioritize improvements to the inquiry journey.', related: '/studio.html' }
];

const systems = [
  {
    id: 'lead-capture', name: 'Lead Capture & Follow-up System', price: '$250–$600',
    problem: 'Inquiries arrive in different places and follow-up gets missed.',
    audience: 'Service businesses that receive inquiries through a website or shared inbox.',
    capabilities: ['Capture inquiries in one place', 'Qualify leads against agreed criteria', 'Draft or schedule follow-ups with review as needed'],
    deliverables: ['Intake form or inbox connection', 'Lead pipeline and routing rules', 'Follow-up templates and handoff guide'],
    requirements: 'Access to the intake channel, qualification rules and approved follow-up copy.',
    integrations: 'Website forms, email and a CRM or shared spreadsheet are candidates for scoping.'
  },
  {
    id: 'customer-support', name: 'AI Customer Support Assistant', price: '$200–$500',
    problem: 'Support teams spend time repeatedly answering the same questions.',
    audience: 'Small teams with established answers to common customer questions.',
    capabilities: ['Answer common questions from approved material', 'Escalate unresolved requests to a person'],
    deliverables: ['Knowledge source setup', 'Escalation workflow', 'Answer review checklist'],
    requirements: 'Current support documentation, boundaries for answers and a monitored escalation channel.',
    integrations: 'A website chat surface or support inbox can be evaluated during scoping.'
  },
  {
    id: 'appointment-booking', name: 'Appointment Booking System', price: '$300–$750',
    problem: 'Scheduling takes multiple messages and appointments can be missed.',
    audience: 'Appointment-based teams with consistent availability and booking rules.',
    capabilities: ['Connect inquiries to available times', 'Send confirmations and reminders'],
    deliverables: ['Booking flow and calendar setup', 'Confirmation and reminder templates', 'Scheduling handoff guide'],
    requirements: 'Calendar access, business hours, booking rules and approved reminder language.',
    integrations: 'Calendar, booking and email or messaging platforms can be evaluated.'
  },
  {
    id: 'content-production', name: 'AI Content Production System', price: '$200–$500',
    problem: 'Useful material sits in drafts and publishing depends on manual coordination.',
    audience: 'Small teams with source material and a designated content reviewer.',
    capabilities: ['Draft content from existing material', 'Repurpose approved content', 'Route drafts through human review'],
    deliverables: ['Editorial workflow', 'Reusable drafting templates', 'Approval checklist'],
    requirements: 'Brand guidelines, representative source material and agreement on who approves drafts.',
    integrations: 'Document tools, shared workspaces and content calendars are candidates for scoping.'
  },
  {
    id: 'business-intelligence', name: 'Business Intelligence Dashboard', price: '$500–$1,500',
    problem: 'Operational reports require repeated exports and manual reconciliation.',
    audience: 'Owners and operations teams with agreed metrics and accessible data sources.',
    capabilities: ['Bring agreed metrics into one view', 'Filter reports by date or business segment', 'Document metric definitions'],
    deliverables: ['Dashboard for agreed metrics', 'Connection or import workflow', 'Metric dictionary and handoff guide'],
    requirements: 'Representative data samples, authorized data access and clear reporting priorities.',
    integrations: 'Spreadsheets, CRM exports or database connections can be assessed for feasibility.'
  }
];

const studio = {
  intro: {
    name: 'Intelligent Business Website', price: '$499',
    description: 'A professional website designed to capture inquiries, answer common questions and organize incoming leads.',
    features: ['Responsive business website', 'Inquiry capture and routing', 'Approved answers to common questions'],
    maintenance: 'Optional maintenance from $49/month, scoped to the introductory site.'
  },
  packages: [
    { name: 'Starter', price: '$299', summary: 'A clear online presence for a business that needs to get found and contacted.' },
    { name: 'Growth', price: '$599', summary: 'A multi-page website with analytics and room for a broader customer journey.' },
    { name: 'Intelligent', price: '$999', summary: 'A multi-page website with options for AI and CRM workflows.' }
  ],
  comparison: [
    ['Responsive website', 'Included', 'Included', 'Included'],
    ['Contact forms', 'Included', 'Included', 'Included'],
    ['Basic SEO setup', 'Included', 'Included', 'Included'],
    ['Multi-page website', 'Optional', 'Included', 'Included'],
    ['Analytics setup', 'Optional', 'Included', 'Included'],
    ['AI assistant', 'Optional', 'Optional', 'Available'],
    ['CRM integration', 'Optional', 'Optional', 'Available'],
    ['Custom dashboard', 'Optional', 'Optional', 'Optional']
  ],
  addons: ['Additional website pages', 'Website content creation', 'Multilingual functionality', 'SEO optimization', 'Analytics dashboards', 'CRM setup', 'Appointment booking', 'AI assistants', 'Automated email follow-up', 'Customer portals', 'Database integrations', 'E-commerce functionality', 'Business reporting', 'Workflow automation', 'Custom business applications']
};

const managed = [
  { name: 'Website Care', price: '$29', features: ['Website monitoring', 'Routine maintenance', 'Basic technical support', 'Defined minor updates'] },
  { name: 'Website Growth', price: '$79', features: ['Website Care coverage', 'Performance reporting', 'Limited content updates', 'Optimization recommendations'] },
  { name: 'Agent Care', price: '$99', features: ['AI system monitoring', 'Routine functionality testing', 'Maintenance', 'Defined technical adjustments'] },
  { name: 'Business Systems Management', price: '$199', features: ['Management of agreed systems', 'Workflow monitoring', 'Integration maintenance', 'Periodic performance reviews'] }
];

module.exports = { divisions, toolkits, systems, studio, managed };
