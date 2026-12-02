'use strict';

const { divisions, toolkits, systems, studio, managed } = require('./catalog.cjs');
const origin = 'https://aisystemswealth.com';
const email = 'jesseklein@aisystemswealth.com';
const brand = 'AI Wealth Systems';

const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
const link = (to, label, style = 'text-link') => `<a class="${style}" href="${escape(to)}">${escape(label)} <span class="arrow" aria-hidden="true"></span></a>`;
const quote = (interest, label = 'Request a quote') => link(interest ? `/contact.html?interest=${encodeURIComponent(interest)}` : '/contact.html', label, 'button primary');
const list = items => `<ul class="checklist">${items.map(item => `<li>${escape(item)}</li>`).join('')}</ul>`;
const cards = (items, render, columns = 3) => `<div class="grid columns-${columns}">${items.map(render).join('')}</div>`;
const section = (title, description, body, { id = '', tone = '', label = '' } = {}) =>
  `<section ${id ? `id="${id}"` : ''} class="block ${tone}"><div class="wrap">
    <div class="section-head">${label ? `<p class="eyebrow">${escape(label)}</p>` : ''}<h2>${escape(title)}</h2>${description ? `<p>${escape(description)}</p>` : ''}</div>
    ${body}
  </div></section>`;
const pageHero = (label, title, body, actions = '') => `<section class="page-hero"><div class="wrap">
  <p class="eyebrow">${escape(label)}</p><h1>${escape(title)}</h1><p class="lede">${escape(body)}</p>
  ${actions ? `<div class="actions">${actions}</div>` : ''}
</div></section>`;

const legacy = {
  '#top': '/#top',
  '#specialists': '/library.html#specialists',
  '#business-context': '/library.html#business-context',
  '#pricing': '/library.html#pricing',
  '#promptos': '/library.html#promptos',
  '#guarantee': '/library.html#guarantee',
  '#free-vault': '/library.html#free-vault',
  '#contact': '/contact.html'
};

const navItems = [['/solutions.html', 'Solutions'], ...divisions.map(item => [`/${item.id}.html`, item.name]), ['/about.html', 'About']];
function layout(path, title, description, body, { schema, hidden } = {}) {
  const navList = navItems.map(([url, name]) =>
    `<a href="${url}"${path === url ? ' aria-current="page"' : ''}>${name}</a>`).join('');
  const logo = `<a href="/" class="wordmark"><img src="/favicon.svg" width="35" height="35" alt=""><span>AI Wealth <strong>Systems</strong></span></a>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)} | ${brand}</title>
<meta name="description" content="${escape(description)}">
${hidden ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${origin}${path}">`}
<meta property="og:title" content="${escape(title)} | ${brand}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${origin}${path}">
<meta name="theme-color" content="#0b1115">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Gloock&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/platform.css">
<script src="/platform.js" defer></script>
${schema ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...schema }).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body id="top">
<a class="skip" href="#main">Skip to content</a>
<header class="site-header"><div class="wrap header-inner">
  ${logo}
  <nav class="desktop-nav" aria-label="Main">${navList}</nav>
  <a class="button primary header-cta" href="/contact.html">Request a quote <span class="arrow" aria-hidden="true"></span></a>
  <details class="mobile-nav"><summary>Menu</summary><nav aria-label="Main">${navList}<a href="/contact.html">Request a quote</a></nav></details>
</div></header>
<main id="main">${body}</main>
<footer class="footer"><div class="wrap">
  <div class="footer-grid">
    <div>${logo}<p>AI-powered tools, websites and workflows for small businesses.</p></div>
    <div><strong>Solutions</strong>${divisions.map(item => `<a href="/${item.id}.html">AIWS ${item.name}</a>`).join('')}</div>
    <div><strong>AI Wealth Systems</strong><a href="/how-it-works.html">How it works</a><a href="/about.html">About Jesse</a><a href="/library.html">Specialist Library</a><a href="/contact.html">Contact</a></div>
    <div><strong>Get in touch</strong><a href="mailto:${email}">${email}</a><a href="https://www.linkedin.com/in/jesse-klein-8157a440a">LinkedIn</a></div>
  </div>
  <div class="footer-bottom"><span>© ${brand} · Tel Aviv, Israel</span><div><a href="/terms.html">Terms</a><a href="/privacy.html">Privacy</a><a href="/refund.html">Digital product refunds</a></div></div>
</div></footer>
</body></html>`;
}

const divisionCards = () => cards(divisions, item => `<article class="card division ${item.color}">
  <div class="division-icon" aria-hidden="true">${item.icon}</div>
  <p class="eyebrow">${item.verb}</p><h3>AIWS ${item.name}</h3><p>${item.summary}</p>
  ${link(`/${item.id}.html`, `Explore ${item.name}`)}
</article>`, 4);

const systemUrl = item => `/system-${item.id}.html`;
const systemCards = items => cards(items, item => `<article class="card">
  <p class="status">Planned</p><h3>${escape(item.name)}</h3><p>${escape(item.problem)}</p>
  <p class="estimate">${escape(item.price)} indicative setup</p>${link(systemUrl(item), 'View system scope')}
</article>`);

const toolkitCards = items => cards(items, item => `<article class="card">
  <p class="status">Coming soon</p><h3>${escape(item.name)}</h3><p>${escape(item.outcome)}</p>
  <p class="estimate">Proposed price · $${item.price}</p>
  ${link(`/contact.html?interest=${encodeURIComponent(item.name)}`, 'Register interest')}
</article>`);

const studioOffer = () => `<div class="wrap"><div class="offer" id="intro-offer">
  <div><p class="eyebrow">Studio · Introductory offer</p><h2>${studio.intro.name}</h2>
    <p>${studio.intro.description}</p><div class="actions">${quote(studio.intro.name, 'Discuss your website')}${link('/studio.html#packages', 'Compare website packages')}</div>
  </div>
  <div class="offer-price"><p class="eyebrow">Starting at</p><p class="price">${studio.intro.price}</p>
    ${list(studio.intro.features)}<p class="small">${studio.intro.maintenance}</p>
  </div>
</div></div>`;

const finalCTA = (title = 'What would make your business easier to run?') => `<section class="block final-cta"><div class="wrap">
  <h2>${escape(title)}</h2><p>Tell us what you’re trying to improve. We’ll use your brief to discuss scope, feasibility and a next step.</p>
  <div class="actions">${quote('', 'Discuss your business needs')}</div>
</div></section>`;

const process = [
  ['Describe the work', 'Tell us where leads, customer requests or internal work get stuck.'],
  ['Agree on scope', 'Review the deliverables, timeline, costs and what we need from you before work starts.'],
  ['Test and hand over', 'For an implementation, review the agreed workflows and get a handoff. Add ongoing care if it fits.']
];
const processCards = () => cards(process, ([title, text], index) => `<article class="card step">
  <span class="step-number" aria-hidden="true">${index + 1}</span><h3>${title}</h3><p>${text}</p>
</article>`);
const faqs = [
  ['Where should I start?', 'Start with Academy if you want to do the work yourself. If you need a website, an integration or help scoping a workflow, send a project brief.'],
  ['Can I buy a ready-built system today?', 'The Systems catalog shows planned offerings. You can request a scoping conversation about a tailored implementation.'],
  ['What is included in a starting price?', 'It is an indicative figure for a defined scope. The quote confirms deliverables, integrations, turnaround and any separate costs before you commit.'],
  ['Can I still buy the AI Specialist Library?', 'Yes. Foundation, Command and Elite remain available through the Specialist Library with one-time Paddle checkout.'],
  ['Can AIWS maintain the website or system after handoff?', 'Yes. Managed care is optional. The agreed plan defines which systems, maintenance and updates are covered.']
];

function home() {
  const oldLinks = Object.entries(legacy).filter(([id]) => id !== '#top').map(([id, url]) => {
    const label = { '#pricing': 'Specialist Library pricing', '#free-vault': 'Free specialist samples', '#guarantee': 'Digital product refund information', '#business-context': 'Specialist Library business context', '#specialists': 'AI Specialist Library', '#promptos': 'PROMPTOS framework', '#contact': 'Contact AI Wealth Systems' }[id];
    return `<noscript><p id="${id.slice(1)}">${link(url, label)}</p></noscript>`;
  }).join('');
  return `<section class="home-hero"><div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="eyebrow"><span class="signal"></span> AI solutions for small businesses</p>
      <h1>Your business.<br><em>Powered by intelligent systems.</em></h1>
      <p class="lede">Capture and follow up with inquiries, cut repetitive work and run a better website. Start with a toolkit or get help building and maintaining the systems your business needs.</p>
      <div class="actions">${link('/solutions.html', 'Explore our solutions', 'button primary')}${link('/contact.html', 'Discuss your business needs', 'button secondary')}</div>
    </div>
    <div class="hero-art" aria-hidden="true"><div class="orbit orbit-outer"></div><div class="orbit orbit-inner"></div>
      <div class="hero-axis"></div><div class="hero-core"><img src="/favicon.svg" width="78" height="78" alt=""></div>
      ${divisions.map(item => `<div class="hero-node ${item.id} ${item.color}"><span>${item.icon}</span>${item.verb}</div>`).join('')}
    </div>
  </div></section>
  <div class="outcome-band"><div class="wrap outcomes"><p>What we help you improve</p>
    <ul><li>Capture and follow up with leads</li><li>Reduce repetitive work</li><li>Make your website easier to use</li></ul>
  </div></div>
  ${section('Four ways to work with AIWS', 'Build your own skills, scope a workflow, commission a custom build or get ongoing support. Start where you need help.', divisionCards(), { id: 'ecosystem', label: 'The AIWS ecosystem' })}
  ${studioOffer()}
  ${section('Workflows worth automating', 'Explore what each planned system would do and what an implementation could involve.', systemCards(systems.slice(0, 3)) + `<div class="section-link">${link('/systems.html', 'Explore all planned systems')}</div>`, { label: 'AIWS Systems' })}
  ${section('Learn with a project in mind', 'Explore upcoming toolkits or start today with the existing Specialist Library.', toolkitCards(toolkits.slice(0, 3)) + `<div class="section-link">${link('/library.html#pricing', 'Shop the Specialist Library')}${link('/academy.html', 'Explore Academy')}</div>`, { tone: 'surface', label: 'AIWS Academy' })}
  ${section('From first brief to handoff', 'For a service project, we start with the work you need done and agree on what we can deliver.', processCards() + `<div class="section-link">${link('/how-it-works.html', 'See how it works')}</div>`)}
  ${section('Support after launch', 'Optional care covers agreed maintenance, monitoring and updates. Website Care starts at $29/month.', link('/managed.html', 'Explore ongoing care', 'button secondary'), { tone: 'surface', label: 'AIWS Managed' })}
  ${section('Frequently asked questions', '', `<div class="faq">${faqs.map(([question, answer]) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join('')}</div>`)}
  ${finalCTA()}
  ${oldLinks}
  <script src="/legacy-links.js"></script>`;
}

function solutions() {
  return pageHero('Solutions', 'Start with the work you want to improve.', 'Use a toolkit yourself or get help designing, building and maintaining a system for your business.', quote('', 'Discuss your needs')) +
    section('Explore the four divisions', '', divisionCards()) +
    section('An example customer journey', 'If lead follow-up is the bottleneck, you can start with the process and add implementation or support as needed.', `<div class="route-list">${[
      ['/academy.html#toolkits', 'Plan your acquisition workflow'],
      ['/system-lead-capture.html', 'Scope lead capture and follow-up'],
      ['/studio.html', 'Request a custom implementation'],
      ['/managed.html', 'Add ongoing support']
    ].map(([url, title]) => link(url, title)).join('')}</div>`, { tone: 'surface' }) + finalCTA();
}

function academy() {
  const tiers = [['Foundation', '$19', '47 specialists for business setup and day-to-day execution.'], ['Command', '$39', '85 cumulative specialists, adding strategic diagnostics and frameworks.'], ['Elite', '$85', '154 cumulative specialists across the complete core library.']];
  return pageHero('AIWS Academy · Learn', 'Practical AI resources for business work.', 'Use structured specialists with the AI tools you already know. Upcoming toolkits will take you through specific projects from first steps to a usable deliverable.', link('/library.html#pricing', 'Compare library tiers', 'button primary') + link('/library.html#free-vault', 'Request three free samples', 'button secondary')) +
    section('AI Specialist Library', 'Notion-delivered specialists with one-time Paddle checkout and verified access after payment.', cards(tiers, ([name, price, text]) => `<article class="card"><p class="status available">Available</p><h3>${name}</h3><p class="price">${price}</p><p>${text}</p>${link('/library.html#pricing', 'Explore the library')}</article>`)) +
    section('Outcome-focused toolkits', 'Planned toolkits will pair specialists with worked examples, steps, templates, checklists and troubleshooting guidance. Prices are proposed.', toolkitCards(toolkits), { id: 'toolkits', tone: 'surface' }) +
    section('From learning to implementation', '', `<div class="route-list">${toolkits.map(item => link(item.related, `${item.name} → Explore implementation`)).join('')}</div>`);
}

function systemsIndex() {
  return pageHero('AIWS Systems · Deploy', 'Scope a system for repeatable work.', 'Explore planned workflows for customer inquiries, bookings, content and reporting. Self-service purchase will open as systems are built and verified.', quote('', 'Discuss a workflow')) +
    section('Planned systems catalog', 'Estimates are for a scoped implementation in USD. A quote confirms setup, optional care, and usage-related costs.', systemCards(systems)) +
    finalCTA('Tell us about the workflow you need.');
}

function systemDetail(item) {
  return pageHero('AIWS Systems · Planned', item.name, item.problem, quote(item.name, 'Request a demo or quote') + link('/systems.html', 'All systems', 'button secondary')) +
    section('Who it’s for', item.audience, `<div class="grid columns-2">
      <article class="card"><h3>Planned capabilities</h3>${list(item.capabilities)}</article>
      <article class="card"><h3>Expected deliverables</h3>${list(item.deliverables)}</article>
      <article class="card"><h3>Technical requirements</h3><p>${escape(item.requirements)}</p></article>
      <article class="card"><h3>Integration candidates</h3><p>${escape(item.integrations)} Supported connections are confirmed during scoping.</p></article>
    </div>`) +
    section('Implementation and ongoing costs', 'A done-for-you implementation can be scoped by request. Self-service setup is planned.', `<div class="grid columns-2">
      <article class="card"><h3>Indicative setup</h3><p class="price">${item.price}</p><p>Final quote depends on integrations, requirements and testing.</p></article>
      <article class="card"><h3>Maintenance and usage</h3><p>${link('/managed.html', 'Optional managed care')} is scoped separately. Hosting, subscriptions, messaging or AI usage may carry separate charges.</p></article>
    </div>`, { tone: 'surface' }) +
    section('Demonstration', 'A verified demo is pending. Request a scoping conversation or register interest in a demo when one is available.', quote(item.name, 'Request a demo or quote')) +
    section('Need a custom solution?', 'Studio can scope an implementation for your existing tools and processes.', link('/studio.html', 'Explore AIWS Studio'));
}

function studioPage() {
  const packages = studio.packages;
  const packageCards = cards(packages, (item, index) => `<article class="card ${index === 1 ? 'featured' : ''}"><h3>${item.name}</h3>
    <p class="estimate">From</p><p class="price">${item.price}</p><p>${item.summary}</p>
    <ul class="package-list">${studio.comparison.map(row => `<li><span>${row[0]}</span><strong>${row[index + 1]}</strong></li>`).join('')}</ul>
    ${quote(`${item.name} website`)}</article>`);
  return pageHero('AIWS Studio · Build', 'Websites and tools that do business work.', 'Commission a business website, landing page, online store, portal or custom application. We scope the build around the tasks your staff and customers need to complete.', quote('Custom Studio project') + link('#packages', 'Compare website packages', 'button secondary')) +
    studioOffer() +
    section('Website packages', 'Indicative starting prices in USD. Optional features can be quoted. Available integrations are scoped before they are included in a proposal.', packageCards, { id: 'packages' }) +
    section('Add-ons and custom development', 'Request a quote for development or integrations based on your existing tools, data and requirements.', `<ul class="addons">${studio.addons.map(name => `<li>${link(`/contact.html?interest=${encodeURIComponent(name)}`, name)}</li>`).join('')}</ul>`, { tone: 'surface' }) +
    section('Care after handoff', 'If you want ongoing monitoring, maintenance or agreed updates, add a care plan suited to the site or system.', link('/managed.html', 'Explore AIWS Managed')) + finalCTA();
}

function managedPage() {
  return pageHero('AIWS Managed · Manage', 'Ongoing care for your website and workflows.', 'Arrange monitoring, maintenance and agreed updates for the tools your business relies on.', quote('Managed care', 'Discuss a care plan')) +
    section('Monthly care options', 'Indicative monthly prices in USD. The quote specifies covered systems, maintenance cadence, update allowance and support expectations.', cards(managed, item => `<article class="card"><h3>${item.name}</h3><p class="estimate">From</p><p class="price">${item.price}<span>/month</span></p>${list(item.features)}${quote(item.name, 'Discuss this plan')}</article>`, 4)) +
    section('What a care plan covers', 'Monitoring and updates are limited to the agreed scope. New development and larger changes are quoted separately. Third-party hosting, API usage, premium software subscriptions and external service charges may be billed separately.', link('/studio.html', 'Explore Studio for new builds'), { tone: 'surface' }) + finalCTA();
}

function howPage() {
  return pageHero('How it works', 'Start where you need help.', 'Choose a self-guided product or tell us which part of your business needs a better system.', link('/solutions.html', 'Explore solutions', 'button primary')) +
    section('For a service project', 'We use your project brief to discuss fit before proposing work.', processCards()) +
    section('Prefer to do it yourself?', 'Compare the three Specialist Library tiers, then purchase through Paddle. After payment is verified, the access page opens the corresponding Notion resource.', link('/library.html#pricing', 'Compare Specialist Library tiers'), { tone: 'surface' }) +
    finalCTA();
}

function contactPage(enabled) {
  const interests = [
    ['Studio', [studio.intro.name, ...studio.packages.map(item => `${item.name} website`), 'Custom Studio project', ...studio.addons]],
    ['Systems', systems.map(item => item.name)],
    ['Academy', ['AI Specialist Library', ...toolkits.map(item => item.name)]],
    ['Managed', ['Managed care', ...managed.map(item => item.name)]]
  ];
  const field = (label, name, type, limit, autocomplete = '', required = false) =>
    `<label>${label}<input type="${type}" name="${name}" maxlength="${limit}"${autocomplete ? ` autocomplete="${autocomplete}"` : ''}${required ? ' required' : ''}></label>`;
  const select = (label, name, options) => `<label>${label}<select name="${name}"><option value="">Select an option</option>${options.map(item => `<option>${item}</option>`).join('')}</select></label>`;
  return pageHero('Contact · Request a quote', 'Tell us what you want to improve.', 'Share a little about your business and the work you need done. A short description is enough to start.') +
    `<section class="block contact-block"><div class="wrap contact-grid">
    <form class="card inquiry" id="inquiry" name="business-inquiry" method="POST" action="/inquiry-received.html" data-netlify="true" netlify-honeypot="company-fax" data-channel="${enabled ? 'netlify' : 'email'}"${enabled ? '' : ' hidden'}>
      <input type="hidden" name="form-name" value="business-inquiry">
      <p hidden><label>Leave blank <input name="company-fax" tabindex="-1" autocomplete="off"></label></p>
      <h2>Project brief</h2><p class="small">Required fields are marked with an asterisk.</p>
      <div class="form-row">
        ${field('Your name *', 'name', 'text', 100, 'name', true)}
        ${field('Business name *', 'business', 'text', 120, 'organization', true)}
      </div>
      <div class="form-row">
        ${field('Email *', 'email', 'email', 254, 'email', true)}
        ${field('Phone (optional)', 'phone', 'tel', 40, 'tel')}
      </div>
      <label>Primary business problem *<textarea name="problem" rows="4" maxlength="1500" required placeholder="What takes too long, falls through the cracks or needs to work better?"></textarea></label>
      <details class="form-details" id="services-details"><summary>Services of interest</summary>
        <p class="small">Select any that match your project.</p>
        ${interests.map(([group, values]) => `<fieldset><legend>${group}</legend><div class="choices">${values.map(value =>
          `<label><input type="checkbox" name="services" value="${escape(value)}"><span>${escape(value)}</span></label>`).join('')}</div></fieldset>`).join('')}
      </details>
      <details class="form-details"><summary>Add business and project details</summary>
        <div class="form-row">
          ${field('Existing website URL', 'website', 'url', 250, 'url')}
          ${field('Industry', 'industry', 'text', 100)}
        </div>
        <div class="form-row">
          ${select('Estimated budget (USD)', 'budget', ['Under $300', '$300–$749', '$750–$1,499', '$1,500–$4,999', '$5,000+', 'Still deciding'])}
          ${select('Desired timeframe', 'timeframe', ['Within a month', '1–3 months', '3 months or more', 'Flexible'])}
        </div>
        <label>Additional requirements<textarea name="requirements" rows="4" maxlength="1500"></textarea></label>
      </details>
      <p class="small" id="form-note">${enabled ? 'AIWS uses the details you provide to review and respond to your inquiry. Netlify processes form submissions.' : 'This form prepares an email for you to review and send from your email app.'} Please leave out passwords, payment details and sensitive customer information. <a href="/privacy.html">Privacy policy</a></p>
      <button class="button primary" type="submit" aria-describedby="form-note">${enabled ? 'Send inquiry' : 'Prepare email inquiry'} <span class="arrow" aria-hidden="true"></span></button>
      <p class="form-status" role="status" aria-live="polite"></p>
    </form>
    <aside class="card contact-aside"><img src="/founder.png" alt="Jesse Klein" width="64" height="64" loading="lazy">
      <h2>Contact Jesse</h2><p>For project questions, order support or help with your Specialist Library access, email Jesse directly.</p>
      ${link(`mailto:${email}`, 'Email Jesse')}
      <p class="small">For purchase support, include the purchase email and your Paddle receipt reference.</p>
    </aside>
    </div></section>`;
}

function createPages(inquiryEnabled) {
  const pages = [
    ['/', 'Intelligent systems for small businesses', 'Business websites, AI toolkits, scoped automations and ongoing care for entrepreneurs and small teams.', home(), {
      schema: { '@type': 'Organization', name: brand, url: origin, logo: `${origin}/favicon.png`, email, founder: { '@type': 'Person', name: 'Jesse Klein' } }
    }],
    ['/solutions.html', 'Solutions', 'Explore AI Wealth Systems Academy, Systems, Studio and Managed services.', solutions()],
    ['/academy.html', 'Academy', 'Learn with the AI Specialist Library, free samples and upcoming outcome-focused digital toolkits.', academy()],
    ['/systems.html', 'Systems', 'Explore planned AI workflows for lead capture, support, booking, content production and business intelligence.', systemsIndex()],
    ['/studio.html', 'Studio', 'Request a business website, landing page, AI integration, dashboard or custom business application.', studioPage()],
    ['/managed.html', 'Managed', 'Explore scoped website care, AI system monitoring and business workflow maintenance.', managedPage()],
    ['/how-it-works.html', 'How it works', 'See how to buy a digital product or scope a website, implementation or care plan.', howPage()],
    ['/contact.html', 'Contact and requests for quotes', 'Share your project, budget and timeline with AI Wealth Systems or contact Jesse Klein for support.', contactPage(inquiryEnabled)],
    ...systems.map(item => [systemUrl(item), item.name, `Planned system. ${item.problem} Explore scope and request a quote.`, systemDetail(item)]),
    ['/inquiry-received.html', 'Inquiry received', 'Project inquiry confirmation.', inquiryEnabled
      ? pageHero('Contact', 'Your inquiry was received.', 'Jesse will review your brief and follow up by email about fit, scope and next steps.', link('/solutions.html', 'Explore solutions', 'button secondary'))
      : pageHero('Contact', 'Send Jesse your project brief.', 'Use the contact page to prepare a draft and send it from your email app.', link('/contact.html', 'Contact Jesse', 'button secondary')), { hidden: true }]
  ];
  const output = Object.fromEntries(pages.map(([path, title, description, body, options]) =>
    [path === '/' ? 'index.html' : path.slice(1), layout(path, title, description, body, options)]));
  const indexable = pages.filter(page => !page[4]?.hidden).map(([path]) => path);
  indexable.push('/library.html', '/about.html', '/terms.html', '/privacy.html', '/refund.html');
  output['sitemap.xml'] = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    indexable.map(path => `  <url><loc>${origin}${path}</loc></url>`).join('\n') + '\n</urlset>\n';
  output['robots.txt'] = `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`;
  output['legacy-links.js'] = `(() => {
  const routes = ${JSON.stringify(legacy, null, 2)};
  function followLegacyLink() {
    const hash = window.location.hash;
    if (hash !== '#top' && Object.hasOwn(routes, hash)) window.location.replace(routes[hash]);
  }
  followLegacyLink();
  window.addEventListener('hashchange', followLegacyLink);
})();\n`;
  return output;
}

module.exports = { createPages };
