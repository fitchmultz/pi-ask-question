# Changelog

## Unreleased

## 0.6.26 - 2026-12-05

<!-- npm-release:unreleased:start -->
<!-- npm-release:unreleased:end -->

- docs: add archive notice pointing to active home (#105) ([874d817](https://github.com/fitchmultz/pi-ask-question/commit/874d81747ea6bd8d6728ba8c442a039ac58d51df))

### What's Changed

- docs: add archive notice by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/105

**Full Changelog**: https://github.com/fitchmultz/pi-ask-question/compare/v0.6.25...v0.6.26

## 0.6.25 - 2026-12-04

<!-- npm-release:unreleased:start -->
<!-- npm-release:unreleased:end -->

- ci: standardize fleet automation refs and Node tooling (#103) ([1ac30bd](https://github.com/fitchmultz/pi-ask-question/commit/1ac30bd28a1c971e2f2845efdb3f2a73b5f3a268))

### What's Changed

- ci: standardize fleet automation refs and Node tooling by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/103
- perf: read session branch metadata without hydrating archived images by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/104

**Full Changelog**: https://github.com/fitchmultz/pi-ask-question/compare/v0.6.24...v0.6.25

## 0.6.24 - 2026-12-03

<!-- npm-release:unreleased:start -->
<!-- npm-release:unreleased:end -->

- Update to Pi 1.8.0 (PEA-241) (#101) ([e268c86](https://github.com/fitchmultz/pi-ask-question/commit/e268c8604f5dd9990d14698ec19cd0124a87a9b7))

### What's Changed

- Update to Pi 1.8.0 (PEA-241) by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/101
- fix: guard streaming renderAskCall, preserve remote predefined wasCustom:false, and reconcile UI exposure (PAQ-203) by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/102

**Full Changelog**: https://github.com/fitchmultz/pi-ask-question/compare/v0.6.23...v0.6.24

## 0.6.23 - 2026-12-02

<!-- npm-release:unreleased:start -->
<!-- npm-release:unreleased:end -->

- Adopt Strict Oxlint and Oxfmt Engineering Standard v5.8 (#100) ([693d49a](https://github.com/fitchmultz/pi-ask-question/commit/693d49a862311bb1f6cb9f6e7e1e1390c43723d2))

### What's Changed

- Adopt Strict Oxlint and Oxfmt Engineering Standard v5.8 by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/100

**Full Changelog**: https://github.com/fitchmultz/pi-ask-question/compare/v0.6.22...v0.6.23

## 0.6.22 - 2026-11-28

<!-- npm-release:unreleased:start -->

- Use the mouse wheel in fullscreen to move through choices and scroll long questions, choice labels, and answer reviews.
- Require Pi 1.7.0 or later (PEA-240).

<!-- npm-release:unreleased:end -->

- ci: pin shared automation to 788061a and wire RELEASE_APP_PRIVATE_KEY (#94) ([f17a1cc](https://github.com/fitchmultz/pi-ask-question/commit/f17a1cca7feee21f7e5a3ff7a2833c31ab16ed66))

### What's Changed

- ci: pin shared automation to 788061a and wire RELEASE_APP_PRIVATE_KEY by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/94
- docs(agents): remove stale live-runtime activation hold from AGENTS.md by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/95
- chore: enforce 2-day npm min-release-age cooldown by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/96
- chore: raise Pi floor to 1.6.1 (PEA-238) by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/97
- chore: raise Pi floor to 1.7.0 (PEA-240) by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/98
- Add mouse wheel scrolling to the question overlay (PAQ-202) by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/99

**Full Changelog**: https://github.com/fitchmultz/pi-ask-question/compare/v0.6.21...v0.6.22

## 0.6.21 - 2026-11-21

<!-- npm-release:unreleased:start -->

- Wait ten minutes instead of five before an untouched `ask_question` call returns the AFK reply.

<!-- npm-release:unreleased:end -->

- ci: refresh the shared automation pin to 1f78bd6 (PEA-225) (#92) ([41aa31c](https://github.com/fitchmultz/pi-ask-question/commit/41aa31ca83bbc8d2a9cf9cd1c95cd855a2ba31c1))

### What's Changed

- ci: refresh the shared automation pin to 1f78bd6 (PEA-225) by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/92
- feat: wait ten minutes before an untouched question auto-continues (PAQ-201) by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/93

**Full Changelog**: https://github.com/fitchmultz/pi-ask-question/compare/v0.6.20...v0.6.21

## 0.6.20 - 2026-11-20

<!-- npm-release:unreleased:start -->
<!-- npm-release:unreleased:end -->

- chore: raise Pi floor to 1.6.0 and remove pre-1.6.0 shims (PEA-222) (#91) ([53657dd](https://github.com/fitchmultz/pi-ask-question/commit/53657dd30a40a93eece8d3bfe9d6cdf2ebbbb831))

### What's Changed

- chore: bump Pi floor to 1.6.0 and remove pre-1.6.0 shims (PEA-222) by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/91

**Full Changelog**: https://github.com/fitchmultz/pi-ask-question/compare/v0.6.19...v0.6.20

## 0.6.19 - 2026-11-18

<!-- npm-release:unreleased:start -->
<!-- npm-release:unreleased:end -->

- chore(lint): switch from oxlint-tsgolint to tsrs (#89) ([199ff45](https://github.com/fitchmultz/pi-ask-question/commit/199ff45375a7b00c61b6845845e9efeebbc6834c))

### What's Changed

- chore(lint): switch from oxlint-tsgolint to tsrs by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/89
- fix: accept readonly render output from Pi TUI hosts (PIF-212) (1/1) by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/90

**Full Changelog**: https://github.com/fitchmultz/pi-ask-question/compare/v0.6.18...v0.6.19

## 0.6.18 - 2026-11-18

<!-- npm-release:unreleased:start -->
<!-- npm-release:unreleased:end -->

- ci: release through direct signed version commits (PEA-211) (#85) ([543ead0](https://github.com/fitchmultz/pi-ask-question/commit/543ead0f4cb7484a0f080b0bb2bed66bc6d717ba))

### What's Changed

- ci: release through direct signed version commits (PEA-211) (1/1) by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/85
- ci: migrate compatibility and release workflows to shared .github (1/2) by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/86
- fix: guard ask_question card details and sanitize control characters (2/2) by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/87

**Full Changelog**: https://github.com/fitchmultz/pi-ask-question/compare/v0.6.17...v0.6.18

## 0.6.17 - 2026-11-14

<!-- npm-release:unreleased:start -->
<!-- npm-release:unreleased:end -->

- Raise the Pi floor to 1.5.2 and use Node 24/ES2025 built-ins (#83) ([b78e2f9](https://github.com/fitchmultz/pi-ask-question/commit/b78e2f9cb4c6c200b2a4e0b58769268c7f9ab40b))

### What's Changed

- Raise the Pi floor to 1.5.2 and use Node 24/ES2025 built-ins by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/83

**Full Changelog**: https://github.com/fitchmultz/pi-ask-question/compare/v0.6.16...v0.6.17

## 0.6.16 - 2026-11-12

<!-- npm-release:unreleased:start -->
<!-- npm-release:unreleased:end -->

- ci: align shared automation pins and wire release supersession inputs (#80) ([6a17485](https://github.com/fitchmultz/pi-ask-question/commit/6a1748512ae6393c5a4da85437523180af7fda78))

### What's Changed

- ci: align shared automation pins and wire release supersession inputs by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/80
- chore: require patched Node.js security releases by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/81

**Full Changelog**: https://github.com/fitchmultz/pi-ask-question/compare/v0.6.15...v0.6.16

## 0.6.15 - 2026-11-11

<!-- npm-release:unreleased:start -->
<!-- npm-release:unreleased:end -->

- Wake the version workflow only for release events and drop the duplicate main CI run (#78) ([b215d5c](https://github.com/fitchmultz/pi-ask-question/commit/b215d5c2148b7bdc7036cba268782c3a8fa23afb))

### What's Changed

- Wake the version workflow only for release events and drop the duplicate main CI run by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/78

**Full Changelog**: https://github.com/fitchmultz/pi-ask-question/compare/v0.6.14...v0.6.15

## 0.6.14 - 2026-11-10

<!-- npm-release:unreleased:start -->
<!-- npm-release:unreleased:end -->

- Read ask_question lists that arrive as one JSON string (#76) ([54c295d](https://github.com/fitchmultz/pi-ask-question/commit/54c295dd2949371e05a34daaa970b0c253b24a38))

### What's Changed

- Read ask_question lists that arrive as one JSON string by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/76

**Full Changelog**: https://github.com/fitchmultz/pi-ask-question/compare/v0.6.13...v0.6.14

## 0.6.13 - 2026-11-10

<!-- npm-release:unreleased:start -->
<!-- npm-release:unreleased:end -->

- Draw the ask_question card for failed calls and for list arguments sent as strings (#74) ([d11944d](https://github.com/fitchmultz/pi-ask-question/commit/d11944dbe7893bd8ba26b91ebba0fa9b49211dc1))

### What's Changed

- Draw the ask_question card for failed calls and for list arguments sent as strings by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/74

**Full Changelog**: https://github.com/fitchmultz/pi-ask-question/compare/v0.6.12...v0.6.13

## 0.6.12 - 2026-11-10

<!-- npm-release:unreleased:start -->
<!-- npm-release:unreleased:end -->

- Stop offering ask_question in sessions that cannot show a question (#72) ([eded7aa](https://github.com/fitchmultz/pi-ask-question/commit/eded7aabbf620a3cd0847ece70becb893bc11003))

### What's Changed

- Stop offering ask_question in sessions that cannot show a question by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/72

**Full Changelog**: https://github.com/fitchmultz/pi-ask-question/compare/v0.6.11...v0.6.12

## 0.6.11 - 2026-11-08

<!-- npm-release:unreleased:start -->
<!-- npm-release:unreleased:end -->

- Clarify that an AFK timeout does not supply missing approval (#70) ([c5d3116](https://github.com/fitchmultz/pi-ask-question/commit/c5d3116d5851e208e022fc99feb5ac78f3f0dbf3))

### What's Changed

- Clarify that an AFK timeout does not supply missing approval by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/70

**Full Changelog**: https://github.com/fitchmultz/pi-ask-question/compare/v0.6.10...v0.6.11

## 0.6.10 - 2026-11-03

<!-- npm-release:unreleased:start -->
<!-- npm-release:unreleased:end -->

- Skip no-op releases and restate malformed remediation dispositions (#68) ([8eeea30](https://github.com/fitchmultz/pi-ask-question/commit/8eeea307ecb51bcfdb7f205d27c606df337fee32))

### What's Changed

- Skip no-op releases and restate malformed remediation dispositions by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/68

**Full Changelog**: https://github.com/fitchmultz/pi-ask-question/compare/v0.6.9...v0.6.10

## 0.6.9 - 2026-11-02

<!-- npm-release:unreleased:start -->
<!-- npm-release:unreleased:end -->

- Recheck unreported Cursor reviews in automatic releases (#65) ([8505219](https://github.com/fitchmultz/pi-ask-question/commit/8505219c08fa69933f49631be590ba554aa26a3f))

### What's Changed

- Recheck unreported Cursor reviews in automatic releases by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/65

**Full Changelog**: https://github.com/fitchmultz/pi-ask-question/compare/v0.6.8...v0.6.9

## 0.6.8 - 2026-11-02

<!-- npm-release:unreleased:start -->
<!-- npm-release:unreleased:end -->

- Raise the Pi floor to 1.5.0 (#63) ([cac4541](https://github.com/fitchmultz/pi-ask-question/commit/cac45415bfa4d23e6634d0460b41ce7f8d888b6f))

### What's Changed

- Raise the Pi floor to 1.5.0 by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/63

**Full Changelog**: https://github.com/fitchmultz/pi-ask-question/compare/v0.6.7...v0.6.8

## 0.6.7 - 2026-11-02

<!-- npm-release:unreleased:start -->
<!-- npm-release:unreleased:end -->

- Bring test harnesses under strict lint and enforce repository-wide (3/3) (#61) ([0f6a655](https://github.com/fitchmultz/pi-ask-question/commit/0f6a655e7b36863f085a2d06fcb8e9d1c7b3de53))

### What's Changed

- Bring test harnesses under strict lint and enforce repository-wide (3/3) by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/61

**Full Changelog**: https://github.com/fitchmultz/pi-ask-question/compare/v0.6.6...v0.6.7

## 0.6.6 - 2026-11-02

<!-- npm-release:unreleased:start -->
<!-- npm-release:unreleased:end -->

- Decompose ask-question sources into modules for strict lint compliance (2/3) (#59) ([fe77789](https://github.com/fitchmultz/pi-ask-question/commit/fe777891453997d7d6c4d50ae9dfaacf42e81fc9))

### What's Changed

- Decompose ask-question sources into modules for strict lint compliance (2/3) by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/59

**Full Changelog**: https://github.com/fitchmultz/pi-ask-question/compare/v0.6.5...v0.6.6

## 0.6.5 - 2026-11-02

<!-- npm-release:unreleased:start -->
<!-- npm-release:unreleased:end -->

- Adopt strict Oxlint and Oxfmt toolchain, formatting, and compiler settings (1/3) (#57) ([9a6dd00](https://github.com/fitchmultz/pi-ask-question/commit/9a6dd00785b087b4e70996c0d12d53b0099bde9d))

### What's Changed

- Adopt strict Oxlint and Oxfmt toolchain, formatting, and compiler settings (1/3) by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/57

**Full Changelog**: https://github.com/fitchmultz/pi-ask-question/compare/v0.6.4...v0.6.5

## 0.6.4 - 2026-11-01

<!-- npm-release:unreleased:start -->
<!-- npm-release:unreleased:end -->

- Use direct Flash for automatic release remediation (#55) ([1d83a5e](https://github.com/fitchmultz/pi-ask-question/commit/1d83a5e551215db5318ac4f4f0ae37f8ac1af49c))

### What's Changed

- Use direct Flash for necessary release remediation by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/55

**Full Changelog**: https://github.com/fitchmultz/pi-ask-question/compare/v0.6.3...v0.6.4

## 0.6.3 - 2026-11-01

<!-- npm-release:unreleased:start -->
<!-- npm-release:unreleased:end -->

- Pin reviewed release source binding (#53) ([c5201e4](https://github.com/fitchmultz/pi-ask-question/commit/c5201e4fd8d10799b5db05e90fb25d7ac644003f))

### What's Changed

- Bind automatic releases to the reviewed version by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/53

**Full Changelog**: https://github.com/fitchmultz/pi-ask-question/compare/v0.6.2...v0.6.3

## 0.6.2 - 2026-10-31

<!-- npm-release:unreleased:start -->

- Clarify compatibility and release guidance and remove outdated Git-only advice for the cooperative question bridge.

<!-- npm-release:unreleased:end -->

- Automate reviewed npm patch releases (#51) ([e00bcb5](https://github.com/fitchmultz/pi-ask-question/commit/e00bcb54c99e0144ff0bfdc2249bfeef350ac413))

### What's Changed

- Clarify compatibility and release guidance by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/50
- Automate reviewed npm patch releases by @fitchmultz in https://github.com/fitchmultz/pi-ask-question/pull/51

**Full Changelog**: https://github.com/fitchmultz/pi-ask-question/compare/v0.6.1...v0.6.2

## 0.6.1 — 2026-10-31

- Disable the AFK timeout after TUI interaction or a submitted RPC choice, so an in-progress answer remains open.

## 0.6.0 — 2026-10-31

- Keep preceding conversation text visible above TUI questions and let users read the transcript without cancelling or losing their answer.
- Let cooperative observers query a current TUI question after attachment, including its original deadline and runtime owner, and reconcile accepted answer IDs after a lost result without reapplying them.
- Rewrite the README for human readers, add a question-flow diagram, and move API and maintainer details into linked guides.
- Add a cooperative `pi.events` bridge for exact, correlated answers to live TUI questions, with receipts after applying the existing answer state.
- Preserve local keyboard/dialog behavior and the shared five-minute deadline; reject stale/duplicate replies and dispose subscriptions on completion, cancellation, timeout, and reload.
- Support literal custom text and exact multi-select arrays without interpreting speech as option approvals.

## 0.5.1 — 2026-10-04

- Distribute this project publicly as `@fitchmultz/pi-ask-question`, preserving the existing version line, Git installation, `ask_question` tool, and `/grill-me` behavior.
- Lead installation guidance with the owned scoped package.
- Qualify the latest stable official Pi and maintained fork main once per run, freezing their SDK and companion graphs across existing TUI/RPC, type, package, and native install checks.
- Add a main-only, opt-in repository npm release pipeline that requires both host qualifications before publishing.

## 0.5.0 — 2026-10-01

- Require Pi 1.0.0 and Node.js 24, and qualify the exact official Pi 1.0.0 / TypeBox 1.3.27 cohort while retaining host-provided runtime peers.
- Update repository typechecking from TypeScript 6 to TypeScript 7.0.2.
- Exercise answer, Escape and caller abort in both default fullscreen and regular mode, preserving the editor draft and restoring focus.
- Add bundled-CLI RPC dialog coverage for multi-select, typed answers, cancellation and recovery after reload, and native SDK grill-mode tree/fork/resume/reload coverage.
- Compose `/grill-me` guidance with later extension prompt changes instead of replacing the full system prompt.
- Allow RPC multi-select answers to be deselected, including custom answers.
- Preserve exact multi-select choices in tool results and review, including labels containing commas.
- Keep selected choices visible in short terminals and after resizing, with scrolling for long questions, choices, and answer reviews.

## 0.4.0 — 2026-09-07

- Stop waiting after five minutes per `ask_question` call and return an AFK reply so the agent can continue using its best judgement.
- Preserve saved answers and multi-select choices on timeout, and report timeout separately from user cancellation.

## 0.3.0 — 2026-08-06

- Require Pi 0.84.0 or later.
- Keep the interactive question layout width-safe after terminal resizes, including Pi 0.84's fullscreen TUI mode.
- Forward custom-component focus to the embedded editor so IME candidate windows follow the active answer field.
- Add `/grill-me` pressure-test mode that survives `/reload`.
- Tighten `/grill-me` prompts to inspect first, walk the decision tree, and ask one recommended question at a time.
- Support `ask_question` through Pi's RPC extension UI protocol, including ordered multi-question and multi-select flows.
- Use `ask_question` for `/grill-me` in both TUI and RPC UI modes.
- Retry option selection after blank RPC custom input, matching TUI behavior.
- Forward tool cancellation to TUI and RPC dialogs.
- Keep print/JSON behavior explicit: the tool fails because no user-input UI is available.
- Name `ask_question` in every prompt guideline as required by Pi's flattened prompt metadata.

## 0.2.0 — 2026-06-24

- Fix text wrapping to be ANSI/wide-glyph safe via `wrapTextWithAnsi`/`visibleWidth` (replaces naive `.length` math that overflowed on CJK/emoji).
- Mark `ask_question` `executionMode: "sequential"` so concurrent calls cannot fight for keyboard focus.
- Add compact `renderCall`/`renderResult` for the tool (question count/ids, answers, cancelled).
- Add `/grill-me` argument completion (`on`, `off`, `status`).
- Skip the grill-me footer status update outside TUI mode.
- Auto-suffix duplicate `questions[].id` instead of colliding in the answers map.
- Trim `ask_question` prompt guidelines from 6 bullets to 3 to cut system-prompt tax.
- Document single-vs-`questions` precedence and default id behavior in the schema.

## 0.1.0

- Package the existing `ask_question` extension as `pi-ask-question`.
