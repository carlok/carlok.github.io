---
title: Projects
section: projects
permalink: /projects/
---

<div class="window">
  <div class="titlebar">
    <div class="dot r"></div><div class="dot y"></div><div class="dot g"></div>
    <span class="filename">carlok — zsh — 88×30</span>
  </div>
  <div class="pane hero-split">
    <img class="avatar" src="https://github.com/carlok.png?size=460" alt="Carlo Perassi">
    <div class="hero-body">
      <p class="prompt">$ <b>cat projects/README.md</b></p>
      <h1 class="hero-title">Projects<span class="cursor"></span></h1>
      <p class="tagline">A curated map of public GitHub work. It favors active technical threads over a complete archive.</p>
      {% include social.html %}
    </div>
  </div>
</div>

<div class="tabbar">
  <a class="tab" href="/">home.sh</a>
  <a class="tab active" href="/projects/">projects.sh</a>
  <a class="tab" href="/blog/">blog.sh</a>
  <a class="tab" href="/writing/">writing.sh</a>
  <a class="tab" href="/math/">math.sh</a>
  <a class="tab" href="/cv/">cv.sh</a>
</div>

## Visual and interactive systems

- [two-a-day](https://github.com/carlok/two-a-day) — a random full-body workout every morning and evening from the gear you have: offline Android app with a 3D athlete and one clock, no ads, no permissions.
- [sunslide](https://github.com/carlok/sunslide) — 3D arcade puzzle on a tiny planet: Pac-Man-style bubble chasing over a 15-puzzle of sliding meadow islands, three.js + WebGL, day/night, bats, sinkholes and a planet that greens as you clear it, playable in the browser.
- [deck-lovers](https://github.com/carlok/deck-lovers) — Markdown-to-HTML deck with live audience likes and projector sync.
- [pickmydegree](https://github.com/carlok/pickmydegree) — helps undecided students choose a university degree through tournament-style pairwise comparisons.
- [leadlight](https://github.com/carlok/leadlight) — a 3D puzzle about coloured light for the browser: a stained-glass queen walks home inside her own colour before the sun sets; Three.js, [playable online](https://carlok.github.io/leadlight/).
- [red-ink](https://github.com/carlok/red-ink) — *Sublevel Three*, a browser fighting game in one HTML file: a warehouse, six named bouts, a story frame about a door that is not on the floor plan, keyboard/gamepad/touch, live tuning measured against seeded bot win rates, and a headless regression suite that also plays it offline from `file://`.
- [guess-the-move](https://github.com/carlok/guess-the-move) — chess trainer that reveals what Stockfish, a real player of known rating and Maia would play, and how far your guess is from each; 2,000 Lichess-sourced positions, a local level estimate, retries, daily challenges, no server.
- [consculpta](https://github.com/carlok/consculpta) — browser-only breeder of 3D sculptures: formulas over simplex noise, mutated as trees, raymarched in WebGL 2, with a genome editor, Shadertoy export and an optional bring-your-own-key AI co-breeder.
- [uncut](https://github.com/carlok/uncut) — recovers the edit of a finished video from its rushes: which rush each part came from, exact in/out points, speed changes, embedded subtitles placed in the source, CMX3600 EDL and OpenTimelineIO export, a rebuild from the rushes and a per-segment SSIM check.
- [interval-click](https://github.com/carlok/interval-click) — a loud click every 1 s to 15 min, for hours, with the screen off: native Android counting audio frames instead of milliseconds so the interval stays exact, a click synthesised in code, auto-stop counted in frames too, and the APK published from Releases under GPL-3.0-or-later.
- [solids-hunter](https://github.com/carlok/solids-hunter) — first-person boolean-rule hunt: Babylon.js game with gamepad support and a shadow-pass watchdog.
- [agility-trainer](https://github.com/carlok/agility-trainer) — mobile-first bodyweight agility trainer.
- [cross-tetris](https://github.com/carlok/cross-tetris) — shared-queue 4-well cross variant of Tetris: Rust/WASM engine with a rule-based AI, played in the browser. <span class="badge-archived" title="the repository is archived on GitHub">archived</span>
- [neon-bumper-cars](https://github.com/carlok/neon-bumper-cars) — multiplayer WebSocket party game for live events. <span class="badge-archived" title="the repository is archived on GitHub">archived</span>
- [staffarda](https://github.com/carlok/staffarda) — procedural Blender reconstruction of the ground floor of the Staffarda Abbey guesthouse, rebuilt from three photos: rib vault, four columns, weathered materials, a two-minute walkthrough, and a first-order thrust-line check of the vault.
- [lifechess](https://github.com/carlok/lifechess) — chess-adjacent experiment mixing game structure and life-state modeling.
- [spriter](https://github.com/carlok/spriter) — browser-only tool that turns a raster image into a pixel-art sprite. No upload, no build, no dependencies. <span class="badge-archived" title="the repository is archived on GitHub">archived</span>
- [collective-canvas-3d](https://github.com/kiwifarmit/collective-canvas-3d) — collaborative 3D painting app where phones act as brushes.

## Infrastructure, security, and operational tools

- [engine-ready](https://github.com/carlok/engine-ready) — checks a chess engine for the usual problems before its author asks a rating list to test it, and writes the request; on PyPI.
- [matrix-podman-stack](https://github.com/carlok/matrix-podman-stack) — private Matrix homeserver on rootless Podman: Synapse and Postgres, Element Web, an optional Telegram bridge, optional Prometheus/Grafana, NATS and Valkey as a bot bus, all bind-mounted under one `DATA_DIR` and publishing on `127.0.0.1` only, with the bot accounts driven by a `bots.yaml` file.
- [logpipe](https://github.com/carlok/logpipe) — a fast Rust filter over large logs, then a language model that sees only a masked digest of what changed; work in progress.
- [forgepulse](https://github.com/carlok/forgepulse) — self-hosted GitHub traffic-history analytics: Rust, Svelte, SQLite, and Podman.
- [pacenotch](https://github.com/carlok/pacenotch) — Claude usage limits in the terminal, a tray icon and a window: a vertical notch on each bar marks where an even pace would leave you, so the fill says ahead-of-pace or room-to-spare at a glance.
- [hermes-podman](https://github.com/carlok/hermes-podman) — headless Hermes Agent gateway on rootless Podman: image pinned by tag and digest, Makefile and scripts for setup, backup, restore, upgrade and uninstall, reboot survival, CI-exercised on Ubuntu 26.04.
- [portcullis](https://github.com/carlok/portcullis) — two-phase hardened Ubuntu 26.04 VM provisioner for Hetzner Cloud: ~30-second lockdown first, then a full CIS-style hardening pass, verified by 58 checks.
- [ots-explain](https://github.com/carlok/ots-explain) — check, understand and create OpenTimestamps proofs: every hop from a file to a Bitcoin block, as one static page and one stdlib-only Python script, two independent implementations of one written spec that must print byte-identical reports.
- [fleetlens](https://github.com/carlok/fleetlens) — agentless, read-only health reports for a small Debian/Ubuntu VM fleet: Ansible over SSH, Python reports, optional email. <span class="badge-archived" title="the repository is archived on GitHub">archived</span>
- [python-hosts-checker](https://github.com/carlok/python-hosts-checker) — AWS Lambda endpoint and certificate monitor with Telegram alerts.
- [sa-client-docker](https://github.com/carlok/sa-client-docker) — SQL Anywhere client container setup with a Python connectivity test.
- [dash](https://github.com/carlok/dash) — serverless DMARC aggregate-report parser for Gmail: extracts, parses, enriches failing sources, emails a summary.
- [cold-path-server-podman](https://github.com/carlok/cold-path-server-podman) — run the Cold Path game server (jalhund/cold-path-server) in a Podman container. <span class="badge-archived" title="the repository is archived on GitHub">archived</span>

## Math, computation, and formal experiments

- [regulator-relations-lean](https://github.com/carlok/regulator-relations-lean) — companion note to arXiv:2611.41051 on relations among regulators of number fields, with Lean 4 files and PARI/GP computations.
- [cdclkit](https://github.com/carlok/cdclkit) — readable, self-checking CDCL SAT solver, preprocessor, and encoding library: every answer comes with a certificate (models re-checked, UNSAT backed by a DRAT proof an independent checker replays).
- [leaf-connectedness](https://github.com/carlok/leaf-connectedness) — how small a 3-leaf-connected graph that is not Hamilton-connected can be: lower bounds by proof, enumeration and certified SAT search.
- [escaping-set-measure](https://github.com/carlok/escaping-set-measure) — measure of escaping sets of Zorich maps and sums of exponentials; paper written by Claude, main theorems proved in Lean 4.
- [dratify](https://github.com/carlok/dratify) — in-process DRAT/DRUP unsatisfiability proof checker for Python and Rust: zero dependencies, with an optional Rust accelerator.
- [duet](https://github.com/carlok/duet) — open-ended search over small theories in two binary operations for synergy: laws a theory implies but no single law of it does, every claim checked by finite-model search and theorem provers, with a funnel that separates rediscovery from novelty.
- [consilean](https://github.com/carlok/consilean) — scores pairs of formal Lean statements by similarity and dependency-graph distance: similar-and-near pairs are duplicate candidates, similar-and-far pairs are candidate hidden connections, and the kernel decides whether a connection holds.
- [lean-janitor](https://github.com/carlok/lean-janitor) — checks Lean 4 statements before anybody proves them: compile errors, silently bound names, false small cases and contradictory hypotheses; CLI and GitHub workflow.
- [exponential-escape-speed](https://github.com/carlok/exponential-escape-speed) — how fast the singular value of λe^z must escape to infinity for the map to be recurrent, non-recurrent or ergodic: a paper written by Claude (AI), with its main theorems proved in Lean 4.
- [lspace-det-sigma](https://github.com/carlok/lspace-det-sigma) — an inequality between determinant and signature for L-space knots: the note, its computations, and a Lean 4 proof of the lattice lemma.
- [e-values-lean](https://github.com/carlok/e-values-lean) — Lean 4 proofs of factorisation results in the ring of values of E-functions.
- [cyclic-flats-lean](https://github.com/carlok/cyclic-flats-lean) — Lean 4 proof that the interval [0,1] is the lattice of cyclic flats of a matroid, with the proof on paper.
- [prove2me-logs](https://github.com/carlok/prove2me-logs) — working log of Prove2Me formalization activity: per-mission entries with theorem uuids, Lean environments, and what remains open; a record of the work, not an archive of the proofs.
- [openai-math-v436-four-exp](https://github.com/carlok/openai-math-v436-four-exp) — OpenAI's strong four exponentials proof (openai/math 0a7d702) ported to Lean/Mathlib v4.36.0, with the one-file bridge that turns it into a proof of Diaz's modulus conjecture on the standard axioms, and the kernel verdicts for the full export.
- [diaz-modulus-lean](https://github.com/carlok/diaz-modulus-lean) — Lean 4 formalization of a negative result on Diaz's modulus conjecture: a candidate's conjugate is a rational function of it, so no algebraic-hull matrix statement can separate it from an ordinary complex number. With OpenAI's Lean proof of Schanuel's conjecture, the conjecture itself now follows in Lean.
- [etp-conjunctions](https://github.com/carlok/etp-conjunctions) — census of what pairs of ETP laws imply together on magmas of order at most 4: law vectors from a 4.3-billion-table GPU sweep, 4.4 million strongest guesses, prover results, countermodels and the open cases.
- [circulant-mixing-lean](https://github.com/carlok/circulant-mixing-lean) — Lean 4: X. Cao and G. Luo's theorem that a circulant graph has instantaneous uniform mixing exactly when it is complete on at most four vertices or the 4-cycle, proved from Schanuel's conjecture and then joined to OpenAI's proof of it.
- [quantum-walk-unconditional](https://github.com/carlok/quantum-walk-unconditional) — Lean 4: for n ≥ 5 the quantum walk on the cycle C_n has no uniform mixing, joining the conditional proofs of Zhaoting Ye and Rohan Balani to OpenAI's proof of Schanuel's conjecture.
- [magma-1518-obstruction-lean](https://github.com/carlok/magma-1518-obstruction-lean) — Lean 4 on ETP law 1518: one-generated (1518+3862)-magmas are trivial or the Z/3 shift, and constant-coefficient magma cohomology cannot refute 1518 ⇒ 47/614/817/3862; the classification is registered with Palomar as PALOMAR-2026-09-30-000005.
- [LeanFrontier](https://github.com/carlok/LeanFrontier) — open Lean 4 library of machine-generated, kernel-verified mathematics on Mathlib.
- [curve-symmetry-lean](https://github.com/carlok/curve-symmetry-lean) — the note *Sharp symmetry bounds for real algebraic curves* (PDF and TeX) with a Lean 4 port that checks every theorem, lemma and remark of it: an irreducible, non-circular real plane curve of degree d has at most max(d, 2d−4) rotations and at most 2d Euclidean symmetries, both sharp in every degree, plus the d ≥ 5 classification of the extremal family and its exact ambient Möbius groups.
- [sharp-symmetry-bounds-lean](https://github.com/carlok/sharp-symmetry-bounds-lean) — Lean 4 formalization of sharp symmetry bounds for real plane algebraic curves: for an irreducible, non-circular real plane curve of degree d, the Euclidean symmetry group is finite, its rotation part cyclic of order at most max(d, 2d−4) and the full group of order at most 2d, with both bounds attained in every degree; Theorem 1 is registered with Palomar as PALOMAR-2026-09-18-000007.
- [exp-dust](https://github.com/carlok/exp-dust) — the fixed point of exp lies in two dense sets of transcendental numbers: its Möbius orbit, where any two points are algebraically dependent, and the periodic points of exp, algebraically independent with π under Schanuel; Lean 4 results, a three-page note and a browser explorer.
- [roy-rank-bound-lean](https://github.com/carlok/roy-rank-bound-lean) — Roy's rank bound for matrices of logarithms, with his strong six exponentials theorem and Waldschmidt's five exponentials as its corollaries, in Lean 4: a 146-module extract of diaz-modulus-lean on Mathlib v4.36 prepared for the Palomar registry.
- [small-square-configurations-palomar](https://github.com/carlok/small-square-configurations-palomar) — Theorem D in Lean 4: an n-dimensional space of polynomials of degree at most 2n − 4 (n ≥ 6) with dim F² ≤ 3n − 3 carries a 2 × 3 configuration, sharp at n = 6; a fifty-module extract of diaz-modulus-lean for the Palomar registry.
- [moebius-symmetry-curves-lean](https://github.com/carlok/moebius-symmetry-curves-lean) — which finite groups are the full symmetry group of a real curve of bidegree (n,n) on the quadric ellipsoid, and how large that group can be: a draft note with containerised certificates and dimension counts, and a Lean 4 formalization that proves the 4n bound, the sharpness family and the counting theorem milestone by milestone; the 4n bound is registered with Palomar as PALOMAR-2026-12-16-000041.
- [six-exponentials-lean](https://github.com/carlok/six-exponentials-lean) — the six exponentials theorem of Lang and Ramachandra in Lean 4, extracted from diaz-modulus-lean as a self-contained submission and registered with Palomar as PALOMAR-2026-11-22-000020.
- [baker-linear-forms-lean](https://github.com/carlok/baker-linear-forms-lean) — Baker's theorem on linear forms in logarithms (1966) in Lean 4, in its qualitative form with a constant term and no lower bound: thirty-five modules extracted from diaz-modulus-lean, proved by the Bertrand–Masser route through the Schneider–Lang criterion, registered with Palomar as PALOMAR-2026-12-04-000041.
- [four-exponentials-trdeg-one-lean](https://github.com/carlok/four-exponentials-trdeg-one-lean) — the four exponentials theorem in transcendence degree one (Waldschmidt 1973, Brownawell 1974) in Lean 4: a 55-module extract of diaz-modulus-lean, registered with Palomar as PALOMAR-2026-11-28-000054.
- [oeis](https://github.com/carlok/oeis) — sequences computed for the OEIS with the code, data and proofs behind each one: the entry as drafted, the programs that produced the terms, their raw output, a write-up, and where AI assistance was used, what it was used for and how the result was checked.
- [quadratula](https://github.com/carlok/quadratula) — how much of Le Floch's implication semilattice of Schröder's 990 quasigroup laws small quasigroups already witness: exhaustive enumeration to order 6, exact results to order 9, a provably optimal 17-quasigroup cover, and a generated report with independent checks.
- [arxiv-snapshot](https://github.com/carlok/arxiv-snapshot) — rolling 21-day snapshot of arXiv metadata for math and cs as one gzipped JSONL file plus a manifest with the entry count, the id range, the sets covered and the SHA-256 of the data file.
- [openai-schanuel-build-check](https://github.com/carlok/openai-schanuel-build-check) — record of one independent build of OpenAI's Lean proof of Schanuel's conjecture: scripts, full logs, hashes of the 5,984 files, and the file that joins the theorem to Diaz's conjecture. It does not review the mathematics.
- [baker-linear-forms-palomar](https://github.com/carlok/baker-linear-forms-palomar) — Baker's theorem on linear forms in logarithms and the Schneider–Lang criterion for ℂ^{d₀} × (ℂ^×)^{d₁} with d₀ ≤ 1, in Lean 4, a module-system extract of diaz-modulus-lean prepared for the Palomar registry. <span class="badge-archived" title="the repository is archived on GitHub">archived</span>
- [ragusa](https://github.com/carlok/ragusa) — conjecturing engine that reports its own floor: over numeric and boolean tables it enumerates bounds and implications, then prints each filter's partition (representative, alias, discarded), per-object attribution, a chance baseline and a pinning block, with a Rust engine and a calibration census of what TxGraffiti's and AutoGraphForge's own filters discard.
- [four-exponentials-palomar](https://github.com/carlok/four-exponentials-palomar) — the four exponentials theorem in transcendence degree one and Schneider's eighth problem in Lean 4, a module-system extract of diaz-modulus-lean prepared for the Palomar registry. <span class="badge-archived" title="the repository is archived on GitHub">archived</span>
- [euclean](https://github.com/carlok/euclean) — can a machine recover mathematical structure from an anonymized formal theory and a proof checker alone?
- [transcendence-criterion-palomar](https://github.com/carlok/transcendence-criterion-palomar) — Gel'fond's transcendence criterion in Waldschmidt's 1971 form, in Lean 4, a module-system extract of diaz-modulus-lean prepared for the Palomar registry. <span class="badge-archived" title="the repository is archived on GitHub">archived</span>
- [five-exponentials-palomar](https://github.com/carlok/five-exponentials-palomar) — the five exponentials theorem of Waldschmidt 1988 in Lean 4, a module-system extract of diaz-modulus-lean prepared for the Palomar registry. <span class="badge-archived" title="the repository is archived on GitHub">archived</span>
- [aristowrap](https://github.com/carlok/aristowrap) — Docker-first CLI around Harmonic Aristotle, Lean 4, and Mathlib. <span class="badge-archived" title="the repository is archived on GitHub">archived</span>
- [packed-table-footprint](https://github.com/carlok/packed-table-footprint) — axiom-footprint measurements for a packed finite-operation-table encoding of ETP countermodels: a table written as one `Nat` literal closes over no axioms through the Stage 2 judge, where `finOpTable` closes over three.
- [blindhex](https://github.com/carlok/blindhex) — blind, pre-registered analysis of GNSS interference seen by aircraft (GPSJAM, 2022–2026): hexagon ids replaced by random opaque ids, the report hashed and frozen before the key is opened, reproducible end to end with Podman.
- [parsimagma](https://github.com/carlok/parsimagma) — magma signature and coverage engine over the Equational Theories Project law set.
- [hidden-intersections](https://github.com/carlok/hidden-intersections) — Quilez's hidden intersections worked out as a complex kei: the theory paper, an exhaustive input × mirror classification (7 real classes, 35 cells, 88 leaves, 305 checks), 16 worked examples, storyboards, and a dependency-free explorer of the complex tangency locus.
- [platosdf](https://github.com/carlok/platosdf) — genetic evolver for invariant signed-distance-field solids.
- [unstated-conclusions](https://github.com/carlok/unstated-conclusions) — the dual of unused-assumptions: Mathlib theorems whose proofs establish a stronger conclusion than they state, read off the last step of the proof term.
- [erdos-straus-offset-lean](https://github.com/carlok/erdos-straus-offset-lean) — Lean 4-verified fixed-divisor offset construction for 4/n = 1/x + 1/y + 1/z (not a proof of Erdős–Straus). <span class="badge-archived" title="the repository is archived on GitHub">archived</span>
- [inversive-geometry-lean](https://github.com/carlok/inversive-geometry-lean) — generalized circles (circlines) in Lean 4: circles and lines as one object, cut out by a Hermitian equation. <span class="badge-archived" title="the repository is archived on GitHub">archived</span>
- [moebius-transcendental-lean](https://github.com/carlok/moebius-transcendental-lean) — Lean 4 formalization of the conjugation degree on the transcendental locus (companion to p19), archived with a Zenodo DOI. <span class="badge-archived" title="the repository is archived on GitHub">archived</span>
- [unused-assumptions](https://github.com/carlok/unused-assumptions) — Mathlib theorems whose stated typeclass setting is stronger than their proof needs; machine-found one-binder weakenings, each re-verified by the compiler at a pinned Mathlib revision.
- [lean-corpus-density](https://github.com/carlok/lean-corpus-density) — dependency density in Lean 4 corpora, human and machine-generated, with evidence that machine mathematics accumulates. Reproducible from file headers.

## Agents, automation, and review workflows

- [slop-audit](https://github.com/carlok/slop-audit) — local multi-tool harness for AI-slop and formulaic prose: writing linters, descriptive stats and separate local AI-authorship signals, with no hosted detectors.
- [roundstorm](https://github.com/carlok/roundstorm) — local-first app where persistent, heterogeneous AI researchers deliberate for a set number of rounds on a hard question; macOS, Linux and Windows.
- [caciarabot](https://github.com/carlok/caciarabot) — Italian-first, self-hosted reactive Telegram group bot.
- [lean-proof-guard](https://github.com/carlok/lean-proof-guard) — the checks a project needs when its Lean proofs are written by agents nobody reads line by line: a per-file gate that compares a proof against a frozen statement, and a whole-library environment audit, comparator run and clean kernel replay from one toml and one reusable workflow.
- [alien-hunt](https://github.com/carlok/alien-hunt) — samples the defects a plain LLM review of a repository does not report, adapting The Alien Space of Science to code: candidates from the library's own sources, sinks and invariants, ranked by a model's coherence rating and by embedding distance from what the reviews already said, confirmed only when a reproducer imports the library, calls the function and exits 0 inside a sandbox.
- [topshift-trend](https://github.com/carlok/topshift-trend) — Telegram bot that watches new entries in GitHub monthly trending repositories.
- [llm-source-security-review](https://github.com/carlok/llm-source-security-review) — Codex skill and playbook for defensive source-code security reviews.
- [they-live-agent](https://github.com/carlok/they-live-agent) — local AR-style field-agent scanner experiment inspired by visual overlays.

## Writing, philosophy, and structured notes

- [lab-output-engineering](https://github.com/carlok/lab-output-engineering) — methods note on engineering lab-scale Lean output into usable libraries: porting openai/math's four exponentials closure (4,806 modules) to Mathlib v4.36 and deriving Diaz's modulus conjecture, with the note as markdown, TeX and PDF.
- [focuswriter-macos](https://github.com/carlok/focuswriter-macos) — unofficial, universal (Apple Silicon + Intel) macOS DMGs of FocusWriter, built from unmodified upstream release tags by a packaging-only repository: ad-hoc signed, checksummed, with a build-provenance attestation and a weekly upstream-tag watch.
- [WIP articles and book PDFs](/book/pdfs/) — generated PDFs for the current book and standalone articles.
