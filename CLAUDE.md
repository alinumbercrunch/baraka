# How we work on Baraka

Read this at the start of every session. It is the agreement, not a suggestion.

Baraka (バラカ) is an online catalogue where interior designers, small real-estate
companies and individuals in Shonan / Tokyo / Kanto discover and buy artworks from
artists who are not yet widely known. One artist is featured each month; their work
stays for sale afterwards. Plain HTML, CSS and vanilla JavaScript. Deployed to GitHub
Pages from `main`.

---

## Every task, start and finish

**Before writing anything**

1. Say what the task is in one sentence, and which of the three audiences it serves —
   designers, real-estate companies, or individuals.
2. Name the files it touches, and check whether what you are about to write already
   exists somewhere. Duplication is the default failure mode of a 20-page static site.
3. Say how you will prove it worked — which numbers, measured where.
4. If the change is larger than one page, write the plan down before touching code.

**Before saying it is done**

1. `npm run check` — all of it green. Name the numbers; never round a red to "all good".
2. Look at the thing in a browser. Reading source is not verification.
3. Re-read the diff for duplication you just introduced.
4. Say plainly what you did not do, and what you are unsure about.

---

## The rules

### DRY

Shared CSS lives in `style.css`, scoped by a body class when names collide — `.work`
for the seven work pages, `.artist` for the three past-artist pages. `.big`, `.by` and
`.door` already mean different things on different pages, which is why scoping beats
renaming.

No block copied into more than one file. If a second page needs it, it moves to
`style.css`. When a page's `<style>` grows past about 30 lines, ask whether it belongs
there at all.

### Security first

Already true, and must stay true:

- No user input reaches `innerHTML`. Build text with `textContent`.
- Every `target="_blank"` carries `rel="noopener"`.
- Anything read from `localStorage` is parsed inside `try/catch` and type-checked
  before use. It is untrusted: it may be corrupt, or written by an older version.
- Every write to storage is wrapped — quota errors are real.
- No `eval`, no `new Function`, no `document.write`.
- No secrets, no personal data, no analytics that ships one.

### Edge cases and safeguards

A feature is not finished until it survives: empty, zero, negative, enormous,
non-numeric, and a string with a `<script>` tag in it. Saved state must survive being
corrupt, truncated, the wrong type, and referring to something that no longer exists.
Nothing may put `NaN`, `Infinity` or `undefined` on the screen.

Every rule gets a guard, and **every guard gets broken on purpose** before it is
trusted. A check nobody has watched fail is not a check.

### Duplication and redundancy

Before adding a page, a class, a colour, a font size or a string: search for it first.
The site holds one type scale, two hues, three line weights. Adding a value to any of
those is a decision to be stated out loud, not a side effect.

---

## Checks

```
npm run check      everything below, in order
npm run lint:css   stylelint — catches broken CSS, which regex edits produce often
npm run lint:html  html-validate — duplicate ids, bad nesting, unclosed tags
npm run lint:js    eslint — undefined and unused names in works.js / room.js
npm run audit      tools-audit.py — the site's own rules, 20 pages
npm run logic      tools-logic-check.mjs — 16 assertions over the data
npm run render     tools-render-check.mjs — runs each page's inline script
npm run e2e        tools-room-e2e.mjs — 36 browser checks (needs CHROME=...)
```

`npm run e2e` takes a few minutes. Start it in the background and report the result
before claiming anything.

Dev tooling lives in `devDependencies` and ships nothing. **The site itself has no
build step and no runtime dependencies.** Google Fonts is the only external request.

---

## Working habits that were learned the hard way

**Measure, do not read.** Drive headless Chrome and read real numbers — heights,
overflow, computed colour, opacity. Reading source once declared a page healthy that
rendered nothing at all, and three times called a live bug a flaky test.

**Write bytes and keep each file's line endings.** Python text mode turns LF into CRLF
and `sed -i` in git-bash does the reverse; a 50-line change then arrives as a
1,000-line diff. A bash heredoc also collapses `\\` to `\`, so build backslashes with
`chr(92)` rather than typing them.

**Do not edit CSS or JS with regex.** Deleting a selector leaves its declarations
behind, and the result parses as something else entirely. Rewrite the block instead,
then run `npm run lint:css`.

**When a guard fires on a change you meant to make**, update its expectation
deliberately and say so in the commit. Never silence it.

---

## Design system — locked

| | |
|---|---|
| h1 | `clamp(26px, 4vw, 38px)` mincho · `.nameplate` 92px for an artist's name |
| h2 | `clamp(19px, 2.4vw, 24px)` mincho |
| body | 15px · small 12.5px · eyebrow `.en` 11px |
| hues | 朱 `--shu` = current · `--dim` blue = step numbers only |
| lines | none between sections · `--hair` between rows · ink only above figures |

A section is separated by space and a named heading, never a rule. A band that holds
no work for sale may take the paper ground `--sheet`.

Artworks are **never cropped and never resized against each other**. One shared
millimetres-per-pixel value, `--mmpx`.

`tools-audit.py` fails the build on 支援 / 応援 / 育つ / 露出 / クリエイター / 夢 —
words an artist reviewer said make artists sound like charity cases.

Japanese first, and plain. Short sentences. Ali's colleague reads these pages too.

---

## Agents

One agent at a time, carried forward — the same agent gets the next page so it keeps
the earlier decisions. Never one agent per page in parallel: three agents return three
proposals that disagree, which undoes the unification.

Verify an agent's factual claims before relaying them. They have been wrong.

A subagent cannot talk to Ali directly; say so rather than implying a live discussion.

Parallel is right only for genuinely independent work, such as reading N reference
sites and reporting the patterns.

Before spawning anything, ask what is actually blocking. Usually it is a decision only
Ali can make, and more agents produce more unread opinions instead of moving it.

---

## Open, and Ali's to decide

- The site says 2026年10月号. Pick the month's artist, or shift all four forward.
- 代表者 and 登録番号 are still blank. Donations cannot go live without them
  (特定商取引法 requires an address and a representative for online payment).
- 320×568 phones: the Gallery button sits below the fold. Accepted, not fixed.
