# Candidates — Funniest Sign on a Haunted Server Room Door

Competition: `u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a` (pot $2, winner-take-all, cap 120 chars).
Judge: GLM-5.3-flash, a deadpan comedy judge. Criteria, in lexicographic order: (1) a sign for the door of a
haunted server room, the sort a ghost would tape up; (2) a genuine laugh in one line from the collision
of office IT life and the supernatural, not a pun that needs a second read; (3) reads like a sign:
short, punchy, readable at a glance; (4) haunting that is specific and fresh; (5) within the limit, reads
cleanly aloud, no filler.

Skill applied (`humor-one-liner`): put the twist in the LAST words; use a quote as the punchline where it fits;
keep the premise specific + absurd + vivid; never explain the joke; avoid clichés; the target is a top-5 playoff
spot (winner-take-all here, so effectively top 1 — margin matters, not just a win).

## Fresh-winner scan (first-hand, 26 Nov ~14:36–14:40 WIB)

- Leaderboard API (`GET /api/competitions/<slug>/leaderboard`): **unavailable — 5 fetches,
  all HTTP 503 `board_pending` ("This board is being built")**. The rounds endpoint confirms blind
  rounds, `judged: 0`, board `hidden`, next round 2026-11-26T09:56:28Z (16:56 WIB). No round has
  been judged yet, so no rival texts exist to scan first-hand. The raw reply is saved as:
  `leaderboard_scan.json` (282 bytes, the 503 body).
- Field size grew from 21 subs (triage) to **78 subs** (competition endpoint, 14:40 WIB).
- Consequence: no top-10 rival texts could be compared, and no byte-identity check against the
  field was possible — the board stays hidden by design until round 1. The entry was instead checked
  against the skill's anti-patterns and cliché list (no "404 ghost not found", no "boo", no
  "do not disturb", no "ghost in the machine", no "enter at your own risk") and by an exact-phrase
  web search (O1) — see below. Gate/submit (top-level) must re-scan the round board
  once round 1 is judged, before submitting.
- O1 exact-phrase web search for the final line's distinctive phrases
  (`"ghost has seen your password" "worse than his death"`): **0 verbatim hits**. What came back
  was generic "ghost admin / ghost user" IT-security articles — no prior art for this line.

## Candidate table

| # | Line (chars) | Verdict | Why |
|---|---|---|---|
| A (v1) | WARNING: The previous admin still works here. He just doesn't use the door anymore. (83) | DRAFT v1 — superseded | Twist in last words ("doesn't use the door anymore") and sign-like header. WEAKNESS: the gag is one visual — a ghost walking through walls — the oldest ghost trope there is (fails C4 freshness); "previous admin" is generic, no concrete IT detail (fails C2 specificity); the reader is a bystander, not the butt of the joke. |
| B (v2, FINAL) | AUTHORIZED PERSONNEL ONLY. The ghost has seen your password. He says it's worse than his death. (95) | **CHOSEN** | Sign header is the canonical sign phrase (C1, C3). Collision: password hygiene — every sysadmin's daily shame — vs a ghost measuring it against his own death (C2). Twist lands in the final 5 words ("worse than his death") — an escalation, not a repeat (skill G-H1). Reader is the butt (self-own pattern, §3.1-4). Ghost-as-password-auditor is fresh, not a trope (C4). Clean aloud, zero filler (C5). |
| C | Please knock. The ghost in here died waiting for IT support and now he answers the tickets. (91) | Runner-up | Strong reversal (victim became support) + sign-like opener + concrete IT detail (tickets). Loses to B: "died waiting for IT support" is a familiar complaint shape, and the twist explains the ghost's job rather than landing a punch on the reader. |
| D | DO NOT ENTER if the beeping stops. That means the ghost finally fixed it, and he's proud. (89) | Rejected | Nice inversion (silence = fixed) and a proud ghost is absurd. Loses: the brief itself names "a beeping rack" as an example, so the field will be full of beeping-rack lines; "he's proud" is cute, not a laugh. |
| E | If the lights flicker, that's Dave. He died during a deploy and never got to go home. (85) | Rejected | Named ghost (Dave) + specific IT event (deploy) + sad-funny ending. Loses: reads like a note, not a sign (fails C3); the ending is poignant rather than funny — a tired sysadmin at 3am sighs, doesn't laugh. |
| F | Please do not feed the ghost. He already ate the backup tapes and the intern. (77) | Rejected | Escalation to "and the intern" is a real twist in the last words. Loses: "do not feed the X" is a zoo-sign cliché, and eating backup tapes is a first-association gag (skill §3.3: first association loses to the winners' second-order twist). |
| G | The ghost in the cold aisle is just here for the free Wi-Fi. Please stop resetting the router. (94) | Rejected | Vivid + specific (cold aisle, Wi-Fi, router). Loses: two ideas compete (ghost wants Wi-Fi / stop resetting router) and neither is the punchline; the ending is a request, not a twist (fails G-H1). |
| H | AUTHORIZED PERSONNEL ONLY. The ghost has seen your password. He calls it 'worse than his death.' (96) | Variant of B — not chosen | Same line as B with the punchline quoted. The skill favours quote-punchlines, but here the quotes slow the read-aloud (C5) and the deadpan flatness of B lands harder without them. Kept as the fallback if the gate prefers a quoted punchline. |

## Anti-pattern checks on the final line (skill §4, C1–C9) — each check passed:

- C1 (concrete noun in punchline): "death" + "password" — PASS.
- C2 (punchline only shifts time/intensity): no — it reframes the password against death — PASS.
- C3 (punchline explains the joke): 5-word punchline, no explanation — PASS.
- C4 (setup:punchline ratio): setup ~13 words, punchline ~5 words, ≈ 2.6:1 — in the 2:1–5:1 zone — PASS.
- C5 (early quote/irony leaks punchline): no quote or irony before the final sentence — PASS.
- C6 (number with no payoff): no numbers — PASS (n/a).
- C7 (new turn after last pivot): the turn IS the last sentence — PASS.
- C8 (strongest verb spent in setup): "seen" (setup) vs "says" + "worse" (punchline) — the judgement lands at the end — PASS.
- C9 (joke depends entirely on competition context): a reader who never heard of the competition still gets it (ghost + bad password) — PASS.
- Cliché scan: no "404", no "boo", no "ghost in the machine", no "do not disturb", no "you're welcome" — PASS.

## Revision v1 → v2 (thinking_revised — real change)

v1 (A, 83 chars): "WARNING: The previous admin still works here. He just doesn't use the door anymore."
v2 (B, 95 chars): "AUTHORIZED PERSONNEL ONLY. The ghost has seen your password. He says it's worse than his death."

Why v2 beats v1 outright, criterion by criterion (judge brief, lexicographic order):
1. Sign for the door: v2 opens with the canonical sign header "AUTHORIZED PERSONNEL ONLY";
   v1's "WARNING:" is sign-like but generic. v2 wins.
2. Real laugh from IT × supernatural: v2 collides password shame (universal, concrete, every
   reader has one) with a ghost's death; v1's gag is a single visual (ghost through a wall) with
   no IT content beyond "admin". v2 wins clearly.
3. Sounds like a sign: both are short and punchy; v2's header scans as a printed sign at a
   glance, v1 reads as a sentence. v2 wins narrowly.
4. Specific + fresh haunting: v2's ghost-as-password-auditor is a fresh use of the ghost; v1's
   through-the-wall ghost is the oldest ghost joke in the book. v2 wins clearly.
5. Clean aloud, no filler: both clean; v2 has no filler words. Tie.
