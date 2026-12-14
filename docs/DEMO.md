# Cipher Fieldnotes

A small, independent demonstration of learning through a testable rule. It is not a level or solution from either live investigation.

Run from the repository root with Node.js 20 or later:

```bash
node tools/serve.mjs
```

Open http://127.0.0.1:8080. The server binds only to the local loopback interface. No installation or account is needed.

## Exercise

The sample shows a Caesar-encoded word. The player adjusts the decoding shift, observes the alphabet mapping, and checks a decoded answer. Feedback explains the same transformation the player can reproduce by hand.

Letter case and punctuation are preserved by the sample cipher function. Positive and negative shifts wrap around the alphabet. Encoding is reversible and is not suitable for protecting sensitive information.

## Data

The demo uses no cookies, storage, analytics, remote APIs, or production game data. Reloading starts a fresh exercise. It does not collect names or contact details.

## Check the implementation

```bash
node --test
node tools/check.mjs
```

Tests cover alphabet wraparound, case and punctuation, normalization of large and negative shifts, and reversible transforms. The repository checker verifies local documentation links and excludes operational material from the public package.

## Reuse the demo code

The four demo implementation files are available under the [MIT License](../demo/LICENSE). See the [repository's license and rights section](../README.md#license-and-rights) for what CSM Labworks reserves.
