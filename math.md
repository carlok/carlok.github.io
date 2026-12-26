---
title: Mathematics
section: math
permalink: /math/
---

<div class="window">
  <div class="titlebar">
    <div class="dot r"></div><div class="dot y"></div><div class="dot g"></div>
    <span class="filename">carlok — zsh — 88×30</span>
  </div>
  <div class="pane hero-split">
    <img class="avatar" src="https://github.com/carlok.png?size=460" alt="Carlo Perassi">
    <div class="hero-body">
      <p class="prompt">$ <b>cat math/STATUS.md</b></p>
      <h1 class="hero-title">Mathematics<span class="cursor"></span></h1>
      <p class="tagline">
        What is proved, what is still open, and where the evidence lives. The
        <a href="/blog/">blog</a> records the work as it happens and
        <a href="/projects/">projects</a> lists the repositories; this page is the
        standing state of each line, with its limits stated.
      </p>
      {% include social.html %}
    </div>
  </div>
</div>

<div class="tabbar">
  <a class="tab" href="/">home.sh</a>
  <a class="tab" href="/projects/">projects.sh</a>
  <a class="tab" href="/blog/">blog.sh</a>
  <a class="tab" href="/writing/">writing.sh</a>
  <a class="tab active" href="/math/">math.sh</a>
  <a class="tab" href="/cv/">cv.sh</a>
</div>

## Externally registered

Seven results carry a record issued by someone other than me. Six are in Palomar,
where an independent party re-checked the Lean proofs. The seventh is a Zenodo
archive, which stores the work and checks nothing. No record says the result is new.

- [sharp-symmetry-bounds-lean](https://github.com/carlok/sharp-symmetry-bounds-lean) — sharp symmetry bounds for real plane algebraic curves, registered as [PALOMAR-2026-09-18-000007](https://palomar-registry.org/entry?id=PALOMAR-2026-09-18-000007&version=1). The registry rebuilt the project in a sandbox, replayed the proof terms with an independent kernel and ran the Comparator. **Limit:** the public extraction covers Theorem 1 only.
- [magma-1518-obstruction-lean](https://github.com/carlok/magma-1518-obstruction-lean) — one-generated (1518 + 3862)-magmas are trivial or the Z/3 shift, registered as [PALOMAR-2026-09-30-000005](https://palomar-registry.org/entry?id=PALOMAR-2026-09-30-000005&version=1). The registry rebuilt the project in a sandbox, replayed the proof terms with two independent kernels and ran the Comparator. The conjecture is Terence Tao's (Lean Zulip, 2024-11-29); what this adds is a proof, not a weaker hypothesis. **On priority:** the searchable venues were checked and nothing was found, which is not the same as a proof that nothing exists. **Limit:** the record covers Theorem A only; the cohomology obstruction and the explicit family of countermodels stay in the repository, outside it.
- [six-exponentials-lean](https://github.com/carlok/six-exponentials-lean) — the six exponentials theorem of Lang and Ramachandra, registered as [PALOMAR-2026-11-22-000020](https://palomar-registry.org/entry?id=PALOMAR-2026-11-22-000020&version=1). An entry by Skyler Niedzielski on colossally abundant numbers, [PALOMAR-2026-12-07-000056](https://palomar-registry.org/entry?id=PALOMAR-2026-12-07-000056&version=1), builds on this proof. **Limit:** a classical theorem, formalized.
- [four-exponentials-trdeg-one-lean](https://github.com/carlok/four-exponentials-trdeg-one-lean) — the four exponentials theorem in transcendence degree one (Waldschmidt 1973, Brownawell 1974), registered as [PALOMAR-2026-11-28-000054](https://palomar-registry.org/entry?id=PALOMAR-2026-11-28-000054&version=1). **Limit:** a classical theorem, formalized, and only under the hypothesis on the transcendence degree.
- [baker-linear-forms-lean](https://github.com/carlok/baker-linear-forms-lean) — Baker's theorem on linear forms in logarithms, with a constant term, registered as [PALOMAR-2026-12-04-000041](https://palomar-registry.org/entry?id=PALOMAR-2026-12-04-000041&version=1). **Limit:** the qualitative theorem only; no lower bound is stated.
- [moebius-symmetry-curves-lean](https://github.com/carlok/moebius-symmetry-curves-lean) — a finite group of Möbius and anti-Möbius maps that preserves an irreducible real curve of bidegree (n,n) on the ellipsoid has order at most 4n when its holomorphic part is cyclic or dihedral, and 4n is attained for every n ≥ 2. Registered as [PALOMAR-2026-12-16-000041](https://palomar-registry.org/entry?id=PALOMAR-2026-12-16-000041&version=1). **Limit:** the record covers this bound only; the list of all the symmetry groups is proved by hand, with computer-checked steps, and has not been refereed.
- [moebius-transcendental-lean](https://github.com/carlok/moebius-transcendental-lean) — the conjugation degree on the transcendental locus, archived on Zenodo under concept DOI [10.5281/zenodo.22146649](https://doi.org/10.5281/zenodo.22146649). A companion to the Diaz work: it settles which values that degree takes, every positive integer and infinity.

## Proved, with the limit named

- [diaz-modulus-lean](https://github.com/carlok/diaz-modulus-lean) — the large formalization. Since 24 September 2026 Gelfond–Schneider is a tree of eleven modules totalling 1,531 lines, restructuring the single 5,388-line formalization of M. Karatarakis and F. Wiedijk (arXiv:2603.24823, Apache-2.0). Nothing is declared as an axiom any more: the chains rest on Lean's own axioms. Diaz's conjecture, that a non-zero logarithm of an algebraic number never has algebraic modulus, follows in it from Schanuel's conjecture. In December 2026 OpenAI published a [Lean proof of Schanuel's conjecture](https://github.com/openai/math/tree/main/preprints/Schanuels-conjecture-December-11-2026), and with it Diaz's conjecture is a theorem in Lean too ([build record](https://github.com/carlok/openai-schanuel-build-check), [second route, through strong four exponentials](https://github.com/carlok/openai-math-v436-four-exp)). **Limit:** the depth is OpenAI's, and I know of no published review of their proof by mathematicians.
- [quantum-walk-unconditional](https://github.com/carlok/quantum-walk-unconditional) — for n ≥ 5 the continuous-time quantum walk on the cycle C_n never reaches the uniform distribution, as Ahmadi, Belk, Tamon and Wendler conjectured. [Zhaoting Ye](https://github.com/LingyeNBird/cycle-quantum-walk-uniform-mixing) first, then independently Rohan Balani ([arXiv:2612.33602](https://arxiv.org/abs/2612.33602)), proved it in Lean from Schanuel's conjecture. This repository compiles both with OpenAI's proof of that conjecture, so no hypothesis is left. **Limit:** the mathematics is Ye's, Balani's and OpenAI's, and it rests on OpenAI's proof exactly as Diaz's conjecture does above.
- [circulant-mixing-lean](https://github.com/carlok/circulant-mixing-lean) — a circulant graph has instantaneous uniform mixing exactly when it is complete on at most four vertices or the 4-cycle: a Lean proof of the theorem of Xiwang Cao and Gaojun Luo ([arXiv:2612.38598](https://arxiv.org/abs/2612.38598)), first from Schanuel's conjecture, then joined to OpenAI's proof of it. **Limit:** the theorem is theirs, the version without the hypothesis rests on OpenAI's proof, and nobody has reviewed the Lean code line by line.
- [roy-rank-bound-lean](https://github.com/carlok/roy-rank-bound-lean) — Roy's lower bound for the rank of matrices of linear forms in logarithms (1992), with his strong six exponentials theorem and Waldschmidt's five exponentials theorem (1988). **Limit:** classical theorems, formalized in the complex case only, not the p-adic one.
- [erdos-straus-offset-lean](https://github.com/carlok/erdos-straus-offset-lean) — a Lean-verified fixed-divisor offset construction for 4/n = 1/x + 1/y + 1/z. **Limit:** the Erdős–Straus conjecture remains open; this is the construction, not a proof.

## Open, and stated as open

- Whether the escaping set of a sum of exponentials has measure zero when the sum tends to 0 in some sector (Question 9.17 in the survey of Bergweiler and Rempe, [arXiv:2507.11370](https://arxiv.org/abs/2507.11370)). [escaping-set-measure](https://github.com/carlok/escaping-set-measure) proves it for the fast escaping set, and for the whole set in some families. The general case is open, already for two terms.
- Whether [quadratula](https://github.com/carlok/quadratula) should be certified in Lean. Today it is computational: exhaustive enumeration to order 6, exact results to order 9, and a provably optimal 17-quasigroup cover, with independent checks against the enumerator, OEIS A076017 and Mace4. **Nothing in it is certified in Lean**, and the OEIS matches are leads, not proofs.

## Machine-generated mathematics

- [LeanFrontier](https://carlok.github.io/LeanFrontier/) — an open Lean 4 library of machine-generated, kernel-verified mathematics on Mathlib. Contributions are accepted on their mechanically checked properties: no `sorry`, no custom axioms, no dependency on axioms outside the explicit allowlist.
- [escaping-set-measure](https://github.com/carlok/escaping-set-measure) — the escaping set of a Zorich map, the analogue of the exponential in higher dimensions, has measure zero. This answers Question 10.4 in the survey of Bergweiler and Rempe ([arXiv:2507.11370](https://arxiv.org/abs/2507.11370)). **Limit:** Claude wrote the paper and the Lean proofs of its main theorems, and no human expert has checked the paper. No earlier answer was found in the sources read, which does not prove there is none.
- [exponential-escape-speed](https://github.com/carlok/exponential-escape-speed) — how fast the singular value of λe^z must escape for a typical orbit to stop being recurrent. It includes a map that is ergodic and not recurrent, which answers Question 2 of Cui, Huang and Wang ([arXiv:2609.03610](https://arxiv.org/abs/2609.03610)). **Limit:** the same as above, and MathSciNet and zbMATH were not searched for earlier answers.
- [prove2me-logs](https://github.com/carlok/prove2me-logs) — the working log: per-mission entries with theorem uuids, Lean environments, and what remains open below each one. Not a proof archive, and it carries correction notes on entries a later literature reading overturned.
- [lean-corpus-density](https://github.com/carlok/lean-corpus-density) — dependency density in human and machine-generated Lean corpora, reproducible from file headers.

## Tools that came out of the above

- [unused-assumptions](https://github.com/carlok/unused-assumptions) and [unstated-conclusions](https://github.com/carlok/unstated-conclusions) — Mathlib theorems that assume more than their proof needs, and the dual: those whose proofs establish more than they state. Each one re-verified by the compiler at a pinned revision.
- [parsimagma](https://github.com/carlok/parsimagma) — magma signature and coverage over the Equational Theories Project law set.
- [dratify](https://github.com/carlok/dratify) and [cdclkit](https://github.com/carlok/cdclkit) — a DRAT/DRUP proof checker, and a CDCL SAT solver where every answer ships a certificate: models re-checked, UNSAT backed by a proof an independent checker replays.
- [euclean](https://github.com/carlok/euclean) — can a machine recover mathematical structure from an anonymized formal theory and a proof checker alone?

<p class="cmd">cat DISCLAIMER.txt</p>

This page lists only work that is public and checkable today. Work in progress
is not listed here until it is published, and a record of verification is a
statement that the proofs check, not that the result is new.
