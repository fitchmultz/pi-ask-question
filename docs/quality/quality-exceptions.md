# Quality-exception record

Quality exceptions under [the Strict Oxlint and Oxfmt Engineering Standard](https://fitchhub.com/standards/oxlint-oxfmt/v5.8.md), Section 2. Each entry uses the Appendix B record format with a stable identifier. Version numbers and test counts in individual entries describe the original evidence. The v5.8 toolchain rechecks the sites with `npm run lint` (including unused-directive errors), `npm run typecheck`, and `npm test`; see the [adoption record](adoption-record.md) for the upgrade results.

QX-001 is retired: v5.8 permits the five-parameter Pi tool callback. QX-005 is now a Section 6.4 runner mapping rather than an exception. QX-008 is retired: v5.8 requires `tsrs`.

## QX-002: Handler mutation of `systemPromptOptions.sections` in /grill-me

```text
ID and title: QX-002 — handler mutation of systemPromptOptions.sections in /grill-me
Rule, option, or threshold; installed tool versions: eslint/no-param-reassign (props); oxlint 1.94.0, tsrs 7.1.0-beta.tsrs2
Scope: extensions/lib/grill-me.ts, the before_agent_start handler's grill_me section assignment; tests/native-tui.test.ts, the test extension's two before_agent_start assignments (cwd and sections.policy) that verify the same contract
Directive selectors/inventory and optional duplication bounds: one next-line directive on the sections assignment in grill-me.ts; one next-line directive on each of the two assignments in the native-tui test extension; no other sites
Diagnostic and required contract: event.systemPromptOptions.sections.grill_me = guidance assigns to a property of the event parameter. The Pi SDK documents this as the supported contract: "Mutable prompt sections. Later handlers observe mutations made by earlier handlers." (BeforeAgentStartEventBase.systemPromptOptions, @earendil-works/pi-coding-agent dist/core/extensions/types.d.ts). Section injection is the intended mechanism for augmenting the composed system prompt.
Actual compliant alternative and demonstrated quality cost: returning BeforeAgentStartEventResult with a full systemPrompt string replaces the entire composed prompt rather than adding one section, and would require this repository to duplicate Pi's prompt assembly to preserve unrelated sections. The handler already uses the return path where the SDK requires it (forceSystemPrompt is set).
Chosen adjustment and why its scope is appropriate: next-line eslint/no-param-reassign directives on the three documented mutations, identified QX-002. All other parameter assignments remain enforced.
Structural comparison or unsafe-type evidence, where applicable: not applicable (documented mutable contract, not structure).
Verification commands, relevant tests, and results: npm run typecheck (0 errors); npm test (74/74 pass, including grill-me section injection assertions on systemPromptOptions.sections["grill_me"] in tests/ask-question.test.ts); npx oxlint --deny-warnings extensions (0 findings).
Retained protection, lost detection, and established assumptions: only these three assignments are exempt; accidental mutations of other event or systemPromptOptions properties still fail lint.
Review and revisit trigger: if Pi withdraws or changes the mutable-sections contract, replace the assignment with the supported replacement mechanism.
```

## QX-003: Fake-Pi boundary cast in the ask-question unit harness

```text
ID and title: QX-003 — fake-Pi boundary cast in the ask-question unit harness
Rule, option, or threshold; installed tool versions: typescript/no-unsafe-type-assertion; oxlint 1.94.0, tsrs 7.1.0-beta.tsrs2
Scope: tests/ask-question.test.ts, the single askQuestion(pi as unknown as ExtensionAPI) call that boots the real extension against the fake host
Directive selectors/inventory and optional duplication bounds: one next-line directive at the cast; no other site
Diagnostic and required contract: the local FakePi object implements the ExtensionAPI members askQuestion consumes (events, registerTool, registerCommand, on) with test-local return types. no-unsafe-type-assertion flags the unknown-to-narrower cast at the harness boundary.
Actual compliant alternative and demonstrated quality cost: a type guard proving every ExtensionAPI member on the fake would require reproducing the full SDK interface surface (dozens of members the extension never touches) in the test file, or wrapping the fake in a hand-rolled adapter implementing ExtensionAPI completely. Both add substantial harness machinery without strengthening what the 74 tests actually verify: the real extension code paths driven through the fake.
Chosen adjustment and why its scope is appropriate: next-line directive on the one boundary cast, identified QX-003. Every subsequent use of pi/events/tool inside the harness stays fully typed; the cast exists only to hand the fake to the real extension entry point.
Structural comparison or unsafe-type evidence, where applicable: the fake's members are structural subsets of ExtensionAPI members consumed by askQuestion (verified by the passing typecheck and tests); no unknown data crosses the boundary in the other direction.
Verification commands, relevant tests, and results: npm run typecheck (0 errors); npm test (74/74 in tests/ask-question.test.ts, driving the real extension through the fake); npx oxlint --deny-warnings tests/ask-question.test.ts (0 findings).
Retained protection, lost detection, and established assumptions: only this cast is exempt; any other unknown-to-narrower assertion in the harness still fails lint. Assumption: the fake remains a structural subset of the consumed API surface — a drift here fails tests, not lint.
Review and revisit trigger: if askQuestion starts consuming additional ExtensionAPI members, extend the fake (tests fail first); revisit if the SDK grows a supported test double.
```

## QX-004: Deliberately invalid bus payloads in the remote harness

```text
ID and title: QX-004 — deliberately invalid bus payloads in the remote harness
Rule, option, or threshold; installed tool versions: typescript/no-unsafe-type-assertion; oxlint 1.94.0, tsrs 7.1.0-beta.tsrs2
Scope: tests/ask-question.test.ts, the remote-harness start() call that feeds fuzzed remote-answer payloads to the real tool
Directive selectors/inventory and optional duplication bounds: one next-line directive on the params cast inside start(); no other site
Diagnostic and required contract: start(params: unknown, signal?) forwards arbitrary bus payloads as Static<typeof AskQuestionParams> to tool.execute. The payloads are deliberately malformed strings, arrays, and objects whose rejection is the behavior under test; execute's declared parameter type expects validated params.
Actual compliant alternative and demonstrated quality cost: no compliant alternative exists — the runtime guard being tested is normalize's schema validation inside the tool. A type guard that pre-validated the payloads would duplicate the production guard and make the rejection tests vacuous; passing only well-typed params would delete the tested behavior.
Chosen adjustment and why its scope is appropriate: next-line directive on the single cast, identified QX-004. All well-formed remote-answer events in the harness go through fully typed paths.
Structural comparison or unsafe-type evidence, where applicable: not applicable (intentional invalid inputs, not structure).
Verification commands, relevant tests, and results: npm run typecheck (0 errors); npm test (74/74, including the schema rejection test that proves invalid payloads are rejected at runtime); npx oxlint --deny-warnings tests/ask-question.test.ts (0 findings).
Retained protection, lost detection, and established assumptions: only this cast is exempt. Assumption: the production schema validation remains the actual guard — the schema rejection test failing would flag its erosion.
Review and revisit trigger: if the tool ever trusts params before normalize, or the schema rejection test is removed, re-evaluate.
```

## QX-006: Native-TUI probes of InteractiveMode private internals

```text
ID and title: QX-006 — native-TUI probes of InteractiveMode private internals
Rule, option, or threshold; installed tool versions: typescript/no-unsafe-type-assertion; oxlint 1.94.0, tsrs 7.1.0-beta.tsrs2
Scope: tests/native-tui.test.ts, the single modeInternals cast reaching InteractiveMode's private renderer and switchTuiMode members
Directive selectors/inventory and optional duplication bounds: one next-line directive on the mode as unknown as {...} declaration; no other site
Diagnostic and required contract: the native integration test asserts what the user sees (renderer mode, previousLines/previousScreen viewport slices) and switches fullscreen/regular — both are private members of InteractiveMode (renderer at dist/modes/interactive/interactive-mode.d.ts:44, switchTuiMode at :139 in the installed @earendil-works/pi-coding-agent). No public accessor or mode-switching API exists on the installed release, and the file's setup comment notes Pi's own native TUI tests use the same public Terminal injection and internal probing.
Actual compliant alternative and demonstrated quality cost: none available on the installed SDK. Dropping the probes would leave fullscreen/regular switching and viewport assertions untested; driving mode switches only through terminal byte sequences would not expose the viewport lines the assertions read.
Chosen adjustment and why its scope is appropriate: one directive on one const that names the probed internals explicitly (modeInternals); renderer()/viewport()/switchMode() helpers read from that single typed seam. Every other expression in the file stays fully typed.
Structural comparison or unsafe-type evidence, where applicable: the cast target lists exactly the two probed members with their shapes; if InteractiveMode's internals change, the runtime assertions fail first.
Verification commands, relevant tests, and results: npm run typecheck (0 errors); node --test tests/native-tui.test.ts (26/26 pass, including fullscreen/regular switching and viewport assertions); npx oxlint --deny-warnings tests/native-tui.test.ts (0 findings).
Retained protection, lost detection, and established assumptions: only this cast is exempt; the rest of the integration harness (typed MemoryTerminal, bus guards, ctx accessors) remains fully checked. Assumption: private renderer/switchTuiMode keep their current shapes — test failures flag drift.
Review and revisit trigger: if Pi publishes a public viewport or mode-switching API, replace the seam with it and drop this exception.
```

## QX-007: Return cast of the `prepareArguments` hook

```text
ID and title: QX-007 — return cast of the prepareArguments hook
Rule, option, or threshold; installed tool versions: typescript/no-unsafe-type-assertion; oxlint 1.94.0, tsrs 7.1.0-beta.tsrs2
Scope: extensions/lib/schema.ts, the single return of prepareAskQuestionArguments
Directive selectors/inventory and optional duplication bounds: one next-line directive on that return statement; no other site
Diagnostic and required contract: prepareAskQuestionArguments returns the model's raw arguments, with JSON list strings read as lists, as Static<typeof AskQuestionParams>. The Pi SDK types the hook as prepareArguments?: (args: unknown) => Static<TParams> (@earendil-works/pi-coding-agent dist/core/extensions/types.d.ts:490), but it runs before validation: "If defined, it runs before schema validation and before execute() ... Return the object you want validated against parameters" (docs/extensions.md:2302). Pi validates the returned value itself (pi-agent-core dist/agent-loop.js:478 then :498). The value is unvalidated by design, so no type guard can prove the declared return type.
Actual compliant alternative and demonstrated quality cost: validating inside the hook to earn the type would duplicate Pi's conversion and validation, and would have to reject or rewrite arguments that Pi converts today (multiSelect "false", a plain text option), changing tool behavior. Parsing inside execute instead runs after Pi has already wrapped the string into a one-item list. Pi's own documentation example and its edit tool use the same cast (docs/extensions.md:2226-2233; dist/core/tools/edit.js:41-70).
Chosen adjustment and why its scope is appropriate: one next-line directive on the one return, identified QX-007. All list reading before it works on unknown values with real checks (isRecord, typeof, Array.isArray).
Structural comparison or unsafe-type evidence, where applicable: the cast value reaches only two consumers. Pi validates it before execute. The call renderer passes it to normalize, which receives raw model arguments from Pi's renderCall contract with or without this hook.
Verification commands, relevant tests, and results: npm run typecheck (0 errors); npm test (90/90 pass, including the bundled-CLI cases in tests/rpc-ui.test.ts where a model sends list strings through Pi's preparation and validation); npx oxlint --deny-warnings . (0 findings).
Retained protection, lost detection, and established assumptions: only this return is exempt; any other unknown-to-narrower assertion still fails lint. Assumption: Pi keeps validating the hook's return value. The bundled-CLI tests fail if it stops.
Review and revisit trigger: if the Pi SDK types the hook's return as unvalidated input, drop the cast and this exception.
```
