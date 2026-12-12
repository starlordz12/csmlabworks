# The platform behind the puzzles

The live product is already deployed on Cloudflare. This overview describes its public architecture and data boundaries as of December 2026. It excludes account identifiers, operational configuration, credentials, production records, and puzzle solutions.

## Request and data responsibilities

| Component | Responsibility | Data boundary |
| --- | --- | --- |
| Homepage and evidence on Pages | Introduce the product and deliver game interfaces and artifacts. | Public, fictional content. |
| Pages Worker | Route requests, handle case progression, apply submission limits, and authorize report access. | Application logic runs at the Cloudflare edge. |
| D1 | Persist original-case records, anonymous Handoff milestones, and submission-limit counters. | Server-side records are not public repository content. |
| Browser state | Resume the Handoff and build its local shift report. | Handoff team names and answers remain in the browser. |
| Private reporting | Present aggregate activity and case milestones to the authorized operator. | Authentication is required; access configuration and its hosting environment remain private. |
| Cloudflare DNS, TLS, WAF | Deliver the custom domain over HTTPS and enforce the current access policy. | The live site currently accepts US traffic. |
| Email Routing | Receive the published project contact address. | Email delivery is separate from game progress. |

## A deliberate separation

The public showcase does not share the production game's storage or authentication material. Running the demo does not create a live case, modify a save, call a game endpoint, or generate private report activity.

The Handoff uses browser-local state for continuity and sends anonymous milestones to the application. Its optional team name and answers stay in the browser. The original investigation has its own server-side case and recovery flow. These are distinct implementations; describing all game data as either purely local or entirely server-side would be inaccurate.

## Reliability work already exercised

Local checks have covered original-case completion, recovery, report authorization, concurrent submission limits, and preserved progress. The homepage integration also checked that the Handoff entry and existing assets remained unchanged. A hosted review playthrough reached the Handoff ending and retained a completed readback after reloading.

These are verification records for particular releases, not a promise of an SLA or a claim of independent security certification.

## Direction of travel

Near-term platform work should follow evidence from playtests: improve onboarding, make the learning notes easier to find, and refine the authorized reporting view. Extra services should be introduced when a product requirement justifies them. Services not listed above are not being presented as current infrastructure.

Cloudflare documentation: [Pages](https://developers.cloudflare.com/pages/) · [Pages Functions and Workers](https://developers.cloudflare.com/pages/functions/) · [D1](https://developers.cloudflare.com/d1/) · [Email Routing](https://developers.cloudflare.com/email-routing/).
