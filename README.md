<p align="center">
  <img src="assets/csmlabworks-banner.svg" alt="CSM Labworks — Follow the clues. Challenge your thinking." width="100%">
</p>

<p align="center">
  <a href="https://csmlabworks.com"><img alt="Live experience" src="https://img.shields.io/badge/Experience-Live-b5eadc?style=flat-square&labelColor=101720"></a>
  <a href="https://www.cloudflare.com/developer-platform/"><img alt="Powered by Cloudflare" src="https://img.shields.io/badge/Powered_by-Cloudflare-f38020?style=flat-square&labelColor=101720"></a>
  <img alt="Browser-based investigations" src="https://img.shields.io/badge/Format-Browser--based-b5eadc?style=flat-square&labelColor=101720">
  <a href="https://github.com/starlordz12/csmlabworks/actions/workflows/quality.yml"><img alt="Repository checks" src="https://github.com/starlordz12/csmlabworks/actions/workflows/quality.yml/badge.svg"></a>
</p>

<p align="center">
  <strong>Cryptographic puzzles. Curious minds. Discoveries you earn.</strong><br>
  Story-led investigations that invite people to observe closely, test an idea, and explain what they found.
</p>

<p align="center">
  <a href="https://csmlabworks.com"><strong>Explore CSM Labworks</strong></a> &nbsp;·&nbsp;
  <a href="https://csmlabworks.com/handoff/">Play the Handoff</a> &nbsp;·&nbsp;
  <a href="docs/ROADMAP.md">Product roadmap</a> &nbsp;·&nbsp;
  <a href="mailto:connor@csmlabworks.com">Contact</a>
</p>

---

## A reason to look closer

A photograph can contain more than an image. A green status badge can contradict the record behind it. A message can look meaningless until you discover its rule.

**CSM Labworks builds browser-based puzzle investigations around moments like these.** Players examine evidence, work through cryptographic clues, compare explanations, and connect technical discoveries to a fictional story. The goal is to make difficult ideas inviting enough to explore—and make the path to understanding part of the fun.

This repository is the public product showcase, architecture overview, and home of a standalone learning demo. The live investigations are already running on Cloudflare. Their production source, answer keys, and operational configuration are maintained separately.

## Explore the investigations

| Experience | The starting point | What players practice |
| --- | --- | --- |
| **[The 03:17 Handoff](https://csmlabworks.com/handoff/)** | An urgent hold order is marked delivered. The operator says it never arrived. A transfer is still scheduled. | Reconstructing timelines, searching records, decoding a cipher, and verifying a decision through independent readbacks. |
| **[Dark Signal & The Second Exposure](https://csmlabworks.com/second-exposure)** | An eclipse photograph carries a trail that leads into a missing exposure, a recorded transmission, and an unusual ferry crossing. | Original-file inspection, pattern recognition, signal interpretation, and connecting evidence across several artifacts. |

The Handoff is designed for **45–90 minutes of solo or cooperative play**. Both investigations run in a browser. The website also offers an optional, clearly marked opening walkthrough for the eclipse case.

> **Availability:** the live website currently accepts US traffic. This is an intentional access policy; this public repository and its local demo can be explored independently.

<p align="center">
  <img src="assets/handoff-desktop.png" alt="The live Handoff opening scene: a fictional incident ticket, a contradictory delivery-status wall, and the pending transfer clock. No solution is shown." width="100%">
</p>
<p align="center"><sub>Actual opening scene from The 03:17 Handoff. Fictional evidence; no solution revealed.</sub></p>

## Make the thinking visible

| Practice | How the experience creates an opportunity |
| --- | --- |
| **Observation** | Read precisely, compare sources, and notice a detail that changes the interpretation. |
| **Logical reasoning** | Turn a pattern into a testable explanation instead of guessing an answer. |
| **Digital literacy** | Distinguish a file from its appearance and a displayed status from the evidence supporting it. |
| **Communication** | Explain a finding clearly enough that another player can check the reasoning. |
| **Collaboration** | Combine different approaches to the same evidence and work toward a shared conclusion. |

These are design intentions and opportunities for practice, not claims of measured learning improvement. Playtesting and feedback guide the next iteration.

## Already powered by Cloudflare

Cloudflare is part of the working product today—not just a proposed hosting choice.

| Service | Current role |
| --- | --- |
| **Cloudflare Pages** | Delivers the public homepage, game interfaces, and static evidence. |
| **Pages Worker** | Handles application routing, game requests, progress submission, and authenticated report access. |
| **D1** | Stores server-side case records, anonymous Handoff progress, and submission-limit counters. |
| **DNS, TLS, and WAF** | Provide the custom domain, HTTPS delivery, and current web-access policy. |
| **Email Routing** | Receives messages sent to the public project email. |

```mermaid
flowchart TD
  Visitor["Player's browser"] --> Edge["Cloudflare DNS, TLS and WAF"]
  Edge --> Pages["Pages: homepage and evidence"]
  Edge --> Worker["Pages Worker: application requests"]
  Worker --> Data["D1: case progress and limits"]
  Owner["Authorized report reader"] -->|"Authenticated request"| Worker
```

**Private reporting is a working product capability.** An authenticated reporting surface makes aggregate activity and case milestones available to the authorized operator. Team names and answers in the Handoff stay in the player's browser. Access details and the private reporting environment are not part of this repository.

Read the [architecture and data boundaries](docs/ARCHITECTURE.md) for the distinctions between browser-local state, server-side progress, and private reporting.

## Try the public learning demo

The repository includes **Cipher Fieldnotes**, a small Caesar-cipher exercise with an adjustable shift, immediate feedback, and an explanation of the letter mapping. It uses a separate example and does not reveal either live game's answers.

**Requirements:** Node.js 20 or later. No dependencies, account, API key, or build step.

```bash
git clone https://github.com/starlordz12/csmlabworks.git
cd csmlabworks
node tools/serve.mjs
```

Open **http://127.0.0.1:8080**. To check the sample and repository:

```bash
node --test
node tools/check.mjs
```

The demo runs locally and makes no external requests. Its answers are not stored or submitted to the live product. See the [demo notes](docs/DEMO.md).

## Built for a broader conversation

- **Curious individuals:** an alternative to passive scrolling, with a reason to investigate an unfamiliar idea.
- **Learning groups:** a concrete starting point for discussing evidence, cryptography, and the method behind a solution.
- **Teams and communities:** a shared mystery that invites different perspectives and clear explanations.

Facilitated sessions and future learning-focused formats are areas being explored. They are not presented as an established commercial offering.

## What comes next

The next work focuses on playtest feedback, clearer entry points, accessibility, and reusable learning notes. Later opportunities include facilitator materials and additional investigations. The [roadmap](docs/ROADMAP.md) separates what exists today from planned and exploratory work; it makes no unverified launch or funding claims.

| Public material | Purpose |
| --- | --- |
| [Architecture](docs/ARCHITECTURE.md) | How the live product uses Cloudflare and separates data responsibilities. |
| [Product approach](docs/PRODUCT.md) | Audience, experience design, and how feedback will inform product development. |
| [Roadmap](docs/ROADMAP.md) | Current capabilities and proposed next milestones. |
| [Demo](docs/DEMO.md) | Run and understand the standalone public sample. |
| [Contributing](CONTRIBUTING.md) | Share useful, spoiler-free feedback. |
| [Security](SECURITY.md) | Report a sensitive issue privately. |

## License and rights

The standalone Cipher Fieldnotes demo implementation in `demo/index.html`, `demo/style.css`, `demo/app.mjs`, and `demo/cipher.mjs` is available under the [MIT License](demo/LICENSE). It can be reused commercially. Include the copyright and permission notices in copies or substantial portions of the code.

CSM Labworks reserves its names, logos, branding, artwork, screenshots, original creative writing, stories, characters, clues, and solutions. The grant covers only the specified demo implementation. It does not grant rights to the live games, the production site source, or other repository files.

**Project contact:** [connor@csmlabworks.com](mailto:connor@csmlabworks.com)

<sub>Cloudflare services are identified to describe the deployed architecture. No endorsement, program acceptance, or partnership is implied. The product name and visual identity belong to CSM Labworks.</sub>
