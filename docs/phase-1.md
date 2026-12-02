# Phase 1 implementation and release notes

## Repository baseline

The starting revision, `828faa5`, served a static specialist storefront. Node builds an explicit file allowlist and Netlify publishes `dist/` with two server functions. Gloock and Inter, the navy palette, and the teal/brass identity inform the redesign. Existing assets include the logo, founder photo and an illustrative brief. The former home contains the library, pricing, client-side assistant and section navigation, FAQ, support links and mobile purchase bar. No first-party analytics tag, sitemap or structured data was found in the starting pages. The existing Netlify configuration sets security headers and private handling for the success page. There were no site redirects in that configuration.

Paddle checkout checks the configured tier and sets a signed browser session. The success page verifies payment and the selected tier with the server before it displays a configured Notion destination. The free sample form uses Netlify Forms, with a confirmation page and no repository email automation. See [fulfillment](fulfillment.md) for prerequisites and prior QA.

## What changed

- The new homepage, Solutions, Academy, Systems, Studio, Managed, How It Works, Contact and five system detail pages render into static HTML at build time. The content and indicative pricing are centralized in \`scripts/catalog.cjs\`. The page templates share navigation, footer, cards, calls to action, and disclosure patterns. The homepage includes Organization structured data. The build publishes a sitemap and robots file.
- The former homepage is now \`/library.html\`. Known entry links on both \`/\` and \`/index.html\` with the old fragments are forwarded in the browser. Without JavaScript the old fragments lead to labelled links on the page. The existing Paddle checkout buttons, 47/85/154 cumulative counts, $19/$39/$85 pricing, verification page, server-side fulfillment, Notion configuration and sample form remain in use. The assistant remains available on the library page.
- Academy shows six upcoming toolkits and offers a way to register interest. Systems has five planned offerings whose pages describe scope, requirements, integration candidates, estimated setup, costs, and demo interest. Studio publishes a $499 introductory website, three separate website packages and quote-only add-ons. Managed publishes four optional plans with scoped coverage and separate external costs.
- The contact form supports multiple interests, page-specific preselection and expandable optional fields. The default build can draft an email for the customer to review and send, with Jesse’s direct email available independently. No automatic response is claimed in email mode. When enabled on Netlify, the form shows a sending state, retains the brief on errors and displays confirmation after successful submission. Netlify Forms can serve as the initial lead inbox; a separate CRM is unnecessary for this phase.

## Netlify form setup and lead handling

1. In an approved staging context, enable Netlify Forms detection and redeploy. Confirm \`business-inquiry\` and \`free-prompts\` both appear under Forms. The static build can register the inquiry even while the page defaults to email mode.
2. Add Netlify form notifications to the founder inbox for the quote and sample forms. Set the build variable \`AIWS_INQUIRY_ENABLED=true\` in staging and rebuild.
3. Submit a synthetic quote and verify that the success page matches an entry in Netlify Forms and a notification in the authorized inbox. Check multiple interests, the optional fields and the no-JavaScript native form. Check detection/spam behavior and submit a synthetic sample request. Confirm who sends the three samples and whether that process is manual or automated.
4. Use the Forms dashboard to review spam, track new inquiries and remove unneeded submissions in line with the approved retention policy. Restrict access to the dashboard and notification inbox. If form capture fails, return to the default email mode while investigating.

The browser sends the quote over HTTPS on Netlify. The form uses Netlify spam filtering and a honeypot. The UI limits the length of inputs and tells users to omit credentials, payment data and sensitive customer data. Browser input checks are convenience and cannot enforce size or content against direct requests. Netlify applies its own submission limits and spam decisions. A retry after an ambiguous network failure may generate a duplicate; reconcile duplicates in the Forms inbox. The mailto fallback relies on the visitor’s email application. The persistent form and fulfilment behavior depend on Netlify configuration on the target host.

## Founder review and commercial assumptions

- Confirm that each indicative USD offer fits delivery time and margin. Define the $499 website's page count, revisions, lead routing and common-question implementation. Keep it distinct from the $999 Intelligent package and confirm what the separate $49 introductory maintenance plan covers.
- Set service-plan update allowances, maintenance windows, escalation and response expectations. Confirm hosting, messaging, API and subscription pass-through costs, plus taxes where applicable.
- Approve service proposal, statement of work, acceptance, deposits/milestones, change requests, ownership, maintenance cancellation and refund terms before accepting service payments. Do not reuse the digital Library refund policy for a project or recurring service. Reconcile the existing email-to-Paddle refund process wording with founder practice. Preserve existing Paddle purchase terms pending review.
- Update the privacy policy before enabling collection with the approved purposes, data categories, Netlify and email handling, retention/deletion and access arrangements for quote and sample forms. Check applicable requirements for any future analytics or advertising tags. No tags were added.
- Confirm licenses for any third-party code or assets added hereafter. Phase 1 adds no third-party runtime packages or media; it uses the existing brand assets and existing hosted fonts.

## Costs and rollout

Phase 1 adds **$0/month in new paid runtime dependencies**. It uses the existing hosting, form processing, email, Paddle and Notion infrastructure. Netlify hosting, Forms and function usage depend on the current plan and quota. Paddle fees apply per the existing agreement. Domain, mailbox and Notion charges are whatever the account already incurs. Current vendor bills were unavailable, so a total monthly bill cannot be estimated from the repository. Client projects could incur separate connector, AI usage or hosting costs after scope approval.

1. Review this development branch and approve commercial language, the service agreement approach and the privacy updates.
2. Approve an isolated Netlify staging build. Configure and verify inquiry and sample capture using the steps above.
3. With Sandbox credentials set only in the appropriate Netlify context, verify one purchase for each existing tier and its corresponding Notion destination. Follow [fulfillment.md](fulfillment.md) for delayed completion, refunds, session recovery, historical Notion links, host configuration and canonical-origin checks. Review any access or permission change separately with the founder.
4. Verify the staging build on the intended host, including the current external checkout/links, legacy deep links, sample requests and responsive layouts. Review form data handling and rollback. Then obtain explicit approval to merge and deploy.
5. After approval, deploy via the existing Netlify project, confirm the production form and a checkout-session request with the approved configuration, and review indexed URLs and Netlify notifications. Use the previous approved deploy if a regression requires rollback.

## Future phases

Use the existing catalog and page helpers for toolkit deliverable templates, verified demonstrations, recommendations and quote workflows. Add email sequences, bundles, a CRM pipeline or scheduling only as volume justifies the additional operations. Toolkits, system demos and self-service purchasing await finished and verified offerings. Later, consider customer accounts, authenticated dashboards, automated deployment, configuration, managed-subscription portals and analytics. No new billing products, backend AI workflows, fabricated demonstrations or sales claims were introduced.

## Verification boundary

The live domain returned a network-policy tunnel error from this environment. The local Chromium checks cover static pages, navigational links, and a mocked Netlify submission. The automated checkout tests use mocked Paddle responses and verify that unverified access stays hidden. Live Netlify notifications, Paddle transactions, and customer-specific Notion access need the approved staging checks above.
