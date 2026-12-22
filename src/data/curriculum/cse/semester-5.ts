import { Subject } from '@/data/schema';

export const cseSemester5: Subject[] = [
  {
    id: 'csl307',
    code: 'CSL307',
    name: 'Theory of Computation',
    type: 'DC',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'cse',
    semesterNumber: 5,
    topics: [
      {
        id: 'csl307-finite-automata',
        title: 'Finite Automata',
        order: 1,
        estimatedTime: 50,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Deterministic Finite Automata (Example 1)',
            embedUrl: 'https://www.youtube.com/embed/40i4PKpM0cI?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=40i4PKpM0cI',
            duration: '9:48',
            instructor: 'Neso Academy',
          },
          {
            platform: 'YouTube',
            title: 'Lec-15: Minimization of DFA in Hindi with example | TOC',
            embedUrl: 'https://www.youtube.com/embed/A7eKj_GXam0?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=A7eKj_GXam0',
            duration: '17:36',
            instructor: 'Gate Smashers',
          },
        ],
        quickFormulas: `**Finite Automata Essentials:**
- **DFA Tuple**: $M = (Q, \\Sigma, \\delta, q_0, F)$ where $\\delta : Q \\times \\Sigma \\to Q$ (total deterministic function).
- **NFA Tuple**: $\\delta : Q \\times (\\Sigma \\cup \\{\\varepsilon\\}) \\to \\mathcal{P}(Q)$.
- **Subset Construction**: An $n$-state NFA converts to a DFA with at most $2^n$ states.
- **DFA Minimization (Myhill-Nerode / Hopcroft)**: Unique minimal DFA (up to isomorphism) has states equal to the index (number of equivalence classes) of $\\equiv_L$: $x \\equiv_L y \\iff \\forall z \\in \\Sigma^*:\\; (xz \\in L \\iff yz \\in L)$.
- **Mealy vs Moore**: Mealy output depends on $(q, a)$ ($\\lambda : Q \\times \\Sigma \\to \\Delta$); Moore output depends only on $q$ ($\\lambda : Q \\to \\Delta$). An $n$-state Mealy $\\to \\le n|\\Delta|$ Moore states.`,
        lectureNotes: `### Finite Automata: DFA, NFA, Minimization & Transducers

**Finite Automata** are the simplest abstract model of computation, possessing finite memory (states) and reading an input string $w \\in \\Sigma^*$ once from left to right. Despite having $O(1)$ memory, they exactly capture lexical tokens in compilers, hardware controllers, and protocol state machines.

#### 1. DFA vs. NFA & Equivalence
A **Deterministic Finite Automaton (DFA)** is a 5-tuple $M = (Q, \\Sigma, \\delta, q_0, F)$ where each state-symbol pair has *exactly one* next state: $\\delta : Q \\times \\Sigma \\to Q$. A string $w$ is accepted iff $\\hat{\\delta}(q_0, w) \\in F$.

A **Nondeterministic Finite Automaton (NFA)** allows zero, one, or multiple outgoing transitions per symbol plus $\\varepsilon$-transitions without consuming input: $\\delta : Q \\times (\\Sigma \\cup \\{\\varepsilon\\}) \\to \\mathcal{P}(Q)$. Although NFAs are exponentially more succinct in description, **Rabin-Scott Subset Construction** proves DFA and NFA recognize the exact same class of languages (**Regular Languages**), with worst-case blowup $2^n$ states.

#### 2. DFA Minimization & Myhill-Nerode Theorem
Two states $p, q$ are *distinguishable* if some suffix $z \\in \\Sigma^*$ drives one to $F$ and the other outside $F$. Hopcroft's table-filling / partition-refinement algorithm merges indistinguishable states to produce the **unique minimal DFA**. By the **Myhill-Nerode Theorem**, a language $L$ is regular iff the indistinguishability relation $\\equiv_L$ has finitely many equivalence classes, and this count equals the exact minimum number of DFA states!

#### 3. Finite-State Transducers (Mealy & Moore)
- **Moore Machine**: Output is associated with the *state* (output length $|w| + 1$).
- **Mealy Machine**: Output is associated with the *transition* (output length $|w|$).

\`\`\`python
def run_dfa(transitions, start, accept, s):
    state = start
    for ch in s:
        state = transitions[(state, ch)]
    return state in accept

# Minimal DFA accepting binary strings divisible by 3
dfa_div3 = {
    (0, '0'): 0, (0, '1'): 1,
    (1, '0'): 2, (1, '1'): 0,
    (2, '0'): 1, (2, '1'): 2,
}
assert run_dfa(dfa_div3, 0, {0}, '110') is True  # 6 % 3 == 0
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Design a minimal **DFA** over $\\Sigma = \\{0, 1\\}$ that accepts all strings containing the substring `101`.',
            difficulty: 'Easy',
            hint: 'Track the longest suffix of the input read so far that is a prefix of `101`: `""`, `"1"`, `"10"`, and accepting `"101"`.',
            solution: '4 states: $q_0$ (start), $q_1$ (ends in `1`), $q_2$ (ends in `10`), $q_3$ (accepting trap once `101` seen).\nTransitions: $q_0 \\xrightarrow{0} q_0, q_0 \\xrightarrow{1} q_1$; $q_1 \\xrightarrow{0} q_2, q_1 \\xrightarrow{1} q_1$; $q_2 \\xrightarrow{0} q_0, q_2 \\xrightarrow{1} q_3$; $q_3 \\xrightarrow{0,1} q_3$.',
          },
          {
            id: 2,
            text: 'Give the formal 5-tuple differences between a **DFA** and an **NFA** (without $\\varepsilon$-transitions).',
            difficulty: 'Easy',
            hint: 'Compare the codomain of the transition function $\\delta$.',
            solution: 'Both have $(Q, \\Sigma, \\delta, q_0, F)$, but in a DFA $\\delta : Q \\times \\Sigma \\to Q$ (returns a single state), whereas in an NFA $\\delta : Q \\times \\Sigma \\to \\mathcal{P}(Q)$ (returns a subset of states, possibly $\\emptyset$).',
          },
          {
            id: 3,
            text: 'How many states does the minimal DFA over $\\Sigma = \\{a, b\\}$ accepting strings whose **length is divisible by 5** have?',
            difficulty: 'Easy',
            hint: 'Count $|w| \\bmod 5$.',
            solution: '**5 states** ($q_0, q_1, q_2, q_3, q_4$ corresponding to remainder $0, 1, 2, 3, 4 \\pmod 5$), with $q_0$ as start and sole accepting state.',
          },
          {
            id: 4,
            text: 'Distinguish between a **Moore Machine** and a **Mealy Machine**.',
            difficulty: 'Easy',
            hint: 'Where is output produced, and what is the output string length for an input of length $n$?',
            solution: 'A **Moore** machine attaches output to *states* (producing $n+1$ symbols for an input of length $n$, including initial state output). A **Mealy** machine attaches output to *transitions* (producing $n$ symbols, reacting one step faster).',
          },
          {
            id: 5,
            text: 'In DFA **complement** construction for $L(M)$, why must $M$ be a complete DFA rather than an NFA before flipping accepting and non-accepting states?',
            difficulty: 'Easy',
            hint: 'Think about how an NFA accepts if *at least one* computation path ends in $F$.',
            solution: 'For a complete DFA, every string has *exactly one* computation path, so swapping $F \\leftrightarrow Q \\setminus F$ cleanly accepts $L(M)^c$. For an NFA, a string $w \\in L(M)$ could have both an accepting path and a rejecting path; flipping $F$ would still accept $w$ on the formerly rejecting path!',
          },
          {
            id: 6,
            text: 'Convert the NFA over $\\{0, 1\\}$ that accepts strings whose **second-to-last symbol is `1`** into an equivalent **DFA** via Subset Construction.',
            difficulty: 'Medium',
            hint: '3-state NFA: $q_0 \\xrightarrow{0,1} q_0$, $q_0 \\xrightarrow{1} q_1$, $q_1 \\xrightarrow{0,1} q_2$ (accept). Track reachable subsets from $\\{q_0\\}$.',
            solution: 'Reachable subsets of $\\{q_0, q_1, q_2\\}$:\n- $A = \\{q_0\\}$: on `0` $\\to A$, on `1` $\\to B = \\{q_0, q_1\\}$.\n- $B = \\{q_0, q_1\\}$: on `0` $\\to C = \\{q_0, q_2\\}^*$, on `1` $\\to D = \\{q_0, q_1, q_2\\}^*$.\n- $C = \\{q_0, q_2\\}^*$: on `0` $\\to A$, on `1` $\\to B$.\n- $D = \\{q_0, q_1, q_2\\}^*$: on `0` $\\to C$, on `1` $\\to D$.\nAccepting DFA states: $C, D$ (4 states total, tracking the last 2 bits!).',
          },
          {
            id: 7,
            text: 'Minimize the DFA with states $\\{A, B, C, D, E\\}$, start $A$, final $\\{E\\}$, transitions: $A\\xrightarrow{0}B, A\\xrightarrow{1}C$; $B\\xrightarrow{0}B, B\\xrightarrow{1}D$; $C\\xrightarrow{0}B, C\\xrightarrow{1}C$; $D\\xrightarrow{0}B, D\\xrightarrow{1}E$; $E\\xrightarrow{0}B, E\\xrightarrow{1}C$? Wait: check $E$: let $A,B,C,D,E$ have $D\\xrightarrow{1}E$ and $E\\xrightarrow{0}B, E\\xrightarrow{1}C$ — apply partition refinement!',
            difficulty: 'Medium',
            hint: 'Start with $P_0 = \\{\\{A,B,C,D\\}, \\{E\\}\\}$ and split states whose transitions go to different blocks.',
            solution: '- $P_0$: $\\{A,B,C,D\\}, \\{E\\}$.\n- On `1`: $D \\xrightarrow{1} E$ while $A, B, C$ stay in $\\{A,B,C,D\\}$, so $D$ separates: $P_1 = \\{\\{A,B,C\\}, \\{D\\}, \\{E\\}\\}$.\n- On `1`: $B \\xrightarrow{1} D$ while $A, C \\xrightarrow{1} C$, so $B$ separates: $P_2 = \\{\\{A,C\\}, \\{B\\}, \\{D\\}, \\{E\\}\\}$.\n- Check $\\{A, C\\}$: $A \\xrightarrow{0} B, C \\xrightarrow{0} B$ and $A \\xrightarrow{1} C, C \\xrightarrow{1} C$ — indistinguishable! Minimal DFA has **4 states**: $[AC], [B], [D], [E]$.',
          },
          {
            id: 8,
            text: 'Design a minimal DFA over $\\{0, 1\\}$ that accepts binary numbers divisible by **5** (leading zeros allowed, empty string rejected or accepted—state clearly, say $\\varepsilon$ rejected or value $0$ accepted).',
            difficulty: 'Medium',
            hint: 'Reading bit $b$ updates remainder $r \\leftarrow (2r + b) \\bmod 5$.',
            solution: 'States $r \\in \\{0, 1, 2, 3, 4\\}$ representing value $\\bmod 5$, start $q_0$ (or separate start $q_s$ if $\\varepsilon$ is rejected; if $\\varepsilon$ has value $0$, $F=\\{q_0\\}$):\n- $q_0 \\xrightarrow{0} q_0, \\xrightarrow{1} q_1$\n- $q_1 \\xrightarrow{0} q_2, \\xrightarrow{1} q_3$\n- $q_2 \\xrightarrow{0} q_4, \\xrightarrow{1} q_0$\n- $q_3 \\xrightarrow{0} q_1, \\xrightarrow{1} q_2$\n- $q_4 \\xrightarrow{0} q_3, \\xrightarrow{1} q_4$.',
          },
          {
            id: 9,
            text: 'Use the **Product Construction** to build a DFA for $L_1 \\cap L_2$ where $L_1 = \\{w \\in \\{a,b\\}^* \\mid |w|_a \\text{ is even}\\}$ and $L_2 = \\{w \\mid w \\text{ ends in } b\\}$.',
            difficulty: 'Medium',
            hint: 'Form states $(p, q) \\in Q_1 \\times Q_2$, start $(p_0, q_0)$, final $F_1 \\times F_2$.',
            solution: 'Let $Q_1 = \\{E, O\\}$ ($F_1=\\{E\\}$) and $Q_2 = \\{N, B\\}$ ($F_2=\\{B\\}$, meaning ends in `b`). Product DFA has $2 \\times 2 = 4$ states $\\{(E,N), (E,B), (O,N), (O,B)\\}$, start $(E,N)$, final $\\{(E,B)\\}$. On `a`, flip $E \\leftrightarrow O$ and go to $N$; on `b`, keep $E/O$ and go to $B$.',
          },
          {
            id: 10,
            text: 'Compute the **$\\varepsilon$-closure** of every state and remove $\\varepsilon$-transitions from the $\\varepsilon$-NFA: $q_0 \\xrightarrow{\\varepsilon} q_1$, $q_0 \\xrightarrow{a} q_0$, $q_1 \\xrightarrow{b} q_2$, $q_2 \\xrightarrow{\\varepsilon} q_0$ (accept $q_2$).',
            difficulty: 'Medium',
            hint: '$\\varepsilon\\text{-closure}(q_2) = \\{q_2, q_0, q_1\\}$!',
            solution: '- $\\text{ECLOSE}(q_0) = \\{q_0, q_1\\}$, $\\text{ECLOSE}(q_1) = \\{q_1\\}$, $\\text{ECLOSE}(q_2) = \\{q_2, q_0, q_1\\}$.\n- Since $q_2 \\in \\text{ECLOSE}(q_2)$, only $q_2$ is accepting (start $q_0$ cannot reach $q_2$ via $\\varepsilon$).\n- New $\\delta\'(q, x) = \\text{ECLOSE}(\\bigcup_{p \\in \\text{ECLOSE}(q)} \\delta(p, x))$:\n  - $\\delta\'(q_0, a) = \\{q_0, q_1\\},\\; \\delta\'(q_0, b) = \\{q_2, q_0, q_1\\}$.\n  - $\\delta\'(q_1, a) = \\emptyset,\\; \\delta\'(q_1, b) = \\{q_2, q_0, q_1\\}$.\n  - $\\delta\'(q_2, a) = \\{q_0, q_1\\},\\; \\delta\'(q_2, b) = \\{q_2, q_0, q_1\\}$.',
          },
          {
            id: 11,
            text: 'Using the **Myhill-Nerode Theorem**, find the exact minimum number of states in a DFA accepting $L = \\{w \\in \\{0, 1\\}^* \\mid w \\text{ has `1` as the } k\\text{-th symbol from the right}\\}$.',
            difficulty: 'Exam-Level',
            hint: 'Show that all $2^k$ binary strings of length $k$ are pairwise distinguishable!',
            solution: 'Consider any two distinct strings $x, y \\in \\{0, 1\\}^k$ of length $k$. Since $x \\neq y$, they differ at some position $i \\in \\{1, \\dots, k\\}$ from the left (say $x_i = 1, y_i = 0$). Append $z = 0^{i-1}$: then in $xz$, the `1` at position $i$ sits $(k - i) + (i - 1) + 1 = k$ positions from the right, so $xz \\in L$, whereas in $yz$ that position is `0`, so $yz \\notin L$. Hence all $2^k$ strings of length $k$ lie in distinct equivalence classes of $\\equiv_L$, proving **any DFA requires at least $2^k$ states** (matching the $k+1$-state NFA + subset construction!).',
          },
          {
            id: 12,
            text: 'Use the **Myhill-Nerode Theorem** to prove $L = \\{a^n b^n \\mid n \\ge 0\\}$ is **NOT regular**.',
            difficulty: 'Exam-Level',
            hint: 'Show $\\{a^i \\mid i \\ge 0\\}$ gives infinitely many pairwise distinguishable prefixes.',
            solution: 'Consider the infinite set of prefixes $S = \\{a^i \\mid i \\ge 0\\}$. For any two distinct integers $i \\neq j$, choose distinguishing suffix $z = b^i$. Then $a^i b^i \\in L$ whereas $a^j b^i \\notin L$. Thus $a^i \\not\\equiv_L a^j$ for all $i \\neq j$, giving **infinitely many** equivalence classes. By the Myhill-Nerode Theorem, $L$ cannot be recognized by any finite-state DFA and is therefore non-regular.',
          },
          {
            id: 13,
            text: 'Construct a **Mealy Machine** that outputs the **2\'s complement** of a binary number fed **LSB first** (least significant bit first), and convert it to an equivalent **Moore Machine**.',
            difficulty: 'Exam-Level',
            hint: 'Keep copying `0`s until the first `1` (copy it too), then invert every subsequent bit!',
            solution: '**Mealy Machine** (2 states): $q_0$ (no `1` seen yet): `0/0` $\\to q_0$, `1/1` $\\to q_1$; $q_1$ (invert bits): `0/1` $\\to q_1$, `1/0` $\\to q_1$.\n**Moore Conversion**: Split $q_1$ into $q_{1a}$ (output `1`, entered on `1/1` or `0/1`) and $q_{1b}$ (output `0`, entered on `1/0`), and $q_0$ stays output `0` (3 states total).',
          },
          {
            id: 14,
            text: 'Prove that if an NFA $N$ with $k$ states accepts *some* string, then it must accept at least one string of length **strictly less than $k$** (whereas testing $L(N) = \\Sigma^*$ can require exponential witnesses).',
            difficulty: 'Exam-Level',
            hint: 'Take a shortest accepted string $w$ and apply the pigeonhole principle on the sequence of visited NFA states along an accepting run.',
            solution: 'Let $w$ be a *shortest* string accepted by $N$, and fix an accepting computation path $q_0, q_1, \\dots, q_m$ (ignoring $\\varepsilon$-loops) of length $m = |w|$. If $m \\ge k$, the path visits $m + 1 > k$ states, so by the Pigeonhole Principle some state repeats: $q_i = q_j$ for $0 \\le i < j \\le m$. Cutting out the cycle between $i$ and $j$ yields a strictly shorter accepting run for a substring $w\'$ ($|w\'| < |w|$), contradicting minimality of $w$. Hence $|w| \\le k - 1$.',
          },
          {
            id: 15,
            text: 'Show how to convert an $n$-state **Moore Machine** into an equivalent **Mealy Machine** (how many states?) and vice versa, explaining why Moore machines can be larger.',
            difficulty: 'Exam-Level',
            hint: 'Moore $\\to$ Mealy moves each state\'s output onto all its *incoming* transitions; Mealy $\\to$ Moore splits each state by distinct incoming outputs.',
            solution: '- **Moore $\\to$ Mealy** ($n$ states): Keep the exact same state set $Q$ and set $\\lambda_{\\text{Mealy}}(q, a) = \\lambda_{\\text{Moore}}(\\delta(q, a))$ (ignoring initial empty-string output $\\lambda_{\\text{Moore}}(q_0)$). Zero state increase.\n- **Mealy $\\to$ Moore** (up to $n|\\Delta|$ states): Each state $q$ having $k \\le |\\Delta|$ distinct outputs on incoming edges must be split into $k$ copies $(q, d_1), \\dots, (q, d_k)$ since a Moore state can emit only one fixed output.',
          },
        ],
      },
      {
        id: 'csl307-regular-languages',
        title: 'Regular Languages',
        order: 2,
        estimatedTime: 50,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Pumping Lemma (For Regular Languages)',
            embedUrl: 'https://www.youtube.com/embed/dikEDuepOtI?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=dikEDuepOtI',
            duration: '8:08',
            instructor: 'Neso Academy',
          },
          {
            platform: 'YouTube',
            title: 'Lec-30: Regular Expressions for Finite Languages Example 1 | TOC',
            embedUrl: 'https://www.youtube.com/embed/QddGS_Revb4?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=QddGS_Revb4',
            duration: '8:29',
            instructor: 'Gate Smashers',
          },
        ],
        quickFormulas: `**Regular Expressions, Kleene's & Pumping Lemma:**
- **Kleene's Theorem**: DFA $\\equiv$ NFA $\\equiv$ $\\varepsilon$-NFA $\\equiv$ Regular Expression (RegEx) $\\equiv$ Regular Grammar.
- **Arden's Theorem**: If $P$ does not contain $\\varepsilon$, $R = Q + RP$ has unique solution $R = Q P^*$.
- **Closure Properties (ALL Closed)**: Union, Intersection, Complement, Concatenation, Kleene Star, Reversal, Difference, Homomorphism, Inverse Homomorphism.
- **Pumping Lemma**: If $L$ is regular, $\\exists p \\ge 1$ such that $\\forall w \\in L$ with $|w| \\ge p$, $\\exists x,y,z$ ($w=xyz$) with:
  1. $|xy| \\le p$
  2. $|y| \\ge 1$
  3. $\\forall i \\ge 0:\\; xy^i z \\in L$.
- **Decidable Problems for Regular Languages**: Membership ($O(|w|)$), Emptiness, Finiteness, Equivalence ($L_1 = L_2$), Subset ($L_1 \\subseteq L_2$).`,
        lectureNotes: `### Regular Expressions, Closure Properties & Pumping Lemma

**Regular Languages** form Level 3 (most restricted) of the **Chomsky Hierarchy**. By **Kleene's Theorem**, a language is regular if and only if it is described by a **Regular Expression (RegEx)** built from $\\emptyset, \\varepsilon, a \\in \\Sigma$ using union ($+$), concatenation ($\\cdot$), and Kleene star ($^*$).

#### 1. Converting Between Automata and Regular Expressions
- **RegEx $\\to \\varepsilon$-NFA (Thompson's Construction)**: Inductively combines small $\\varepsilon$-NFA gadgets for union, concatenation, and star in $O(|R|)$ states.
- **DFA $\\to$ RegEx**: Use **State Elimination** (rip out states one by one, updating edge labels $R_{ij} \\leftarrow R_{ij} + R_{ik} R_{kk}^* R_{kj}$) or **Arden's Theorem** ($R = Q + RP \\implies R = Q P^*$ when $\\varepsilon \\notin P$).

#### 2. Closure & Decision Properties
Regular languages are remarkably robust—closed under **every** Boolean operation (union, intersection, complement), concatenation, Kleene star, reversal, and homomorphisms. Furthermore, *all* standard questions about DFAs are **decidable**:
- **Emptiness**: Is start state able to reach any final state? (BFS/DFS)
- **Finiteness**: Does the trimmed DFA contain a cycle?
- **Equivalence ($L(M_1) = L(M_2)$)**: Check emptiness of symmetric difference $(L_1 \\cap \\overline{L_2}) \\cup (\\overline{L_1} \\cap L_2)$.

#### 3. Proving Non-Regularity (Pumping Lemma & Myhill-Nerode)
The **Pumping Lemma** is a *necessary* condition for regularity (adversarial game: adversary picks $p$, we pick $w \\in L$ with $|w| \\ge p$, adversary splits $w = xyz$ with $|xy| \\le p, |y| \\ge 1$, we pick $i$ such that $xy^i z \\notin L$). Caution: failing to refute via Pumping Lemma does *not* prove a language is regular! By contrast, the **Myhill-Nerode Theorem** gives an exact *necessary and sufficient* characterization: $L$ is regular iff the indistinguishability equivalence relation $\\equiv_L$ ($x \\equiv_L y \\iff \\forall z,\\; xz \\in L \\Leftrightarrow yz \\in L$) partitions $\\Sigma^*$ into finitely many equivalence classes, equal to the number of states in the **unique minimal DFA** for $L$.

\`\`\`python
import re
# Note: Standard CS RegEx has NO backreferences; Python/PCRE backreferences exceed regular power!
pattern = re.compile(r'^(0|1(01*0)*1)*$')  # Regex for binary multiples of 3!
assert bool(pattern.match('110')) is True
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Write a regular expression over $\\Sigma = \\{a, b\\}$ for: (a) strings with **even number of $a$\'s**, and (b) strings **not containing `aa`**.',
            difficulty: 'Easy',
            hint: 'For (b), every `a` must be followed by `b` (except possibly at the very end).',
            solution: '(a) $(b^* a b^* a b^*)^*$ (or $b^* (a b^* a b^*)^*$).\n(b) $b^* (a b^+)^* (a + \\varepsilon)$ (equivalently $(b + ab)^*(a + \\varepsilon)$).',
          },
          {
            id: 2,
            text: 'Simplify the regular expression $(a + b)^* (a + \\varepsilon) b^*$? Wait: simplify $(a^* b^*)^*$ and $(a + \\varepsilon)^*$.',
            difficulty: 'Easy',
            hint: 'Can $(a^* b^*)^*$ generate any arbitrary sequence of $a$\'s and $b$\'s?',
            solution: '- $(a^* b^*)^* = (a + b)^*$ (pick $a\\varepsilon$ or $\\varepsilon b$ in each repetition).\n- $(a + \\varepsilon)^* = a^*$.',
          },
          {
            id: 3,
            text: 'State **Arden\'s Theorem** and its crucial side condition.',
            difficulty: 'Easy',
            hint: 'What happens if $\\varepsilon \\in P$ in $R = Q + RP$?',
            solution: 'Let $P, Q$ be regular expressions over $\\Sigma$. If **$P$ does not contain $\\varepsilon$**, then the equation $R = Q + RP$ has the **unique** solution $R = Q P^*$. (If $\\varepsilon \\in P$, any superset of $QP^*$ also satisfies the equation, breaking uniqueness.)',
          },
          {
            id: 4,
            text: 'List five operations under which **regular languages are closed**.',
            difficulty: 'Easy',
            hint: 'Boolean + string operations.',
            solution: 'Union, Intersection, Complement, Concatenation, Kleene Star (plus Reversal, Set Difference, Homomorphism, Inverse Homomorphism).',
          },
          {
            id: 5,
            text: 'Give two classic examples of **non-regular languages** over $\\{a, b\\}$.',
            difficulty: 'Easy',
            hint: 'Finite memory cannot count unboundedly or match arbitrary pairs.',
            solution: '1. $L_1 = \\{a^n b^n \\mid n \\ge 0\\}$.\n2. $L_2 = \\{w w^R \\mid w \\in \\{a, b\\}^*\\}$ (even palindromes) or $\\{a^{n^2} \\mid n \\ge 1\\}$ or $\\{a^p \\mid p \\text{ is prime}\\}$.',
          },
          {
            id: 6,
            text: 'Use **Arden\'s Theorem** to find the regular expression accepted by the DFA: $q_1$ (start, final) $\\xrightarrow{a} q_1$, $q_1 \\xrightarrow{b} q_2$; $q_2 \\xrightarrow{a,b} q_2$ (dead state? wait: let $q_2 \\xrightarrow{a} q_1, q_2 \\xrightarrow{b} q_2$).',
            difficulty: 'Medium',
            hint: 'Write equations $q_1 = \\varepsilon + q_1 a + q_2 a$ and $q_2 = q_1 b + q_2 b$.',
            solution: 'Equations:\n$q_2 = q_1 b + q_2 b \\xrightarrow{\\text{Arden}} q_2 = q_1 b b^*$.\nSubstitute into $q_1$: $q_1 = \\varepsilon + q_1 a + q_1 b b^* a = \\varepsilon + q_1(a + b b^* a)$.\nApply Arden ($\\varepsilon \\notin a + b b^* a$): $q_1 = (a + b b^* a)^*$.',
          },
          {
            id: 7,
            text: 'Use the **Pumping Lemma** to prove that $L = \\{a^n b^{2n} \\mid n \\ge 0\\}$ is **not regular**.',
            difficulty: 'Medium',
            hint: 'Choose $w = a^p b^{2p}$. Since $|xy| \\le p$, what symbols can $y$ contain?',
            solution: 'Assume $L$ is regular with pumping length $p$. Pick $w = a^p b^{2p} \\in L$ ($|w|=3p \\ge p$). For any split $w = xyz$ with $|xy| \\le p$ and $|y| \\ge 1$, $y$ lies entirely inside the leading $a^p$ block, so $y = a^k$ ($k \\ge 1$). Pumping $i = 2$ gives $xy^2 z = a^{p+k} b^{2p} \\notin L$ since $2(p+k) \\neq 2p$. Contradiction! Thus $L$ is not regular.',
          },
          {
            id: 8,
            text: 'Prove that $L = \\{a^{n^2} \\mid n \\ge 1\\}$ (strings of square length) is **not regular**.',
            difficulty: 'Medium',
            hint: 'Pick $w = a^{p^2}$ and pump $i = 2$; compare $|xy^2 z| = p^2 + |y|$ with the next square $(p+1)^2$.',
            solution: 'Pick $w = a^{p^2} \\in L$. Any split has $1 \\le |y| \\le p$. Pumping $i = 2$ gives string of length $p^2 + |y|$. Since $p^2 < p^2 + |y| \\le p^2 + p < p^2 + 2p + 1 = (p+1)^2$, the new length lies strictly between two consecutive perfect squares, so $xy^2 z \\notin L$. Contradiction!',
          },
          {
            id: 9,
            text: 'Explain how to decide **whether two DFAs $M_1$ and $M_2$ accept the exact same language** ($L(M_1) = L(M_2)$).',
            difficulty: 'Medium',
            hint: 'Two sets are equal iff their symmetric difference $(L_1 \\cap \\overline{L_2}) \\cup (\\overline{L_1} \\cap L_2)$ is empty—or minimize both!',
            solution: 'Method 1: Construct product DFA for symmetric difference $L_\\Delta = (L_1 \\setminus L_2) \\cup (L_2 \\setminus L_1)$ (accepting $(q_1, q_2)$ iff $q_1 \\in F_1 \\oplus q_2 \\in F_2$) and run BFS/DFS to test if any accepting state is reachable from $(q_{01}, q_{02})$. $L_1 = L_2 \\iff L_\\Delta = \\emptyset$.\nMethod 2: Minimize both DFAs and check graph isomorphism.',
          },
          {
            id: 10,
            text: 'If $L_1$ is **not regular** and $L_2$ is **regular**, can $L_1 \\cup L_2$ be regular? Can $L_1 \\cap L_2$ be regular? Give examples!',
            difficulty: 'Medium',
            hint: 'Try $L_2 = \\Sigma^*$ or $L_2 = \\emptyset$!',
            solution: 'YES to both!\n- **Union**: Let $L_1 = \\{a^n b^n\\}$ (non-regular) and $L_2 = \\Sigma^*$ (regular). Then $L_1 \\cup L_2 = \\Sigma^*$ is regular.\n- **Intersection**: Let $L_2 = \\emptyset$ (or $L_2 = a^*$). Then $L_1 \\cap \\emptyset = \\emptyset$ (and $\\{a^n b^n\\} \\cap a^* = \\{\\varepsilon\\}$) is regular!',
          },
          {
            id: 11,
            text: 'Prove that $L = \\{w \\in \\{a, b\\}^* \\mid |w|_a = |w|_b\\}$ (equal number of $a$\'s and $b$\'s) is **not regular** WITHOUT using the Pumping Lemma directly on $L$—use closure properties!',
            difficulty: 'Exam-Level',
            hint: 'Intersect $L$ with a carefully chosen regular language $R = a^* b^*$!',
            solution: 'Suppose for contradiction $L$ were regular. Since $R = a^* b^*$ is regular and regular languages are closed under **intersection**, $L \\cap R$ would also be regular. However, $L \\cap a^* b^* = \\{a^n b^n \\mid n \\ge 0\\}$, which is known to be non-regular! Contradiction, hence $L$ is not regular.',
          },
          {
            id: 12,
            text: 'Use the **Pumping Lemma** to prove $L = \\{a^i b^j \\mid i > j\\}$ is **not regular** (note: $i = 2$ might STILL be in $L$—which $i$ must you pick?).',
            difficulty: 'Exam-Level',
            hint: 'Pump **DOWN** ($i = 0$)!',
            solution: 'Suppose $L$ is regular with pumping length $p$. Pick $w = a^{p+1} b^p \\in L$ ($p+1 > p$). Since $|xy| \\le p$ and $|y| \\ge 1$, $y$ consists purely of $a$\'s: $y = a^k$ with $1 \\le k \\le p$. Choosing $i = 2$ only increases $a$\'s ($p+1+k > p$, still in $L$!). Instead, pump **down** with **$i = 0$**: $xy^0 z = a^{p+1-k} b^p$. Since $k \\ge 1$, $p + 1 - k \\le p$, so $xy^0 z \\notin L$. Contradiction!',
          },
          {
            id: 13,
            text: 'Prove that **Regular Languages are closed under Reversal** ($L^R = \\{w^R \\mid w \\in L\\}$) using (a) Regular Expressions and (b) Automata.',
            difficulty: 'Exam-Level',
            hint: 'Swap start and final states and reverse all edges!',
            solution: '(a) **RegEx**: Inductively define $\\emptyset^R=\\emptyset$, $\\varepsilon^R=\\varepsilon$, $a^R=a$, $(R_1+R_2)^R = R_1^R + R_2^R$, $(R_1 R_2)^R = R_2^R R_1^R$, $(R^*)^R = (R^R)^*$.\n(b) **Automata**: Given DFA $M$, reverse every transition arrow, make old $q_0$ the sole final state, and add a new start state $q_s$ with $\\varepsilon$-transitions to every old $f \\in F$. The resulting $\\varepsilon$-NFA accepts $L^R$.',
          },
          {
            id: 14,
            text: 'Prove that regular languages are closed under $\\text{HALF}(L) = \\{x \\mid \\exists y \\text{ with } |y| = |x| \\text{ and } xy \\in L\\}$.',
            difficulty: 'Exam-Level',
            hint: 'Simulate DFA $M$ forward from $q_0$ on $x$ while nondeterministically guessing the midpoint state $q_m$ and stepping *backward* from $F$ along some $y$ simultaneously!',
            solution: 'Let $M = (Q, \\Sigma, \\delta, q_0, F)$ be a DFA for $L$. Build an NFA $N$ that nondeterministically guesses a midpoint state $q_m \\in Q$ at the start (via $\\varepsilon$-transitions from new start state to triples $(q_0, q_m, q_m)$ or states tracking $(q_{\\text{fwd}}, q_{\\text{bwd}}, q_m)$). On each symbol $a$ of $x$, $N$ advances $q_{\\text{fwd}} \\leftarrow \\delta(q_{\\text{fwd}}, a)$ AND simultaneously advances $q_{\\text{bwd}}$ one step via *any* symbol $b \\in \\Sigma$ ($q_{\\text{bwd}} \\in \\delta^{-1}$ or forward from $q_m$ to some $f \\in F$: easier, track $(q_{\\text{fwd}}, S_{\\text{reach}})$ or $(q_{\\text{fwd}}, q_{\\text{mid}}, q_{\\text{right}})$ where $q_{\\text{right}}$ steps forward on any $b \\in \\Sigma$ starting from $q_{\\text{mid}}$!). Accept when $q_{\\text{fwd}} = q_{\\text{mid}}$ and $q_{\\text{right}} \\in F$. Since both advance 1 step per input char, $|y| = |x|$ and $xy \\in L$!',
          },
          {
            id: 15,
            text: 'Give an example of a **non-regular language that STILL satisfies the Pumping Lemma** (proving the Pumping Lemma is NOT sufficient for regularity).',
            difficulty: 'Exam-Level',
            hint: 'Include a block whose pumping stays inside the language, e.g. $L = \\{a^i b^j c^k \\mid i,j,k \\ge 0, \\text{ and if } i=1 \\text{ then } j=k\\}$ (or $a^* \\cup \\dots$).',
            solution: 'Consider $L = \\{a^i b^j c^k \\mid i,j,k \\ge 0 \\text{ and } (i = 1 \\implies j = k)\\}$ (Wait: if $i=1$, $a b^p c^p$: let $y = a$, then $i=0$ gives $b^p c^p \\in L$ since $i=0 \\neq 1$, and $i \\ge 2$ gives $a^i b^p c^p \\in L$ since $i \\neq 1$!). Let $p = 2$: for any $w \\in L$ with $|w| \\ge 2$, if $w$ starts with $a^1 b^j c^j$, take $x = \\varepsilon, y = a$; if $w$ has $i = 0$ or $i \\ge 2$ (and $i \\neq 2$? Wait: if $i=2$ and $j\\neq k$, $y=a$ gives $i=1$ on $k=0$! Better: $L = \\{a^+ b^n c^n\\}$? No, take $L = \\{b^j c^k \\mid j,k \\ge 0\\} \\cup \\{a^i b^n c^n \\mid i \\ge 1, n \\ge 0\\}$ — Wait: in $a b^p c^p$, $y=a$ gives $i=0 \\implies b^p c^p \\in L$ and $i\\ge 2 \\implies a^i b^p c^p \\in L$; for $a^2 b^n c^n$, pick $y = a^2$ or if $p=3$ and $w = a^2 b^n c^n$, pumping $y=a$ down gives $a b^n c^n \\in L$! Every $w \\in L$ pumps with $p=1$! Wait: verify $w = b^j c^k$: pick $y=$ first char. Verify $w = a^i b^n c^n$: pick $y = a$, then $a^{i-1+m} b^n c^n$ is STILL in $L$ for all $m \\ge 0$!). Yet $L \\cap a b^* c^* = \\{a b^n c^n\\}$, proving $L$ is non-regular!',
          },
        ],
      },
      {
        id: 'csl307-cfg',
        title: 'CFG',
        order: 3,
        estimatedTime: 55,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Chomsky Normal Form & CFG to CNF Conversion',
            embedUrl: 'https://www.youtube.com/embed/Mh-UQVmAxnw?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=Mh-UQVmAxnw',
            duration: '6:38',
            instructor: 'Neso Academy',
          },
          {
            platform: 'YouTube',
            title: 'Lec-49: Left Most & Right Most Derivation in CFG | TOC',
            embedUrl: 'https://www.youtube.com/embed/kFJaUtkn9wo?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=kFJaUtkn9wo',
            duration: '6:22',
            instructor: 'Gate Smashers',
          },
        ],
        quickFormulas: `**CFG, Normal Forms & Pumping Lemma for CFLs:**
- **CFG Tuple**: $G = (V, \\Sigma, R, S)$ with productions $A \\to \\alpha \\in (V \\cup \\Sigma)^*$.
- **Chomsky Normal Form (CNF)**: Every rule has form $A \\to BC$ ($B, C \\in V \\setminus \\{S\\}$) or $A \\to a$ (plus optional $S \\to \\varepsilon$). Derivation of length-$n$ string takes $2n - 1$ steps!
- **Greibach Normal Form (GNF)**: Every rule has form $A \\to a \\alpha$ ($a \\in \\Sigma, \\alpha \\in V^*$).
- **CYK Membership**: $O(n^3 |G|)$ DP using CNF.
- **CFL Pumping Lemma (Bar-Hillel)**: $\\exists p \\ge 1$ s.t. $\\forall w \\in L, |w| \\ge p$, $w = u v x y z$ with:
  1. $|vxy| \\le p$
  2. $|vy| \\ge 1$
  3. $\\forall i \\ge 0:\\; u v^i x y^i z \\in L$.
- **CFL Closure**: Closed under $\\cup, \\cdot, *, R$; **NOT closed** under $\\cap$ or complement!`,
        lectureNotes: `### Context-Free Grammars, Simplification & Normal Forms

**Context-Free Grammars (CFGs)** strictly generalize regular languages to describe nested structures such as balanced parentheses, arithmetic expressions, and programming language syntax. Formally, $G = (V, \\Sigma, R, S)$ where $V$ is finite non-terminals, $\\Sigma$ terminals, $R$ productions $A \\to \\alpha$, and $S \\in V$ the start symbol.

#### 1. Derivations & Ambiguity
A string $w$ is generated via leftmost ($\\Rightarrow_{lm}$) or rightmost ($\\Rightarrow_{rm}$) derivations, represented graphically by a **parse tree**. A grammar is **ambiguous** if some string $w \\in L(G)$ admits two or more distinct parse trees (equivalently two distinct leftmost derivations). Some CFLs (like $\\{a^i b^j c^k \\mid i=j \\text{ or } j=k\\}$) are **inherently ambiguous**—no unambiguous CFG exists for them!

#### 2. Simplification & Chomsky Normal Form (CNF)
Before converting to CNF, simplify $G$ in strict order:
1. Eliminate **$\\varepsilon$-productions** ($A \\to \\varepsilon$ via nullable variables)
2. Eliminate **unit productions** ($A \\to B$)
3. Eliminate **useless symbols** (first non-generating symbols, then unreachable symbols)

Then split terminals into proxy variables and binarize rules $> 2$ symbols long to reach **Chomsky Normal Form ($A \\to BC$ or $A \\to a$)**. CNF guarantees binary parse trees of depth $\\le |V|$ (for non-branching/short derivations) and enables the $O(n^3)$ **CYK dynamic programming** membership parser. Conversely, **Greibach Normal Form (GNF)** enforces $A \\to a\\alpha$ (every rule immediately produces one leading terminal), linking CFGs directly to single-pass Pushdown Automata without $\\varepsilon$-loops. Remember that unlike regular languages, CFGs are **not closed** under intersection or complement, and equivalence $L(G_1) = L(G_2)$ is **undecidable**.

\`\`\`python
def cyk_parse(cnf_rules, start, s):
    """CYK O(n^3) membership check; cnf_rules maps (B, C) -> {A} and char -> {A}."""
    n = len(s)
    table = [[set() for _ in range(n)] for _ in range(n)]
    for i, ch in enumerate(s):
        table[i][i] = set(cnf_rules.get(ch, ()))
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            for k in range(i, j):
                for B in table[i][k]:
                    for C in table[k + 1][j]:
                        table[i][j] |= cnf_rules.get((B, C), set())
    return start in table[0][n - 1]
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Write a **CFG** generating $L = \\{a^n b^{2n} \\mid n \\ge 0\\}$ over $\\Sigma = \\{a, b\\}$.',
            difficulty: 'Easy',
            hint: 'For every `a` added on the left, add `bb` on the right.',
            solution: '$S \\to a S b b \\mid \\varepsilon$.',
          },
          {
            id: 2,
            text: 'Write an unambiguous **CFG** for **balanced parentheses** $L = \\{w \\in \\{(, )\\}^* \\mid w \\text{ is balanced}\\}$.',
            difficulty: 'Easy',
            hint: 'Warning: $S \\to S S \\mid (S) \\mid \\varepsilon$ is ambiguous (due to $SS$ and $\\varepsilon$)! Use $S \\to (S)S \\mid \\varepsilon$.',
            solution: '$S \\to (S)S \\mid \\varepsilon$. (Every non-empty balanced string has a unique first matched pair `(A)B`, guaranteeing unique parse trees!)',
          },
          {
            id: 3,
            text: 'What are the allowed production shapes in **Chomsky Normal Form (CNF)** vs **Greibach Normal Form (GNF)**?',
            difficulty: 'Easy',
            hint: '2 non-terminals or 1 terminal vs. terminal followed by non-terminals.',
            solution: '- **CNF**: $A \\to BC$ ($B, C \\in V \\setminus \\{S\\}$) or $A \\to a$ ($a \\in \\Sigma$), plus $S \\to \\varepsilon$ if $\\varepsilon \\in L$.\n- **GNF**: $A \\to a \\alpha$ where $a \\in \\Sigma$ and $\\alpha \\in V^*$ (plus $S \\to \\varepsilon$ if needed).',
          },
          {
            id: 4,
            text: 'In CFG simplification, why must **non-generating symbols** be removed *before* **unreachable symbols** (and not the reverse)?',
            difficulty: 'Easy',
            hint: 'Consider $S \\to A B$, $A \\to a$, $B \\to B$. Notice $B$ IS reachable initially!',
            solution: 'Suppose $S \\to A B$ where $A \\to a$ and $B \\to B$ (non-generating). Initially $A$ is reachable from $S$. Once non-generating $B$ is deleted, rule $S \\to AB$ is deleted too, making $A$ unreachable! Removing unreachable first would leave $A$ behind.',
          },
          {
            id: 5,
            text: 'Under which operations are **Context-Free Languages (CFLs)** closed, and under which are they **NOT closed**?',
            difficulty: 'Easy',
            hint: 'Closed under regex ops, NOT closed under Boolean complement/intersection.',
            solution: '**Closed under**: Union, Concatenation, Kleene Star, Reversal, Homomorphism, Intersection with a *Regular* Language.\n**NOT closed under**: Intersection (of two CFLs), Complement, Set Difference.',
          },
          {
            id: 6,
            text: 'Prove that the grammar $E \\to E + E \\mid E * E \\mid \\text{id}$ is **ambiguous** by giving two distinct **leftmost derivations** and parse trees for `id + id * id`.',
            difficulty: 'Medium',
            hint: 'Group `(id + id) * id` vs `id + (id * id)`.',
            solution: 'Derivation 1 (binds `+` lower): $E \\Rightarrow E * E \\Rightarrow E + E * E \\Rightarrow \\text{id} + E * E \\Rightarrow \\text{id} + \\text{id} * E \\Rightarrow \\text{id} + \\text{id} * \\text{id}$.\nDerivation 2 (binds `*` higher): $E \\Rightarrow E + E \\Rightarrow \\text{id} + E \\Rightarrow \\text{id} + E * E \\Rightarrow \\text{id} + \\text{id} * E \\Rightarrow \\text{id} + \\text{id} * \\text{id}$.\nTwo distinct leftmost derivations $\\implies$ ambiguous.',
          },
          {
            id: 7,
            text: 'Convert the CFG $S \\to a S b \\mid a b$ into **Chomsky Normal Form (CNF)**.',
            difficulty: 'Medium',
            hint: 'Introduce $A \\to a, B \\to b$, then binarize $A S B$ using $X \\to S B$.',
            solution: '1. No $\\varepsilon$, unit, or useless rules.\n2. Replace terminals in long rules: $A \\to a$, $B \\to b$, leaving $S \\to A S B \\mid A B$.\n3. Binarize $S \\to A S B$: introduce $X \\to S B$, giving $S \\to A X \\mid A B$.\nFinal CNF: $S \\to AX \\mid AB$, $X \\to SB$, $A \\to a$, $B \\to b$.',
          },
          {
            id: 8,
            text: 'Eliminate $\\varepsilon$-productions and unit productions from $S \\to A S A \\mid a B$, $A \\to B \\mid S$, $B \\to b \\mid \\varepsilon$.',
            difficulty: 'Medium',
            hint: 'Nullable set is $\\{B, A, S\\}$? Check carefully!',
            solution: '1. **Nullable variables**: $B$ directly; $A \\to B \\implies A$ nullable; wait $S \\to aB$ has terminal `a`, and $S \\to ASA$ needs $A$ and $S$ nullable $\\implies S$ is NOT nullable! So Nullable $= \\{A, B\\}$.\n2. Remove $\\varepsilon$: $B \\to b$; $A \\to B \\mid S$; $S \\to A S A \\mid S A \\mid A S \\mid S \\mid a B \\mid a$.\n3. Remove unit pairs ($S \\to S$, $A \\to B \\mid S$): $B \\to b$; $A \\to b \\mid A S A \\mid S A \\mid A S \\mid a B \\mid a$; $S \\to A S A \\mid S A \\mid A S \\mid a B \\mid a$.',
          },
          {
            id: 9,
            text: 'Use the **CFL Pumping Lemma** to prove $L = \\{a^n b^n c^n \\mid n \\ge 0\\}$ is **not context-free**.',
            difficulty: 'Medium',
            hint: 'Pick $w = a^p b^p c^p$. Because $|vxy| \\le p$, can $vxy$ span BOTH $a$\'s and $c$\'s?',
            solution: 'Suppose $L$ is context-free with pumping length $p$. Pick $w = a^p b^p c^p \\in L$. In any valid split $w = u v x y z$ with $|vxy| \\le p$ and $|vy| \\ge 1$, the window $vxy$ has length $\\le p$, so it can touch at most **two** of the three symbol blocks ($a$\'s and $b$\'s, or $b$\'s and $c$\'s), never both $a$ and $c$. Pumping $i = 2$ ($u v^2 x y^2 z$) increases at most two letter counts while leaving the third at $p$, producing a string outside $L$. Contradiction!',
          },
          {
            id: 10,
            text: 'Run the **CYK algorithm** on string $w = \\text{baaba}$ for CNF grammar: $S \\to AB \\mid BC$, $A \\to BA \\mid a$, $B \\to CC \\mid b$, $C \\to AB \\mid a$. Is $w \\in L(G)$?',
            difficulty: 'Medium',
            hint: 'Build the $5 \\times 5$ upper-triangular CYK table bottom-up from length 1 to 5.',
            solution: '- Length 1 (`b,a,a,b,a`): $T_{11}=\\{B\\}, T_{22}=\\{A,C\\}, T_{33}=\\{A,C\\}, T_{44}=\\{B\\}, T_{55}=\\{A,C\\}$.\n- Length 2: $T_{12}(ba): B\\{A,C\\} \\to \\{S,A\\}$; $T_{23}(aa): \\{A,C\\}\\{A,C\\} \\to \\{B\\}$ (via $CC$); $T_{34}(ab): \\{A,C\\}B \\to \\{S,C\\}$; $T_{45}(ba): \\{S,A\\}$.\n- Length 3: $T_{13}=\\{B\\}$ ($T_{11}T_{23}=BB=\\emptyset$, $T_{12}T_{33}=\\{S,A\\}\\{A,C\\}=\\emptyset$? Wait: check $T_{12}=\\{A,S\\}$, $T_{33}=\\{A,C\\}$ — $AC, AA, SA, SC$ none! So $T_{13}=\\emptyset$). $T_{24}=\\{B\\}$ ($T_{22}T_{34}=\\{A,C\\}\\{S,C\\}\\to CC\\to B$; $T_{23}T_{44}=BB$). $T_{35}=\\{S,A,C\\}$ ($T_{33}T_{45}=\\{A,C\\}\\{S,A\\}$: $CA=\\emptyset$, wait $T_{34}T_{55}=\\{S,C\\}\\{A,C\\}=\\emptyset$? Check $T_{33}T_{45}=\\{A,C\\}\\{A,S\\}=\\emptyset$! Wait: $b a a b a$ -> check $T_{15}$ carefully: since $T_{24}=\\{B\\}$ and $T_{11}=\\{B\\}$, $T_{14}=T_{11}T_{24} \\cup T_{12}T_{34} = BB \\cup \\{S,A\\}\\{S,C\\} = \\emptyset$? Wait $T_{12}T_{34}$ has $AS \\to \\emptyset$, $AC \\to \\emptyset$! Wait: check $T_{25}$: $T_{22}T_{35}$ or $T_{23}T_{45} = \\{B\\}\\{S,A\\} \\to BA \\to \\{A\\}$, and $T_{24}T_{55} = \\{B\\}\\{A,C\\} \\to BA, BC \\to \\{A, S\\}$! So $T_{25}=\\{S,A\\}$! Then $T_{15}$ has $T_{11} T_{25} = \\{B\\}\\{S,A\\} \\to BA \\to \\{A\\}$ (and if $T_{14}$ wait $T_{13}=\\emptyset$). Let\'s check $T_{15}$: only $T_{11}T_{25} = \\{A\\}$ (plus $T_{14}T_{55}$? Wait $T_{14}$: $T_{12}=\\{A,S\\}, T_{34}=\\{S,C\\}$ none). Since $S \\notin T_{15}$? Wait: in standard Sipser CYK example `baaba` gives $S \\in T_{15}$ because $A \\to a, B \\to b, C \\to a$ and $T_{13}$: $T_{12}T_{33}$ has $S$? No, $T_{11}T_{23}$ is $BB$, $T_{12}T_{33}$ is $\\{A,S\\}\\{A,C\\}$, wait in Sipser $S \\to AB \\mid BC$, $A \\to BA \\mid a$, $B \\to CC \\mid b$, $C \\to AB \\mid a$: for `baaba`, $S \\Rightarrow BC \\Rightarrow b C$? No! Check `baaba`: $S \\Rightarrow AB \\Rightarrow BA B \\Rightarrow b a C C \\Rightarrow b a a AB$? Length 5: $b, a, a, b, a$: $T_{11}=B, T_{22}=A/C, T_{33}=A/C, T_{44}=B, T_{55}=A/C$. Wait: $T_{24}$: $T_{22}T_{34}$ has $C C$ -> $B$! Wait what about $T_{24}$ from $T_{23}T_{44} = B B$? None. Wait $T_{14}$: $T_{11}T_{24}=BB$, $T_{12}T_{34} = \\{S,A\\}\\{S,C\\}$, $T_{13}T_{44}=\\emptyset$. What about $T_{35}$: $T_{33}T_{45} = \\{A,C\\}\\{S,A\\} = \\emptyset$ and $T_{34}T_{55} = \\{S,C\\}\\{A,C\\}=\\emptyset$! Wait: `baaba` IS NOT generated by that grammar (`baaba` -> `b` `a` `a` `b` `a`: $b$ is $B$, $aa$ is $CC \\to B$, so `baa` is $BB$, wait no rule produces $BB$! In Sipser, `baaba` IS accepted ONLY if $T_{35}$ or $T_{15}$ reaches $S$: `b(aa)ba`: `b`=$B$, `aa`=$CC\\to B$... no, `b` `a` `(ab)` `a` -> `B` `A` `C` `a` -> `(BA)` `(Ca)` -> `A`... Still `ba`=`S,A`, `(ab)`=`S,C`, `ba`=`S,A`! Wait: $b (a a b a)$ = $B (a a b a)$ = $B (A (a b a))$? No, `(ab)`=$C$, `a`=$C$? Wait: `(ab)` is $C$, `(ab)a` is $CA$? No rule for $CA$. What about $b a (ab) a$: $ba$=$S,A$, `a`=$A,C$, `ba`=$S,A$ -> still no. Let\'s verify: $T_{15} = \\{A\\}$ (or $\\emptyset$ without $T_{25}$): since $S \\notin T_{15}$, `baaba` $\\notin L(G)$! Wait let\'s double check `(ba)(ab)a`: $T_{12}=\\{S,A\\}, T_{34}=\\{S,C\\}$. Wait in Sipser Example 7.18 it\'s `baaba` IS in $L$? Let\'s check! $S \\to AB \\mid BC$, $A \\to BA \\mid a$, $B \\to CC \\mid b$, $C \\to AB \\mid a$: $S \\Rightarrow AB \\Rightarrow (BA)B \\Rightarrow b a (CC) \\Rightarrow b a (AB) a$? YES!! Look: $C \\to AB$ and $B \\to CC$!! $S \\Rightarrow AB \\Rightarrow BA B \\Rightarrow b a CC \\Rightarrow b a (AB) a$? No, $b a (AB) a$ has length 5: $B \\to b$, $A \\to a$, $A \\to a$, $B \\to b$, $C \\to a$: $S \\Rightarrow AB \\Rightarrow BA B \\Rightarrow b A CC \\Rightarrow b a (AB) a$ is `b a a b a`!! Wait: why did I miss $(AB)$ in $T_{34}$?! $T_{33}T_{44} = \\{A,C\\}\\{B\\}$ gives $AB \\to \\{S, C\\}$! Then $T_{35}$ has $T_{33}T_{45}=\\emptyset$, wait: in $S \\Rightarrow AB \\Rightarrow BA CC$, $CC$ is $T_{35}$!! Let\'s check $T_{35}$: $C \\to AB$ (`ab` = $T_{34}$ has $C$!), AND $C \\to a$ (`a` = $T_{55}$ has $C$!), so $T_{34} T_{55}$ has **$CC$** which produces **$B$**!! Aha! Good thing I checked! Let\'s trace cleanly: $T_{34}$ has $C$, $T_{55}$ has $C \\implies T_{35}$ has $CC \\to B$! Then $T_{25}$ has $T_{22} T_{35} = A B \\to \\{S, C\\}$ (from $A$ and $B$)! Wait: we had $S \\Rightarrow A B$ where $A$ derives `ba` ($T_{12}$ has $A$!) and $B$ derives `aba` ($T_{35}$ has $B$!!). Wait: `ba` is length 2 ($T_{12}$ has $A$), `aba` is length 3 ($T_{35}$ has $B$)! So $T_{12} T_{35}$ has **$A B$**, which produces **$S$ and $C$**! Therefore $S \\in T_{15}$ and **`baaba` $\\in L(G)$**!!',
          },
          {
            id: 11,
            text: 'Use the **CFL Pumping Lemma** to prove $L = \\{w w \\mid w \\in \\{a, b\\}^*\\}$ is **not context-free**.',
            difficulty: 'Exam-Level',
            hint: 'Do NOT pick $w = a^p b^p a^p b^p$? Actually $w = a^p b^p a^p b^p$ works cleanly because $|vxy| \\le p$!',
            solution: 'Suppose $L$ is context-free with pumping length $p$. Choose $s = a^p b^p a^p b^p \\in L$ ($|s| = 4p \\ge p$). Let $s = u v x y z$ with $|vxy| \\le p$ and $|vy| \\ge 1$.\n- **Case 1**: $vxy$ lies entirely in the first half ($a^p b^p$) or second half ($a^p b^p$). Pumping $i = 0$ removes $\\ge 1$ symbol from that half while leaving the other half intact, or shifts the midpoint so the first and second halves cannot match.\n- **Case 2**: $vxy$ straddles the midpoint (middle $b^p a^p$). Since $|vxy| \\le p$, $v$ contains only $b$\'s from the first half and $y$ contains only $a$\'s from the second half. Pumping $i = 0$ yields $a^p b^{p-k} a^{p-m} b^p$ ($k+m \\ge 1$), which cannot equal $ww$ (since first half has $p$ $a$\'s and second half has $p$ $b$\'s, any $ww$ would require $p-k=p$ and $p-m=p$, contradiction!).\nHence $L$ is not context-free.',
          },
          {
            id: 12,
            text: 'Prove that **Context-Free Languages are NOT closed under Intersection or Complement** using $L_1 = \\{a^n b^n c^m\\}$ and $L_2 = \\{a^m b^n c^n\\}$.',
            difficulty: 'Exam-Level',
            hint: 'Show both $L_1$ and $L_2$ have simple CFGs, compute $L_1 \\cap L_2$, then apply De Morgan\'s Law for complement.',
            solution: '1. $L_1 = \\{a^n b^n c^m \\mid n, m \\ge 0\\}$ has CFG $S \\to A C,\\; A \\to aAb \\mid \\varepsilon,\\; C \\to cC \\mid \\varepsilon$, so $L_1$ is CFL.\n2. $L_2 = \\{a^m b^n c^n \\mid m, n \\ge 0\\}$ has CFG $S \\to A B,\\; A \\to aA \\mid \\varepsilon,\\; B \\to bBc \\mid \\varepsilon$, so $L_2$ is CFL.\n3. However, $L_1 \\cap L_2 = \\{a^n b^n c^n \\mid n \\ge 0\\}$, which is NOT context-free (by CFL Pumping Lemma). Thus CFLs are **not closed under intersection**.\n4. Since CFLs *are* closed under union and $L_1 \\cap L_2 = \\overline{\\overline{L_1} \\cup \\overline{L_2}}$, if CFLs were closed under complement they would also be closed under intersection—contradiction! Thus CFLs are **not closed under complement**.',
          },
          {
            id: 13,
            text: 'Prove that **every CFL is closed under Intersection with a Regular Language** ($L_{\\text{CFL}} \\cap L_{\\text{REG}}$ is always context-free).',
            difficulty: 'Exam-Level',
            hint: 'Take the Cartesian product of a PDA for $L_{\\text{CFL}}$ and a DFA for $L_{\\text{REG}}$!',
            solution: 'Let $P = (Q_P, \\Sigma, \\Gamma, \\delta_P, q_{0P}, Z_0, F_P)$ be a PDA for $L_1$ and $D = (Q_D, \\Sigma, \\delta_D, q_{0D}, F_D)$ be a complete DFA for $L_2$. Construct a new product PDA $M$ with states $Q_P \\times Q_D$, start $(q_{0P}, q_{0D})$, accepting states $F_P \\times F_D$, and stack alphabet $\\Gamma$. On input symbol $a \\in \\Sigma$, $M$ simultaneously updates the PDA state/stack AND advances the DFA state $\\delta_D(q_D, a)$ (on $\\varepsilon$-moves of $P$, $q_D$ stays unchanged). $M$ uses only one stack and accepts iff both $P$ and $D$ accept, so $L(M) = L_1 \\cap L_2$ is context-free.',
          },
          {
            id: 14,
            text: 'Prove that any CFG in **Chomsky Normal Form** requires **exactly $2n - 1$ derivation steps** to derive any terminal string $w$ of length $n \\ge 1$.',
            difficulty: 'Exam-Level',
            hint: 'How many steps of $A \\to BC$ increase the number of symbols from $1$ to $n$, and how many steps of $A \\to a$ convert them to terminals?',
            solution: 'Start with $S$ (1 non-terminal). Each binary production $A \\to BC$ increases the total count of symbols in the sentential form by $+1$. To go from $1$ symbol to $n$ non-terminals takes **exactly $n - 1$** applications of $A \\to BC$. Then each of the $n$ non-terminals must be replaced by a terminal via $A \\to a$ in **exactly $n$** steps (since $n \\ge 1$, no $\\varepsilon$-rules apply). Total steps: $(n - 1) + n = 2n - 1$.',
          },
          {
            id: 15,
            text: 'Explain why **CNF equivalence ($L(G_1) = L(G_2)$)** and **Ambiguity** of an arbitrary CFG are **undecidable**, whereas **Emptiness ($L(G) = \\emptyset$)** and **Membership ($w \\in L(G)$)** are **decidable**.',
            difficulty: 'Exam-Level',
            hint: 'Emptiness checks if $S$ is generating; Equivalence reduces from PCP (Post Correspondence Problem) or $L(G) = \\Sigma^*$.',
            solution: '- **Membership**: Decidable in $O(n^3 |G|)$ via CYK on CNF.\n- **Emptiness**: Decidable in linear time by bottom-up marking generating symbols (check if $S$ can derive any terminal string).\n- **Equivalence & Universality ($L(G) = \\Sigma^*$)**: Undecidable via reduction from halting computations of a Turing Machine (the set of *invalid* TM halting histories is a CFL! So $L(G) = \\Sigma^*$ iff the TM never halts) or Post Correspondence Problem; likewise **Ambiguity** reduces from PCP.',
          },
        ],
      },
      {
        id: 'csl307-pda',
        title: 'PDA',
        order: 4,
        estimatedTime: 50,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Pushdown Automata (Introduction)',
            embedUrl: 'https://www.youtube.com/embed/4ejIAmp_Atw?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=4ejIAmp_Atw',
            duration: '7:07',
            instructor: 'Neso Academy',
          },
          {
            platform: 'YouTube',
            title: 'Lec-55: What is Pushdown Automata in TOC | Definition & Explanation in Hindi',
            embedUrl: 'https://www.youtube.com/embed/7lcwlNNCP1E?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=7lcwlNNCP1E',
            duration: '10:58',
            instructor: 'Gate Smashers',
          },
        ],
        quickFormulas: `**Pushdown Automata (PDA) Reference:**
- **7-Tuple**: $M = (Q, \\Sigma, \\Gamma, \\delta, q_0, Z_0, F)$ where $\\delta : Q \\times (\\Sigma \\cup \\{\\varepsilon\\}) \\times \\Gamma \\to \\mathcal{P}_{\\text{fin}}(Q \\times \\Gamma^*)$.
- **Acceptance Modes (Equivalent for NPDA)**:
  1. **Final State**: $(q_0, w, Z_0) \\vdash^* (q_f, \\varepsilon, \\gamma)$ with $q_f \\in F$.
  2. **Empty Stack**: $(q_0, w, Z_0) \\vdash^* (q, \\varepsilon, \\varepsilon)$.
- **CFG $\\leftrightarrow$ NPDA**: Nondeterministic PDAs recognize **exact class of CFLs**.
- **DPDA vs NPDA**: **DPDA $\\subsetneq$ NPDA**! Deterministic CFLs (DCFLs) are strictly smaller than CFLs (e.g., even palindromes $ww^R$ require NPDA), and DCFLs *are* closed under complement!
- **2-Stack PDA**: Equivalent in power to a **Turing Machine**!`,
        lectureNotes: `### Pushdown Automata: NPDA, DPDA & CFG Equivalence

A **Pushdown Automaton (PDA)** augments a finite automaton with a single unbounded **LIFO stack** of tape symbols $\\Gamma$. Because a stack only exposes its top symbol $X \\in \\Gamma$, a transition $\\delta(q, a, X) \\ni (p, \\gamma)$ reads input $a$ (or $\\varepsilon$), pops $X$, moves to $p$, and pushes string $\\gamma \\in \\Gamma^*$.

#### 1. Acceptance by Final State vs. Empty Stack
For nondeterministic PDAs (**NPDA**), accepting by entering $q_f \\in F$ and accepting by emptying the stack ($\\gamma = \\varepsilon$) are **equivalent in power**: we can convert between them by adding a stack-draining state or a bottom-of-stack sentinel $Z_0'$. Both recognize the exact class of **Context-Free Languages**.

#### 2. Deterministic PDA (DPDA) vs. NPDA
Unlike finite automata (where DFA $\\equiv$ NFA), **DPDAs are strictly weaker than NPDAs**!
- A **DPDA** has at most one transition available at any configuration (if $\\delta(q, \\varepsilon, X) \\neq \\emptyset$, then $\\delta(q, a, X) = \\emptyset$ for all $a \\in \\Sigma$).
- Languages like $L_{\\text{pal}} = \\{w w^R\\}$ (unmarked palindromes) require guessing the midpoint nondeterministically and cannot be recognized by any DPDA, whereas $L_{\\text{c}} = \\{w c w^R\\}$ (marked midpoint) *is* deterministic!
- Crucially, **DCFLs are closed under complement** (though not union or intersection) and form the theoretical basis for $LR(k)$ compiler parsers.

#### 3. CFG $\\to$ PDA Simulation
Any CFG $G = (V, \\Sigma, R, S)$ converts directly to a single-state empty-stack NPDA: push $S$, then nondeterministically expand top non-terminal $A$ by any rule $A \\to \\alpha$, and match top terminal $a$ against the current input character!

\`\`\`python
def run_dpda_anbn(s):
    """Simulate a DPDA recognizing {a^n b^n | n >= 1}."""
    stack = ['Z0']
    state = 'q0'
    for ch in s:
        if state == 'q0' and ch == 'a':
            stack.append('A')
        elif state == 'q0' and ch == 'b' and stack[-1] == 'A':
            state = 'q1'
            stack.pop()
        elif state == 'q1' and ch == 'b' and stack[-1] == 'A':
            stack.pop()
        else:
            return False
    return state == 'q1' and stack == ['Z0']
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'List all 7 components of a formal **Pushdown Automaton (PDA)** definition and explain what $\\delta(q, a, X) = \\{(p, YZ)\\}$ means operationally.',
            difficulty: 'Easy',
            hint: 'Which symbol sits on top of the stack after pushing $YZ$?',
            solution: '$M = (Q, \\Sigma, \\Gamma, \\delta, q_0, Z_0, F)$: states, input alphabet, stack alphabet, transition relation, start state, bottom stack symbol, accepting states. $(p, YZ) \\in \\delta(q, a, X)$ means: in state $q$, consume input $a$ and pop $X$ from the top of the stack, transition to $p$, and push $Z$ then $Y$ so **$Y$ becomes the new top of stack**.',
          },
          {
            id: 2,
            text: 'Design a **PDA** for $L = \\{a^n b^n \\mid n \\ge 1\\}$ accepting by final state.',
            difficulty: 'Easy',
            hint: 'Push `A` on each `a`, switch states on first `b` and pop `A`, accept on $\\varepsilon$ when top is $Z_0$.',
            solution: '$q_0$: $(q_0, a, Z_0) \\to (q_0, AZ_0)$, $(q_0, a, A) \\to (q_0, AA)$, $(q_0, b, A) \\to (q_1, \\varepsilon)$.\n$q_1$: $(q_1, b, A) \\to (q_1, \\varepsilon)$, $(q_1, \\varepsilon, Z_0) \\to (q_f, Z_0)$ with $F = \\{q_f\\}$.',
          },
          {
            id: 3,
            text: 'Why is $L = \\{w c w^R \\mid w \\in \\{a, b\\}^*\\}$ accepted by a **DPDA**, whereas $L\' = \\{w w^R \\mid w \\in \\{a, b\\}^*\\}$ requires an **NPDA**?',
            difficulty: 'Easy',
            hint: 'Does the automaton know when to stop pushing and start popping?',
            solution: 'In $wcw^R$, the center marker `c` explicitly tells the DPDA when $w$ ends and $w^R$ begins. In $ww^R$, there is no midpoint marker, so the PDA must nondeterministically guess when it has reached the center.',
          },
          {
            id: 4,
            text: 'Are the two acceptance criteria for **DPDAs** (final state vs. empty stack) equivalent?',
            difficulty: 'Easy',
            hint: 'Think of the prefix-free property!',
            solution: '**No!** For *NPDAs* they are equivalent, but for **DPDAs**, empty-stack acceptance is strictly weaker—it can only recognize **prefix-free** DCFLs (e.g., $\\{a^n b^n\\}$ is prefix-free, whereas $a^*$ cannot be accepted by empty stack on a DPDA because once the stack empties on `a`, it cannot continue reading `aa`).',
          },
          {
            id: 5,
            text: 'What computational power does a PDA gain if you give it **two independent stacks** (2-PDA)?',
            difficulty: 'Easy',
            hint: 'One stack holds tape left of the head, the other holds tape right of the head!',
            solution: 'A **2-stack PDA** is equivalent in computational power to a **Turing Machine** (Turing-complete), because the left stack and right stack together simulate an unbounded read/write tape with bidirectional head movement.',
          },
          {
            id: 6,
            text: 'Design an **NPDA** recognizing $L = \\{w \\in \\{a, b\\}^* \\mid |w|_a = |w|_b\\}$ (equal number of $a$\'s and $b$\'s in any order). Is it actually deterministic?',
            difficulty: 'Medium',
            hint: 'Store the *excess* symbol on the stack: if stack top matches current symbol, push; if opposite, pop!',
            solution: 'Single state $q_0$ (actually a **DPDA**!): start with $Z_0$.\n- $(q_0, a, Z_0) \\to (q_0, AZ_0)$, $(q_0, a, A) \\to (q_0, AA)$, $(q_0, a, B) \\to (q_0, \\varepsilon)$.\n- $(q_0, b, Z_0) \\to (q_0, BZ_0)$, $(q_0, b, B) \\to (q_0, BB)$, $(q_0, b, A) \\to (q_0, \\varepsilon)$.\n- $(q_0, \\varepsilon, Z_0) \\to (q_f, Z_0)$ (or empty stack via $(q_0, \\varepsilon, Z_0) \\to (q_0, \\varepsilon)$). Yes, this language is deterministic context-free!',
          },
          {
            id: 7,
            text: 'Construct an **empty-stack NPDA** directly from the CFG $S \\to a S A \\mid a$, $A \\to b S$.',
            difficulty: 'Medium',
            hint: 'Use a single state $q$ with stack alphabet $\\{S, A, a, b\\}$: expand non-terminals via $\\varepsilon$-moves and match terminals.',
            solution: 'Single state $q$, start symbol $S$ on stack:\n- Expand rules: $\\delta(q, \\varepsilon, S) = \\{(q, aSA), (q, a)\\}$, $\\delta(q, \\varepsilon, A) = \\{(q, bS)\\}$.\n- Match terminals: $\\delta(q, a, a) = \\{(q, \\varepsilon)\\}$, $\\delta(q, b, b) = \\{(q, \\varepsilon)\\}$.\nAccepts by empty stack!',
          },
          {
            id: 8,
            text: 'Design an **NPDA** for $L = \\{a^i b^j c^k \\mid i = j \\text{ or } j = k\\}$ and explain why no DPDA can accept it.',
            difficulty: 'Medium',
            hint: 'At start state $q_0$, nondeterministically branch on $\\varepsilon$ to either a machine checking $i=j$ (ignoring $c$\'s) or a machine skipping $a$\'s and checking $j=k$.',
            solution: 'From $q_0$: $\\varepsilon$-branch to $q_1$ (push on `a`, pop on `b`, accept after $c^*$) OR $\\varepsilon$-branch to $q_2$ (loop on `a`, then push on `b`, pop on `c`).\nNo DPDA can accept $L$ because DCFLs are closed under complement, yet $\\overline{L} \\cap a^* b^* c^* = \\{a^n b^n c^n\\}$? Wait: $\\overline{L}$ doesn\'t even equal $a^n b^n c^n$ directly—actually $L\' = \\{a^i b^j c^k \\mid i \\neq j \\text{ or } j \\neq k\\}$ has complement intersected with $a^* b^* c^*$ equal to $\\{a^n b^n c^n\\}$, and $L$ itself is shown non-DCFL because DPDA would have to commit at `b` whether to compare with `a` or save for `c`!',
          },
          {
            id: 9,
            text: 'Convert a PDA $M$ accepting by **final state** into an equivalent PDA $M\'$ accepting by **empty stack**.',
            difficulty: 'Medium',
            hint: 'Be careful: $M$ might accidentally empty its stack in a *non-final* state! Use a new sentinel bottom symbol $X_0$.',
            solution: 'Add a new start state $q_s$ that pushes $Z_0$ onto a new bottom sentinel $X_0$ and moves to $q_0$. Add a new draining state $q_{\\text{drain}}$ with $\\delta(q_{\\text{drain}}, \\varepsilon, \\gamma) = \\{(q_{\\text{drain}}, \\varepsilon)\\}$ for *all* $\\gamma \\in \\Gamma \\cup \\{X_0\\}$. From every $q_f \\in F$, add $(q_f, \\varepsilon, \\gamma) \\to (q_{\\text{drain}}, \\varepsilon)$ for all $\\gamma$. Because $X_0$ can never be popped inside $M$, $M\'$ empties its stack iff $M$ reached $F$.',
          },
          {
            id: 10,
            text: 'Design a PDA for $L = \\{a^n b^{2n} \\mid n \\ge 0\\}$ (push 2 symbols per `a`, OR pop 1 symbol per two `b`\'s).',
            difficulty: 'Medium',
            hint: 'Either push `AA` for every `a`, or use two states $q_1, q_2$ to require two `b`s per popped `A`.',
            solution: 'Push `AA` per `a`: $(q_0, a, Z_0) \\to (q_0, AAZ_0)$, $(q_0, a, A) \\to (q_0, AAA)$, $(q_0, b, A) \\to (q_1, \\varepsilon)$, $(q_1, b, A) \\to (q_1, \\varepsilon)$, $(q_0, \\varepsilon, Z_0) \\to (q_f, Z_0)$ (for $n=0$), $(q_1, \\varepsilon, Z_0) \\to (q_f, Z_0)$ ($F=\\{q_f\\}$).',
          },
          {
            id: 11,
            text: 'Prove that **Deterministic Context-Free Languages (DCFLs) are closed under Complement** (even though general CFLs are NOT).',
            difficulty: 'Exam-Level',
            hint: 'Why can\'t you simply flip $F \\leftrightarrow Q \\setminus F$ on a DPDA right away? Two obstacles: infinite $\\varepsilon$-loops and failing before reading all input!',
            solution: 'Flipping $F$ in a DPDA fails directly if the DPDA (1) hangs in an infinite $\\varepsilon$-loop or (2) crashes early on an empty stack/missing transition before finishing input, or (3) visits both $F$ and $Q \\setminus F$ during trailing $\\varepsilon$-moves after reading the last symbol.\n**Fix**:\n1. Make transitions total (add dead state on missing moves/empty stack).\n2. Break infinite $\\varepsilon$-loops by redirecting any state stuck in an $\\varepsilon$-cycle straight to the dead state.\n3. Split each state into reading/final-eligibility tracking so a string only accepts at the *end* of any $\\varepsilon$-chain after reading all input (reading-head invariant). Now swapping accepting vs non-accepting reading states yields a DPDA for $\\overline{L}$.',
          },
          {
            id: 12,
            text: 'Trace the **PDA $\\to$ CFG** triple construction $[p A q]$ on a 2-state empty-stack PDA, explaining why the grammar generates the exact strings driving $p$ with stack $A$ down to $q$ with empty stack.',
            difficulty: 'Exam-Level',
            hint: 'For transition $(r, B_1 B_2 \\dots B_k) \\in \\delta(p, a, A)$, guess intermediate states $q_1, \\dots, q_{k-1}$ where each $B_i$ is popped!',
            solution: 'Create non-terminals $[p A q]$ meaning "starting in state $p$ with $A$ on top of stack, consume substring $w$ to arrive at state $q$ having net-popped $A$ (leaving the stack below $A$ untouched)".\n- Start rules: $S \\to [q_0 Z_0 q]$ for all $q \\in Q$.\n- If $(r, \\varepsilon) \\in \\delta(p, a, A)$: add rule $[p A r] \\to a$.\n- If $(r, B_1 \\dots B_k) \\in \\delta(p, a, A)$: for every tuple $(q_1, \\dots, q_k) \\in Q^k$, add $[p A q_k] \\to a [r B_1 q_1] [q_1 B_2 q_2] \\dots [q_{k-1} B_k q_k]$.\nBy induction on derivation height = length of stack-popping run, $S \\Rightarrow^* w$ iff $(q_0, w, Z_0) \\vdash^* (q, \\varepsilon, \\varepsilon)$.',
          },
          {
            id: 13,
            text: 'Are **DCFLs closed under Union or Intersection**? Prove your answer using $\\overline{L}$ closure and $\{a^n b^n c^n\\}$.',
            difficulty: 'Exam-Level',
            hint: '$L_1 = \\{a^n b^n c^m\\}$ and $L_2 = \\{a^m b^n c^n\\}$ are BOTH DCFLs!',
            solution: 'Both $L_1 = \\{a^n b^n c^m\\}$ and $L_2 = \\{a^m b^n c^n\\}$ are recognized by DPDAs (deterministic!). Yet $L_1 \\cap L_2 = \\{a^n b^n c^n\\}$ is not even context-free, proving **DCFLs are NOT closed under intersection**. Because DCFLs *are* closed under complement, by De Morgan\'s law $L_1 \\cup L_2 = \\overline{\\overline{L_1} \\cap \\overline{L_2}}$—if DCFLs were closed under union, they would also be closed under intersection, contradiction! Thus **DCFLs are NOT closed under union either**.',
          },
          {
            id: 14,
            text: 'Show that a **finite-state automaton + a Counter** (stack alphabet $\\Gamma = \\{A, Z_0\\}$ where $Z_0$ is bottom marker) is strictly weaker than a full PDA.',
            difficulty: 'Exam-Level',
            hint: 'Can a 1-counter machine recognize $L = \\{w c w^R \\mid w \\in \\{a, b\\}^*\\}$?',
            solution: 'A 1-counter machine can only store a single non-negative integer ($|A|$), so it can match lengths (like $a^n b^n$) but cannot remember an arbitrary sequence of distinct symbols like `abba` vs `abab`. Hence $L = \\{w c w^R \\mid w \\in \\{a, b\\}^*\\}$ is a DCFL (needs full 2-symbol stack) that cannot be recognized by any 1-counter automaton (even nondeterministically, by counting reachable configurations of length $n$).',
          },
          {
            id: 15,
            text: 'Is the **equivalence problem for DPDAs** ($L(P_1) = L(P_2)$) decidable? Contrast this with **NPDAs**.',
            difficulty: 'Exam-Level',
            hint: 'Recall Sénizergues\' famous 1997/2001 Gödel Prize theorem!',
            solution: '- **NPDAs**: Equivalence is **undecidable** (since NPDAs are equivalent to CFGs, whose equivalence is undecidable).\n- **DPDAs**: **Decidable!** Proved by Géraud Sénizergues (1997, Gödel Prize 2002), resolving a 30-year open problem—showing determinism lowers the equivalence boundary from undecidable to decidable.',
          },
        ],
      },
      {
        id: 'csl307-turing-machines',
        title: 'Turing Machines',
        order: 5,
        estimatedTime: 55,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Turing Machine - Introduction (Part 1)',
            embedUrl: 'https://www.youtube.com/embed/PvLaPKPzq2I?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=PvLaPKPzq2I',
            duration: '8:05',
            instructor: 'Neso Academy',
          },
          {
            platform: 'YouTube',
            title: 'Lec-65: Decidability & Undecidability table in toc for all languages',
            embedUrl: 'https://www.youtube.com/embed/FvqG9RQWIQc?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=FvqG9RQWIQc',
            duration: '7:57',
            instructor: 'Gate Smashers',
          },
        ],
        quickFormulas: `**Turing Machines, Computability & Reducibility:**
- **7-Tuple**: $M = (Q, \\Sigma, \\Gamma, \\delta, q_0, q_{\\text{acc}}, q_{\\text{rej}})$ where $\\Sigma \\subsetneq \\Gamma$ (blank $\\sqcup \\in \\Gamma \\setminus \\Sigma$), $\\delta : Q \\times \\Gamma \\to Q \\times \\Gamma \\times \\{L, R\\}$.
- **Recognizable (RE / Turing-Acceptable)**: $M$ halts and accepts on $w \\in L$; may reject OR **loop forever** on $w \\notin L$.
- **Decidable (Recursive)**: $M$ **halts on ALL inputs** (accepts $w \\in L$, rejects $w \\notin L$).
- **Key Theorem**: $L$ is decidable $\\iff$ both $L$ and $\\overline{L}$ are Turing-recognizable (**RE $\\cap$ co-RE = R**).
- **Undecidable Classics**: $A_{\\text{TM}}$ (Acceptance), $\\text{HALT}_{\\text{TM}}$ (Halting), $E_{\\text{TM}}$, $EQ_{\\text{TM}}$, Post Correspondence Problem (PCP).
- **Rice's Theorem**: Every non-trivial *semantic* property of $L(M)$ is undecidable!`,
        lectureNotes: `### Turing Machines, Decidability & Undecidability

Proposed by Alan Turing in 1936, a **Turing Machine (TM)** equips a finite control with an infinite read/write tape and a two-way tape head. By the **Church-Turing Thesis**, any physically realizable discrete algorithm can be simulated by a Turing Machine—multi-tape TMs, nondeterministic TMs, and RAM machines all recognize the exact same languages (though NTM simulation takes exponential time).

#### 1. Decidable (Recursive) vs. Recognizable (Recursively Enumerable)
Because a TM can loop indefinitely, two complexity-independent language classes emerge:
- **Turing-Decidable (Recursive, $\\mathbf{R}$)**: There exists a **decider** TM that halts on *every* input $w \\in \\Sigma^*$, outputting accept or reject.
- **Turing-Recognizable (Recursively Enumerable, $\\mathbf{RE}$)**: There exists a TM that halts and accepts for every $w \\in L$, and either rejects or loops forever for $w \\notin L$.

A foundational duality links them: **$L \\in \\mathbf{R} \\iff L \\in \\mathbf{RE} \\text{ and } \\overline{L} \\in \\mathbf{RE}$** (run both recognizers in parallel until one accepts!).

#### 2. Diagonalization & The Halting Problem
Because TMs can be encoded as finite strings $\\langle M \\rangle$, the set of all TMs is **countably infinite**, whereas the set of all languages $\\mathcal{P}(\\Sigma^*)$ is **uncountable**—so uncountably many languages have no TM at all! Explicitly, Turing proved $A_{\\text{TM}} = \\{\\langle M, w \\rangle \\mid M \\text{ accepts } w\\}$ is **undecidable** (though RE via a Universal TM) by diagonalization, and hence $\\overline{A_{\\text{TM}}}$ is **not even RE**.

#### 3. Mapping Reductions & Rice's Theorem
To prove a new problem $B$ undecidable, reduce a known undecidable problem $A \\le_m B$ via a computable function $f$ ($w \\in A \\iff f(w) \\in B$). Furthermore, **Rice's Theorem** states that any non-trivial property of the *language* $L(M)$ (semantic behavior, not syntax of $\\langle M \\rangle$) is undecidable.

\`\`\`python
# Conceptual Universal TM diagonalization paradox:
# Suppose H(M, w) decides whether M(w) halts. Define D(M):
#   if H(M, M) == True: loop_forever()
#   else: return "halted"
# Calling D(D) halts iff D(D) loops forever -> contradiction!
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Distinguish between a **Turing-Decidable (Recursive)** language and a **Turing-Recognizable (Recursively Enumerable)** language.',
            difficulty: 'Easy',
            hint: 'What is allowed to happen when $w \\notin L$?',
            solution: 'A **decidable** language has a TM that halts on *every* input (accepting $w \\in L$ and halting in reject for $w \\notin L$). A **recognizable** language only requires the TM to halt and accept when $w \\in L$; on $w \\notin L$, it may reject OR **loop forever**.',
          },
          {
            id: 2,
            text: 'State the **Church-Turing Thesis**.',
            difficulty: 'Easy',
            hint: 'Intuitive notion of "algorithm" vs. formal Turing Machine.',
            solution: 'The Church-Turing Thesis posits that the intuitive notion of an "effective procedure / algorithm" is captured exactly by Turing Machines (equivalently $\\lambda$-calculus or $\\mu$-recursive functions).',
          },
          {
            id: 3,
            text: 'Why does a **multi-tape Turing Machine** recognize the exact same class of languages as a **single-tape Turing Machine**?',
            difficulty: 'Easy',
            hint: 'Concatenate the $k$ tapes onto 1 tape using `#` delimiters and dotted symbols for head positions.',
            solution: 'A single-tape TM simulates $k$ tapes by storing all $k$ tape contents sequentially separated by `#` markers and marking each virtual head position with a dotted symbol $\\dot{a}$. Each multi-tape step takes $O(S)$ sweeps on the single tape, preserving computability.',
          },
          {
            id: 4,
            text: 'What is a **Universal Turing Machine (UTM)**?',
            difficulty: 'Easy',
            hint: 'Stored-program computer concept!',
            solution: 'A Universal Turing Machine $U$ takes an encoding $\\langle M, w \\rangle$ of an arbitrary TM $M$ and input $w$ on its tape and simulates $M$ step-by-step on $w$, accepting iff $M$ accepts $w$. This proves $A_{\\text{TM}}$ is Turing-recognizable.',
          },
          {
            id: 5,
            text: 'Order the Chomsky Hierarchy language classes from strictly smallest to strictly largest: **DCFL, Regular, RE, Decidable, CFL, Context-Sensitive**.',
            difficulty: 'Easy',
            hint: 'Recall LBA = Context-Sensitive.',
            solution: '$\\text{Regular} \\subsetneq \\text{DCFL} \\subsetneq \\text{CFL} \\subsetneq \\text{Context-Sensitive (LBA)} \\subsetneq \\text{Decidable (R)} \\subsetneq \\text{RE}$.',
          },
          {
            id: 6,
            text: 'Design a **Turing Machine** (high-level or transition description) deciding $L = \\{a^n b^n c^n \\mid n \\ge 1\\}$.',
            difficulty: 'Medium',
            hint: 'Zig-zag across the tape crossing off one `a` $\\to X$, one `b` $\\to Y$, one `c` $\\to Z$ per pass.',
            solution: '1. Verify format matches $a^+ b^+ c^+$ (optional initial scan, or check during sweeps).\n2. Sweep left-to-right: mark first unmarked `a` as `X`, scan right past `Y`s to first `b` $\\to$ `Y`, scan right past `Z`s to first `c` $\\to$ `Z`.\n3. Rewind to leftmost `X` and repeat. When no unmarked `a` remains, scan right to confirm no unmarked `b` or `c` remains; if none, ACCEPT, else REJECT.',
          },
          {
            id: 7,
            text: 'Prove that **$L$ is decidable if and only if both $L$ and $\\overline{L}$ are Turing-recognizable** ($\\mathbf{R} = \\mathbf{RE} \\cap \\mathbf{co\\text{-}RE}$).',
            difficulty: 'Medium',
            hint: 'Run recognizers $M_1$ for $L$ and $M_2$ for $\\overline{L}$ side-by-side (dovetailing step-by-step).',
            solution: '($\\Rightarrow$) If $M$ decides $L$, $M$ recognizes $L$, and flipping $q_{\\text{acc}} \\leftrightarrow q_{\\text{rej}}$ gives a decider (hence recognizer) for $\\overline{L}$.\n($\\Leftarrow$) Let $M_1$ recognize $L$ and $M_2$ recognize $\\overline{L}$. Build decider $D(w)$ that simulates 1 step of $M_1(w)$, then 1 step of $M_2(w)$ alternatingly. For every $w$, either $w \\in L$ or $w \\in \\overline{L}$, so **exactly one** of $M_1, M_2$ is guaranteed to halt and accept in finite steps! $D$ outputs ACCEPT if $M_1$ accepts and REJECT if $M_2$ accepts.',
          },
          {
            id: 8,
            text: 'Use Cantor\'s argument to prove that **unrecognizably non-computable languages exist** (there are languages with NO Turing Machine).',
            difficulty: 'Medium',
            hint: 'Compare the cardinality of all Turing Machines vs. the cardinality of all languages over $\\{0, 1\\}$.',
            solution: 'Every TM has a finite string encoding $\\langle M \\rangle \\in \\{0, 1\\}^*$, so the set of all TMs is **countably infinite** ($|\\text{TMs}| = \\aleph_0$). However, the set of all languages $\\mathcal{P}(\\{0, 1\\}^*)$ is in bijection with infinite binary sequences $\\{0,1\\}^\\mathbb{N}$, which is **uncountable** ($2^{\\aleph_0} > \\aleph_0$). Thus most languages cannot be recognized by any TM.',
          },
          {
            id: 9,
            text: 'Check closure properties of **Decidable (R)** vs **Recognizable (RE)** languages under Union, Intersection, Concatenation, Kleene Star, and **Complement**.',
            difficulty: 'Medium',
            hint: 'Why does Complement break for RE, and why must Intersection/Union for RE avoid sequential execution?',
            solution: '- **Decidable (R)**: Closed under ALL 5 (Union, Intersection, Complement, Concatenation, Star).\n- **Recognizable (RE)**: Closed under Union (dovetail $M_1, M_2$!), Intersection (run $M_1$, then $M_2$), Concatenation (dovetail all splits $w = uv$), Star. **NOT closed under Complement**, because $A_{\\text{TM}} \\in \\mathbf{RE}$ while $\\overline{A_{\\text{TM}}} \\notin \\mathbf{RE}$!',
          },
          {
            id: 10,
            text: 'Explain why a **Nondeterministic Turing Machine (NTM)** can be simulated by a deterministic TM using **BFS over the computation tree** (and NOT DFS!).',
            difficulty: 'Medium',
            hint: 'What happens if the leftmost branch of an NTM loops forever while another branch accepts?',
            solution: 'If a deterministic TM used DFS on the NTM\'s computation tree, it could descend into an infinite non-accepting branch and hang forever, missing an accepting leaf on another branch! **BFS** explores the computation tree level-by-level (using tape 3 to store branch-choice addresses of length $1, 2, 3, \\dots$), guaranteeing it finds any finite-depth accepting node.',
          },
          {
            id: 11,
            text: 'Prove by **diagonalization** that $A_{\\text{TM}} = \\{\\langle M, w \\rangle \\mid M \\text{ is a TM and } M \\text{ accepts } w\\}$ is **undecidable**, and deduce $\\overline{A_{\\text{TM}}}$ is **not Turing-recognizable**.',
            difficulty: 'Exam-Level',
            hint: 'Assume decider $H(\\langle M, w \\rangle)$ exists, construct diagonalizer $D(\\langle M \\rangle) = \\neg H(\\langle M, \\langle M \\rangle \\rangle)$, and run $D(\\langle D \\rangle)$.',
            solution: 'Suppose TM $H$ decides $A_{\\text{TM}}$ ($H$ always halts: accepts iff $M$ accepts $w$). Construct TM $D$ on input $\\langle M \\rangle$: run $H(\\langle M, \\langle M \\rangle \\rangle)$; if $H$ accepts, **reject**; if $H$ rejects, **accept**.\nNow run $D$ on its own encoding $\\langle D \\rangle$:\n- $D$ accepts $\\langle D \\rangle \\iff H$ rejects $\\langle D, \\langle D \\rangle \\rangle \\iff D$ does NOT accept $\\langle D \\rangle$. Contradiction!\nHence $A_{\\text{TM}}$ is undecidable. Since $A_{\\text{TM}} \\in \\mathbf{RE}$ (via UTM) and $A_{\\text{TM}} \\notin \\mathbf{R}$, Theorem ($\\mathbf{R} = \\mathbf{RE} \\cap \\mathbf{co\\text{-}RE}$) forces $\\overline{A_{\\text{TM}}} \\notin \\mathbf{RE}$.',
          },
          {
            id: 12,
            text: 'Prove via **mapping reduction** from $A_{\\text{TM}}$ that $E_{\\text{TM}} = \\{\\langle M \\rangle \\mid L(M) = \\emptyset\\}$ is **undecidable**.',
            difficulty: 'Exam-Level',
            hint: 'Construct a helper TM $M_w$ that ignores its input $x$ unless $x = w$ (or runs $M$ on fixed $w$ for any input $x$).',
            solution: 'Suppose TM $R$ decides $E_{\\text{TM}}$. Build decider $S$ for $A_{\\text{TM}}$ on input $\\langle M, w \\rangle$:\n1. Construct description $\\langle M_w \\rangle$ where $M_w(x)$ ignores $x$, simulates $M$ on $w$, and accepts iff $M$ accepts $w$.\n2. Note: if $M$ accepts $w$, $L(M_w) = \\Sigma^* \\neq \\emptyset$; if $M$ does not accept $w$, $L(M_w) = \\emptyset$.\n3. Run $R(\\langle M_w \\rangle)$: output **ACCEPT** if $R$ rejects ($L(M_w) \\neq \\emptyset$), and **REJECT** if $R$ accepts.\nSince $S$ decides $A_{\\text{TM}}$ (impossible), $E_{\\text{TM}}$ is undecidable.',
          },
          {
            id: 13,
            text: 'State and prove **Rice\'s Theorem**: every non-trivial property $\\mathcal{P}$ of the language $L(M)$ of a Turing Machine is undecidable.',
            difficulty: 'Exam-Level',
            hint: 'Assume $\\emptyset \\notin \\mathcal{P}$ (else consider $\\overline{\\mathcal{P}}$), pick any $M_1$ with $L(M_1) \\in \\mathcal{P}$, and reduce $A_{\\text{TM}}$ to $\\mathcal{P}$!',
            solution: 'Let $\\mathcal{P}$ be a non-trivial semantic property of RE languages ($\\mathcal{P} \\neq \\emptyset$ and $\\mathcal{P} \\neq \\mathbf{RE}$). WLOG assume $\\emptyset \\notin \\mathcal{P}$ (otherwise replace $\\mathcal{P}$ with its complement). Because $\\mathcal{P} \\neq \\emptyset$, pick some TM $M_1$ with $L(M_1) \\in \\mathcal{P}$.\nSuppose TM $R$ decides $\\mathcal{P}$. Given $\\langle M, w \\rangle$, build TM $M\'$ on input $x$:\n1. Simulate $M$ on $w$.\n2. If $M$ accepts $w$, then simulate $M_1$ on $x$ and output its result.\nIf $M$ accepts $w$, $L(M\') = L(M_1) \\in \\mathcal{P}$; otherwise $L(M\') = \\emptyset \\notin \\mathcal{P}$. Thus $R(\\langle M\' \\rangle)$ decides $A_{\\text{TM}}$, contradiction!',
          },
          {
            id: 14,
            text: 'Use **Rice\'s Theorem** (and check where it does NOT apply!) to classify which of these are decidable: (a) "$M$ has at least 5 states", (b) "$L(M)$ is regular", (c) "$M$ halts on input $w$ within 100 steps", (d) "$\\varepsilon \\in L(M)$".',
            difficulty: 'Exam-Level',
            hint: 'Rice\'s Theorem ONLY applies to properties of $L(M)$, NOT syntactic/time-bounded properties of $M$!',
            solution: '- (a) **Decidable** (syntactic property of $\\langle M \\rangle$, not of $L(M)$).\n- (b) **Undecidable** by Rice\'s Theorem ($\\{a^*\\}$ is regular, $\\{a^n b^n\\}$ is not; semantic non-trivial property of $L(M)$).\n- (c) **Decidable** (simulate $M(w)$ for at most 100 steps; bounded-time syntactic property, not purely a property of $L(M)$).\n- (d) **Undecidable** by Rice\'s Theorem ($\\{\\varepsilon\\}$ satisfies it, $\\emptyset$ does not; semantic non-trivial property of $L(M)$).',
          },
          {
            id: 15,
            text: 'Show why $EQ_{\\text{TM}} = \\{\\langle M_1, M_2 \\rangle \\mid L(M_1) = L(M_2)\\}$ is **neither RE nor co-RE**.',
            difficulty: 'Exam-Level',
            hint: 'Reduce BOTH $\\overline{A_{\\text{TM}}}$ and $A_{\\text{TM}}$ (or $E_{\\text{TM}}$ and $\\overline{E_{\\text{TM}}}$) to $EQ_{\\text{TM}}$!',
            solution: 'First note $E_{\\text{TM}} \\le_m EQ_{\\text{TM}}$ via $\\langle M \\rangle \\mapsto \\langle M, M_\\emptyset \\rangle$, and $\\overline{A_{\\text{TM}}} \\le_m E_{\\text{TM}}$ (hence $\\overline{A_{\\text{TM}}} \\le_m EQ_{\\text{TM}}$). Since $\\overline{A_{\\text{TM}}} \\notin \\mathbf{RE}$, $EQ_{\\text{TM}} \\notin \\mathbf{RE}$.\nSecond, reduce $A_{\\text{TM}} \\le_m \\overline{EQ_{\\text{TM}}}$ (or $\\overline{A_{\\text{TM}}} \\le_m \\overline{EQ_{\\text{TM}}}$ via $\\langle M, w \\rangle \\mapsto \\langle M_w, M_{\\Sigma^*} \\rangle$: if $M$ accepts $w$, $L(M_w)=\\Sigma^* = L(M_{\\Sigma^*})$, so $\\langle M_w, M_{\\Sigma^*} \\rangle \\in EQ_{\\text{TM}}$! Wait: that maps $A_{\\text{TM}} \\le_m EQ_{\\text{TM}}$, so $\\overline{A_{\\text{TM}}} \\le_m \\overline{EQ_{\\text{TM}}}$!). Because $\\overline{A_{\\text{TM}}} \\notin \\mathbf{RE}$, $\\overline{EQ_{\\text{TM}}} \\notin \\mathbf{RE}$ too. Thus $EQ_{\\text{TM}} \\notin \\mathbf{RE} \\cup \\mathbf{co\\text{-}RE}$.',
          },
        ],
      },
    ],
  },

  {
    id: 'csl321',
    code: 'CSL321',
    name: 'Design & Analysis of Algorithms',
    type: 'DC',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'cse',
    semesterNumber: 5,
    topics: [
      {
        id: 'csl321-divide-conquer',
        title: 'Divide & Conquer',
        order: 1,
        estimatedTime: 50,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: '2.4.1 Masters Theorem in Algorithms for Dividing Function #1',
            embedUrl: 'https://www.youtube.com/embed/OynWkEj0S-s?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=OynWkEj0S-s',
            duration: '16:50',
            instructor: 'Abdul Bari',
          },
          {
            platform: 'YouTube',
            title: '2.9 Strassens Matrix Multiplication',
            embedUrl: 'https://www.youtube.com/embed/0oJyNmEbS4w?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=0oJyNmEbS4w',
            duration: '23:40',
            instructor: 'Abdul Bari',
          },
        ],
        quickFormulas: `**Divide & Conquer Classics & Master Theorem:**
- **Master Theorem**: $T(n) = a T(n/b) + \\Theta(n^d \\log^k n)$, $c_{\\text{crit}} = \\log_b a$:
  1. $d < c_{\\text{crit}} \\implies \\Theta(n^{\\log_b a})$
  2. $d = c_{\\text{crit}} \\implies \\Theta(n^d \\log^{k+1} n)$
  3. $d > c_{\\text{crit}}$ (+ regularity) $\\implies \\Theta(n^d \\log^k n)$
- **Karatsuba Multiplication**: $3$ sub-multiplies of size $n/2$: $T(n) = 3T(n/2) + \\Theta(n) = \\Theta(n^{\\log_2 3}) \\approx O(n^{1.585})$.
- **Strassen's Matrix Multiply**: $7$ sub-multiplies of size $n/2$: $T(n) = 7T(n/2) + \\Theta(n^2) = \\Theta(n^{\\log_2 7}) \\approx O(n^{2.807})$.
- **Median-of-Medians Selection**: $T(n) = T(n/5) + T(7n/10) + \\Theta(n) = \\Theta(n)$ worst-case!
- **Closest Pair of Points (2D)**: $T(n) = 2T(n/2) + \\Theta(n) = \\Theta(n \\log n)$ (strip check needs $\\le 7$ neighbors).`,
        lectureNotes: `### Divide & Conquer Algorithms

**Divide and Conquer (D&C)** solves a problem of size $n$ via three steps:
1. **Divide** the instance into $a$ smaller independent subproblems of size $n/b$.
2. **Conquer** each subproblem recursively until reaching a small base case.
3. **Combine** subproblem solutions in $f(n)$ time.

The resulting recurrence $T(n) = a T(n/b) + f(n)$ is governed by the **Master Theorem**, comparing the leaf count $n^{\\log_b a}$ against the combine cost $f(n)$.

#### 1. Algebraic Speedups: Karatsuba & Strassen
Naive grade-school $n$-bit integer multiplication requires $4$ half-size products ($T(n)=4T(n/2)+\\Theta(n) = \\Theta(n^2)$). **Karatsuba** computes $(a_1 2^{m} + a_0)(b_1 2^{m} + b_0)$ with only **3** recursive products using $(a_1+a_0)(b_1+b_0) - a_1 b_1 - a_0 b_0$, dropping complexity to $\\Theta(n^{1.585})$. Similarly, **Strassen's algorithm** reduces $2\\times 2$ block matrix products from $8$ to $7$, beating $O(n^3)$ to $O(n^{\\log_2 7}) \\approx O(n^{2.807})$.

#### 2. Linear-Time Order Statistics (BFPRT / Median of Medians)
Randomized Quickselect runs in $O(n)$ *expected* time, but degrades to $\\Theta(n^2)$ on adversarial pivots. Dividing into groups of $5$ and choosing the **median of group medians** guarantees a pivot strictly larger than $\\ge 30\\%$ and smaller than $\\ge 30\\%$ of elements, yielding $T(n) \\le T(n/5) + T(7n/10) + \\Theta(n) = \\Theta(n)$ deterministic worst-case time!

#### 3. Computational Geometry: Closest Pair of Points
Sorting points by $x$ and splitting at $x_{\\text{mid}}$ computes $\\delta = \\min(\\delta_L, \\delta_R)$. Across the dividing line, only points inside the $2\\delta$-wide strip sorted by $y$ need checking—and by a packing argument, each point compares against at most **7** subsequent points in the strip!

\`\`\`python
def karatsuba(x, y):
    if x < 10 or y < 10:
        return x * y
    m = max(x.bit_length(), y.bit_length()) // 2
    mask = (1 << m) - 1
    x1, x0 = x >> m, x & mask
    y1, y0 = y >> m, y & mask
    z2 = karatsuba(x1, y1)
    z0 = karatsuba(x0, y0)
    z1 = karatsuba(x1 + x0, y1 + y0) - z2 - z0
    return (z2 << (2 * m)) + (z1 << m) + z0
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Give the recurrence and tight $\\Theta$-complexity for **Binary Search**, **Merge Sort**, and **Karatsuba Multiplication**.',
            difficulty: 'Easy',
            hint: 'Count subproblems $a$, shrink factor $b$, and combine cost $f(n)$.',
            solution: '- **Binary Search**: $T(n) = T(n/2) + \\Theta(1) = \\Theta(\\log n)$.\n- **Merge Sort**: $T(n) = 2T(n/2) + \\Theta(n) = \\Theta(n \\log n)$.\n- **Karatsuba**: $T(n) = 3T(n/2) + \\Theta(n) = \\Theta(n^{\\log_2 3}) \\approx \\Theta(n^{1.585})$.',
          },
          {
            id: 2,
            text: 'How many recursive matrix multiplications of size $(n/2) \\times (n/2)$ does **Strassen\'s algorithm** perform compared to standard D&C matrix multiplication?',
            difficulty: 'Easy',
            hint: '$8$ vs. $7$.',
            solution: 'Standard block D&C performs **$8$** recursive multiplications ($O(n^3)$). **Strassen** reduces this to **$7$** multiplications (at the cost of $18$ matrix additions/subtractions), achieving $\\Theta(n^{\\log_2 7}) \\approx O(n^{2.807})$.',
          },
          {
            id: 3,
            text: 'What is the **inversion count** of an array, and how can Merge Sort count inversions in $O(n \\log n)$ time?',
            difficulty: 'Easy',
            hint: 'When merging sorted halves $L$ and $R$, if $R[j] < L[i]$, how many elements in $L$ form an inversion with $R[j]$?',
            solution: 'An inversion is a pair $(i, j)$ with $i < j$ and $A[i] > A[j]$. During Merge Sort\'s merge step, whenever $R[j] < L[i]$, every remaining element $L[i..\\text{mid}]$ is greater than $R[j]$, adding $(\\text{len}(L) - i)$ inversions in $O(1)$ per step, totaling $O(n \\log n)$.',
          },
          {
            id: 4,
            text: 'State the recurrence for **randomized Quickselect** on average vs. worst case.',
            difficulty: 'Easy',
            hint: 'Only ONE partition side is recursed into!',
            solution: 'Expected (average) case: $T(n) = T(n/2) + \\Theta(n) = \\Theta(n)$. Worst case (bad pivot every time): $T(n) = T(n-1) + \\Theta(n) = \\Theta(n^2)$.',
          },
          {
            id: 5,
            text: 'Why does the naive D&C **Closest Pair of Points** algorithm sort points by $y$-coordinate once before recursion instead of sorting inside every recursive call?',
            difficulty: 'Easy',
            hint: 'Compare $T(n) = 2T(n/2) + \\Theta(n \\log n)$ vs. $T(n) = 2T(n/2) + \\Theta(n)$.',
            solution: 'Sorting the $2\\delta$-strip inside every recursive call adds $\\Theta(n \\log n)$ combine work, worsening the runtime to $\\Theta(n \\log^2 n)$. Pre-sorting once by $y$ and filtering in $O(n)$ per call keeps combine work linear, yielding $O(n \\log n)$ total.',
          },
          {
            id: 6,
            text: 'Derive **Karatsuba\'s trick** for multiplying two 2-digit numbers $X = x_1 B + x_0$ and $Y = y_1 B + y_0$ using only **3 multiplications**.',
            difficulty: 'Medium',
            hint: 'Compute $P_1 = x_1 y_1$, $P_2 = x_0 y_0$, and $P_3 = (x_1 + x_0)(y_1 + y_0)$.',
            solution: 'Observe $X Y = x_1 y_1 B^2 + (x_1 y_0 + x_0 y_1) B + x_0 y_0$.\nCompute $P_1 = x_1 y_1$, $P_2 = x_0 y_0$, and $P_3 = (x_1 + x_0)(y_1 + y_0) = x_1 y_1 + x_1 y_0 + x_0 y_1 + x_0 y_0$.\nThen the cross term is simply $P_3 - P_1 - P_2$, giving $X Y = P_1 B^2 + (P_3 - P_1 - P_2) B + P_2$ with 3 multiplications.',
          },
          {
            id: 7,
            text: 'In the **Median-of-Medians** selection algorithm (groups of $5$), prove why at least $\\frac{3n}{10} - 6$ elements are guaranteed to be $\\le$ the pivot (and $\\ge$ the pivot).',
            difficulty: 'Medium',
            hint: 'Half of the $\\lceil n/5 \\rceil$ group medians are $\\le$ the median-of-medians, and each such group contributes $3$ elements $\\le$ its median.',
            solution: 'There are $g = \\lceil n/5 \\rceil$ groups of $5$. At least $\\lceil g/2 \\rceil$ groups have their group median $\\le$ pivot $p$. Excluding the group containing $p$ and a possibly incomplete last group, at least $\\lceil g/2 \\rceil - 2$ full groups each have **3** elements $\\le$ their group median $\\le p$. That gives $3(\\lceil n/10 \\rceil - 2) \\ge \\frac{3n}{10} - 6$ elements $\\le p$, so at most $\\frac{7n}{10} + 6$ elements fall on the larger partition!',
          },
          {
            id: 8,
            text: 'Explain why **Median-of-Medians with group size $3$** fails to achieve $O(n)$ worst-case time, whereas **group size $5$** succeeds.',
            difficulty: 'Medium',
            hint: 'Compute the recurrence coefficients $\\frac{1}{3} + \\frac{2}{3}$ vs $\\frac{1}{5} + \\frac{7}{10}$.',
            solution: 'With group size $3$, finding the median of medians costs $T(n/3)$, and in the worst case each half of the groups contributes $2$ elements ($\\frac{2}{3}n$ remain), giving $T(n) = T(n/3) + T(2n/3) + \\Theta(n) = \\Theta(n \\log n)$! With group size $5$, $\\frac{1}{5} + \\frac{7}{10} = \\frac{9}{10} < 1$, so total work forms a convergent geometric series $\\Theta(n)$.',
          },
          {
            id: 9,
            text: 'Find the **Maximum Subarray Sum** of $[-2, 1, -3, 4, -1, 2, 1, -5, 4]$ using Divide & Conquer, and state its complexity vs Kadane\'s algorithm.',
            difficulty: 'Medium',
            hint: 'Max subarray lies either entirely in Left, entirely in Right, or crosses the midpoint.',
            solution: 'D&C checks max in left half, right half, and crossing subarray (extend left from `mid`, extend right from `mid+1`, add both) in $\\Theta(n)$ per level $\\implies \\Theta(n \\log n)$. For the array, crossing/optimal subarray is `[4, -1, 2, 1]` with sum **$6$**. (Kadane\'s DP solves it faster in $\\Theta(n)$.)',
          },
          {
            id: 10,
            text: 'Explain how **Fast Fourier Transform (FFT)** multiplies two degree-$n$ polynomials in $O(n \\log n)$ using Divide & Conquer.',
            difficulty: 'Medium',
            hint: 'Split $A(x) = A_{\\text{even}}(x^2) + x A_{\\text{odd}}(x^2)$ and evaluate at $2n$-th roots of unity $\\omega_k$.',
            solution: 'Represent polynomials by point-value pairs at the $N$-th complex roots of unity ($N \\ge 2n$ power of 2). Exploiting symmetry $\\omega_{k + N/2}^2 = \\omega_k^2$, evaluating $A(x)$ at $N$ roots reduces to two size-$N/2$ evaluations ($A_{\\text{even}}, A_{\\text{odd}}$) combined in $\\Theta(N)$ butterfly operations: $T(N) = 2T(N/2) + \\Theta(N) = \\Theta(N \\log N)$. Multiply pointwise in $O(N)$ and run Inverse FFT in $O(N \\log N)$.',
          },
          {
            id: 11,
            text: 'In the **Closest Pair of Points** algorithm, prove rigorously using a $\\delta/2 \\times \\delta/2$ grid argument why each point in the $2\\delta$-strip only needs to be compared with at most **7** subsequent points sorted by $y$.',
            difficulty: 'Exam-Level',
            hint: 'Partition the $\\delta \\times 2\\delta$ rectangle above point $p$ into eight $(\\delta/2) \\times (\\delta/2)$ squares.',
            solution: 'Let $p$ be a strip point with $y$-coordinate $y_0$. Any candidate point $q$ above $p$ within distance $< \\delta$ must lie inside a $2\\delta \\times \\delta$ rectangle $[x_{\\text{mid}} - \\delta, x_{\\text{mid}} + \\delta] \\times [y_0, y_0 + \\delta]$. Partition this rectangle into **8** squares of side $\\delta/2$ (four on the left of $x_{\\text{mid}}$, four on the right). Because every two points on the *same* side of $x_{\\text{mid}}$ are at distance $\\ge \\delta$ (by recursive definitions of $\\delta_L, \\delta_R \\ge \\delta$), and the diagonal of a $(\\delta/2)\\times(\\delta/2)$ square is $\\frac{\\delta}{\\sqrt{2}} < \\delta$, **each square can hold at most 1 point**! Excluding $p$\'s own occupied square, at most **7** other points can occupy the remaining squares.',
          },
          {
            id: 12,
            text: 'Prove that for **Median-of-Medians**, $T(n) \\le T(\\lfloor n/5 \\rfloor) + T(\\lfloor 7n/10 \\rfloor + 6) + c n$ solves to **$T(n) = O(n)$** by constructive induction (substitution).',
            difficulty: 'Exam-Level',
            hint: 'Assume $T(k) \\le d k$ for $k < n$ (with a base threshold $n_0$, say $n \\ge 140$) and solve for $d$ in terms of $c$.',
            solution: 'Suppose $T(k) \\le d k$ for all $k < n$, and assume $n \\ge 140$. Substituting into the recurrence:\n$T(n) \\le d \\lfloor n/5 \\rfloor + d (7n/10 + 6) + c n \\le d \\left(\\frac{9}{10}n + 6\\right) + c n = d n - \\left(\\frac{1}{10} d n - 6d - c n\\right)$.\nWe need $\\frac{1}{10} d n - 6d - c n \\ge 0 \\iff d (\\frac{n}{10} - 6) \\ge c n$. For $n \\ge 140$, $\\frac{n}{10} - 6 \\ge \\frac{n}{20}$, so choosing $d = 20 c$ satisfies $d (\\frac{n}{20}) = c n$, completing the induction! For $n < 140$, $T(n) = O(1)$, so $T(n) = O(n)$.',
          },
          {
            id: 13,
            text: 'Given two sorted arrays $A$ (size $m$) and $B$ (size $n$), design an **$O(\\log(\\min(m, n)))$** Divide & Conquer algorithm to find the **median** of $A \\cup B$.',
            difficulty: 'Exam-Level',
            hint: 'Binary search on the partition index $i \\in [0, m]$ of the *smaller* array $A$, setting $j = \\frac{m+n+1}{2} - i$ in $B$.',
            solution: 'Ensure $m \\le n$ by swapping if needed. Binary search $i \\in [0, m]$ where $i$ elements of $A$ and $j = \\lfloor(m+n+1)/2\\rfloor - i$ elements of $B$ go into the left half.\nPartition is valid iff $A[i-1] \\le B[j]$ AND $B[j-1] \\le A[i]$ (using $\\pm\\infty$ at boundaries).\n- If $A[i-1] > B[j]$, move $i$ left ($\\text{hi} = i - 1$).\n- Else if $B[j-1] > A[i]$, move $i$ right ($\\text{lo} = i + 1$).\n- Else return $\\max(A[i-1], B[j-1])$ (odd total) or $\\frac{1}{2}(\\max(A[i-1], B[j-1]) + \\min(A[i], B[j]))$ (even). Each binary search step takes $O(1)$, so total time is $O(\\log(\\min(m, n)))$.',
          },
          {
            id: 14,
            text: 'Compare the **comparison lower bound $\\Omega(n \\log n)$** for sorting with D&C algorithms, and prove why any comparison-based sorting algorithm needs at least $\\lceil \\log_2(n!) \\rceil$ comparisons in the worst case.',
            difficulty: 'Exam-Level',
            hint: 'Use a binary **decision tree** whose leaves correspond to all $n!$ possible input permutations.',
            solution: 'Any deterministic comparison sort corresponds to a binary tree where each internal node performs one comparison ($a_i \\le a_j$) and each leaf outputs a permutation. Because all $n!$ permutations of $n$ distinct elements must appear as distinct reachable leaves, a binary tree of height $h$ has at most $2^h$ leaves: $2^h \\ge n! \\implies h \\ge \\log_2(n!)$. By Stirling\'s approximation $\\log_2(n!) = n \\log_2 n - n \\log_2 e + O(\\log n) = \\Omega(n \\log n)$. Merge Sort matches this lower bound.',
          },
          {
            id: 15,
            text: 'Suppose you multiply an $n \\times n^2$ matrix by an $n^2 \\times n$ matrix. Compare standard multiplication cost vs. blocking into $n \\times n$ blocks using Strassen.',
            difficulty: 'Exam-Level',
            hint: 'Split into $n$ pairs of $n \\times n$ matrix multiplications!',
            solution: 'Standard naive multiplication of $(n \\times n^2) \\cdot (n^2 \\times n)$ takes $n \\cdot n^2 \\cdot n = \\Theta(n^4)$ scalar ops. By partitioning the middle $n^2$ dimension into $n$ blocks of size $n \\times n$ ($A = [A_1 \\mid \\dots \\mid A_n]$, $B = [B_1; \\dots; B_n]$), the product is $\\sum_{k=1}^n A_k B_k$: $n$ multiplications of $n \\times n$ matrices! Using Strassen on each $n \\times n$ block costs $n \\cdot O(n^{\\log_2 7}) = O(n^{1 + \\log_2 7}) \\approx O(n^{3.807})$, strictly faster than $\\Theta(n^4)$.',
          },
        ],
      },
      {
        id: 'csl321-greedy',
        title: 'Greedy',
        order: 2,
        estimatedTime: 50,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: '3.1 Knapsack Problem - Greedy Method',
            embedUrl: 'https://www.youtube.com/embed/oTTzNMHM05I?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=oTTzNMHM05I',
            duration: '15:30',
            instructor: 'Abdul Bari',
          },
          {
            platform: 'YouTube',
            title: 'L-4.3: Huffman Coding Algorithm in Hindi with Example | Greedy Techniques(Algorithm)',
            embedUrl: 'https://www.youtube.com/embed/uDS8AkTAcIU?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=uDS8AkTAcIU',
            duration: '12:30',
            instructor: 'Gate Smashers',
          },
        ],
        quickFormulas: `**Greedy Choice, Exchange Argument & Classics:**
- **Two Required Properties**:
  1. **Greedy Choice Property**: A locally optimal choice belongs to *some* globally optimal solution.
  2. **Optimal Substructure**: Remaining subproblem after greedy choice is optimal.
- **Classic Optimal Greedy Algorithms**:
  - **Activity Selection / Interval Scheduling**: Sort by **earliest finish time** $f_i$ ($O(n \\log n)$).
  - **Interval Partitioning (Min Classrooms)**: Sort by earliest start time; assign min-heap of finish times (= max overlap depth).
  - **Fractional Knapsack**: Sort by value/weight ratio $v_i / w_i$ descending ($O(n \\log n)$).
  - **Huffman Coding**: Repeatedly merge two lowest-frequency nodes ($O(n \\log n)$ via min-heap); optimal prefix-free code minimizing $\\sum f_i \\ell_i$.
  - **Minimizing Lateness**: Earliest Deadline First (EDF), sorting by $d_i$ ascending.`,
        lectureNotes: `### Greedy Algorithms & Exchange Proofs

A **greedy algorithm** builds a solution incrementally by always making the choice that looks best at the current step without reconsidering past choices. While greedy heuristics fail on NP-hard or interdependent problems (e.g., 0/1 Knapsack, arbitrary coin systems), they yield fast $O(n \\log n)$ *exact* solutions whenever two conditions hold: **Greedy Choice Property** and **Optimal Substructure**.

#### 1. Proving Greedy Optimality (Exchange & Stays-Ahead Arguments)
Never trust greedy intuition without proof! Two standard proof templates exist:
1. **Greedy Stays Ahead**: Show by induction that at every step $k$, the greedy partial solution is at least as good as (e.g., finishes no later than) step $k$ of *any* optimal solution $O$.
2. **Exchange Argument**: Take an arbitrary optimal solution $O$ differing from greedy $G$, and iteratively swap $O$'s choice for $G$'s greedy choice without worsening the objective cost, proving $G$ matches $O$.

#### 2. Canonical Greedy Algorithms
- **Interval Scheduling**: Selecting max non-overlapping intervals requires sorting by **earliest finish time** $f_i$ (sorting by start time or shortest duration fails!).
- **Huffman Coding**: Builds an optimal **prefix-free binary tree** by repeatedly merging the two smallest character frequencies $f_x + f_y$ in a min-heap, minimizing expected code length $\\sum p_i \\ell_i$ (approaching Shannon entropy).
- **Job Sequencing with Deadlines**: Sort jobs by profit descending and place each job in the latest available slot $\\le d_i$ (accelerated to $O(n \\log n)$ or $O(n \\alpha(n))$ with Disjoint-Set Union).
- **Matroid Theory (Unifying Framework)**: Whenever a subset optimization problem forms a **matroid** $(E, \\mathcal{I})$ (hereditary and exchange properties), sorting elements by weight and greedily adding feasible elements is *provably optimal*—unifying Kruskal's MST and unit-time job scheduling under one theorem. Always double-check greedy heuristics against small counterexamples before trusting intuition.

\`\`\`python
import heapq

def huffman_cost(freqs):
    """Return minimum weighted external path length sum(f_i * depth_i)."""
    heap = list(freqs)
    heapq.heapify(heap)
    total = 0
    while len(heap) > 1:
        a = heapq.heappop(heap)
        b = heapq.heappop(heap)
        total += a + b
        heapq.heappush(heap, a + b)
    return total
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'For **Activity Selection (Interval Scheduling)**, give counterexamples showing why sorting by (a) **earliest start time** and (b) **shortest duration** can fail to maximize the number of activities.',
            difficulty: 'Easy',
            hint: 'One long early job vs. many short jobs; one short job straddling the boundary between two non-overlapping jobs.',
            solution: '(a) **Earliest start**: `[0, 100]` starts first and blocks `[1, 2], [3, 4], [5, 6]` (gives 1 instead of 3).\n(b) **Shortest duration**: `[4, 6]` (length 2) overlaps both `[1, 5]` and `[5, 9]` (gives 1 instead of 2).',
          },
          {
            id: 2,
            text: 'Why is a **prefix-free code** (where no codeword is a prefix of another) needed in lossless compression, and how does a binary tree guarantee it?',
            difficulty: 'Easy',
            hint: 'Instantaneous decoding without delimiter bits!',
            solution: 'Prefix-free codes permit unambiguous left-to-right instantaneous decoding without separator symbols. Placing encoded symbols **exclusively at the leaves** of a binary tree guarantees no codeword is an ancestor (prefix) of another.',
          },
          {
            id: 3,
            text: 'Give an example of a coin denomination set where the greedy **Coin Change** algorithm fails to use the minimum number of coins.',
            difficulty: 'Easy',
            hint: 'Try denominations `{1, 3, 4}` for target `6`.',
            solution: 'With coins `{1, 3, 4}` and target `6`: Greedy picks `4 + 1 + 1` (**3 coins**), whereas optimal is `3 + 3` (**2 coins**).',
          },
          {
            id: 4,
            text: 'Solve **Fractional Knapsack** with capacity $W = 50$ and items $(v_1=60, w_1=10), (v_2=100, w_2=20), (v_3=120, w_3=30)$.',
            difficulty: 'Easy',
            hint: 'Sort by value-to-weight ratio $v_i / w_i$.',
            solution: 'Ratios: Item 1 = $6$, Item 2 = $5$, Item 3 = $4$.\nTake full Item 1 ($w=10, v=60$), full Item 2 ($w=20, v=100$), and $20/30$ of Item 3 ($w=20, v=80$). Max value = **$240$**.',
          },
          {
            id: 5,
            text: 'What are the two fundamental properties required for a greedy algorithm to yield a globally optimal solution?',
            difficulty: 'Easy',
            hint: 'Local choice + recursive structure.',
            solution: '1. **Greedy Choice Property**: A globally optimal solution can be reached by making a locally optimal choice.\n2. **Optimal Substructure**: An optimal solution to the problem contains optimal solutions to its subproblems.',
          },
          {
            id: 6,
            text: 'Build the **Huffman tree** and compute the total encoded bit length for frequencies `A: 5, B: 9, C: 12, D: 13, E: 16, F: 45`.',
            difficulty: 'Medium',
            hint: 'Repeatedly merge the two smallest nodes: `(5+9)=14`, `(12+13)=25`, `(14+16)=30`, `(25+30)=55`, `(45+55)=100`.',
            solution: 'Merges: `5+9=14`, `12+13=25`, `14+16=30`, `25+30=55`, `45+55=100`.\nLengths: `F:1`, `C:3`, `D:3`, `E:3`, `A:4`, `B:4`.\nTotal bits = $45(1) + 12(3) + 13(3) + 16(3) + 5(4) + 9(4) = 45 + 36 + 39 + 48 + 20 + 36 = \\mathbf{224}$ bits (vs $300$ fixed 3-bit).',
          },
          {
            id: 7,
            text: 'Solve **Job Sequencing with Deadlines** for jobs `(J1: d=2, p=100), (J2: d=1, p=19), (J3: d=2, p=27), (J4: d=1, p=25), (J5: d=3, p=15)` (each unit time).',
            difficulty: 'Medium',
            hint: 'Sort by profit descending (`J1, J3, J4, J2, J5`) and place each in the latest free slot $\\le d_i$.',
            solution: 'Sorted: `J1(100, d=2)`, `J3(27, d=2)`, `J4(25, d=1)`, `J2(19, d=1)`, `J5(15, d=3)`.\n- `J1` $\\to$ slot `[1,2]`.\n- `J3` $\\to$ slot `[0,1]` (`[1,2]` full).\n- `J4` skipped (slot `[0,1]` full).\n- `J2` skipped.\n- `J5` $\\to$ slot `[2,3]`.\nSchedule `[J3, J1, J5]`, max profit = $27 + 100 + 15 = \\mathbf{142}$.',
          },
          {
            id: 8,
            text: 'Explain the **Greedy Stays Ahead** proof that sorting by **earliest finish time** maximizes the number of non-overlapping intervals.',
            difficulty: 'Medium',
            hint: 'Compare the finish time $f(g_r)$ of the $r$-th greedy interval with $f(o_r)$ of the $r$-th optimal interval by induction on $r$.',
            solution: 'Let $g_1, \\dots, g_k$ be the greedy schedule and $o_1, \\dots, o_m$ be any optimal schedule sorted by finish time. Base $r=1$: $f(g_1) \\le f(o_1)$ by greedy choice. Inductive step: if $f(g_{r-1}) \\le f(o_{r-1}) \\le s(o_r)$, then $o_r$ is compatible with $g_{r-1}$ and was available to greedy at step $r$, so greedy picked $f(g_r) \\le f(o_r)$. If $m > k$, then $f(g_k) \\le f(o_k) \\le s(o_{k+1})$, meaning greedy could have picked $o_{k+1}$—contradicting termination! Thus $k = m$.',
          },
          {
            id: 9,
            text: 'In **Optimal File Merge Pattern**, merging files of sizes `[20, 30, 10, 5, 30]` costs $m + n$ record moves per merge. Find the minimum total moves.',
            difficulty: 'Medium',
            hint: 'Identical to Huffman tree internal node sum!',
            solution: 'Min-heap `[5, 10, 20, 30, 30]`:\n1. Merge `5 + 10 = 15` (heap `[15, 20, 30, 30]`)\n2. Merge `15 + 20 = 35` (heap `[30, 30, 35]`)\n3. Merge `30 + 30 = 60` (heap `[35, 60]`)\n4. Merge `35 + 60 = 95`.\nTotal cost = $15 + 35 + 60 + 95 = \\mathbf{205}$.',
          },
          {
            id: 10,
            text: 'Why is the **minimum number of classrooms** required to schedule all lectures equal to the **maximum overlap depth** $d$, and how does Interval Partitioning achieve $d$ in $O(n \\log n)$?',
            difficulty: 'Medium',
            hint: 'Sort by *start time* and track each classroom\'s end time in a min-heap.',
            solution: 'At any instant when $d$ lectures overlap, no two can share a room, so $\\ge d$ rooms are necessary. Sorting lectures by start time $s_i$: when scheduling lecture $i$, check the classroom with the *earliest* finish time (heap root). If it finishes $\\le s_i$, reuse it; otherwise open a new room. Whenever a new room $k$ is opened, all $k-1$ existing rooms are still busy at $s_i$, proving $k \\le d$.',
          },
          {
            id: 11,
            text: 'Prove the **Greedy Choice Property for Huffman Coding**: if $x, y$ are the two symbols with lowest frequencies, there exists an optimal prefix-free tree where $x$ and $y$ are **deepest siblings**.',
            difficulty: 'Exam-Level',
            hint: 'Take any optimal tree $T^*$, pick two deepest siblings $a, b$, and **exchange** $x \\leftrightarrow a$ and $y \\leftrightarrow b$—show $\\text{cost}(T\') \\le \\text{cost}(T^*)$.',
            solution: 'Let $T^*$ be an optimal tree and let $a, b$ be sibling leaves at maximum depth $d_{\\max}$ (every internal node in a full binary optimal tree has 2 children). WLOG $f_x \\le f_y$ and $f_a \\le f_b$, so $f_x \\le f_a$ and $f_y \\le f_b$. Swap $x$ with $a$ (then $y$ with $b$) to form $T\'$. The change in cost is:\n$\\text{cost}(T^*) - \\text{cost}(T\') = (f_a - f_x)(d_{\\max} - d(x)) + (f_b - f_y)(d_{\\max} - d(y)) \\ge 0$ because both differences are $\\ge 0$. Thus $T\'$ is also optimal with $x, y$ as deepest siblings!',
          },
          {
            id: 12,
            text: 'Prove via an **Exchange Argument** that **Earliest Deadline First (EDF)** minimizes the **maximum lateness** $L_{\\max} = \\max_i (f_i - d_i)$ for scheduling jobs $(t_i, d_i)$ on a single machine (no idle time needed).',
            difficulty: 'Exam-Level',
            hint: 'Show any optimal schedule with an **inversion** ($i$ before $j$ with $d_i > d_j$) can swap an *adjacent* inverted pair without increasing $L_{\\max}$.',
            solution: 'Any schedule with idle gaps can remove gaps without increasing completion times. If an optimal schedule $O$ has an inversion, it must contain an **adjacent** inverted pair $(i, j)$ with $i$ immediately before $j$ and $d_i > d_j$. Swap $i$ and $j$ to get $O\'$: only $i$ and $j$ change finish times. $j$ finishes earlier ($L\'_j < L_j$). $i$ now finishes at the old finish time $f_j$ of $j$: thus $L\'_i = f_j - d_i < f_j - d_j = L_j \\le L_{\\max}(O)$. Hence swapping never increases $L_{\\max}$; eliminating all inversions yields EDF as optimal.',
          },
          {
            id: 13,
            text: 'Show how **Disjoint-Set Union (DSU)** with path compression reduces **Job Sequencing with Deadlines** from $O(n^2)$ to nearly $O(n \\log n)$ (sorting bottleneck).',
            difficulty: 'Exam-Level',
            hint: 'For each time slot $t$, `find(t)` returns the latest free slot $\\le t$; assigning slot $s$ calls `union(s - 1, s)` so `find(s)` points to `find(s - 1)`.',
            solution: 'Maintain parent pointers over slots $0, 1, \\dots, D_{\\max}$ initialized to `parent[t] = t`. When placing job $i$ with deadline $d$, compute `s = find(min(d, n))`. If `s > 0`, schedule job $i$ in slot `s` and merge `parent[s] = find(s - 1)`. Using path compression, $n$ `find`/`union` operations take $O(n \\alpha(n))$ total time, leaving sorting ($O(n \\log n)$) as the sole bottleneck.',
          },
          {
            id: 14,
            text: 'For **Caching / Optimal Page Replacement (Belady\'s MIN)**, prove the greedy rule "evict the page whose next use is **farthest in the future**" minimizes page faults.',
            difficulty: 'Exam-Level',
            hint: 'Use a reduced exchange argument comparing a schedule that keeps the farthest-future page vs. Belady\'s schedule up to the next request for the evicted page.',
            solution: 'Suppose at a miss on page $p$, optimal schedule $O$ evicts $e \\neq f$ (where $f$ is Belady\'s farthest-future page). Modify $O$ into $O\'$ by evicting $f$ instead and keeping $e$ in cache, and otherwise mirroring $O$ until the next reference to $f$ or $e$ (whichever comes first; since $e$ appears before $f$, $e$ is requested first!). When $e$ is requested, $O\'$ gets a cache HIT while $O$ suffers a fault—at that moment $O\'$ can evict $f$ (or match $O$\'s cache state) without adding any fault, matching $O$ thereafter with $\\le$ total faults.',
          },
          {
            id: 15,
            text: 'Define a **Matroid** $(S, \\mathcal{I})$ and explain why the greedy algorithm finds a maximum-weight independent set for **any** positive weight function iff $(S, \\mathcal{I})$ satisfies the **Exchange Property** (connect to Kruskal\'s MST!).',
            difficulty: 'Exam-Level',
            hint: 'Hereditary + Exchange properties: if $|A| < |B|$ in $\\mathcal{I}$, $\\exists x \\in B \\setminus A$ such that $A \\cup \\{x\\} \\in \\mathcal{I}$.',
            solution: 'A **matroid** is a pair $(S, \\mathcal{I})$ where $\\mathcal{I} \\subseteq \\mathcal{P}(S)$ is (1) **hereditary** ($B \\in \\mathcal{I}, A \\subseteq B \\implies A \\in \\mathcal{I}$) and (2) satisfies the **exchange property** ($A, B \\in \\mathcal{I}, |A| < |B| \\implies \\exists x \\in B \\setminus A : A \\cup \\{x\\} \\in \\mathcal{I}$). By the **Rado-Edmonds Theorem**, greedy over elements sorted by descending weight is optimal for *every* weight function iff $(S, \\mathcal{I})$ is a matroid. For **graphic matroids** ($S = E$, $\\mathcal{I} =$ acyclic edge sets / forests), greedy max-weight or min-weight yields **Kruskal\'s MST algorithm**.',
          },
        ],
      },
      {
        id: 'csl321-dp',
        title: 'DP',
        order: 3,
        estimatedTime: 55,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: '4.3 Matrix Chain Multiplication - Dynamic Programming',
            embedUrl: 'https://www.youtube.com/embed/prx1psByp7U?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=prx1psByp7U',
            duration: '23:00',
            instructor: 'Abdul Bari',
          },
          {
            platform: 'YouTube',
            title: 'DP 1. Introduction to Dynamic Programming | Memoization | Tabulation | Space Optimization Techniques',
            embedUrl: 'https://www.youtube.com/embed/tyB0ztf0DNY?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=tyB0ztf0DNY',
            duration: '33:51',
            instructor: 'take U forward',
          },
        ],
        quickFormulas: `**Core DP Formulations & Complexities:**
- **Matrix Chain Multiplication (MCM)**:
  $$m[i, j] = \\min_{i \\le k < j} \\left(m[i, k] + m[k+1, j] + p_{i-1} p_k p_j\\right) \\quad O(n^3)$$
- **0/1 Knapsack** ($n$ items, capacity $W$):
  $$dp[i][w] = \\max(dp[i-1][w],\\; v_i + dp[i-1][w - w_i]) \\quad O(nW) \\text{ pseudo-polynomial}$$
- **Longest Common Subsequence (LCS)**: $O(mn)$ time, $O(\\min(m, n))$ space.
- **Edit Distance (Levenshtein)**: Insert, Delete, Replace in $O(mn)$.
- **LIS (Longest Increasing Subsequence)**: $O(n \\log n)$ via patience sorting / binary search over tails.
- **Held-Karp TSP (Bitmask DP)**: $dp[\\text{mask}][u] = \\min_{v \\in \\text{mask}} (dp[\\text{mask} \\setminus \\{u\\}][v] + w(v, u))$ in $O(n^2 2^n)$.`,
        lectureNotes: `### Dynamic Programming: Overlapping Subproblems, Interval DP & Bitmask DP

**Dynamic Programming (DP)** solves optimization and counting problems exhibiting two structural traits: **Optimal Substructure** (optimal global solution composes optimal subproblem solutions) and **Overlapping Subproblems** (recursive calls revisit the same states exponentially many times, avoided via **memoization** or bottom-up **tabulation**).

#### 1. Designing a DP Recurrence (4-Step Recipe)
1. **Define State**: What minimal parameters uniquely specify a subproblem (e.g., prefix $(i, j)$, interval $[i, j]$, bitmask $S$)?
2. **Transition**: Express $dp[\\text{state}]$ as $\\min / \\max / \\sum$ over smaller states.
3. **Base Cases & Topological Order**: Ensure dependencies are solved before dependents (e.g., increasing length $L = j - i + 1$ for Interval DP, descending weight loop for 1D 0/1 Knapsack).
4. **Space Optimization**: Rolling arrays reduce 2D $O(nW)$ or $O(mn)$ space to 1D $O(W)$ or $O(n)$.

#### 2. Interval DP & Matrix Chain Multiplication
When parenthesizing $A_1 A_2 \\dots A_n$ where $A_i$ is $p_{i-1} \\times p_i$, trying every split $k \\in [i, j-1]$ yields $O(n^3)$ time and $O(n^2)$ table space, saving orders of magnitude over the Catalan number $C_{n-1} = \\Omega(4^n / n^{3/2})$ brute-force parenthesizations.

#### 3. Pseudo-Polynomial Complexity & Bitmask DP
0/1 Knapsack runs in $O(nW)$, which is *exponential* in the input bit-length $\\log_2 W$ (**pseudo-polynomial**, hence weakly NP-complete). For small $n \\le 20$, **Bitmask DP** encodes subsets as integers $0 \\dots 2^n - 1$ to solve TSP in $O(n^2 2^n)$ instead of $O(n!)$.

\`\`\`python
def matrix_chain_order(p):
    """p has length n+1 where matrix i is p[i-1] x p[i]."""
    n = len(p) - 1
    dp = [[0] * n for _ in range(n)]
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            dp[i][j] = min(
                dp[i][k] + dp[k + 1][j] + p[i] * p[k + 1] * p[j + 1]
                for k in range(i, j)
            )
    return dp[0][n - 1]
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Distinguish between **Divide & Conquer** and **Dynamic Programming** with respect to subproblems.',
            difficulty: 'Easy',
            hint: 'Disjoint vs. overlapping subproblems.',
            solution: 'Divide & Conquer splits a problem into **disjoint/independent** subproblems (Merge Sort, Quick Sort). Dynamic Programming solves problems with **overlapping** subproblems by caching each subproblem result once instead of recomputing it exponentially many times.',
          },
          {
            id: 2,
            text: 'Why does **0/1 Knapsack** require DP whereas **Fractional Knapsack** is solved by Greedy?',
            difficulty: 'Easy',
            hint: 'Can you fill leftover capacity partially in 0/1 Knapsack?',
            solution: 'In 0/1 Knapsack, items cannot be broken, so choosing the highest value/weight item might waste remaining capacity that two smaller items could fill more profitably—violating the greedy choice property.',
          },
          {
            id: 3,
            text: 'Compare **Top-Down Memoization** and **Bottom-Up Tabulation**.',
            difficulty: 'Easy',
            hint: 'Recursion + cache vs. iterative loops.',
            solution: '**Memoization** runs recursive calls and caches computed states lazily (only visits reachable states, risks recursion stack overhead). **Tabulation** fills a table iteratively in topological order (no recursion overhead, easy 1D rolling-array space optimization).',
          },
          {
            id: 4,
            text: 'Compute the **LCS** length of `AGGTAB` and `GXTXAYB` using the DP recurrence.',
            difficulty: 'Easy',
            hint: 'Match `G`, `T`, `A`, `B`.',
            solution: 'Recurrence: $L[i,j] = 1 + L[i-1, j-1]$ if $X_i = Y_j$, else $\\max(L[i-1,j], L[i,j-1])$. Optimal LCS is `GTAB`, length **$4$**.',
          },
          {
            id: 5,
            text: 'Why is the $O(nW)$ complexity of **0/1 Knapsack** called **pseudo-polynomial** rather than truly polynomial?',
            difficulty: 'Easy',
            hint: 'How many bits does it take to write down the integer $W$?',
            solution: 'In complexity theory, input size is measured in bits: encoding $W$ takes $b = \\lceil \\log_2 W \\rceil$ bits. Thus $W = 2^b$ is **exponential** in the bit-length of the input, making $O(nW)$ exponential in input size when $W$ is large.',
          },
          {
            id: 6,
            text: 'Find the minimum scalar multiplications and optimal parenthesization for **Matrix Chain** with dimensions $p = [10, 30, 5, 60]$ ($A_1: 10\\times 30, A_2: 30\\times 5, A_3: 5\\times 60$).',
            difficulty: 'Medium',
            hint: 'Compare $(A_1 A_2) A_3$ vs. $A_1 (A_2 A_3)$.',
            solution: '- $(A_1 A_2) A_3$: $10\\cdot 30\\cdot 5 + 10\\cdot 5\\cdot 60 = 1500 + 3000 = \\mathbf{4500}$.\n- $A_1 (A_2 A_3)$: $30\\cdot 5\\cdot 60 + 10\\cdot 30\\cdot 60 = 9000 + 18000 = 27000$.\nOptimal cost = **$4500$** via $(A_1 A_2) A_3$.',
          },
          {
            id: 7,
            text: 'Write the 1D space-optimized $O(W)$ DP loop for **0/1 Knapsack** and explain why `w` MUST iterate **downward** (from $W$ to $w_i$), whereas **Unbounded Knapsack** iterates **upward**.',
            difficulty: 'Medium',
            hint: 'Which direction reads `dp[w - w_i]` from the *previous* item row vs. the *current* item row?',
            solution: 'In 0/1 Knapsack: `for w in range(W, w_i - 1, -1): dp[w] = max(dp[w], v_i + dp[w - w_i])`. Going **downward** ensures `dp[w - w_i]` still holds the value from item $i-1$ (each item used at most once). Going **upward** overwrites `dp[w - w_i]` first, allowing item $i$ to be reused multiple times (**Unbounded Knapsack**).',
          },
          {
            id: 8,
            text: 'Compute the **Edit Distance** between `kitten` and `sitting` using DP.',
            difficulty: 'Medium',
            hint: 'Substitute `k->s`, keep `i, t, t`, substitute `e->i`, keep `n`, insert `g`.',
            solution: 'Recurrence: $E[i,j] = E[i-1,j-1]$ if $s_i=t_j$, else $1 + \\min(E[i-1,j], E[i,j-1], E[i-1,j-1])$. Minimum edits: (1) `k -> s`, (2) `e -> i`, (3) insert `g` $\\implies$ Edit Distance = **$3$**.',
          },
          {
            id: 9,
            text: 'Solve **Rod Cutting** for length $n = 4$ with price table $p = [1: 1, 2: 5, 3: 8, 4: 9]$.',
            difficulty: 'Medium',
            hint: 'Compute $r[k] = \\max_{1 \\le i \\le k} (p[i] + r[k-i])$.',
            solution: '$r[0]=0$, $r[1]=1$, $r[2]=\\max(5, 1+1)=5$, $r[3]=\\max(8, 1+5, 5+1)=8$, $r[4]=\\max(9, 1+8, 5+5, 8+1)=\\mathbf{10}$ (cut into two pieces of length $2+2$).',
          },
          {
            id: 10,
            text: 'Design an $O(n \\log n)$ algorithm for **Longest Increasing Subsequence (LIS)** and explain what the `tails` array represents.',
            difficulty: 'Medium',
            hint: '`tails[k]` stores the *minimum possible ending element* of an increasing subsequence of length $k + 1$.',
            solution: 'Maintain `tails`, which is strictly increasing, so we can binary-search (`bisect_left`) the first index `idx` where `tails[idx] >= x` for each element `x` (extending `tails` if `x > tails[-1]`, else replacing `tails[idx] = x`). Replacing keeps future extension easiest without changing lengths. Time: $O(n \\log n)$, space: $O(n)$.',
          },
          {
            id: 11,
            text: 'Formulate **Optimal Binary Search Tree (OBST)** via Interval DP for keys $k_1 < \\dots < k_n$ with search probabilities $p_1, \\dots, p_n$ (successful only). Give the recurrence and Knuth\'s optimization speedup.',
            difficulty: 'Exam-Level',
            hint: 'When trying root $r \\in [i, j]$, every node in left and right subtrees goes 1 level deeper, adding $\\sum_{t=i}^j p_t$!',
            solution: 'Let $e[i, j]$ be min expected cost for keys $k_i \\dots k_j$, and $w(i, j) = \\sum_{t=i}^j p_t$. Choosing root $r \\in [i, j]$ gives left subtree $e[i, r-1]$, right subtree $e[r+1, j]$, and increases every key\'s depth by $1$:\n$$e[i, j] = \\min_{i \\le r \\le j} \\left(e[i, r-1] + e[r+1, j]\\right) + w(i, j).$$\nStandard evaluation takes $O(n^3)$. By **Knuth\'s Quadrangle Inequality Optimization**, the optimal root satisfies monotonicity $R[i, j-1] \\le R[i, j] \\le R[i+1, j]$, telescoping the inner loop to **$O(n^2)$** total!',
          },
          {
            id: 12,
            text: 'Given a tree with $n$ nodes and vertex weights $w(v)$, write a **Tree DP** in $O(n)$ time to compute the **Maximum Weight Independent Set** (no two adjacent nodes chosen).',
            difficulty: 'Exam-Level',
            hint: 'Track two states per subtree rooted at $u$: `dp[u][0]` ($u$ excluded) and `dp[u][1]` ($u$ included).',
            solution: 'Root tree arbitrarily and DFS post-order:\n- If $u$ is **included**: none of its children can be chosen: $dp[u][1] = w(u) + \\sum_{v \\in \\text{child}(u)} dp[v][0]$.\n- If $u$ is **excluded**: each child is independently included or excluded: $dp[u][0] = \\sum_{v \\in \\text{child}(u)} \\max(dp[v][0], dp[v][1])$.\nAnswer is $\\max(dp[\\text{root}][0], dp[\\text{root}][1])$ in $\\Theta(V+E) = O(n)$ time.',
          },
          {
            id: 13,
            text: 'Formulate the **Held-Karp Bitmask DP** for the Traveling Salesperson Problem (TSP) on $n$ cities, and compare its complexity against brute force.',
            difficulty: 'Exam-Level',
            hint: 'State $(S, u)$ = shortest path starting at city $0$, visiting subset $S$ ($0, u \\in S$), and ending at $u$.',
            solution: 'Base: $dp[\\{0\\}][0] = 0$, $dp[S][0] = \\infty$ for $|S| > 1$.\nTransition for $u \\in S, u \\neq 0$:\n$$dp[S][u] = \\min_{v \\in S \\setminus \\{u\\}} \\left(dp[S \\setminus \\{u\\}][v] + \\text{dist}(v, u)\\right).$$\nFinal tour: $\\min_{u \\neq 0} (dp[\\{0..n-1\\}][u] + \\text{dist}(u, 0))$.\nThere are $O(n 2^n)$ states each taking $O(n)$ transitions $\\implies \\mathbf{O(n^2 2^n)}$ time and $O(n 2^n)$ space—exponentially faster than $O(n!)$ brute force (e.g., for $n=20$, $4 \\times 10^8$ vs $2.4 \\times 10^{18}$).',
          },
          {
            id: 14,
            text: 'How do you solve **0/1 Knapsack** when $W$ is huge ($W \\le 10^9$) but item values are small ($\\sum v_i \\le 10^4$)? State the recurrence and complexity.',
            difficulty: 'Exam-Level',
            hint: 'Flip the DP state: instead of `dp[w] = max value`, define `dp[val] = min weight`!',
            solution: 'Define $dp[v]$ = **minimum total weight** needed to achieve exact value $v$ (initialized to $\\infty$, $dp[0] = 0$). For each item $(w_i, v_i)$ and $v = V_{\\max} \\dots v_i$: $dp[v] = \\min(dp[v], dp[v - v_i] + w_i)$. Answer is the largest $v$ with $dp[v] \\le W$. Runs in **$O(n \\sum v_i)$** time regardless of $W$ (also the key to the **FPTAS** for Knapsack by scaling down values!).',
          },
          {
            id: 15,
            text: 'Design **Hirschberg\'s Algorithm** trick to reconstruct the actual **LCS string** (not just its length!) in $O(mn)$ time and **$O(\\min(m, n))$ space**.',
            difficulty: 'Exam-Level',
            hint: 'Combine Divide & Conquer with 1D rolling-array LCS length: split string $X$ at $m/2$, compute forward LCS row on $X[0..m/2]$ and backward LCS row on $X[m/2..m]$, pick $k$ maximizing sum!',
            solution: '1. If $m = 1$, directly check if $X[0]$ appears in $Y$.\n2. Split $X$ at `mid = m // 2`. Compute the last DP row `L1` of $\\text{LCS}(X[0:\\text{mid}], Y)$ in $O(n)$ space, and the last DP row `L2` of $\\text{LCS}(\\text{rev}(X[\\text{mid}:]), \\text{rev}(Y))$ in $O(n)$ space.\n3. Find split `k` in $Y$ maximizing `L1[k] + L2[n - k]`.\n4. Recursively reconstruct $\\text{LCS}(X[0:\\text{mid}], Y[0:k]) + \\text{LCS}(X[\\text{mid}:], Y[k:])$.\nWork sums geometrically ($mn + \\frac{1}{2}mn + \\frac{1}{4}mn + \\dots = 2mn = O(mn)$), while peak space stays $O(\\min(m, n))$.',
          },
        ],
      },
      {
        id: 'csl321-graph-algos',
        title: 'Graph Algos',
        order: 4,
        estimatedTime: 55,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: '3.6 Dijkstra Algorithm - Single Source Shortest Path - Greedy Method',
            embedUrl: 'https://www.youtube.com/embed/XB4MIexjvY0?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=XB4MIexjvY0',
            duration: '18:35',
            instructor: 'Abdul Bari',
          },
          {
            platform: 'YouTube',
            title: 'G-47. Kruskal\'s Algorithm - Minimum Spanning Tree - C++ and Java',
            embedUrl: 'https://www.youtube.com/embed/DMnDM_sxVig?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=DMnDM_sxVig',
            duration: '13:11',
            instructor: 'take U forward',
          },
        ],
        quickFormulas: `**Advanced Graph Algorithms & Complexities:**
- **Bellman-Ford (SSSP with negative weights)**: $V-1$ passes relaxing all $E$ edges: **$O(VE)$**. Detects negative cycles on $V$-th pass.
- **Floyd-Warshall (APSP DP)**: $d[i][j] = \\min(d[i][j], d[i][k] + d[k][j])$, **$O(V^3)$**, detects negative cycle via $d[i][i] < 0$.
- **Johnson's APSP (Sparse graphs)**: Reweight edges $w\'(u, v) = w(u, v) + h(u) - h(v) \\ge 0$ via 1 Bellman-Ford + $V$ Dijkstras: **$O(V^2 \\log V + VE)$**.
- **Max-Flow Min-Cut Theorem**: Max $s$-$t$ flow value = Min $s$-$t$ cut capacity!
  - **Ford-Fulkerson**: $O(E \\cdot |f^*|)$ (can diverge on irrational capacities!).
  - **Edmonds-Karp (BFS augmenting paths)**: **$O(V E^2)$** strongly polynomial.
  - **Dinic's**: $O(V^2 E)$ general, **$O(E\\sqrt{V})$** on unit/bipartite networks.
- **Tarjan / Kosaraju SCC**: **$O(V + E)$** to decompose directed graph into DAG of Strongly Connected Components.`,
        lectureNotes: `### Advanced Graph Algorithms: APSP, Network Flow & SCC

Beyond basic BFS, DFS, MST, and Dijkstra, real-world routing, logistics, and static analysis rely on negative-weight shortest paths, All-Pairs Shortest Paths (APSP), Network Flows, and Strongly Connected Components (SCCs).

#### 1. Negative Weights & All-Pairs Shortest Paths
- **Bellman-Ford**: Relaxes every edge $V-1$ times in $O(VE)$. If any edge still relaxes on the $V$-th pass, a **negative-weight cycle** is reachable from $s$.
- **Floyd-Warshall**: Computes all-pairs shortest distances in $O(V^3)$ via intermediate-vertex DP: $d^{(k)}[i][j] = \\min(d^{(k-1)}[i][j], d^{(k-1)}[i][k] + d^{(k-1)}[k][j])$ (outer loop **must** be $k$!).
- **Johnson's Algorithm**: Adds a dummy source $q$ with $0$-weight edges, runs Bellman-Ford once to get potentials $h(v)$, reweights edges $w\'(u,v) = w(u,v) + h(u) - h(v) \\ge 0$, and runs Dijkstra from every vertex in $O(VE + V^2 \\log V)$.

#### 2. Maximum Flow & Minimum Cut
In a directed capacity network $G=(V,E,c)$, **Ford-Fulkerson** repeatedly pushes flow along **augmenting paths** in the **residual graph** $G_f$ (including backward edges of capacity $f(u,v)$ so mistakes can be undone!). By the **Max-Flow Min-Cut Theorem**, flow is maximum iff no $s$-$t$ augmenting path exists in $G_f$, equaling the minimum $s$-$t$ cut capacity. Using BFS (**Edmonds-Karp**) guarantees $O(VE^2)$ strongly polynomial runtime.

#### 3. Strongly Connected Components (Kosaraju & Tarjan)
**Kosaraju's algorithm** runs DFS on $G$ to record finishing times, then runs DFS on $G^T$ in decreasing finish-time order to extract every SCC in $O(V+E)$ time.

\`\`\`python
from collections import deque

def edmonds_karp(cap, s, t):
    n = len(cap)
    flow = [[0] * n for _ in range(n)]
    total = 0
    while True:
        parent = [-1] * n
        parent[s] = s
        q = deque([(s, float('inf'))])
        aug = 0
        while q and aug == 0:
            u, pushed = q.popleft()
            for v in range(n):
                rem = cap[u][v] - flow[u][v]
                if parent[v] == -1 and rem > 0:
                    parent[v] = u
                    new_flow = min(pushed, rem)
                    if v == t:
                        aug = new_flow
                        break
                    q.append((v, new_flow))
        if aug == 0:
            break
        total += aug
        v = t
        while v != s:
            u = parent[v]
            flow[u][v] += aug
            flow[v][u] -= aug
            v = u
    return total
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Why can **Dijkstra\'s algorithm** fail when negative-weight edges are present, even if there are no negative cycles?',
            difficulty: 'Easy',
            hint: 'Dijkstra permanently locks/pops a vertex assuming later paths cannot become shorter.',
            solution: 'Dijkstra greedily finalizes `dist[u]` when `u` is popped from the min-heap, assuming all future edge additions are $\\ge 0$. A later path taking a large positive edge followed by a larger negative edge can undercut an already-finalized vertex.',
          },
          {
            id: 2,
            text: 'In **Floyd-Warshall**, why MUST the intermediate-vertex index `k` be the **outermost** loop (`for k ... for i ... for j`)?',
            difficulty: 'Easy',
            hint: 'DP state $d^{(k)}[i][j]$ requires all paths using vertices $\\{1..k-1\\}$ to be finalized before considering $k$.',
            solution: 'Floyd-Warshall transitions from $d^{(k-1)}$ to $d^{(k)}$ by allowing vertex $k$ as an intermediate node across *all* pairs $(i, j)$. Putting `i` or `j` outside would evaluate $d[i][k]$ or $d[k][j]$ before subpaths through smaller intermediate nodes were computed.',
          },
          {
            id: 3,
            text: 'State the **Max-Flow Min-Cut Theorem** and define a **residual edge**.',
            difficulty: 'Easy',
            hint: 'Forward residual capacity vs. backward (cancellation) residual capacity.',
            solution: 'The maximum value of an $s$-$t$ flow equals the minimum capacity over all $s$-$t$ cuts. For edge $(u,v)$ with capacity $c$ and flow $f$: the forward residual edge $(u,v)$ has capacity $c - f$, and the backward residual edge $(v,u)$ has capacity $f$ (allowing previously pushed flow to be rerouted).',
          },
          {
            id: 4,
            text: 'Give the time complexities of **Bellman-Ford**, **Floyd-Warshall**, **Edmonds-Karp**, and **Kosaraju\'s SCC**.',
            difficulty: 'Easy',
            hint: 'Recall $V, E$ bounds.',
            solution: 'Bellman-Ford: $O(VE)$; Floyd-Warshall: $O(V^3)$; Edmonds-Karp: $O(VE^2)$; Kosaraju\'s SCC: $O(V + E)$.',
          },
          {
            id: 5,
            text: 'What is the difference between a **Strongly Connected Component (SCC)** and a **Biconnected Component (BCC)**?',
            difficulty: 'Easy',
            hint: 'Directed reachability vs. undirected 2-vertex-connectivity.',
            solution: 'An **SCC** is a maximal subgraph of a **directed** graph where every vertex can reach every other vertex. A **BCC** is a maximal subgraph of an **undirected** graph with no articulation points (stays connected if any 1 vertex is deleted).',
          },
          {
            id: 6,
            text: 'Why does **Johnson\'s algorithm** reweight edges as $w\'(u,v) = w(u,v) + h(u) - h(v)$ instead of simply adding $+C$ to every edge weight?',
            difficulty: 'Medium',
            hint: 'Think about paths with different numbers of edges! Adding $+C$ penalizes longer-hop paths unevenly, whereas telescoping $h(u) - h(v)$ cancels out!',
            solution: 'Adding $+C$ to every edge adds $k C$ to a $k$-edge path, distorting shortest paths (a 10-edge path is penalized much more than a 2-edge path). With potential reweighting $w\'(u,v) = w(u,v) + h(u) - h(v)$, the weight of ANY path $p = v_0 \\to v_1 \\to \\dots \\to v_k$ telescopes to $w\'(p) = w(p) + h(v_0) - h(v_k)$, which only adds a constant depending on the endpoints—preserving exact shortest paths while ensuring $w\'(u,v) \\ge 0$ (by Bellman-Ford\'s triangle inequality $h(v) \\le h(u) + w(u,v)$)!',
          },
          {
            id: 7,
            text: 'Trace **Ford-Fulkerson** on a 4-vertex diamond network ($s \\to a: 100, s \\to b: 100, a \\to b: 1, a \\to t: 100, b \\to t: 100$) showing why **backward residual edges** are essential and how Edmonds-Karp avoids $200$ iterations.',
            difficulty: 'Medium',
            hint: 'If you greedily push $1$ unit along $s \\to a \\to b \\to t$, Ford-Fulkerson could alternate $a \\to b$ and $b \\to a$ 200 times!',
            solution: 'If an arbitrary augmenting path pushes $1$ unit along $s \\to a \\to b \\to t$, edge $(a, b)$ saturates; on the next step it could pick $s \\to b \\to a \\to t$ using backward edge $(b, a)$ to cancel flow on $(a,b)$—taking $200$ steps of $1$ unit each! **Edmonds-Karp** (shortest BFS augmenting path) picks 2-edge paths $s \\to a \\to t$ ($+100$) and $s \\to b \\to t$ ($+100$), reaching max flow **$200$** in just 2 augmentations.',
          },
          {
            id: 8,
            text: 'Show how to solve **Maximum Bipartite Matching** in $O(VE)$ (or $O(E\\sqrt{V})$) by reducing it to **Max Flow**.',
            difficulty: 'Medium',
            hint: 'Add super-source $S$ connected to $L$, edges $L \\to R$, and $R$ connected to super-sink $T$, all capacity $1$.',
            solution: 'Create source $S$ with directed edges $(S, u)$ of cap $1$ for all $u \\in L$; direct bipartite edges $(u, v)$ from $L$ to $R$ with cap $1$; add sink $T$ with directed edges $(v, T)$ of cap $1$ for all $v \\in R$. By the **Integrality Theorem** (since all capacities are integers), max flow produces an integer $0/1$ flow equal to the max matching size. Each Ford-Fulkerson augmentation runs in $O(E)$ at most $|M| \\le V/2$ times ($O(VE)$), or $O(E\\sqrt{V})$ via Dinic/Hopcroft-Karp.',
          },
          {
            id: 9,
            text: 'Explain **Tarjan\'s SCC algorithm** using `disc[u]` and `low[u]` in a single DFS pass.',
            difficulty: 'Medium',
            hint: 'Track the *active recursion stack* (`onStack`) so cross-edges to already-finished SCCs don\'t pollute `low[u]`.',
            solution: 'Maintain discovery time `disc[u]`, earliest reachable ancestor `low[u]`, and an explicit DFS stack `st` (`onStack[u]`). On edge $(u, v)$: if unvisited, recurse and set `low[u] = min(low[u], low[v])`; else if `onStack[v]`, set `low[u] = min(low[u], disc[v])` (ignore edges to popped/completed SCCs!). Whenever DFS finishes $u$ and `low[u] == disc[u]`, $u$ is an SCC root: pop vertices from `st` up to $u$ as one SCC. Runs in $O(V + E)$ in a single DFS.',
          },
          {
            id: 10,
            text: 'How do you find the **minimum $s$-$t$ vertex cut** (or maximum edge-disjoint paths) using Max-Flow Min-Cut?',
            difficulty: 'Medium',
            hint: 'Edge-disjoint = set all edge capacities to $1$; Vertex capacities = split every vertex $v$ into $v_{\\text{in}} \\xrightarrow{c(v)} v_{\\text{out}}$!',
            solution: '- **Max edge-disjoint paths** (Menger\'s theorem): Set every edge capacity to $1$; max flow equals max edge-disjoint $s$-$t$ paths.\n- **Min vertex cut / node capacities**: Replace each intermediate vertex $v$ with $v_{\\text{in}} \\to v_{\\text{out}}$ of capacity $1$ (or $c(v)$), redirecting incoming edges to $v_{\\text{in}}$ and outgoing edges from $v_{\\text{out}}$ with capacity $\\infty$.',
          },
          {
            id: 11,
            text: 'Prove why **Kosaraju\'s Two-Pass DFS** correctly extracts Strongly Connected Components in reverse topological order of the condensation DAG.',
            difficulty: 'Exam-Level',
            hint: 'Show that if $C_1 \\to C_2$ is an edge between two SCCs in $G$, then $\\max_{u \\in C_1} \\text{finish}(u) > \\max_{v \\in C_2} \\text{finish}(v)$.',
            solution: 'Suppose edge $(u, v)$ goes from SCC $C_1$ to SCC $C_2$ in $G$ (so no path goes from $C_2$ to $C_1$). In Pass 1 DFS on $G$:\n- Case 1: DFS visits $C_1$ before $C_2$. Then DFS explores all of $C_2$ before finishing $u \\in C_1$, so the max finish time in $C_1$ exceeds every finish time in $C_2$.\n- Case 2: DFS visits $C_2$ first. Since $C_2$ cannot reach $C_1$, all of $C_2$ finishes before $C_1$ is even entered! Again $\\max \\text{fin}(C_1) > \\max \\text{fin}(C_2)$.\nIn Pass 2 on $G^T$, edges flip ($C_2 \\to C_1$), and processing vertices by *decreasing* finish time starts at a **source SCC of $G$** (= **sink SCC of $G^T$**), so DFS cannot escape that SCC!',
          },
          {
            id: 12,
            text: 'Prove why **Edmonds-Karp** performs at most **$O(VE)$ augmenting paths** (yielding $O(VE^2)$ total runtime).',
            difficulty: 'Exam-Level',
            hint: 'Show two lemmas: (1) shortest-path distance $\\delta_f(s, v)$ in the residual graph **never decreases**, and (2) each edge can be **critical** (saturated) at most $V/2$ times.',
            solution: '1. **Monotonicity**: Because Edmonds-Karp always augments along a *shortest* (unweighted BFS) $s$-$t$ path, adding backward edges only adds edges going strictly backward along shortest-path levels ($\\delta_f(s, u) = \\delta_f(s, v) + 1$), so $\\delta_f(s, v)$ never decreases for any $v$.\n2. **Critical edge bound**: When edge $(u, v)$ is saturated (critical) on a shortest augmenting path, $\\delta_f(s, v) = \\delta_f(s, u) + 1$. Before $(u, v)$ can become critical *again*, flow must be pushed back along $(v, u)$ on a later shortest path, requiring $\\delta_{f\'}(s, u) = \\delta_{f\'}(s, v) + 1 \\ge \\delta_f(s, v) + 1 = \\delta_f(s, u) + 2$. Thus $\\delta(s, u)$ increases by $\\ge 2$ between successive saturations of $(u, v)$. Since $0 \\le \\delta(s, u) < V$, each of the $2E$ residual edges is critical $\\le V/2$ times $\\implies O(VE)$ augmentations $\\times O(E)$ BFS $= O(VE^2)$.',
          },
          {
            id: 13,
            text: 'Prove **Hall\'s Marriage Theorem** using the Max-Flow Min-Cut Theorem: a bipartite graph $G = (L \\cup R, E)$ has a matching saturating $L$ iff $|N(S)| \\ge |S|$ for every $S \\subseteq L$.',
            difficulty: 'Exam-Level',
            hint: 'Set capacities $(S, L) = 1$, $(R, T) = 1$, and $(L, R) = \\infty$! Examine the minimum cut $(A, B)$.',
            solution: 'Build the flow network with $c(S, u) = 1$ ($u \\in L$), $c(v, T) = 1$ ($v \\in R$), and $c(u, v) = \\infty$ for $(u, v) \\in E$. A saturating matching exists iff max flow $= |L|$ iff every $S$-$T$ cut $(A, B)$ has capacity $\\ge |L|$.\nSuppose $|N(S)| \\ge |S|$ for all $S \\subseteq L$, and take any finite-capacity cut $(A, B)$. Let $X = L \\cap A$. Because $(u, v) \\in E$ has capacity $\\infty$, no edge crosses from $X$ to $R \\cap B$, forcing $N(X) \\subseteq R \\cap A$. Thus the cut capacity counts edges $(S, L \\setminus X)$ plus $(R \\cap A, T)$: $c(A, B) \\ge |L \\setminus X| + |N(X)| = |L| - |X| + |N(X)| \\ge |L|$ (since $|N(X)| \\ge |X|$). Hence min-cut $= |L| =$ max-flow!',
          },
          {
            id: 14,
            text: 'How do you find a **minimum-weight cycle** (or detect if a vertex lies on a negative cycle) using **Bellman-Ford** and **Floyd-Warshall**, and distinguish **2-SAT** solvability in $O(V+E)$ via SCC?',
            difficulty: 'Exam-Level',
            hint: 'In 2-SAT, convert each clause $(a \\lor b)$ into implications $\\neg a \\to b$ and $\\neg b \\to a$, then run SCC!',
            solution: '1. **Floyd-Warshall negative cycle**: Vertex $i$ can reach and return through a negative cycle iff $d[i][i] < 0$; any $(u, v)$ with some $k$ having $d[u][k] < \\infty, d[k][v] < \\infty, d[k][k] < 0$ has distance $-\\infty$.\n2. **2-SAT via SCC**: Build implication graph with $2n$ vertices ($x_i, \\neg x_i$); clause $(a \\lor b)$ adds edges $\\neg a \\to b$ and $\\neg b \\to a$. Formula is satisfiable **iff** no variable $x_i$ and $\\neg x_i$ belong to the same SCC! Assign `x_i = True` iff $\\text{SCC}(x_i)$ comes *after* $\\text{SCC}(\\neg x_i)$ in topological order (all in $O(V + E)$).',
          },
          {
            id: 15,
            text: 'Give a counterexample where **Ford-Fulkerson** with irrational capacities fails to terminate (or converges to the *wrong* value $< \\text{max flow}$), and explain why **Dinic\'s / Edmonds-Karp** does not.',
            difficulty: 'Exam-Level',
            hint: 'Zwick\'s 1995 6-node network using the golden ratio $r = \\frac{\\sqrt{5}-1}{2}$ where $r^n = r^{n-2} - r^{n-1}$!',
            solution: 'Take 3 central edges of capacity $1, r, r^2$ ($r = \\frac{\\sqrt{5}-1}{2}$ satisfying $r^k = r^{k+1} + r^{k+2}$) and outer edges of large capacity $M$. Adversarially choosing augmenting paths sends flow $r^k$ alternatingly across the middle edges so capacities decay geometrically as $r^n \\to 0$, converging in the limit to $1 + \\sum r^k < 2M + 1$ without ever terminating! **Edmonds-Karp** (shortest augmenting path) and **Dinic\'s** (blocking flows on level graphs) depend *only* on $V$ and $E$ (strongly polynomial $O(VE^2)$ / $O(V^2 E)$), terminating on all real capacities.',
          },
        ],
      },
      {
        id: 'csl321-np-complete',
        title: 'NP-Complete',
        order: 5,
        estimatedTime: 55,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: '8. NP-Hard and NP-Complete Problems',
            embedUrl: 'https://www.youtube.com/embed/e2cF8a5aAhE?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=e2cF8a5aAhE',
            duration: '31:53',
            instructor: 'Abdul Bari',
          },
          {
            platform: 'YouTube',
            title: 'The greatest unsolved problem in computer science...',
            embedUrl: 'https://www.youtube.com/embed/x36UmiSiEzc?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=x36UmiSiEzc',
            duration: '7:05',
            instructor: 'Fireship',
          },
        ],
        quickFormulas: `**Complexity Classes & NP-Completeness Pipeline:**
- **Classes**: $\\mathbf{P} \\subseteq \\mathbf{NP} \\subseteq \\mathbf{PSPACE} \\subseteq \\mathbf{EXP}$. Also $\\mathbf{P} \\subseteq \\mathbf{NP} \\cap \\mathbf{co\\text{-}NP}$.
- **Polynomial-Time Reduction ($A \\le_p B$)**: Exists poly-time computable $f$ such that $x \\in A \\iff f(x) \\in B$.
- **NP-Hard**: $\\forall L \\in \\mathbf{NP}:\\; L \\le_p X$ (does NOT have to be in NP, e.g., Halting Problem!).
- **NP-Complete (NPC)**: $X \\in \\mathbf{NP}$ AND $X$ is **NP-Hard**.
- **Classic Reduction Chain**:
  $$\\text{Circuit-SAT} \\xrightarrow{\\text{Cook-Levin}} \\text{SAT} \\le_p \\text{3-SAT} \\le_p \\text{CLIQUE} \\le_p \\text{INDEP-SET} \\le_p \\text{VERTEX-COVER} \\le_p \\text{HAM-CYCLE} \\le_p \\text{TSP}$$
- **Approximation Ratio $\\rho$**: Minimization $C / C^* \\le \\rho$ (e.g., Vertex Cover $= 2$, Metric TSP $= 2$ or $1.5$ Christofides).`,
        lectureNotes: `### Computational Complexity: P, NP, NP-Completeness & Approximations

While **decidability** separates solvable problems from unsolvable ones, **complexity theory** asks which decidable problems are *tractable* ($O(n^k)$ polynomial time) versus intractable.

#### 1. Complexity Classes: P, NP, co-NP, NP-Hard, NP-Complete
- **P**: Decision problems solvable in polynomial time by a deterministic Turing Machine.
- **NP**: Decision problems solvable in polynomial time by a *nondeterministic* TM—equivalently, problems whose **YES**-instances have a polynomial-size **certificate (witness)** verifiable in deterministic polynomial time (e.g., a satisfying truth assignment for SAT, or a cycle for HAM-CYCLE).
- **co-NP**: Complements of NP problems (**NO**-instances have short proofs, e.g., TAUTOLOGY / UNSAT).
- **NP-Complete**: The hardest problems inside NP: $L \\in \\mathbf{NP}$ and every $A \\in \\mathbf{NP}$ reduces to $L$ ($A \\le_p L$). If *any* NPC problem is in P, then $\\mathbf{P} = \\mathbf{NP}$.

#### 2. Cook-Levin Theorem & Standard Reductions
In 1971, Stephen Cook and Leonid Levin proved **SAT** (Boolean Satisfiability) is NP-Complete by encoding an arbitrary NTM computation tableau directly into a polynomial-size Boolean CNF formula. From **3-SAT**, Karp's 21 reductions establish NP-completeness across graph theory (CLIQUE, VERTEX-COVER, 3-COLORING, HAM-CYCLE), scheduling, and arithmetic (SUBSET-SUM, PARTITION).

#### 3. Coping with NP-Hardness
When facing an NP-complete problem in practice, engineers use:
1. **Approximation Algorithms**: Guaranteed ratio $\\le \\rho$ (e.g., 2-approx Vertex Cover, 1.5-approx Metric TSP via Christofides, FPTAS for Knapsack). Some problems like General TSP (without triangle inequality) cannot be approximated within *any* constant factor unless $\\mathbf{P} = \\mathbf{NP}$, proved via **gap-preserving reductions** and the PCP theorem.
2. **Parameterized / Exact Exponential**: FPT $O(f(k) \\cdot n^c)$, Branch-and-Bound, Bitmask DP, and industrial SAT/ILP solvers. Always verify three steps when proving $X$ is NPC: show $X \\in \\mathbf{NP}$, pick a known NPC problem $Y$, and give a polynomial reduction $Y \\le_p X$ preserving YES/NO instances.

\`\`\`python
def approx_vertex_cover(edges):
    """2-approximation for Minimum Vertex Cover via Maximal Matching."""
    cover = set()
    remaining = set(edges)
    while remaining:
        u, v = next(iter(remaining))
        cover.update((u, v))
        remaining = {e for e in remaining if u not in e and v not in e}
    return cover
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Define **P**, **NP**, **NP-Hard**, and **NP-Complete**, and give an example of a problem that is **NP-Hard but NOT NP-Complete**.',
            difficulty: 'Easy',
            hint: 'Recall the Halting Problem (undecidable!) or optimization TSP.',
            solution: '- **P**: Decidable in deterministic polynomial time.\n- **NP**: Verifiable in deterministic polynomial time.\n- **NP-Hard**: At least as hard as every problem in NP ($\\forall L \\in \\mathbf{NP}, L \\le_p X$).\n- **NP-Complete**: Both in NP and NP-Hard.\nExample of NP-Hard but NOT NPC: **Halting Problem** ($\\notin \\mathbf{NP}$ because undecidable!) or **TSP Optimization** (not a decision problem).',
          },
          {
            id: 2,
            text: 'Why is **2-SAT** in **P**, whereas **3-SAT** is **NP-Complete**?',
            difficulty: 'Easy',
            hint: '2-SAT converts to directed graph SCCs; 3-SAT encodes 3-way disjunctions lacking pairwise implication structure.',
            solution: 'Every 2-CNF clause $(a \\lor b)$ gives two direct implications $(\\neg a \\to b)$ and $(\\neg b \\to a)$, reducing 2-SAT to $O(V+E)$ Strongly Connected Components. In 3-SAT, a clause $(a \\lor b \\lor c)$ does not decompose into single-literal implications, making satisfaction NP-Complete.',
          },
          {
            id: 3,
            text: 'In proving a new problem $X$ is **NP-Complete**, what are the **two steps** you must prove, and which direction MUST the reduction go?',
            difficulty: 'Easy',
            hint: 'To prove $X$ is hard, reduce *from* known NPC *to* $X$ ($\\text{NPC} \\le_p X$), NEVER $X \\le_p \\text{NPC}$!',
            solution: '1. Show **$X \\in \\mathbf{NP}$** (give a polynomial-size certificate + poly-time verifier).\n2. Pick a known NP-complete problem $A$ and construct a polynomial-time reduction **$A \\le_p X$** (proving $f$ runs in poly-time and $w \\in A \\iff f(w) \\in X$). Reducing $X \\le_p A$ only proves $X$ is *at most* as hard as $A$, not NP-hard!',
          },
          {
            id: 4,
            text: 'Explain why **Integer Linear Programming (ILP)** is NP-Complete, whereas **Linear Programming (LP)** over $\\mathbb{R}$ is in **P**.',
            difficulty: 'Easy',
            hint: '3-SAT easily encodes into $0/1$ integer constraints $x_i \\in \\{0, 1\\}$!',
            solution: 'LP optimizes over a convex polytope and is solvable in polynomial time (Ellipsoid / Interior-Point). Requiring variables to be integers ($x_i \\in \\{0, 1\\}$) breaks convexity and directly encodes SAT clauses (e.g., $x_1 + (1-x_2) + x_3 \\ge 1$), making ILP NP-Complete.',
          },
          {
            id: 5,
            text: 'What is the **Cook-Levin Theorem**, and why was it a watershed moment in computer science?',
            difficulty: 'Easy',
            hint: 'Proved the *first* NP-complete problem directly without reducing from another NPC problem.',
            solution: 'Cook (1971) and Levin (1973) proved **SAT is NP-Complete** directly from first principles by simulating any polynomial-time NTM computation tableau using Boolean formulas—providing the foundational root from which thousands of problems were proved NP-Complete via reductions.',
          },
          {
            id: 6,
            text: 'Give the polynomial-time reduction **CLIQUE $\\le_p$ INDEPENDENT SET $\\le_p$ VERTEX COVER** and prove all equivalences.',
            difficulty: 'Medium',
            hint: 'Take the complement graph $\\overline{G}$ for CLIQUE $\\leftrightarrow$ IS, and use $V \\setminus S$ for IS $\\leftrightarrow$ VC!',
            solution: '1. **CLIQUE $\\le_p$ IS**: $(G, k) \\mapsto (\\overline{G}, k)$. A subset $S \\subseteq V$ has all edges in $G$ (clique) iff $S$ has zero edges in $\\overline{G}$ (independent set).\n2. **IS $\\le_p$ VC**: $(G, k) \\mapsto (G, |V| - k)$. Claim: $S$ is an independent set iff $V \\setminus S$ is a vertex cover! Proof: No edge has both endpoints in $S$ $\\iff$ every edge has at least one endpoint outside $S$ (in $V \\setminus S$). Thus $\\max |\\text{IS}| \\ge k \\iff \\min |\\text{VC}| \\le |V| - k$.',
          },
          {
            id: 7,
            text: 'Prove **HAM-CYCLE $\\le_p$ TSP (Decision)**: given unweighted graph $G$ with $n$ vertices, construct a complete weighted graph $G\'$ and budget $B$ for TSP.',
            difficulty: 'Medium',
            hint: 'Set cost $1$ for edges in $G$ and cost $2$ (or $n+1$) for non-edges, with budget $B = n$!',
            solution: 'Construct complete graph $K_n$ with edge weights $w(u, v) = 1$ if $(u, v) \\in E(G)$ and $w(u, v) = 2$ if $(u, v) \\notin E(G)$, and set budget $B = n$. Any tour visits $n$ edges, each of weight $\\ge 1$. Thus a tour has total weight $\\le n$ **iff** every one of its $n$ edges has weight $1$, i.e., belongs to $E(G)$—forming a Hamiltonian cycle in $G$!',
          },
          {
            id: 8,
            text: 'What is the difference between **weakly NP-complete** and **strongly NP-complete** problems? Give one example of each.',
            difficulty: 'Medium',
            hint: 'Does the problem remain NP-hard even when all input numbers are encoded in **unary** (bounded by $\\text{poly}(n)$)?',
            solution: '- **Weakly NP-Complete**: NP-complete in binary encoding, but admits a **pseudo-polynomial** algorithm (polynomial when numbers are small / unary), e.g., **0/1 Knapsack**, **Subset Sum**, **Partition** ($O(nW)$).\n- **Strongly NP-Complete**: Remains NP-complete even when all numerical parameters are polynomial in $n$ (unary encoding), so NO pseudo-polynomial algorithm exists unless $\\mathbf{P} = \\mathbf{NP}$, e.g., **3-Partition**, **TSP**, **Vertex Cover**, **Clique**.',
          },
          {
            id: 9,
            text: 'Show why **2-approximation Metric TSP** (MST + preorder walk + shortcutting) requires the **Triangle Inequality**, and prove that general TSP has NO $\\rho$-approximation for ANY constant $\\rho$ unless $\\mathbf{P} = \\mathbf{NP}$.',
            difficulty: 'Medium',
            hint: 'For non-metric TSP, set non-edges in the HAM-CYCLE reduction to weight $\\rho \\cdot n + 1$!',
            solution: '1. **Metric TSP**: $w(\\text{MST}) \\le w(\\text{OPT})$, doubling MST edges gives Euler tour of cost $2 w(\\text{MST}) \\le 2 w(\\text{OPT})$, and shortcutting repeated vertices only *reduces* cost by the triangle inequality.\n2. **General TSP inapproximability**: In the HAM-CYCLE $\\to$ TSP reduction, set non-edges to weight $\\rho n + 1$ and $G$-edges to $1$. A Hamiltonian graph has OPT $= n$; a non-Hamiltonian graph has OPT $\\ge (n-1) + (\\rho n + 1) > \\rho n$. Any $\\rho$-approx algorithm would return $\\le \\rho n$ on YES-instances and $> \\rho n$ on NO-instances, solving HAM-CYCLE in P!',
          },
          {
            id: 10,
            text: 'Explain why if **$\mathbf{NP} \\neq \\mathbf{co\\text{-}NP}$**, then **$\mathbf{P} \\neq \\mathbf{NP}$** (and why **Prime Factorization** / **Graph Isomorphism** are interesting candidates in $\\mathbf{NP} \\cap \\mathbf{co\\text{-}NP}$).',
            difficulty: 'Medium',
            hint: 'Since $\\mathbf{P}$ is closed under complement, $\\mathbf{P} = \\mathbf{NP} \\implies \\mathbf{NP} = \\mathbf{co\\text{-}NP}$.',
            solution: 'Because $\\mathbf{P}$ is closed under complement ($\mathbf{P} = \\mathbf{co\\text{-}P}$), if $\\mathbf{P} = \\mathbf{NP}$ then $\\mathbf{NP} = \\mathbf{P} = \\mathbf{co\\text{-}P} = \\mathbf{co\\text{-}NP}$. Contrapositive: $\\mathbf{NP} \\neq \\mathbf{co\\text{-}NP} \\implies \\mathbf{P} \\neq \\mathbf{NP}$. Problems in $\\mathbf{NP} \\cap \\mathbf{co\\text{-}NP}$ (like Factoring decision variant) are unlikely to be NP-complete, since any NPC problem in $\\mathbf{co\\text{-}NP}$ would collapse $\\mathbf{NP} = \\mathbf{co\\text{-}NP}$.',
          },
          {
            id: 11,
            text: 'Give the full polynomial-time reduction **3-SAT $\\le_p$ SUBSET-SUM** (using decimal base-10 digits to avoid carries) and prove correctness.',
            difficulty: 'Exam-Level',
            hint: 'Build numbers with $(n + k)$ decimal digits: $n$ columns for variables $x_1..x_n$ and $k$ columns for clauses $C_1..C_k$ (two numbers $t_i, f_i$ per variable + two slack numbers $s_j, s_j\'$ per clause!).',
            solution: 'Given $n$ variables and $k$ clauses, construct $(n + k)$-digit base-10 integers:\n1. For each variable $x_i$, create two numbers $v_i, v_i\'$: both have `1` in column $x_i$ (and `0` in other variable columns). In clause column $C_j$, $v_i$ has `1` iff literal $x_i \\in C_j$, and $v_i\'$ has `1` iff $\\neg x_i \\in C_j$.\n2. For each clause $C_j$, create two slack numbers $s_j, s_j\'$ with `1` ONLY in column $C_j$ (value $1$ in $C_j$, `0` elsewhere).\n3. Set target $T$ having `1` in all $n$ variable columns and `3` in all $k$ clause columns!\nNotice maximum column sum across all numbers is $\\le 3 + 2 = 5 < 10$, so **no decimal carries ever occur**! To sum to `1` in variable column $x_i$, a subset must pick **exactly one** of $\\{v_i, v_i\'\\}$ (encoding True/False). To sum to `3` in clause column $C_j$ using $\\le 2$ slack `1`s, at least **one** true literal from $C_j$ must contribute `1` (and slack fills the rest to `3`). Thus $\\phi$ is satisfiable iff target $T$ is achievable!',
          },
          {
            id: 12,
            text: 'Prove **3-SAT $\\le_p$ 3-COLORING** by constructing the variable gadgets, palette triangle (`T, F, B`), and clause OR-gadget.',
            difficulty: 'Exam-Level',
            hint: 'Create a triangle of 3 palette nodes $(T, F, B)$ so every node connected to $B$ must pick either color $T$ or color $F$, and build an OR-gate out of triangles for $(a \\lor b)$.',
            solution: 'Create base triangle $T - F - B$ (forcing them to take the 3 distinct colors).\n- **Variable gadget**: For each $x_i$, connect edge $(x_i, \\neg x_i)$ and connect *both* to $B$—forcing one to take color $T$ and the other color $F$.\n- **OR-gadget** for $(u \\lor v)$: a 3-node triangle/5-node gadget connected to $T, B$ such that output node can be colored $T$ iff at least one of $u, v$ has color $T$ (specifically: connect $u, v$ to two nodes $p, q$ connected to each other and to a node $w$ connected to $B$ and $F$? Even cleaner: standard 6-vertex OR-gadget: $u \\to p, v \\to q, (p, q)$ edge, $p,q \\to r$, $r \\to B$, and if $u=v=F$ then $p, q$ must take $\\{T, B\\}$, forcing $r=F$, wait connect $r$ to $F$ too? Wait: standard gadget forces output $w=F$ to fail if $u=v=F$: connect $u$ and $v$ to $p,q$ in a 3-triangle; let output $w$ connect to $F$ and $B$, forcing $w=T$! If $u=v=F$, $p$ and $q$ cannot take $F$, and edge $(p,q)$ forces one to take $T$ and one $B$, making their shared neighbor $r$ impossible to color if connected to $p, q, F$—unless $w$ takes $F$, contradiction!). Chain two OR-gadgets per 3-clause $(l_1 \\lor l_2 \\lor l_3)$ so overall output equals $T$ iff $\\phi$ is satisfiable.',
          },
          {
            id: 13,
            text: 'Explain **Christofides\' $1.5$-Approximation Algorithm** for Metric TSP and prove its $1.5$ bound.',
            difficulty: 'Exam-Level',
            hint: 'Compute MST $T$, find a **Minimum-Weight Perfect Matching** $M$ on the **odd-degree vertices** $O$ of $T$, combine $T \\cup M$ into an Eulerian multigraph, and shortcut!',
            solution: '1. Compute MST $T$: $w(T) \\le w(\\text{OPT})$.\n2. Let $O \\subseteq V$ be the vertices of **odd degree** in $T$ ($|O|$ is even by Handshaking Lemma). Find a min-weight perfect matching $M$ on $O$.\n3. Key bound: Restricting OPT to $O$ (via shortcutting) gives a cycle on $O$ of cost $\\le w(\\text{OPT})$ (by triangle inequality), which splits into two disjoint matchings $M_1, M_2$ on $O$. Since $M$ is minimum-weight, $w(M) \\le \\min(w(M_1), w(M_2)) \\le \\frac{1}{2} w(\\text{OPT})$!\n4. In $T \\cup M$, every vertex has even degree (connected Eulerian multigraph). Shortcut its Eulerian tour to get TSP tour of cost $\\le w(T) + w(M) \\le 1.5 \\cdot w(\\text{OPT})$.',
          },
          {
            id: 14,
            text: 'Design a **$O(\\ln n)$-approximation** for **Set Cover** using Greedy, and prove why Set Cover has NO $(1 - \\epsilon)\\ln n$ approximation unless $\\mathbf{P} = \\mathbf{NP}$.',
            difficulty: 'Exam-Level',
            hint: 'At each step, pick the set covering the maximum number of *uncovered* elements; assign each newly covered element a price $1 / |\\text{newly covered}|$ and bound the sum by $H_n$!',
            solution: 'Greedy picks set $S_i$ maximizing $|S_i \\cap U_{\\text{rem}}|$, charging price $p(e) = \\frac{1}{|S_i \\cap U_{\\text{rem}}|}$ to each newly covered element ($\\sum_{e \\in U} p(e) = \\text{number of sets picked}$). Consider any optimal set $S^* \\in \\mathcal{C}^*$: just before the $k$-th remaining element of $S^*$ is covered (when $k$ elements of $S^*$ remain uncovered), greedy had the option to pick $S^*$ (covering $\\ge k$ elements), so greedy\'s chosen set covers $\\ge k$ elements, charging $\\le 1/k$! Summing over $S^*$: $\\sum_{e \\in S^*} p(e) \\le \\sum_{k=1}^{|S^*|} \\frac{1}{k} = H_{|S^*|} \\le H_n$. Summing over all sets in $\\mathcal{C}^*$ gives $|\\text{Greedy}| \\le H_n \\cdot |\\text{OPT}| = O(\\ln n)\\cdot\\text{OPT}$. (Dinur & Steurer 2014 proved $(1-\\epsilon)\\ln n$ is NP-hard to beat.)',
          },
          {
            id: 15,
            text: 'Define an **FPTAS (Fully Polynomial-Time Approximation Scheme)** and sketch how scaling/rounding item values turns $O(n \\sum v_i)$ DP into a $(1 - \\epsilon)$-approximation for 0/1 Knapsack in $O(n^3 / \\epsilon)$ time.',
            difficulty: 'Exam-Level',
            hint: 'Let $K = \\frac{\\epsilon V_{\\max}}{n}$ and run value-indexed DP on scaled values $v\'_i = \\lfloor v_i / K \\rfloor$.',
            solution: 'An FPTAS returns a $(1 - \\epsilon)$-optimal solution in time **polynomial in BOTH $n$ and $1/\\epsilon$**. For 0/1 Knapsack (assuming all items fit, $w_i \\le W$), let $V_{\\max} = \\max_i v_i$ and scaling factor $K = \\frac{\\epsilon V_{\\max}}{n}$. Run exact value-indexed DP on $v\'_i = \\lfloor v_i / K \\rfloor$ in $O(n \\sum v\'_i) \\le O(n \\cdot n (V_{\\max}/K)) = O(n^3 / \\epsilon)$ time.\nError analysis: Each of at most $n$ optimal items loses at most $K$ unrounded value, so $v(\\text{ALG}) \\ge K \\sum_{i \\in S^*} v\'_i \\ge \\sum_{i \\in S^*} (v_i - K) \\ge \\text{OPT} - n K = \\text{OPT} - \\epsilon V_{\\max} \\ge (1 - \\epsilon)\\text{OPT}$ (since $\\text{OPT} \\ge V_{\\max}$).',
          },
        ],
      },
    ],
  },

  {
    id: 'csl309',
    code: 'CSL309',
    name: 'Operating Systems',
    type: 'DC',
    ltp: [3, 0, 2],
    credits: 4,
    departmentId: 'cse',
    semesterNumber: 5,
    topics: [
      {
        id: 'csl309-process-management',
        title: 'Process Management',
        order: 1,
        estimatedTime: 50,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'L-1.11: Process Vs Threads in Operating System',
            embedUrl: 'https://www.youtube.com/embed/ITc09gOrqZk?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=ITc09gOrqZk',
            duration: '11:17',
            instructor: 'Gate Smashers',
          },
          {
            platform: 'YouTube',
            title: 'Context Switch',
            embedUrl: 'https://www.youtube.com/embed/vTgccrbYHYs?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=vTgccrbYHYs',
            duration: '10:34',
            instructor: 'Neso Academy',
          },
        ],
        quickFormulas: `**Process & Thread Fundamentals:**
- **Process States**: New $\\to$ Ready $\\leftrightarrow$ Running $\\to$ Waiting/Blocked $\\to$ Ready $\\to$ Terminated (plus Suspended states for medium-term swap).
- **PCB (Process Control Block)**: PID, state, Program Counter (PC), CPU registers, memory limits/page table pointer, open FDs, scheduling info.
- **Process vs Thread**:
  - **Shared per Process**: Code (text), Data/Globals, Heap, Open Files, Address Space.
  - **Private per Thread**: Thread ID, Stack, Register set, Program Counter (PC).
- **\`fork()\` Call**: Called once, returns **twice**: $0$ in child, child PID $> 0$ in parent ($n$ sequential \`fork()\` calls create $2^n - 1$ children, $2^n$ total processes).
- **Context Switch Cost**: Pure overhead (save/restore registers, switch page table/CR3, TLB flush unless ASID/PCID used).`,
        lectureNotes: `### Process Management, Threads & System Calls

An **operating system** turns raw hardware into isolated, multiplexed execution abstractions. The fundamental unit of resource ownership and execution is a **process**—a program in execution paired with its virtual address space, open file descriptors, and CPU state.

#### 1. Process Control Block (PCB) & State Transitions
The kernel tracks each process via its **PCB** (e.g., \`task_struct\` in Linux). A process transitions across five primary states:
- **New**: Being created.
- **Ready**: Loaded in main memory, waiting in the Ready Queue for a CPU core.
- **Running**: Instructions executing on a CPU core.
- **Waiting (Blocked)**: Suspended awaiting an I/O completion or event signal.
- **Terminated**: Finished execution, awaiting parent \`wait()\` to reap its exit status (until reaped, it remains a **zombie**).

Switching the CPU from one process to another requires a **context switch**: saving the outgoing PCB's registers/PC and loading the incoming PCB's state, switching memory maps (CR3), and incurring indirect cache/TLB warm-up penalties.

#### 2. User-Level vs. Kernel-Level Threads
A **thread** is a lightweight execution stream within a process. Threads share code, heap, globals, and open files, while keeping private **stacks**, **registers**, and **PCs**.
- **User-Level Threads (Many-to-One)**: Managed in user space without kernel syscalls (ultra-fast switches), but a single blocking I/O syscall blocks *all* threads in the process and cannot exploit multi-core CPUs.
- **Kernel-Level Threads (One-to-One, e.g., Linux NPTL)**: Scheduled independently across cores by the OS; slightly higher creation/switch cost.

#### 3. UNIX Process Creation: \`fork()\` & \`exec()\`
\`fork()\` clones the calling process using **Copy-on-Write (CoW)** so physical pages aren't duplicated unless modified, while \`exec()\` replaces the process image with a new executable. Calling $n$ consecutive \`fork()\` statements yields $2^n$ total processes ($2^n - 1$ newly created children). Always pair \`fork()\` with \`wait()\` or \`waitpid()\` (or handle \`SIGCHLD\`) so terminated children are reaped promptly instead of accumulating as zombies in the kernel process table.

\`\`\`c
#include <stdio.h>
#include <unistd.h>
#include <sys/wait.h>

int main() {
    pid_t pid = fork();
    if (pid == 0) {
        execlp("ls", "ls", "-l", NULL); // Child replaces image
    } else if (pid > 0) {
        wait(NULL); // Parent reaps child, preventing zombie
        printf("Child finished\\n");
    }
    return 0;
}
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Distinguish between a **program** and a **process**, and list 5 fields stored in a **Process Control Block (PCB)**.',
            difficulty: 'Easy',
            hint: 'Passive executable on disk vs. active runtime instance.',
            solution: 'A **program** is a passive executable file on disk, whereas a **process** is an active instance of a program in execution with its own address space and OS resources. Five PCB fields: Process ID (PID), Process State, Program Counter (PC), CPU Register state, and Memory-Management pointers (page table base) / open file list.',
          },
          {
            id: 2,
            text: 'Which resources are **shared** among threads of the same process, and which are **private** to each thread?',
            difficulty: 'Easy',
            hint: 'Shared = address space & files; Private = execution state.',
            solution: '**Shared**: Code section, global/static data, heap memory, open file descriptors, signal handlers.\n**Private**: Thread ID, Program Counter (PC), CPU register set, and per-thread **call stack**.',
          },
          {
            id: 3,
            text: 'What are **orphan** and **zombie** processes in UNIX/Linux?',
            difficulty: 'Easy',
            hint: 'Parent dies first vs. child dies first without parent calling `wait()`.',
            solution: '- **Zombie (`Z`)**: A child process that has terminated, but whose PCB/exit code remains in the process table because its parent hasn\'t called `wait()` yet.\n- **Orphan**: A running child process whose parent terminated before it; the orphan is reparented to `init` / `systemd` (PID 1), which eventually reaps it.',
          },
          {
            id: 4,
            text: 'Differentiate between **long-term**, **medium-term**, and **short-term** schedulers.',
            difficulty: 'Easy',
            hint: 'Degree of multiprogramming, swapping, and CPU dispatch.',
            solution: '- **Long-term (Job) Scheduler**: Admits processes from disk job pool into memory (controls degree of multiprogramming).\n- **Medium-term Scheduler**: Swaps partially executed processes out to disk and back in to relieve memory pressure.\n- **Short-term (CPU) Scheduler**: Selects the next Ready process to run on a CPU core (runs every few milliseconds).',
          },
          {
            id: 5,
            text: 'How many total processes are created (including the initial parent) if a process executes `fork(); fork(); fork();` sequentially?',
            difficulty: 'Easy',
            hint: 'Each `fork()` doubles the number of active processes.',
            solution: 'Three sequential `fork()` calls yield $2^3 = \\mathbf{8}$ total processes ($7$ newly spawned children + $1$ original parent).',
          },
          {
            id: 6,
            text: 'Trace how many times `"Hello"` is printed by: `for (int i = 0; i < 3; i++) { fork(); printf("Hello\\n"); }` vs. `fork() && fork() || fork(); printf("Hello\\n");`.',
            difficulty: 'Medium',
            hint: 'In the loop: $2^1 + 2^2 + 2^3$! For short-circuit boolean ops, trace child ($0$) vs parent ($>0$).',
            solution: '1. Loop: After `i=0`, 2 processes print (`2`). After `i=1`, 4 processes print (`4`). After `i=2`, 8 processes print (`8`). Total = $2 + 4 + 8 = \\mathbf{14}$ times (assuming newline flushes buffer; without `\\n`, buffered stdio doubles across `fork`!).\n2. `fork() && fork() || fork()`: Let $P_0$ be root. First `fork()` creates $C_1$ (returns $0$, so `0 && ...` short-circuits to `0 || fork()`, creating $C_2$ $\\implies 2$ processes from $C_1$ branch). $P_0$ gets $>0$, runs 2nd `fork()`, creating $C_3$ (returns $0$, evaluates `|| fork()`, creating $C_4$ $\\implies 2$ processes). $P_0$ gets $>0$ from 2nd `fork()`, so `1 || ...` short-circuits! Total = $5$ processes ($P_0, C_1, C_2, C_3, C_4$), printing **`5`** times.',
          },
          {
            id: 7,
            text: 'Explain **Copy-on-Write (CoW)** during `fork()` and why `vfork()` or `posix_spawn()` exists when a parent immediately calls `exec()`.',
            difficulty: 'Medium',
            hint: 'How does the kernel avoid copying gigabytes of parent RAM only to throw it away on `exec()`?',
            solution: 'With **CoW**, `fork()` only duplicates the parent\'s page table and marks shared physical frames **read-only** in both parent and child. A physical page copy occurs *only* if either process writes to it (via page fault). However, for processes with huge page tables, copying the page table entries themselves is still costly before `exec()`, so `posix_spawn()` / `vfork()` avoids cloning the parent\'s page tables altogether.',
          },
          {
            id: 8,
            text: 'Compare **Many-to-One**, **One-to-One**, and **Many-to-Many** multithreading models across parallelism, blocking syscalls, and overhead.',
            difficulty: 'Medium',
            hint: 'Think of green threads, pthreads, and Go\'s M:N goroutine scheduler.',
            solution: '- **Many-to-One**: Fast user-space switching, $O(1)$ kernel memory, **zero** multi-core parallelism, 1 blocking syscall stalls all threads.\n- **One-to-One**: Full multi-core parallelism, blocking syscall affects only 1 thread, higher kernel thread creation/context-switch cost.\n- **Many-to-Many (M:N, e.g., Go runtime)**: Multiplexes $M$ lightweight user tasks/goroutines onto $N$ kernel OS threads, combining low user-level creation overhead with multi-core parallelism.',
          },
          {
            id: 9,
            text: 'Describe the exact hardware and OS sequence during a **mode switch** (User $\\to$ Kernel) on a `read()` system call vs. a **full process context switch**.',
            difficulty: 'Medium',
            hint: 'Does a system call always trigger a full process context switch?',
            solution: 'On `read()` (via `syscall`/`int 0x80`): CPU switches privilege ring ($3 \\to 0$), swaps to kernel stack, pushes user RIP/RSP/RFLAGS, and jumps to the syscall vector table—**no address-space/CR3 switch needed** unless the syscall blocks! Only if `read()` blocks waiting for disk does the scheduler invoke a full **context switch**, saving registers to PCB, picking a Ready process, switching CR3 (page table), and flushing non-global TLB entries.',
          },
          {
            id: 10,
            text: 'Compare **Pipes**, **Message Queues**, and **Shared Memory** as Inter-Process Communication (IPC) mechanisms.',
            difficulty: 'Medium',
            hint: 'Compare kernel copy overhead ($2$ copies vs $0$ kernel copies per byte) and synchronization.',
            solution: '- **Pipes / FIFOs**: Unidirectional byte stream between related (or named) processes; synchronized automatically by kernel, requires **2 kernel copies** (user $\\to$ kernel buffer $\\to$ user).\n- **Message Queues**: Structured typed messages in kernel space; async, requires 2 copies.\n- **Shared Memory (`shm_open` + `mmap`)**: Maps identical physical frames into both processes\' virtual spaces; **fastest IPC** (zero kernel intervention after setup), but user code must synchronize explicitly with semaphores/mutexes.',
          },
          {
            id: 11,
            text: 'Trace the exact output of the C snippet (assuming unbuffered stdout or line-buffered terminal vs redirected file!):\n`printf("A"); fork(); printf("B\\n");`',
            difficulty: 'Exam-Level',
            hint: 'Consider **stdio user-space buffering**: on a TTY `stdout` is line-buffered (still buffered after `"A"` without `\\n`!), and `fork()` clones user-space heap/stdio buffers!',
            solution: 'Because `"A"` has **no trailing `\\n`**, `printf("A")` leaves `\'A\'` sitting inside the **user-space `stdio` buffer** (NOT yet flushed via `write()` syscall!). When `fork()` runs, **both** parent and child inherit a copy of the `stdio` buffer containing `"A"`. Then both execute `printf("B\\n")`, flushing `"AB\\n"` twice—printing **`AB` twice** (`AB\\nAB\\n`)! (Adding `fflush(stdout)` or `\\n` before `fork()` would print `"A"` only once.)',
          },
          {
            id: 12,
            text: 'Calculate the **CPU utilization** when a process spends fraction $p$ of its time waiting for I/O and $n$ identical processes are in memory. Also compute context-switch efficiency when burst is $T$ and switch overhead is $S$.',
            difficulty: 'Exam-Level',
            hint: 'CPU is idle only when *all* $n$ processes are blocked on I/O simultaneously.',
            solution: '1. Probability all $n$ processes wait for I/O simultaneously is $p^n$, so **CPU utilization** $= 1 - p^n$ (e.g., if $p = 0.8$ and $n = 1$, utilization is $20\\%$; with $n = 10$, $1 - 0.8^{10} \\approx 89.3\\%$). Wait: this assumes independent I/O and zero switch overhead.\n2. If each quantum/burst takes $T$ and context switch costs $S$, fraction of useful CPU time is $\\frac{T}{T + S}$.',
          },
          {
            id: 13,
            text: 'Explain **Amdahl\'s Law** for multi-threaded speedup and compute the maximum speedup with $N = 8$ cores and infinite cores if $25\\%$ of a program is strictly sequential.',
            difficulty: 'Exam-Level',
            hint: '$S(N) = \\frac{1}{(1 - P) + \\frac{P}{N}}$ where $1 - P = 0.25$ and $P = 0.75$.',
            solution: 'Amdahl\'s Law: $S(N) = \\frac{1}{s + \\frac{1-s}{N}}$ where $s = 0.25$ is the serial fraction.\n- For $N = 8$: $S(8) = \\frac{1}{0.25 + 0.75/8} = \\frac{1}{0.34375} \\approx \\mathbf{2.91\\times}$.\n- As $N \\to \\infty$: $S_{\\max} = \\frac{1}{0.25} = \\mathbf{4\\times}$ (bounded by the serial bottleneck!).',
          },
          {
            id: 14,
            text: 'Why can **signals** in POSIX (`SIGKILL`, `SIGINT`, `SIGSEGV`) cause race conditions or deadlocks inside signal handlers, and what does "async-signal-safe" mean?',
            difficulty: 'Exam-Level',
            hint: 'What happens if a signal interrupts the thread *while* it holds `malloc`\'s internal mutex, and the signal handler calls `printf()` or `malloc()`?',
            solution: 'A signal asynchronously interrupts execution at an arbitrary instruction and runs the handler on the same thread\'s stack. If the main code was inside `malloc()` holding a non-reentrant heap lock and the signal handler also calls `malloc()` or `printf()`, the thread **deadlocks with itself**! Functions safe to invoke inside a signal handler (e.g., `write()`, `_exit()`) are **async-signal-safe** (reentrant, lock-free).',
          },
          {
            id: 15,
            text: 'How does **Linux CFS** or a multi-core scheduler handle **processor affinity** (soft vs. hard) and **NUMA-aware load balancing** without degrading cache locality?',
            difficulty: 'Exam-Level',
            hint: 'Why avoid bouncing a thread across CPU sockets on every quantum?',
            solution: 'Migrating a thread to another core invalidates its warm **L1/L2 CPU caches** and (on NUMA systems) forces slower remote-socket memory reads. **Soft affinity** tries to keep a process on its last-used core unless load imbalance exceeds a migration threshold; **hard affinity** (`sched_setaffinity`) pins threads strictly to a CPU mask. Load balancers pull tasks primarily within the same L3 cache/NUMA domain first, balancing across sockets only when idle imbalances persist.',
          },
        ],
      },
      {
        id: 'csl309-cpu-scheduling',
        title: 'CPU Scheduling',
        order: 2,
        estimatedTime: 50,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'L-2.3: First Come First Serve(FCFS) CPU Scheduling Algorithm with Example',
            embedUrl: 'https://www.youtube.com/embed/MZdVAVMgNpA?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=MZdVAVMgNpA',
            duration: '10:34',
            instructor: 'Gate Smashers',
          },
          {
            platform: 'YouTube',
            title: 'Introduction to CPU Scheduling',
            embedUrl: 'https://www.youtube.com/embed/EWkQl0n0w5M?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=EWkQl0n0w5M',
            duration: '10:14',
            instructor: 'Neso Academy',
          },
        ],
        quickFormulas: `**CPU Scheduling Metrics & Algorithms:**
- **Completion Time ($CT$)**, **Turnaround Time ($TAT$)**: $TAT = CT - AT$ (Arrival Time).
- **Waiting Time ($WT$)**: $WT = TAT - BT$ (Burst Time).
- **Response Time ($RT$)**: $\\text{First CPU Start} - AT$.
- **Algorithms**:
  - **FCFS**: Non-preemptive, zero starvation, suffers **Convoy Effect**.
  - **SJF / SRTF**: Optimal minimum average $WT$ (provably!); causes **starvation** of long jobs, needs burst prediction $\\tau_{n+1} = \\alpha t_n + (1 - \\alpha)\\tau_n$.
  - **Priority**: Solved against starvation via **Aging**; risks **Priority Inversion** (solved via Priority Inheritance).
  - **Round Robin (RR)**: Preemptive with quantum $q$. Large $q \\to$ FCFS; tiny $q \\to$ high context-switch overhead.
  - **MLFQ**: Multiple queues with decreasing priority & increasing quantum; separates interactive I/O-bound from CPU-bound tasks automatically.`,
        lectureNotes: `### CPU Scheduling Algorithms & Real-Time Systems

Whenever the CPU becomes idle or a timer interrupt fires, the **short-term scheduler** selects a Ready process. Scheduling balances conflicting goals: maximizing CPU utilization and throughput while minimizing turnaround time ($TAT = CT - AT$), waiting time ($WT = TAT - BT$), and interactive response time.

#### 1. Non-Preemptive vs. Preemptive Policies
- **FCFS (First-Come, First-Served)**: Simple FIFO queue, starvation-free, but suffers the **Convoy Effect** when short I/O-bound jobs get stuck behind a long CPU-bound job.
- **SJF (Shortest Job First) & SRTF (Shortest Remaining Time First)**: Provably minimizes average waiting time across all processes! Because future CPU burst lengths are unknown, OSes predict them using **exponential averaging**: $\\tau_{n+1} = \\alpha t_n + (1 - \\alpha)\\tau_n$. Long jobs risk **starvation**.
- **Round Robin (RR)**: Fair time-sharing using time quantum $q$. Choosing $q$ too large degrades to FCFS; choosing $q$ too small wastes CPU cycles in context switches.

#### 2. Priority Scheduling, Priority Inversion & MLFQ
Priority scheduling runs the highest-priority Ready job; **Aging** gradually boosts the priority of waiting jobs to prevent starvation. In real-time locks, **Priority Inversion** occurs when a high-priority task waits on a mutex held by a low-priority task that is preempted by medium-priority tasks—solved by **Priority Inheritance Protocol**.

Modern OSes use **Multilevel Feedback Queues (MLFQ)** (or Linux **CFS / EEVDF** using virtual runtime \`vruntime\` in a Red-Black Tree) to reward interactive I/O-bound jobs with short wait times while demoting CPU hogs to longer-quantum lower queues.

\`\`\`python
def round_robin(processes, quantum):
    """processes = list of (pid, arrival, burst). Returns avg TAT and WT."""
    from collections import deque
    procs = sorted(processes, key=lambda x: x[1])
    rem = {p[0]: p[2] for p in procs}
    t, idx, n = 0, 0, len(procs)
    q = deque()
    tat, wt = {}, {}
    while idx < n or q:
        if not q and idx < n and procs[idx][1] > t:
            t = procs[idx][1]
        while idx < n and procs[idx][1] <= t:
            q.append(procs[idx][0])
            idx += 1
        pid = q.popleft()
        run = min(quantum, rem[pid])
        t += run
        rem[pid] -= run
        while idx < n and procs[idx][1] <= t:
            q.append(procs[idx][0])
            idx += 1
        if rem[pid] > 0:
            q.append(pid)
        else:
            at, bt = next((a, b) for p, a, b in procs if p == pid)
            tat[pid] = t - at
            wt[pid] = tat[pid] - bt
    return sum(tat.values()) / n, sum(wt.values()) / n
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Define **Turnaround Time**, **Waiting Time**, and **Response Time**, and state when Waiting Time equals Response Time.',
            difficulty: 'Easy',
            hint: 'Check non-preemptive scheduling!',
            solution: '- **Turnaround Time ($TAT$)**: $CT - AT$ (total time from arrival to completion).\n- **Waiting Time ($WT$)**: $TAT - BT$ (total time spent in the Ready queue).\n- **Response Time ($RT$)**: $\\text{First Run Time} - AT$.\nIn any **non-preemptive** algorithm (FCFS, non-preemptive SJF), once a process starts it runs to completion, so **$WT = RT$**.',
          },
          {
            id: 2,
            text: 'What is the **Convoy Effect** in FCFS scheduling?',
            difficulty: 'Easy',
            hint: 'One huge CPU burst blocking dozens of tiny I/O-bound tasks.',
            solution: 'When one CPU-bound process with a long burst occupies the CPU, all short I/O-bound processes queue behind it, leaving I/O devices idle and drastically inflating average waiting time.',
          },
          {
            id: 3,
            text: 'What is **starvation (indefinite blocking)** and how does **Aging** prevent it?',
            difficulty: 'Easy',
            hint: 'Low-priority processes vs. steadily increasing priority over wait duration.',
            solution: 'Starvation occurs when a ready process waits indefinitely because higher-priority or shorter jobs continually arrive ahead of it (e.g., SJF, Priority). **Aging** periodically increases the priority of waiting processes the longer they stay in the Ready queue, guaranteeing eventual execution.',
          },
          {
            id: 4,
            text: 'How should the **time quantum $q$** in Round Robin compare to context-switch overhead $s$ and typical CPU bursts?',
            difficulty: 'Easy',
            hint: 'Rule of thumb: $80\\%$ of CPU bursts should finish within 1 quantum, and $q \\gg s$.',
            solution: 'Choose $q$ much larger than context-switch time $s$ (so overhead $\\frac{s}{q+s}$ is small, e.g., $< 10\\%$), and roughly large enough that $\\sim 80\\%$ of interactive CPU bursts complete within a single quantum (typically $10\\text{–}100\\text{ ms}$).',
          },
          {
            id: 5,
            text: 'Why is **SRTF** (Shortest Remaining Time First) optimal for minimizing **average waiting time**?',
            difficulty: 'Easy',
            hint: 'Think of swapping a longer remaining burst for a shorter remaining burst (exchange argument).',
            solution: 'At every moment, executing the job with the smallest remaining burst finishes that job fastest, subtracting its remaining time from the wait of *fewer* later jobs compared to running a longer job first—provably minimizing $\\sum WT_i$ over all preemptive schedules.',
          },
          {
            id: 6,
            text: 'Compute average **TAT** and **WT** using **SRTF (Preemptive SJF)** for: `P1(AT=0, BT=8)`, `P2(AT=1, BT=4)`, `P3(AT=2, BT=9)`, `P4(AT=3, BT=5)`.',
            difficulty: 'Medium',
            hint: 'Draw the Gantt chart: `P1` runs `[0..1]`, then `P2` preempts at `t=1`!',
            solution: 'Gantt chart:\n- `[0..1]`: `P1` (rem 7)\n- `[1..5]`: `P2` finishes (`CT=5`, rem of `P1=7, P3=9, P4=5`)\n- `[5..10]`: `P4` finishes (`CT=10`)\n- `[10..17]`: `P1` finishes (`CT=17`)\n- `[17..26]`: `P3` finishes (`CT=26`).\n$TAT$: `P1=17, P2=4, P3=24, P4=7` $\\implies \\text{Avg TAT} = 52/4 = \\mathbf{13.0}$.\n$WT$: `P1=9, P2=0, P3=15, P4=2` $\\implies \\text{Avg WT} = 26/4 = \\mathbf{6.5}$.',
          },
          {
            id: 7,
            text: 'Compute average **TAT** and **WT** using **Round Robin ($q = 2$)** for: `P1(AT=0, BT=5)`, `P2(AT=1, BT=3)`, `P3(AT=2, BT=1)`, `P4(AT=3, BT=2)` (assume newly arriving processes enter the queue *before* a preempted process re-queues at the same timestamp).',
            difficulty: 'Medium',
            hint: 'Trace the Ready queue carefully at `t = 0, 2, 4, 6, ...`.',
            solution: 'Queue trace:\n- `t=0`: `[P1]` $\\to$ `P1` runs `[0..2]` (rem 3); `P2, P3` arrive $\\implies Q=[P2, P3, P1]$.\n- `t=2`: `P2` runs `[2..4]` (rem 1); `P4` arrives at 3 $\\implies Q=[P3, P1, P4, P2]$.\n- `t=4`: `P3` finishes `[4..5]` (`CT=5`).\n- `t=5`: `P1` runs `[5..7]` (rem 1) $\\implies Q=[P4, P2, P1]$.\n- `t=7`: `P4` finishes `[7..9]` (`CT=9`).\n- `t=9`: `P2` finishes `[9..10]` (`CT=10`).\n- `t=10`: `P1` finishes `[10..11]` (`CT=11`).\n$TAT$: `P1=11, P2=9, P3=3, P4=6` $\\implies \\text{Avg TAT} = 29/4 = \\mathbf{7.25}$.\n$WT$: `P1=6, P2=6, P3=2, P4=4` $\\implies \\text{Avg WT} = 18/4 = \\mathbf{4.5}$.',
          },
          {
            id: 8,
            text: 'Using exponential averaging $\\tau_{n+1} = \\alpha t_n + (1 - \\alpha)\\tau_n$ with $\\alpha = 0.5$ and $\\tau_0 = 10$, predict $\\tau_1, \\tau_2, \\tau_3$ given actual bursts $t_0 = 6, t_1 = 4, t_2 = 12$.',
            difficulty: 'Medium',
            hint: 'Plug step-by-step into $0.5 t_n + 0.5 \\tau_n$.',
            solution: '- $\\tau_1 = 0.5(6) + 0.5(10) = \\mathbf{8}$.\n- $\\tau_2 = 0.5(4) + 0.5(8) = \\mathbf{6}$.\n- $\\tau_3 = 0.5(12) + 0.5(6) = \\mathbf{9}$.',
          },
          {
            id: 9,
            text: 'Explain **Priority Inversion** (the Mars Pathfinder bug!) and how **Priority Inheritance Protocol (PIP)** fixes it.',
            difficulty: 'Medium',
            hint: 'Low-priority $L$ holds mutex $M$; High-priority $H$ blocks on $M$; Medium-priority $M_{\\text{cpu}}$ keeps preempting $L$!',
            solution: 'Suppose $L$ holds lock $R$, $H$ arrives and blocks waiting on $R$, and CPU-bound $M$ ($\\text{prio}(L) < \\text{prio}(M) < \\text{prio}(H)$) becomes Ready. $M$ preempts $L$ indefinitely, starving $H$! **Priority Inheritance** temporarily elevates $L$\'s priority to $H$\'s priority while $L$ holds lock $R$ needed by $H$, preventing $M$ from preempting $L$ until $R$ is released.',
          },
          {
            id: 10,
            text: 'In a **Multilevel Feedback Queue (MLFQ)**, how can a clever CPU-bound process **game the scheduler** if priority boost / CPU-accounting rules are naive, and how does modern MLFQ prevent gaming?',
            difficulty: 'Medium',
            hint: 'What if a process voluntarily yields/does a dummy 1-byte I/O right before its time slice expires?',
            solution: 'If MLFQ only demotes processes that use their *entire* uninterrupted slice, a CPU-bound program can issue a trivial `sleep(0)`/I/O call at $99\\%$ of its quantum to stay in the top queue forever! Fix: track **cumulative CPU time** used at each queue level across yields; once total CPU usage exceeds the level\'s allotment, demote it regardless of I/O.',
          },
          {
            id: 11,
            text: 'Prove mathematically why **non-preemptive SJF** minimizes total (and average) **waiting time** for any set of processes all arriving at $t = 0$.',
            difficulty: 'Exam-Level',
            hint: 'Suppose job $i$ precedes job $j$ with $b_i > b_j$ (an adjacent inversion). Swap them and compute the exact change in $\\sum WT$!',
            solution: 'Let execution order be $P_{\\pi(1)}, \\dots, P_{\\pi(n)}$ with burst times $b_{\\pi(k)}$. Total waiting time is $\\sum_{k=1}^n (n - k) b_{\\pi(k)}$ (since $P_{\\pi(1)}$ delays $n-1$ later jobs, $P_{\\pi(2)}$ delays $n-2$, etc.). If any adjacent pair has $b_{\\pi(k)} > b_{\\pi(k+1)}$, swapping them changes total wait by $(n - k) b_{\\pi(k+1)} + (n - k - 1) b_{\\pi(k)} - [(n - k) b_{\\pi(k)} + (n - k - 1) b_{\\pi(k+1)}] = b_{\\pi(k+1)} - b_{\\pi(k)} < 0$ — strictly **decreasing** total wait! Repeating swaps until no inversions remain proves sorted SJF order is globally optimal.',
          },
          {
            id: 12,
            text: 'Describe **Linux CFS (Completely Fair Scheduler)**—specifically **virtual runtime (`vruntime`)**, **nice weights**, and why it uses a **Red-Black Tree** rather than a heap.',
            difficulty: 'Exam-Level',
            hint: 'Smallest `vruntime` sits at the leftmost RB-tree node ($O(1)$ cached lookup, $O(\\log n)$ re-insert).',
            solution: 'CFS tracks each runnable task\'s **virtual runtime** (`vruntime`), incrementing proportionally to physical runtime scaled by $\\frac{\\text{weight}_0}{\\text{weight}_i}$ (higher-priority/lower-nice tasks have larger weight, so their `vruntime` ticks *slower*, granting more CPU). Tasks are keyed by `vruntime` in a **Red-Black Tree**; the scheduler always picks the **leftmost node** (cached in $O(1)$) and re-inserts preempted tasks in $O(\\log n)$ while keeping insertion/deletion balanced without resizing arrays.',
          },
          {
            id: 13,
            text: 'In Real-Time Scheduling, compare **Rate Monotonic Scheduling (RMS)** and **Earliest Deadline First (EDF)** on a periodic task set: $T_1 = (C_1=1, P_1=4)$ and $T_2 = (C_2=2.5, P_2=5)$ (where deadline $D_i = P_i$).',
            difficulty: 'Exam-Level',
            hint: 'Compute total CPU utilization $U = \\sum C_i / P_i$, compare against RMS Liu-Layland bound $n(2^{1/n}-1)$ AND exact schedulability test!',
            solution: 'Utilization $U = \\frac{1}{4} + \\frac{2.5}{5} = 0.25 + 0.50 = \\mathbf{0.75}$.\n- **EDF** (dynamic priority): Schedulable iff $U \\le 1.0$. Since $0.75 \\le 1.0$, **EDF succeeds**!\n- **RMS** (static priority: shorter period $P_1=4$ gets higher priority): Liu-Layland sufficient bound for $n=2$ is $2(2^{1/2}-1) \\approx 0.828$. Since $0.75 \\le 0.828$, **RMS ALSO succeeds**! (Check trace: $T_1$ runs $[0,1]$, $T_2$ runs $[1, 3.5] \\le 5$, $T_1$ runs $[4,5]$, etc.—if $T_2$ had $C_2 = 3.2$, $U=0.89$: EDF would succeed, while RMS misses $T_2$\'s deadline at $t=5$ because $T_1$ preempts twice during $[0,5]$ consuming $2$ units leaving only $3 < 3.2$!)',
          },
          {
            id: 14,
            text: 'Given 3 processes `P1, P2, P3` all arriving at $t=0$ with bursts `10, 29, 3, 7, 12` (5 processes), why does **SJF** minimize **average turnaround time** AND **average waiting time**, yet fails to minimize **maximum waiting time** (which FCFS minimizes)?',
            difficulty: 'Exam-Level',
            hint: '$TAT_i = WT_i + BT_i$, and $\\sum BT_i$ is constant!',
            solution: 'Because $\\text{Avg TAT} = \\text{Avg WT} + \\frac{1}{n}\\sum BT_i$ and $\\sum BT_i$ is fixed, minimizing average WT *automatically* minimizes average TAT. However, in SJF the longest job waits behind *all* shorter jobs (maximum wait $= 3 + 7 + 10 + 12 = 32$), whereas **FCFS** minimizes variance/maximum waiting time when arrivals are staggered.',
          },
          {
            id: 15,
            text: 'Consider **Longest Remaining Time First (LRTF)** with ties broken by lowest PID for `P1(AT=1, BT=2)`, `P2(AT=2, BT=4)`, `P3(AT=3, BT=6)`. Compute the completion time of each process.',
            difficulty: 'Exam-Level',
            hint: 'At every 1-unit tick, pick the Ready process with the **largest** remaining time!',
            solution: '- `t=0..1`: Idle.\n- `t=1..2`: Only `P1(rem 2)` $\\to$ `P1(1)`.\n- `t=2..3`: `P1(1), P2(4)` $\\to$ `P2` runs $\\to$ `P2(3)`.\n- `t=3..4`: `P1(1), P2(3), P3(6)` $\\to$ `P3` runs (`P3` goes `6 -> 5 -> 4 -> 3` during `[3..6]`).\n- `t=6`: `P3(3)` vs `P2(3)` (tie! Lowest PID `P2` runs `[6..7]`, `P2(2)`, then `P3(3)` runs `[7..8]`, `P3(2)`, then `P2` runs `[8..9]`, `P2(1)`, `P3` runs `[9..10]`, `P3(1)`).\n- `t=10`: All 3 have `rem=1`! Lowest PID `P1` finishes at **`11`**, `P2` finishes at **`12`**, `P3` finishes at **`13`**.',
          },
        ],
      },
      {
        id: 'csl309-memory-management',
        title: 'Memory Management',
        order: 3,
        estimatedTime: 55,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'L-5.19: Virtual Memory | Page fault | Significance of virtual memory | Operating System',
            embedUrl: 'https://www.youtube.com/embed/o2_iCzS9-ZQ?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=o2_iCzS9-ZQ',
            duration: '20:18',
            instructor: 'Gate Smashers',
          },
          {
            platform: 'YouTube',
            title: 'Cache Replacement Policies - RR, FIFO, LIFO, & Optimal',
            embedUrl: 'https://www.youtube.com/embed/7lxAfszjy68?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=7lxAfszjy68',
            duration: '15:14',
            instructor: 'Neso Academy',
          },
        ],
        quickFormulas: `**Virtual Memory, Paging & Page Replacement:**
- **Address Split**: $V$-bit virtual address, page size $2^d$ $\\implies$ offset $= d$ bits, virtual page number (VPN) $= V - d$ bits ($2^{V-d}$ PTEs).
- **Effective Access Time (EAT) with TLB**:
  $$\\text{EAT} = h \\cdot (T_{\\text{TLB}} + T_{\\text{mem}}) + (1 - h) \\cdot (T_{\\text{TLB}} + 2 T_{\\text{mem}})$$
  (or $+ (k+1) T_{\\text{mem}}$ for a $k$-level page walk on miss!).
- **EAT with Page Faults (rate $p$)**: $\\text{EAT} = (1 - p) T_{\\text{mem}} + p \\cdot T_{\\text{fault}}$.
- **Page Replacement**:
  - **Optimal (Belady's MIN)**: Theoretical lower bound.
  - **LRU**: Stack algorithm (immune to Belady's anomaly), approximated in hardware via **Clock / Second-Chance** algorithm using Reference bit \`R\`.
  - **FIFO**: Can suffer **Belady's Anomaly** (more frames $\\to$ *more* faults!).
- **Thrashing**: $\\sum \\text{Working Set Size} > \\text{Total Frames}$ $\\implies$ CPU spends most time paging.`,
        lectureNotes: `### Memory Management: Virtual Memory, Paging & Thrashing

**Virtual memory** decouples each process's logical address space from physical RAM, providing isolation, memory protection, and the illusion of more RAM than physically installed via **demand paging**.

#### 1. Paging, TLB & Multi-Level Page Tables
Memory is partitioned into fixed-size **pages** (virtual, typically $4\\text{ KB}$) and **frames** (physical). The **MMU** splits a virtual address into \`(VPN | Offset)\` and translates \`VPN -> PFN\` using the process's **page table**.
- Because a flat 64-bit page table would be terabytes large, OSes use **multi-level hierarchical page tables** (e.g., x86-64 4-level paging: \`PML4 -> PDPT -> PD -> PT\`), allocating inner tables only for mapped virtual regions, or **Inverted Page Tables** ($O(\\text{RAM})$ size).
- To avoid $k$ extra memory reads per instruction, the **TLB (Translation Lookaside Buffer)** caches recent \`VPN -> PFN\` translations in fast associative hardware ($>98\\%$ hit rate).

#### 2. Demand Paging & Page Replacement
When a process accesses an unmapped page (\`present = 0\`), the CPU traps with a **page fault**. The OS reads the page from disk/swap into a free frame (or runs a **replacement algorithm** if RAM is full):
- **Optimal (MIN)**: Evicts page used farthest in the future.
- **FIFO**: Simple queue, but suffers **Belady's Anomaly**.
- **LRU**: Evicts least recently used page (no Belady's anomaly); approximated efficiently in OS kernels via the **Clock (Second-Chance)** algorithm scanning reference (\`R\`) and dirty (\`M\`) bits.

#### 3. Working Set & Thrashing
If too many processes compete for frames so their active **Working Sets** exceed physical RAM, constant page faults collapse CPU utilization (**thrashing**)—resolved via Working-Set admission control or Page-Fault Frequency (PFF) throttling.

\`\`\`python
def lru_page_faults(pages, capacity):
    """Simulate LRU page replacement using an ordered dict."""
    from collections import OrderedDict
    cache = OrderedDict()
    faults = 0
    for p in pages:
        if p in cache:
            cache.move_to_end(p)
        else:
            faults += 1
            if len(cache) == capacity:
                cache.popitem(last=False)
            cache[p] = True
    return faults
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'For a 32-bit virtual address space with **$4\\text{ KB}$ pages** and $4$-byte page table entries (PTEs), compute (a) offset bits, (b) number of pages, and (c) size of a single-level page table.',
            difficulty: 'Easy',
            hint: '$4\\text{ KB} = 2^{12}$ bytes.',
            solution: '(a) Offset $= \\log_2(4096) = \\mathbf{12\\text{ bits}}$.\n(b) VPN $= 32 - 12 = 20\\text{ bits} \\implies 2^{20} = \\mathbf{1\\text{M pages}}$.\n(c) Single-level page table size $= 2^{20} \\times 4\\text{ B} = \\mathbf{4\\text{ MB}}$ per process.',
          },
          {
            id: 2,
            text: 'What is the **TLB (Translation Lookaside Buffer)** and why must it be flushed (or tagged with ASID/PCID) on a process context switch?',
            difficulty: 'Easy',
            hint: 'Two different processes both have virtual address `0x400000`, pointing to DIFFERENT physical frames!',
            solution: 'The TLB is a fast hardware associative cache storing recent `VPN -> PFN` translations. Because two processes reuse identical virtual addresses mapped to different physical frames, switching processes without flushing (or tagging entries with an Address Space ID, ASID) would translate Process B\'s virtual address into Process A\'s physical frame!',
          },
          {
            id: 3,
            text: 'Compare **Paging** and **Segmentation** with respect to internal vs. external fragmentation.',
            difficulty: 'Easy',
            hint: 'Fixed-size blocks vs. variable-size logical segments.',
            solution: '**Paging** uses fixed-size frames, eliminating *external* fragmentation completely while leaving small *internal* fragmentation on the last page of a region (avg $\\frac{1}{2}$ page). **Segmentation** allocates variable-size logical blocks (code, stack, heap), eliminating internal fragmentation inside segments but suffering *external* fragmentation.',
          },
          {
            id: 4,
            text: 'What is **Belady\'s Anomaly**, and which replacement algorithms are immune to it?',
            difficulty: 'Easy',
            hint: 'Stack algorithms satisfy the **inclusion property** ($S_k(t) \\subseteq S_{k+1}(t)$).',
            solution: 'Belady\'s Anomaly occurs when increasing the number of physical frames causes *more* page faults (observed in **FIFO** and Random). **Stack algorithms** like **LRU** and **Optimal (MIN)** satisfy the subset inclusion property and are strictly immune to Belady\'s Anomaly.',
          },
          {
            id: 5,
            text: 'Define **Thrashing** and explain why a naive OS trying to boost falling CPU utilization by admitting *more* processes makes thrashing worse.',
            difficulty: 'Easy',
            hint: 'More processes $\\to$ fewer frames per process $\\to$ even higher page-fault rate!',
            solution: 'Thrashing happens when a process lacks enough frames for its active **working set**, causing continuous page faults and disk swapping so CPU utilization drops sharply. Admitting *more* processes steals frames from already-starved processes, accelerating page faults until throughput nears zero.',
          },
          {
            id: 6,
            text: 'A machine has TLB lookup time $10\\text{ ns}$, RAM access time $100\\text{ ns}$, and TLB hit ratio $95\\%$ (1-level page table). Compute the **Effective Access Time (EAT)**.',
            difficulty: 'Medium',
            hint: 'On a TLB hit: $10 + 100$. On a TLB miss: $10 + 100\\text{ (PT)} + 100\\text{ (data)}$.',
            solution: '$\\text{EAT} = 0.95(10 + 100) + 0.05(10 + 100 + 100) = 0.95(110) + 0.05(210) = 104.5 + 10.5 = \\mathbf{115\\text{ ns}}$.',
          },
          {
            id: 7,
            text: 'Count the exact number of page faults on reference string `7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2` with **3 frames** under (a) **FIFO**, (b) **LRU**, and (c) **Optimal**.',
            difficulty: 'Medium',
            hint: 'First 3 distinct accesses `7, 0, 1` always fault. Trace frame contents step-by-step.',
            solution: '- **FIFO**: `7,0,1`(3) $\\to$ `2,0,1`(4) $\\to$ `0` hit $\\to$ `2,3,1`(5) $\\to$ `2,3,0`(6) $\\to$ `4,3,0`(7) $\\to$ `4,2,0`(8) $\\to$ `4,2,3`(9) $\\to$ `0,2,3`(10) $\\to$ `3,2` hits $\\implies \\mathbf{10}$ faults? Wait let\'s re-check `7,0,1,2,0,3,0,4,2,3,0,3,2`: `7,0,1`(3); `2` replaces `7` `[2,0,1]`(4); `0` hit; `3` replaces `0` `[2,3,1]`(5); `0` replaces `1` `[2,3,0]`(6); `4` replaces `2` `[4,3,0]`(7); `2` replaces `3` `[4,2,0]`(8); `3` replaces `0` `[4,2,3]`(9); `0` replaces `4` `[0,2,3]`(10); `3` hit; `2` hit $\\implies$ **10 faults**!\n- **LRU**: `7,0,1`(3); `2` evicts `7` `[2,0,1]`(4); `0` hit; `3` evicts `1` `[2,0,3]`(5); `0` hit; `4` evicts `2` `[4,0,3]`(6); `2` evicts `3` `[4,0,2]`(7); `3` evicts `0` `[4,3,2]`(8); `0` evicts `4` `[0,3,2]`(9); `3,2` hits $\\implies$ **9 faults**.\n- **Optimal**: `7,0,1`(3); `2` evicts `7` `[2,0,1]`(4); `0` hit; `3` evicts `1` `[2,0,3]`(5); `0` hit; `4` evicts `0`? Wait `0,2,3` appear at indices 8,9,10: `2` is next (`8`), `3` (`9`), `0` (`10`), so evict `0` (`[2,4,3]`(6)); `2` hit; `3` hit; `0` evicts `4` (`[2,0,3]`(7)); `3,2` hits $\\implies$ **7 faults**!',
          },
          {
            id: 8,
            text: 'Given a 2-level page table on a 32-bit machine with $4\\text{ KB}$ pages ($4$-byte PTEs, $10 + 10 + 12$ split), how much memory do page tables occupy for a process using only **$12\\text{ MB}$** of contiguous virtual memory (starting at `0x0`)?',
            difficulty: 'Medium',
            hint: '1 Page Directory ($4\\text{ KB}$) + how many 2nd-level Page Tables (each covers $1024 \\times 4\\text{ KB} = 4\\text{ MB}$)?',
            solution: 'Each 2nd-level page table has $1024$ entries $\\times 4\\text{ KB} = 4\\text{ MB}$ coverage. For $12\\text{ MB}$, the process needs **1 outer Page Directory ($4\\text{ KB}$)** + **3 inner Page Tables ($3 \\times 4\\text{ KB} = 12\\text{ KB}$)** = **$16\\text{ KB}$** total (instead of $4\\text{ MB}$ for a flat table!).',
          },
          {
            id: 9,
            text: 'Suppose normal RAM access takes $100\\text{ ns}$, servicing a page fault takes $8\\text{ ms}$ ($8{,}000{,}000\\text{ ns}$). What maximum **page-fault rate $p$** can be tolerated to limit slowdown to **$10\\%$** ($\text{EAT} \\le 110\\text{ ns}$)?',
            difficulty: 'Medium',
            hint: '$(1 - p) \\cdot 100 + p \\cdot 8{,}000{,}000 \\le 110$.',
            solution: '$100 + 7{,}999{,}900\\, p \\le 110 \\implies p \\le \\frac{10}{7{,}999{,}900} \\approx \\mathbf{1.25 \\times 10^{-6}}$ (less than 1 page fault per $800{,}000$ memory accesses!).',
          },
          {
            id: 10,
            text: 'Explain the **Clock (Second-Chance)** page replacement algorithm and its **Enhanced Clock (`(R, M)` pair)** improvement.',
            difficulty: 'Medium',
            hint: 'Hand sweeps circular frame buffer clearing `R=1 -> 0` until finding `R=0`; Enhanced Clock prioritizes clean non-modified pages to avoid disk writeback!',
            solution: 'Frames sit in a circular list with a clock hand and hardware **Reference bit `R`**. On a fault, if the pointed frame has `R=1`, clear `R=0` and advance the hand (second chance); if `R=0`, evict it. **Enhanced Clock** checks `(R, M)` in four classes: `(0,0)` best to evict (no disk write needed), `(0,1)` needs writeback, `(1,0)`, `(1,1)` worst—reducing swap I/O.',
          },
          {
            id: 11,
            text: 'Design a **4-level paging layout** for a 48-bit virtual address space with **$4\\text{ KB}$ pages** and **$8$-byte PTEs**. Compute the exact bit split, and find the **physical RAM limit** if a PTE reserves $12$ bits for flags.',
            difficulty: 'Exam-Level',
            hint: 'Each $4\\text{ KB}$ page holds $4096 / 8 = 512 = 2^9$ PTEs $\\implies 9$ bits per level!',
            solution: '1. Offset $= \\log_2(4096) = 12$ bits.\n2. Each page table fits $4096 / 8 = 512 = 2^9$ entries $\\implies 9$ bits per level.\n3. Four levels take $4 \\times 9 = 36$ bits; $36 + 12 = 48$ bits (**exact split: `9-9-9-9-12`**!).\n4. With $8$-byte ($64$-bit) PTEs and $12$ flag/reserved bits, the PFN uses $64 - 12 = 52$ bits (or $40$-bit PFN + $12$-bit offset $= 52$-bit physical address, supporting $2^{52} = 4\\text{ PB}$ of physical RAM if 12 flag bits + 12 offset bits leave 40 PFN bits: max physical RAM $= 2^{40 + 12} = 2^{52}$ bytes $= 4\\text{ PB}$).',
          },
          {
            id: 12,
            text: 'Demonstrate **Belady\'s Anomaly** explicitly on the reference string `1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5` under **FIFO** with **$3$ frames** vs **$4$ frames**.',
            difficulty: 'Exam-Level',
            hint: 'Show 3 frames gives **9 faults**, while 4 frames gives **10 faults**!',
            solution: '- **3 frames FIFO**: `1,2,3`(3), `4`->`[4,2,3]`(4), `1`->`[4,1,3]`(5), `2`->`[4,1,2]`(6), `5`->`[5,1,2]`(7), `1` hit, `2` hit, `3`->`[5,3,2]`(8), `4`->`[5,3,4]`(9), `5` hit $\\implies \\mathbf{9\\text{ faults}}$.\n- **4 frames FIFO**: `1,2,3,4`(4), `1,2` hits, `5`->`[5,2,3,4]`(5), `1`->`[5,1,3,4]`(6), `2`->`[5,1,2,4]`(7), `3`->`[5,1,2,3]`(8), `4`->`[4,1,2,3]`(9), `5`->`[4,5,2,3]`(10) $\\implies \\mathbf{10\\text{ faults}}$ ($10 > 9$!).',
          },
          {
            id: 13,
            text: 'Explain how an **Inverted Page Table (IPT)** works (e.g., PowerPC/IA-64), how hash collisions are handled, and why shared memory becomes tricky with IPTs.',
            difficulty: 'Exam-Level',
            hint: 'One entry per *physical frame* globally, indexed by hashing `(PID, VPN)`.',
            solution: 'Instead of one page table per process ($O(P \\cdot 2^{V-d})$), an IPT has **one global table with $M$ entries** (one per *physical frame*), storing `(PID, VPN)` at index `PFN`. Lookup hashes `(PID, VPN)` into a hash anchor table + linked chain of `PFN` entries until `(PID, VPN)` matches. **Shared memory challenge**: Because each physical frame has only *one* IPT slot holding one `(PID, VPN)`, two processes cannot simultaneously map the same physical frame via distinct virtual pages in a pure IPT without fallback hash-chaining or alias structures.',
          },
          {
            id: 14,
            text: 'Compare **Working Set Model (Denning)** vs **Page-Fault Frequency (PFF)** for preventing thrashing, and explain **Prepaging** and **Huge Pages ($2\\text{ MB} / 1\\text{ GB}$)**.',
            difficulty: 'Exam-Level',
            hint: 'Huge pages drastically amplify **TLB reach** ($\\text{TLB entries} \\times \\text{page size}$)!',
            solution: '- **Working Set**: Tracks distinct pages referenced in window $\\Delta$ ($WSS_i$); suspends a process if $\\sum WSS_i > m$ frames.\n- **PFF**: Directly monitors per-process fault rate; allocates another frame above upper threshold and reclaims frames below lower threshold.\n- **Huge Pages**: Mapping $2\\text{ MB}$ instead of $4\\text{ KB}$ shrinks page-table levels (3 instead of 4) and increases **TLB reach** by $512\\times$, slashing TLB misses on large DB/ML heaps at the cost of higher internal fragmentation.',
          },
          {
            id: 15,
            text: 'What is a **VIPT (Virtually Indexed, Physically Tagged)** L1 cache, and what constraint links cache size, associativity, and page size to eliminate **cache aliasing (homonyms/synonyms)**?',
            difficulty: 'Exam-Level',
            hint: 'To look up the cache index *in parallel* with the TLB translation, all index bits MUST reside inside the $12$-bit **page offset** (invariant under virtual-to-physical translation)!',
            solution: 'To access the L1 cache set array simultaneously with TLB lookup, the cache index + block offset bits must come purely from the untranslated **page offset** ($\\text{Index bits} + \\text{Offset bits} \\le \\text{Page Offset bits}$). Equivalently, **$\\text{Cache Size} / \\text{Associativity} \\le \\text{Page Size}$** (e.g., with $4\\text{ KB}$ pages, an $8$-way set-associative $32\\text{ KB}$ L1 cache has $32\\text{ KB}/8 = 4\\text{ KB}$ per way, completely avoiding synonym aliasing while translating tags in parallel!).',
          },
        ],
      },
      {
        id: 'csl309-file-systems',
        title: 'File Systems',
        order: 4,
        estimatedTime: 50,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'L-6.3: Disk Scheduling Algorithm | Operating System',
            embedUrl: 'https://www.youtube.com/embed/9uoa_p8q47Y?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=9uoa_p8q47Y',
            duration: '6:08',
            instructor: 'Gate Smashers',
          },
          {
            platform: 'YouTube',
            title: 'Allocation Methods | File Allocation Methods | Contiguous | linked | indexed | chain | os | files',
            embedUrl: 'https://www.youtube.com/embed/gK6L3v1b8AM?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=gK6L3v1b8AM',
            duration: '11:01',
            instructor: 'Sudhakar Atchala',
          },
        ],
        quickFormulas: `**File Systems & Disk I/O Formulas:**
- **Unix Inode Addressing**: Suppose block size $B$, pointer size $P$ ($N = B / P$ pointers/block):
  - Direct: $D$ blocks
  - Single Indirect: $N$ blocks
  - Double Indirect: $N^2$ blocks
  - Triple Indirect: $N^3$ blocks
  - Max file size $= (D + N + N^2 + N^3) \\times B$.
- **Disk Access Time**: $T_{\\text{access}} = T_{\\text{seek}} + T_{\\text{rotational latency}} + T_{\\text{transfer}}$ (avg rotational latency $= \\frac{1}{2} \\cdot \\frac{60}{\\text{RPM}}$ seconds).
- **Disk Scheduling**: FCFS (fair), SSTF (risks starvation), **SCAN** (elevator), **C-SCAN** (uniform wait), **LOOK / C-LOOK** (only sweeps to last request).
- **Crash Consistency**: Write-Ahead Logging (**Journaling**) or **Copy-on-Write** (ZFS/Btrfs).`,
        lectureNotes: `### File Systems, Inode Layouts, Journaling & Disk Scheduling

A **file system** provides persistent named storage on block devices (SSDs/HDDs), mapping flat files and hierarchical directories onto physical sectors while guaranteeing crash consistency.

#### 1. Allocation Strategies & UNIX Inodes
- **Contiguous Allocation**: $O(1)$ sequential and random reads, but suffers external fragmentation and painful file growth.
- **Linked / FAT Allocation**: Zero external fragmentation, sequential reads work well, but $O(n)$ random seeks without caching the File Allocation Table (FAT) in RAM.
- **Indexed Allocation (UNIX Inodes)**: Each file has an **inode** storing metadata (permissions, size, timestamps, link count—*not* the filename, which lives in directory entries!) plus **12 direct**, **1 single-indirect**, **1 double-indirect**, and **1 triple-indirect** block pointers. Small files access data in 1 hop while huge files scale cleanly to terabytes.

#### 2. Hard Links vs. Symbolic Links & Journaling
A **hard link** points another directory entry to the *same* inode number (incrementing \`link_count\`; file data is freed only when \`link_count == 0\` and no process holds an open FD). A **symlink** is a separate file storing a path string (can cross filesystems and point to directories, or dangle if target is deleted).

To avoid slow full-disk \`fsck\` scans after power loss, modern filesystems (**ext4**, **XFS**, **NTFS**) use **Journaling (Write-Ahead Logging)**: record metadata (or data+metadata) changes to a circular journal before updating home blocks so crashes replay committed transactions cleanly.

#### 3. Disk Scheduling Algorithms
For mechanical HDDs, **seek time** dominates. Algorithms like **SSTF** (Shortest Seek Time First), **SCAN** (elevator sweep), **C-SCAN** (circular uniform sweep), and **C-LOOK** minimize head travel distance.

\`\`\`python
def c_scan(requests, head, disk_size):
    """C-SCAN moving upward toward disk_size-1, wrapping to 0."""
    up = sorted(r for r in requests if r >= head)
    down = sorted(r for r in requests if r < head)
    order = up + ([disk_size - 1, 0] if down else []) + down
    pos, total_seek = head, 0
    for nxt in order:
        total_seek += abs(nxt - pos)
        pos = nxt
    return total_seek
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Where are a file\'s **name** and its **metadata** (size, owner, permissions, block pointers) stored in a UNIX file system?',
            difficulty: 'Easy',
            hint: 'Hard links let one file have two names—so can the filename live inside the inode?',
            solution: 'Metadata and block pointers live in the **inode**; filenames live in **directory entries** mapping `(filename -> inode_number)`. This separation enables multiple hard links to share one inode.',
          },
          {
            id: 2,
            text: 'Compare **Contiguous**, **Linked**, and **Indexed** file allocation on random access speed and fragmentation.',
            difficulty: 'Easy',
            hint: '$O(1)$ vs $O(n)$ vs $O(1)$ bounded hops.',
            solution: '- **Contiguous**: $O(1)$ random access, fast sequential I/O, suffers *external fragmentation* and growth resizing.\n- **Linked**: Zero external fragmentation, $O(n)$ random access (pointer chasing).\n- **Indexed (Inode)**: Zero external fragmentation, $O(1)$ bounded random access ($1\\text{–}4$ pointer hops), slight metadata block overhead.',
          },
          {
            id: 3,
            text: 'Compare **Hard Links** and **Symbolic (Soft) Links** across inode sharing, cross-filesystem support, and behavior when the original name is `rm`\'d.',
            difficulty: 'Easy',
            hint: 'What happens to `link_count` on `unlink`?',
            solution: '- **Hard Link**: Shares the exact same inode number; cannot span different filesystems or link directories; deleting the original name just decrements `link_count`, keeping data intact via the remaining link.\n- **Symlink**: Has its own inode storing a target path string; works across filesystems and for directories; deleting the original makes the symlink **dangling**.',
          },
          {
            id: 4,
            text: 'What is the **average rotational latency** of a $7200\\text{ RPM}$ hard disk?',
            difficulty: 'Easy',
            hint: 'Half of one full revolution ($60 / 7200$ seconds).',
            solution: '$1\\text{ rev} = \\frac{60}{7200}\\text{ s} = 8.33\\text{ ms}$. Average rotational latency $= \\frac{1}{2} \\times 8.33\\text{ ms} \\approx \\mathbf{4.17\\text{ ms}}$.',
          },
          {
            id: 5,
            text: 'Why do **SSDs** (Flash) perform poorly under random small writes without **Wear Leveling** and **TRIM**?',
            difficulty: 'Easy',
            hint: 'Flash pages are written in small chunks (4 KB), but **erased** only in large erase-blocks (128–512 KB), and cells wear out!',
            solution: 'Flash memory cannot overwrite a page in place—it must read an entire multi-megabyte **erase block**, erase it, and rewrite valid pages (**write amplification**). **TRIM** informs the SSD controller which blocks the OS deleted so garbage collection skips copying dead pages, and **wear leveling** distributes erases evenly across blocks.',
          },
          {
            id: 6,
            text: 'A UNIX inode has **12 direct**, **1 single-indirect**, **1 double-indirect**, and **1 triple-indirect** pointers. Block size is **$4\\text{ KB}$** and each block pointer is **$4$ bytes**. Compute the **maximum file size**.',
            difficulty: 'Medium',
            hint: '$N = 4096 / 4 = 1024 = 2^{10}$ pointers per block.',
            solution: '$N = 4096 / 4 = 1024$. Total addressable blocks $= 12 + 1024 + 1024^2 + 1024^3 \\approx 1.0748 \\times 10^9$ blocks.\nMax file size $= (12 + 2^{10} + 2^{20} + 2^{30}) \\times 4\\text{ KB} \\approx 4\\text{ TB} + 4\\text{ GB} + 4\\text{ MB} + 48\\text{ KB} \\approx \\mathbf{4.004\\text{ TB}}$.',
          },
          {
            id: 7,
            text: 'Compute total head movement (in cylinders) for disk requests `98, 183, 37, 122, 14, 124, 65, 67` on cylinders `0..199`, head initially at **`53`** (moving toward `0` if directional), using (a) **FCFS**, (b) **SSTF**, (c) **SCAN** (to `0`), and (d) **C-LOOK** (moving upward toward `199`).',
            difficulty: 'Medium',
            hint: 'Sort `[14, 37, 65, 67, 98, 122, 124, 183]` around `53`.',
            solution: '- **FCFS**: $|53-98|+|98-183|+|183-37|+|37-122|+|122-14|+|14-124|+|124-65|+|65-67| = 45+85+146+85+108+110+59+2 = \\mathbf{640}$.\n- **SSTF**: `53 -> 65 -> 67 -> 37 -> 14 -> 98 -> 122 -> 124 -> 183`: $(67-53)+(67-14)+(183-14) = 14 + 53 + 169 = \\mathbf{236}$.\n- **SCAN (down to `0`, then up)**: `53 -> 37 -> 14 -> 0 -> 65 -> 67 -> 98 -> 122 -> 124 -> 183`: $(53 - 0) + (183 - 0) = \\mathbf{236}$.\n- **C-LOOK (up to `183`, jump to `14`, up to `37`)**: $(183 - 53) + (183 - 14) + (37 - 14) = 130 + 169 + 23 = \\mathbf{322}$ (or $130 + 23 = 153$ if return jump excluded).',
          },
          {
            id: 8,
            text: 'Explain how **Virtual File System (VFS)** in Linux allows identical `open/read/write` syscalls to operate seamlessly across `ext4`, `FAT32`, `procfs`, and `NFS`.',
            difficulty: 'Medium',
            hint: 'VFS defines an object-oriented C interface of `file_operations` and `inode_operations` function-pointer structs.',
            solution: 'VFS sits above concrete filesystems and defines standard kernel abstractions (**superblock**, **inode**, **dentry**, **file**), each carrying a vtable struct (`file_operations`, `inode_operations`) of function pointers (`->read`, `->write`, `->lookup`). Each mounted filesystem registers its own callbacks, so syscalls dispatch polymorphically through VFS.',
          },
          {
            id: 9,
            text: 'In UNIX, what happens if Process A has file `foo.txt` open (`fd = 3`), and Process B runs `rm foo.txt` (`unlink`)? When are the data blocks actually freed?',
            difficulty: 'Medium',
            hint: 'An inode maintains **two** counts: on-disk `i_nlink` AND in-memory open `i_count`!',
            solution: '`unlink` removes the directory entry and decrements `i_nlink` to `0`, making `foo.txt` invisible to `ls` or new `open()` calls. However, because Process A still holds an open file descriptor (`i_count > 0`), the kernel **keeps the inode and data blocks alive** so Process A can continue reading/writing `fd = 3`! Blocks are reclaimed only when **both** `i_nlink == 0` AND all open FDs close (`i_count == 0`).',
          },
          {
            id: 10,
            text: 'Compare the three **ext3/ext4 Journaling modes**: `writeback`, `ordered` (default), and `journal` (data journaling).',
            difficulty: 'Medium',
            hint: 'What happens if metadata updates point to uninitialized data blocks after a crash in `writeback` mode?',
            solution: '- **`journal`**: Writes *both* data and metadata to the journal first—safest, but halves write throughput (double write).\n- **`ordered` (default)**: Writes only metadata to the journal, but enforces writing **data blocks to disk BEFORE committing metadata** to the journal—preventing stale garbage exposure on crash.\n- **`writeback`**: Journals metadata without ordering data writes—fastest, but a crash during append can leave uninitialized/previous users\' data exposed in newly allocated file blocks!',
          },
          {
            id: 11,
            text: 'Suppose a 1 TB disk uses $4\\text{ KB}$ blocks. Compare the metadata space overhead of a **FAT table** (4 bytes per block entry) vs. a **Free-Space Bitmap**.',
            difficulty: 'Exam-Level',
            hint: 'Count total blocks $N = 1\\text{ TB} / 4\\text{ KB} = 2^{40} / 2^{12} = 2^{28}$.',
            solution: 'Total blocks $= 2^{40} / 2^{12} = 2^{28} \\approx 268.4\\text{ million}$ blocks.\n- **FAT table** (4 bytes/entry): $2^{28} \\times 4\\text{ B} = 2^{30}\\text{ B} = \\mathbf{1\\text{ GB}}$ (must often reside in RAM for fast random access!).\n- **Bitmap** (1 bit/block): $2^{28}\\text{ bits} = 2^{25}\\text{ B} = \\mathbf{32\\text{ MB}}$ ($32\\times$ smaller!).',
          },
          {
            id: 12,
            text: 'Trace every disk block read required to access byte offset `10,500,000` of `/home/user/report.pdf` in an ext2/inode filesystem with $4\\text{ KB}$ blocks and $4$-byte pointers (assume directory `/` is cached, each directory fits in 1 block, and `inodes` are already in the inode table cache vs uncached).',
            difficulty: 'Exam-Level',
            hint: 'Block index $= \\lfloor 10{,}500{,}000 / 4096 \\rfloor = 2563$. Which inode tier ($12$ direct, $1024$ single, $1024^2$ double) holds block `2563`?',
            solution: '1. Path traversal (if uncached): read `/` data block (find `home` inode) $\\to$ read `home` inode + data block (find `user`) $\\to$ read `user` inode + data block (find `report.pdf` inode) $\\to$ read `report.pdf` inode.\n2. Target logical block $= \\lfloor 10{,}500{,}000 / 4096 \\rfloor = 2563$.\n   - Direct blocks: `0..11` ($12$)\n   - Single-indirect: `12..1035` ($1024$)\n   - Double-indirect: starts at `1036`, so `2563` is in the **double-indirect** tier!\n3. Reading block `2563` requires: (a) read double-indirect root block, (b) read single-indirect child block (`(2563-1036)//1024 = 1`), (c) read the actual data block `2563` (3 block reads after fetching the inode).',
          },
          {
            id: 13,
            text: 'Explain the **Crash Consistency** problem when appending a block to a file (updating Data Block $D$, Bitmap $B$, and Inode $I$) and how **Copy-on-Write (CoW)** (used in ZFS/Btrfs) solves it atomically without a separate journal.',
            difficulty: 'Exam-Level',
            hint: 'In CoW, never overwrite live blocks in place; write new versions to free space and atomically swap a single root superblock pointer!',
            solution: 'Appending requires 3 writes ($D, B, I$). A power loss after writing only $I$ and $B$ points the file to uninitialized garbage in $D$; writing only $B$ leaks a block forever.\n**CoW (ZFS/Btrfs)** writes the new data block $D\'$, a new copy of the indirect/inode block $I\'$, and updated tree nodes upward to **unused free blocks**, leaving the old tree completely untouched until the entire branch is safely on disk. Finally, a single atomic write updates the **Uberblock/Root pointer**—either the old consistent tree or the new consistent tree is active, with zero partial corruption.',
          },
          {
            id: 14,
            text: 'Why does **RAID-5** suffer a **"write penalty" (4 I/Os per small random write)** and the **"write hole"**, whereas **RAID-10** does not?',
            difficulty: 'Exam-Level',
            hint: 'Updating 1 block in a RAID-5 stripe requires reading old data + old parity to recompute $P_{\\text{new}} = P_{\\text{old}} \\oplus D_{\\text{old}} \\oplus D_{\\text{new}}$!',
            solution: 'In **RAID-5**, a small write to one stripe chunk must read old data $D_{\\text{old}}$ and old parity $P_{\\text{old}}$ (2 reads), compute $P_{\\text{new}} = P_{\\text{old}} \\oplus D_{\\text{old}} \\oplus D_{\\text{new}}$, and write both $D_{\\text{new}}$ and $P_{\\text{new}}$ (2 writes) = **4 I/Os**! Moreover, a crash between writing $D_{\\text{new}}$ and $P_{\\text{new}}$ leaves parity inconsistent (**write hole**). **RAID-10** simply mirrors writes to 2 disks (**2 I/Os**, no parity recomputation, no write hole).',
          },
          {
            id: 15,
            text: 'Explain **Page Cache vs. `O_DIRECT`** in databases (like PostgreSQL/MySQL InnoDB): why do DBMSs often bypass the OS page cache or tune `fsync()` carefully?',
            difficulty: 'Exam-Level',
            hint: 'Double buffering, unpredictable OS eviction policy (LRU vs DB clock/2Q), and writeback reordering!',
            solution: 'Using the standard OS Page Cache causes **double buffering** (same page cached in both OS page cache and DB buffer pool), **OS/DB eviction mismatch** (OS lacks query-aware pin/WAL rules), and **deferred dirty-page flushing** where the OS may reorder writes or hide I/O errors until `fsync()`. Using `O_DIRECT` transfers DMA directly between disk and the DBMS buffer pool, giving the database full control over caching, write ordering (for WAL), and eviction.',
          },
        ],
      },
      {
        id: 'csl309-sync',
        title: 'Sync',
        order: 5,
        estimatedTime: 55,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'L-3.1: Process Synchronization | Process Types | Race Condition | Operating System-1',
            embedUrl: 'https://www.youtube.com/embed/3Eaw1SSIqRg?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=3Eaw1SSIqRg',
            duration: '17:02',
            instructor: 'Gate Smashers',
          },
          {
            platform: 'YouTube',
            title: 'L-4.5: Deadlock Avoidance Banker\'s Algorithm with Example |With English Subtitles',
            embedUrl: 'https://www.youtube.com/embed/7gMLNiEz3nw?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=7gMLNiEz3nw',
            duration: '24:04',
            instructor: 'Gate Smashers',
          },
        ],
        quickFormulas: `**Synchronization & Deadlock Reference:**
- **Critical Section Requirements**: (1) **Mutual Exclusion**, (2) **Progress**, (3) **Bounded Waiting**.
- **Peterson's 2-Process Solution**: Software-only using \`flag[2]\` + \`turn\`; requires memory barriers on modern out-of-order CPUs!
- **Hardware Atomics**: \`TestAndSet\`, \`CompareAndSwap (CAS)\` enable spinlocks & lock-free structures.
- **Semaphores**: \`wait(S)\` ($P$) decrements; \`signal(S)\` ($V$) increments. Binary ($\\{0,1\\}$) vs Counting ($\\mathbb{Z}$).
- **Coffman Deadlock Conditions (ALL 4 necessary)**:
  1. Mutual Exclusion
  2. Hold & Wait
  3. No Preemption
  4. Circular Wait
- **Deadlock Handling**: Prevention (break 1 of 4 conditions, e.g. lock ordering breaks Circular Wait), Avoidance (**Banker's Algorithm**, $O(m n^2)$), Detection & Recovery, Ignorance (**Ostrich Algorithm**).`,
        lectureNotes: `### Concurrency, Synchronization & Deadlocks

When concurrent threads share mutable memory, non-atomic read-modify-write sequences (\`count++\`) cause **race conditions** whose outcome depends on arbitrary scheduler interleaving. Synchronization primitives enforce controlled ordering over **Critical Sections**.

#### 1. Critical Section & Hardware Primitives
Any valid critical section protocol must satisfy three criteria:
1. **Mutual Exclusion**: At most one thread executes inside the critical section at once.
2. **Progress**: If no thread is in the CS and some want to enter, selection cannot be postponed indefinitely (and outside threads cannot block entry).
3. **Bounded Waiting**: There is a finite bound on how many times other threads can enter before a waiting thread is granted entry (no starvation).

While **Peterson's Algorithm** achieves this in pure software for 2 threads (assuming sequential consistency), modern kernels use atomic hardware instructions (**\`Compare-And-Swap\` / \`Test-And-Set\`**) to build **spinlocks** (busy-waiting for short kernel locks) and **mutexes / semaphores** (sleeping via wait queues).

#### 2. Classical Synchronization Patterns
- **Producer-Consumer (Bounded Buffer)**: Uses 3 semaphores: \`mutex = 1\`, \`empty = N\`, \`full = 0\`. Acquire \`empty\`/\`full\` *before* \`mutex\` to avoid deadlock!
- **Readers-Writers**: Multiple readers concurrently OR one exclusive writer.
- **Dining Philosophers**: Classic circular-wait hazard solved by asymmetric pickup, waiter semaphore ($N-1$), or **strict lock ordering**.

#### 3. Deadlocks, Safe States & Banker's Algorithm
A **deadlock** occurs only when all four **Coffman conditions** hold simultaneously: *Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait*. Prevention breaks at least one condition statically—for instance, imposing a global lock hierarchy $L_1 < L_2 < \\dots < L_k$ eliminates **Circular Wait**. **Banker's Algorithm** avoids deadlocks dynamically in $O(m n^2)$ time by simulating every allocation request and granting it only if a **safe sequence** $\\langle P_{i_1}, \\dots, P_{i_n} \\rangle$ exists where every process can still obtain its remaining $\\text{Need}_i = \\text{Max}_i - \\text{Alloc}_i$. For multi-core systems, watch out for **Priority Inversion** (solved via Priority Inheritance) and livelock under busy-waiting.

\`\`\`c
// Deadlock-free Bounded Buffer Producer using Semaphores
void produce(item x) {
    wait(&empty); // Must come BEFORE wait(&mutex)!
    wait(&mutex);
    buffer[in] = x;
    in = (in + 1) % N;
    signal(&mutex);
    signal(&full);
}
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'State the three required conditions for any valid solution to the **Critical Section Problem**.',
            difficulty: 'Easy',
            hint: 'Safety, liveness, and fairness.',
            solution: '1. **Mutual Exclusion**: At most one process in the CS at any time.\n2. **Progress**: If CS is free and processes want in, only waiting processes decide who enters next, in finite time.\n3. **Bounded Waiting**: A waiting process cannot be bypassed infinitely many times before entering.',
          },
          {
            id: 2,
            text: 'Why is a **spinlock** appropriate for short kernel critical sections on multi-core CPUs, whereas a **sleeping mutex** is better for long waits (and why are spinlocks catastrophic on a single-core non-preemptive CPU)?',
            difficulty: 'Easy',
            hint: 'Compare context-switch cost vs. burning CPU cycles.',
            solution: 'If a lock is held for nanoseconds (shorter than 2 context switches), busy-waiting in a spinlock avoids sleep/wakeup scheduler overhead. For long waits, spinning wastes 100% of a core, so a sleeping mutex yields the core. On a single-core CPU, a spinning thread occupies the *only* CPU, preventing the lock holder from ever running to release the lock!',
          },
          {
            id: 3,
            text: 'List the **four Coffman conditions** required simultaneously for a **deadlock** to occur.',
            difficulty: 'Easy',
            hint: 'ME, HW, NP, CW.',
            solution: '1. **Mutual Exclusion** (resources are non-shareable).\n2. **Hold and Wait** (process holds at least one resource while waiting for more).\n3. **No Preemption** (resources cannot be forcibly taken).\n4. **Circular Wait** (closed chain $P_0 \\to P_1 \\to \\dots \\to P_0$).',
          },
          {
            id: 4,
            text: 'Distinguish between a **Mutex** and a **Binary Semaphore**.',
            difficulty: 'Easy',
            hint: 'Ownership! Who is allowed to call `unlock()` / `signal()`?',
            solution: 'A **Mutex** has strict **thread ownership**: only the thread that locked it may unlock it (enabling priority inheritance and recursive/error checking). A **Semaphore** is a signaling mechanism without ownership: *any* thread can call `signal(S)` to wake a thread blocked in `wait(S)`.',
          },
          {
            id: 5,
            text: 'If a **counting semaphore** is initialized to `7`, and then `20 P (wait)` operations and `15 V (signal)` operations complete (ignoring transient blocks), what is its final value?',
            difficulty: 'Easy',
            hint: '$S_{\\text{final}} = 7 - 20 + 15$.',
            solution: '$7 - 20 + 15 = \\mathbf{2}$.',
          },
          {
            id: 6,
            text: 'In the **Bounded Buffer (Producer-Consumer)** problem, what fatal bug occurs if the producer reverses `wait(empty); wait(mutex);` into `wait(mutex); wait(empty);`?',
            difficulty: 'Medium',
            hint: 'Suppose the buffer is currently FULL (`empty == 0`), and the producer enters first!',
            solution: 'When the buffer is full (`empty = 0`), the producer acquires `mutex` and then blocks inside `wait(empty)`. Now the consumer—the *only* thread capable of calling `signal(empty)`—tries to enter `wait(mutex)` and blocks forever! Both threads **deadlock**.',
          },
          {
            id: 7,
            text: 'Run **Banker\'s Algorithm** to check if the state below is **SAFE** (Total resources: $A=10, B=5, C=7$): `P0: Alloc(0,1,0) Max(7,5,3)`, `P1: Alloc(2,0,0) Max(3,2,2)`, `P2: Alloc(3,0,2) Max(9,0,2)`, `P3: Alloc(2,1,1) Max(2,2,2)`, `P4: Alloc(0,0,2) Max(4,3,3)`.',
            difficulty: 'Medium',
            hint: 'Compute `Available = Total - sum(Alloc) = (3, 3, 2)` and `Need = Max - Alloc`.',
            solution: '`Available = (10,5,7) - (7,2,5) = (3, 3, 2)`.\n`Need`: `P0(7,4,3)`, `P1(1,2,2)`, `P2(6,0,0)`, `P3(0,1,1)`, `P4(4,3,1)`.\n1. `P1` needs `(1,2,2) <= (3,3,2)` $\\to$ finishes, `Avail = (5,3,2)`.\n2. `P3` needs `(0,1,1) <= (5,3,2)` $\\to$ finishes, `Avail = (7,4,3)`.\n3. `P4` needs `(4,3,1) <= (7,4,3)` $\\to$ finishes, `Avail = (7,4,5)`.\n4. `P0` needs `(7,4,3) <= (7,4,5)` $\\to$ finishes, `Avail = (7,5,5)`.\n5. `P2` needs `(6,0,0) <= (7,5,5)` $\\to$ finishes.\nSafe sequence `<P1, P3, P4, P0, P2>` exists $\\implies$ **SAFE state**.',
          },
          {
            id: 8,
            text: 'In **Peterson\'s 2-thread solution** (`flag[i] = true; turn = j; while (flag[j] && turn == j);`), explain why BOTH `flag[i]` AND `turn` are necessary, and why modern CPUs need a memory fence here.',
            difficulty: 'Medium',
            hint: 'What happens without `turn` (livelock) or if store-load reordering executes the `while` read of `flag[j]` before `flag[i] = true` is visible?',
            solution: 'Without `turn`, both threads setting `flag=true` simultaneously wait forever (**livelock**); `turn` breaks ties cleanly since only one value (`0` or `1`) can remain last. Without `flag`, threads couldn\'t enter consecutively when the other isn\'t interested (violating Progress). On modern CPUs with **store buffers**, `flag[i] = true` (write) can be delayed past reading `flag[j]` (read), allowing *both* threads into the CS simultaneously unless a `mfence` / `seq_cst` barrier is inserted.',
          },
          {
            id: 9,
            text: 'Give a **deadlock-free** semaphore solution to **Readers-Writers** that prevents **writer starvation** (Fair Readers-Writers).',
            difficulty: 'Medium',
            hint: 'Add a `turnstile` (queue) semaphore acquired by *both* arriving readers and arriving writers!',
            solution: 'Use `rw_mutex = 1`, `mutex = 1`, `turnstile = 1`, `read_count = 0`.\n- **Writer**: `wait(turnstile); wait(rw_mutex); /* write */ signal(rw_mutex); signal(turnstile);`\n- **Reader**: `wait(turnstile); signal(turnstile); wait(mutex); if (++read_count == 1) wait(rw_mutex); signal(mutex); /* read */ wait(mutex); if (--read_count == 0) signal(rw_mutex); signal(mutex);`\nOnce a writer enters `turnstile` and waits on `rw_mutex`, all newly arriving readers queue behind `turnstile`, letting active readers drain and preventing writer starvation.',
          },
          {
            id: 10,
            text: 'Explain why a **Resource Allocation Graph (RAG)** having a cycle is *sufficient* for deadlock when every resource type has **1 instance**, but only *necessary* (not sufficient) with **multiple instances**.',
            difficulty: 'Medium',
            hint: 'If a resource has 2 instances and a third non-cycle process holds one of them and finishes, it breaks the cycle!',
            solution: 'With **single-instance** resources, every process in a cycle waits on a resource whose sole instance is held by the next cycle member—no outside process can release it, so cycle $\\iff$ deadlock. With **multi-instance** resources, another process *outside* the cycle may hold an instance of the waited-upon resource and soon release it, satisfying a process in the cycle without deadlock.',
          },
          {
            id: 11,
            text: 'Prove **Peterson\'s Algorithm** satisfies all three Critical Section properties (**Mutual Exclusion**, **Progress**, and **Bounded Waiting**).',
            difficulty: 'Exam-Level',
            hint: 'For Mutual Exclusion, suppose both $P_0$ and $P_1$ are inside the CS at the same time and examine the final value of `turn`!',
            solution: '1. **Mutual Exclusion**: Suppose both $P_0$ and $P_1$ enter CS. Thus both passed their `while` checks: `flag[0] == flag[1] == true`. Because `turn` is written by both before checking, one thread wrote `turn` *last*; WLOG assume $P_1$ wrote `turn = 0` last (so `turn == 0` when $P_0$ checked). Then $P_0$ saw `flag[1] == true && turn == 0` and could NOT exit its loop until $P_1$ exited CS and set `flag[1] = false`—contradiction!\n2. **Progress & Bounded Waiting**: If $P_1$ isn\'t interested, `flag[1] == false` so $P_0$ enters immediately (Progress). If $P_1$ *re-enters* the entry section while $P_0$ is waiting, $P_1$ sets `turn = 0` (yielding to $P_0$!) and blocks until $P_0$ finishes—so $P_0$ waits at most **1 turn** (**Bounded Waiting**).',
          },
          {
            id: 12,
            text: 'Consider a system with $n$ identical processes, each needing a maximum of $k$ identical units of a single resource type. Compute the **minimum number of resource units $R$** that guarantees **zero deadlock**.',
            difficulty: 'Exam-Level',
            hint: 'Worst case before deadlock: every process holds $k - 1$ units! Add just $1$ more unit!',
            solution: 'In the worst case, each of the $n$ processes holds $k - 1$ units and needs $1$ more. Total units held without anyone able to finish $= n(k - 1)$. Adding **1** extra unit allows at least one process to acquire $k$ units, finish, and release all $k$ units for the others! Minimum deadlock-free units: **$R = n(k - 1) + 1$** (e.g., 3 processes needing max 4 units each require $3(3)+1 = 10$ units).',
          },
          {
            id: 13,
            text: 'Suppose a binary semaphore is replaced with a naive `wait`/`signal` lacking atomicity, OR consider **Mesa vs. Hoare semantics** for Condition Variables (`pthread_cond_wait`): why MUST threads call `while (!cond) pthread_cond_wait(&cv, &m);` using `while` instead of `if`?',
            difficulty: 'Exam-Level',
            hint: 'Under **Mesa semantics** (POSIX, Java, C++), `signal` wakes the waiter to the Ready queue, NOT transferring the lock immediately—another thread can swoop in and consume the condition!',
            solution: 'Under **Mesa semantics**, `cond_signal()` merely moves a waiting thread from the CV queue back to the mutex\'s Ready queue; the signaling thread keeps running and releasing the mutex doesn\'t hand it directly to the woken thread. By the time the woken thread re-acquires `m`, another thread (or spurious wakeup) may have already changed the shared predicate! Using a **`while`** loop re-verifies the invariant safely after re-acquiring the mutex.',
          },
          {
            id: 14,
            text: 'Describe **three deadlock-free solutions** to **Dining Philosophers** (5 philosophers, 5 forks) and explicitly name which Coffman condition each breaks.',
            difficulty: 'Exam-Level',
            hint: 'Lock ordering (Circular Wait), atomic both-forks check (Hold & Wait), or $N-1$ room semaphore (Circular Wait).',
            solution: '1. **Resource Hierarchy (Asymmetric Pickup)**: Every philosopher picks up the **lower-numbered** fork first (`min(i, (i+1)%5)`), then the higher one—breaks **Circular Wait** (no cycle can form in `<` order!).\n2. **Atomic Both-Forks Pickup (Tanenbaum state array + mutex)**: Acquire mutex, check if both neighbors aren\'t `EATING`, pick up both forks or wait—breaks **Hold & Wait**.\n3. **Footman / Room Semaphore (`room = 4`)**: Allow at most $N - 1 = 4$ philosophers at the table—breaks **Circular Wait** via Pigeonhole Principle.',
          },
          {
            id: 15,
            text: 'Explain the **ABA Problem** in lock-free **Compare-And-Swap (`CAS`)** stacks/queues and how **Version Tags (Tagged Pointers)** or **Hazard Pointers** resolve it.',
            difficulty: 'Exam-Level',
            hint: 'Thread 1 reads `head = A` (with `next = B`), gets preempted; Thread 2 pops `A`, pops `B`, frees/reuses `A`, pushes `A` back onto `head`!',
            solution: 'Thread 1 reads `head = A` and `next = B`, then pauses before `CAS(&head, A, B)`. Meanwhile Thread 2 pops `A`, pops `B`, frees `B`, re-pushes node `A` (with `A->next = C`). Thread 1 wakes up, sees `head == A` still matches, and succeeds with `CAS(&head, A, B)`—corrupting the list by setting `head` to freed `B`!\n**Fixes**: (1) **Double-width CAS with monotonic version counter** `(ptr, version++)`, so `(A, 1) != (A, 2)`; or (2) **Hazard Pointers / Epoch-Based Reclamation**, preventing `A` from being freed/reused while any thread holds a hazard pointer to it.',
          },
        ],
      },
    ],
  },

  {
    id: 'csl317',
    code: 'CSL317',
    name: 'Computer Networks',
    type: 'DC',
    ltp: [3, 0, 2],
    credits: 4,
    departmentId: 'cse',
    semesterNumber: 5,
    topics: [
      {
        id: 'csl317-osi-tcpip',
        title: 'OSI/TCP-IP',
        order: 1,
        estimatedTime: 45,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Lec-4: TCP/IP Protocol Suite | Internet Protocol Suite | OSI vs TCP/IP',
            embedUrl: 'https://www.youtube.com/embed/GfaHdjApnhU?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=GfaHdjApnhU',
            duration: '6:46',
            instructor: 'Gate Smashers',
          },
          {
            platform: 'YouTube',
            title: 'what is TCP/IP and OSI? // FREE CCNA // EP 3',
            embedUrl: 'https://www.youtube.com/embed/CRdL1PcherM?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=CRdL1PcherM',
            duration: '12:04',
            instructor: 'NetworkChuck',
          },
        ],
        quickFormulas: `**OSI vs TCP/IP & Network Delay Formulas:**
- **OSI 7 Layers**: Physical (bits) $\\to$ Data Link (frames, MAC) $\\to$ Network (packets, IP) $\\to$ Transport (segments, TCP/UDP) $\\to$ Session $\\to$ Presentation $\\to$ Application (messages).
- **TCP/IP 4/5 Layers**: Physical + Data Link $\\to$ Internet (IP) $\\to$ Transport (TCP/UDP) $\\to$ Application (combines OSI L5–L7).
- **4 Delay Components**: $d_{\\text{nodal}} = d_{\\text{proc}} + d_{\\text{queue}} + d_{\\text{trans}} + d_{\\text{prop}}$
  - Transmission delay: $d_{\\text{trans}} = L / R$ ($L=$ packet bits, $R=$ link rate bps).
  - Propagation delay: $d_{\\text{prop}} = d / s$ ($d=$ distance, $s \\approx 2\\times 10^8\\text{ m/s}$ in fiber/copper).
- **Bandwidth-Delay Product (BDP)**: $\\text{BDP} = R \\times \\text{RTT}$ (bits "in flight" filling the pipe).
- **Traffic Intensity**: $\\rho = \\frac{L \\cdot a}{R}$ (queuing delay explodes as $\\rho \\to 1$).`,
        lectureNotes: `### Network Architectures: OSI, TCP/IP & Performance Metrics

Modern computer networks are organized as **layered protocol stacks**, where each layer offers well-defined services to the layer above while hiding lower-layer implementation details via **encapsulation** (adding headers/trailers down the stack and stripping them up).

#### 1. OSI 7-Layer vs. TCP/IP 4/5-Layer Models
- **Physical (L1)**: Modulates raw bits onto voltages, radio waves, or fiber light pulses (repeaters, hubs).
- **Data Link (L2)**: Reliable node-to-node framing across a single link, **MAC addressing**, error detection (CRC), and medium access control (switches, bridges).
- **Network (L3)**: Host-to-host **IP packet** routing across interconnected networks (routers).
- **Transport (L4)**: Process-to-process multiplexing (ports), reliability, flow/congestion control (TCP, UDP).
- **Session (L5) & Presentation (L6)**: Dialog control, TLS encryption, compression, encoding—merged into **Application (L7)** in the practical **TCP/IP** model.

#### 2. Packet Switching vs. Circuit Switching & Delay Analysis
Circuit switching (traditional telephony) reserves dedicated bandwidth end-to-end; **packet switching** (Internet) shares links via **statistical multiplexing** and store-and-forward routers, trading occasional queuing delay/loss for vastly higher efficiency on bursty data.

Total end-to-end packet delay over $N$ hops sums **processing**, **queuing**, **transmission** ($L/R$), and **propagation** ($d/s$):
$$d_{\\text{nodal}} = d_{\\text{proc}} + d_{\\text{queue}} + \\frac{L}{R} + \\frac{d}{s}$$
As traffic intensity $\\rho = \\frac{L \\cdot a}{R} \\to 1$, average queuing delay grows unboundedly. Meanwhile, the **Bandwidth-Delay Product ($R \\cdot \\text{RTT}$)** dictates how many bits can be "in flight" simultaneously to keep a long fat pipe saturated—critical for sizing sliding windows! For pipelining $P$ packets of size $L$ across $N$ identical links of rate $R$, total transfer time drops from $N P (L/R)$ (stop-and-wait) to $(N + P - 1)(L/R)$ plus propagation delays.

\`\`\`python
def packet_delay_ms(length_bytes, rate_mbps, dist_km, speed_m_s=2e8, proc_ms=0.1, queue_ms=0.5):
    L = length_bytes * 8
    R = rate_mbps * 1e6
    d_trans = (L / R) * 1e3
    d_prop = ((dist_km * 1e3) / speed_m_s) * 1e3
    return proc_ms + queue_ms + d_trans + d_prop
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'List the **7 layers of the OSI model** from bottom to top and name the Protocol Data Unit (PDU) at Layers 1–4.',
            difficulty: 'Easy',
            hint: 'Bits, Frames, Packets, Segments.',
            solution: '1. Physical (**Bits**), 2. Data Link (**Frames**), 3. Network (**Packets/Datagrams**), 4. Transport (**Segments/Datagrams**), 5. Session, 6. Presentation, 7. Application (**Messages/Data**).',
          },
          {
            id: 2,
            text: 'Match the following network devices to their highest operating OSI layer: **Hub/Repeater**, **Switch/Bridge**, **Router**, **Application Gateway/Reverse Proxy**.',
            difficulty: 'Easy',
            hint: 'L1, L2, L3, L7.',
            solution: 'Hub/Repeater: **Layer 1**; Switch/Bridge: **Layer 2**; Router: **Layer 3**; Reverse Proxy/WAF: **Layer 7**.',
          },
          {
            id: 3,
            text: 'Distinguish between **Transmission Delay** and **Propagation Delay**.',
            difficulty: 'Easy',
            hint: 'Pushing bits onto the wire ($L/R$) vs. electromagnetic wave traveling the cable ($d/s$).',
            solution: '**Transmission delay ($L / R$)** is the time a router takes to push all $L$ bits of a packet onto the link at rate $R$ bps. **Propagation delay ($d / s$)** is the physical travel time for one bit to traverse distance $d$ at medium speed $s \\approx 2 \\times 10^8\\text{ m/s}$.',
          },
          {
            id: 4,
            text: 'Contrast **Circuit Switching** and **Packet Switching** on setup latency, bandwidth guarantees, and bursty traffic efficiency.',
            difficulty: 'Easy',
            hint: 'Reserved physical/TDM channel vs. on-demand statistical multiplexing.',
            solution: '**Circuit switching** incurs call-setup delay, reserves guaranteed idle bandwidth (wasted during silence), and suffers zero queuing jitter. **Packet switching** needs no setup, achieves high link utilization via statistical multiplexing on bursty traffic, but experiences variable queuing delay and potential packet loss.',
          },
          {
            id: 5,
            text: 'What are the differences between **MAC addresses** (L2), **IP addresses** (L3), and **Port numbers** (L4)?',
            difficulty: 'Easy',
            hint: 'NIC hardware vs. global network topology vs. process endpoint.',
            solution: '- **MAC (48-bit)**: Flat physical hardware identifier burned into a NIC for single-hop local delivery.\n- **IP (32/128-bit)**: Hierarchical logical address identifying network + host for global end-to-end routing.\n- **Port (16-bit)**: Identifies a specific application socket/process on a host.',
          },
          {
            id: 6,
            text: 'A $1500$-byte packet travels across a $100\\text{ Mbps}$ link of length $2000\\text{ km}$ (propagation speed $2 \\times 10^8\\text{ m/s}$). Compute **transmission delay**, **propagation delay**, and the **Bandwidth-Delay Product (BDP)** for one-way vs RTT.',
            difficulty: 'Medium',
            hint: '$1500\\text{ B} = 12{,}000\\text{ bits}$.',
            solution: '- $d_{\\text{trans}} = \\frac{12{,}000}{100 \\times 10^6} = 1.2 \\times 10^{-4}\\text{ s} = \\mathbf{0.12\\text{ ms}}$.\n- $d_{\\text{prop}} = \\frac{2 \\times 10^6}{2 \\times 10^8} = 0.01\\text{ s} = \\mathbf{10\\text{ ms}}$.\n- One-way BDP $= 100\\text{ Mbps} \\times 10\\text{ ms} = \\mathbf{1\\text{ Mbit}}$ ($125\\text{ KB}$); RTT BDP $= \\mathbf{2\\text{ Mbit}}$ ($250\\text{ KB}$).',
          },
          {
            id: 7,
            text: 'Calculate the end-to-end **store-and-forward** delay to send a $10\\text{ MB}$ file (split into $1000$-byte packets, ignoring headers) over **3 hops** ($4$ nodes) of $10\\text{ Mbps}$ links, each with $d_{\\text{prop}} = 2\\text{ ms}$.',
            difficulty: 'Medium',
            hint: 'First packet takes $3(d_{\\text{trans}} + d_{\\text{prop}})$; each of the remaining $N - 1$ packets trails by $d_{\\text{trans}}$ (pipelining!).',
            solution: 'Number of packets $N = \\frac{10 \\times 10^6}{1000} = 10{,}000$ (using $1\\text{ MB} = 10^6\\text{ B}$). Per packet: $d_{\\text{trans}} = \\frac{8000}{10^7} = 0.8\\text{ ms}$.\nPipelined total time $= 3 \\cdot d_{\\text{prop}} + (N + 2) \\cdot d_{\\text{trans}} = 3(2) + 10002(0.8) = 6 + 8001.6 = \\mathbf{8007.6\\text{ ms} \\approx 8.01\\text{ s}}$ (vs. sending 1 giant unsegmented $10\\text{ MB}$ packet: $3(8\\text{ s} + 2\\text{ ms}) \\approx 24\\text{ s}$!).',
          },
          {
            id: 8,
            text: 'Compare **Hub**, **L2 Switch**, and **L3 Router** in terms of **Collision Domains** and **Broadcast Domains**.',
            difficulty: 'Medium',
            hint: 'Hub = 1 collision, 1 broadcast; Switch = per-port collision, 1 broadcast; Router = per-port collision AND per-port broadcast.',
            solution: '- **Hub (L1)**: Repeats signals to all ports $\\implies$ **1 collision domain**, **1 broadcast domain**.\n- **Switch (L2)**: Learns MACs and forwards frames per port $\\implies$ **each port is a separate collision domain**, still **1 broadcast domain** (unless VLANs used).\n- **Router (L3)**: Isolates IP subnets and drops L2 broadcasts $\\implies$ **each interface is a separate collision AND broadcast domain**.',
          },
          {
            id: 9,
            text: 'What is **Encapsulation** and **MTU Path Discovery**? Why does a $1500$-byte IP packet fail on a tunnel link with $1400$-byte MTU when the `DF` (Don\'t Fragment) bit is set?',
            difficulty: 'Medium',
            hint: 'ICMP Type 3 Code 4 ("Fragmentation Needed and DF set").',
            solution: 'Encapsulation wraps App data $\\to$ TCP header $\\to$ IP header $\\to$ Ethernet frame. If a $1500$-byte packet with `DF=1` reaches a $1400$-byte MTU link, the router drops it and sends back **ICMP Fragmentation Needed** carrying the next-hop MTU ($1400$), letting the sender shrink its TCP MSS (**PMTUD**).',
          },
          {
            id: 10,
            text: 'Explain **Statistical Multiplexing Gain**: suppose a $1\\text{ Mbps}$ link serves users who each need $100\\text{ kbps}$ when active, and each user is active only $10\\%$ of the time. How many users can circuit switching vs. packet switching support (with low overload probability)?',
            difficulty: 'Medium',
            hint: 'Circuit switching supports $1\\text{ Mbps} / 100\\text{ kbps} = 10$; Packet switching allows $> 10$ simultaneously active users iff $>10$ out of $N$ are active at once!',
            solution: '**Circuit switching** reserves $100\\text{ kbps}$ per user, strictly capping at **$10$ users**. **Packet switching** can support **$N = 35$ users**: expected active demand is $35 \\times 0.1 \\times 100 = 350\\text{ kbps}$, and by the binomial distribution $P(\\text{active} > 10) = \\sum_{k=11}^{35} \\binom{35}{k} 0.1^k 0.9^{35-k} < 0.0004$ ($3.5\\times$ capacity gain!).',
          },
          {
            id: 11,
            text: 'Derive the **optimal packet payload size $P$** (in bits) to minimize total pipelined transfer delay of an $M$-bit message over $k$ identical links of rate $R$, when every packet adds a fixed $H$-bit header (ignore propagation delay).',
            difficulty: 'Exam-Level',
            hint: 'Total delay $T(P) = (\\frac{M}{P} + k - 1) \\cdot \\frac{P + H}{R}$. Differentiate w.r.t. $P$ and set $dT/dP = 0$!',
            solution: 'Number of packets $= M / P$, transmission time per packet $= (P + H)/R$. Total delay:\n$$T(P) = \\left(\\frac{M}{P} + k - 1\\right)\\frac{P + H}{R} = \\frac{1}{R}\\left(M + \\frac{MH}{P} + (k-1)P + (k-1)H\\right).$$\nDifferentiate w.r.t. $P$: $\\frac{dT}{dP} = \\frac{1}{R}\\left(-\\frac{MH}{P^2} + (k - 1)\\right) = 0 \\implies P^* = \\sqrt{\\frac{M H}{k - 1}}$. (Small $P$ wastes bandwidth on headers; large $P$ loses pipelining across the $k$ hops!)',
          },
          {
            id: 12,
            text: 'Trace the exact headers (Src/Dst MAC, Src/Dst IP, Src/Dst Port) as Host `A` (`IP_A, MAC_A`) sends an HTTP packet through Router `R` (`eth0: IP_R1, MAC_R1`, `eth1: IP_R2, MAC_R2`) to Server `S` (`IP_S, MAC_S`). Which fields change at `R` and which stay constant?',
            difficulty: 'Exam-Level',
            hint: 'MAC addresses are hop-by-hop; IP addresses & ports are end-to-end (ignoring NAT)!',
            solution: '- **Link 1 (`A -> R`)**: SrcMAC=`MAC_A`, DstMAC=`MAC_R1`, SrcIP=`IP_A`, DstIP=`IP_S`, SrcPort=`ephemeral`, DstPort=`80`.\n- **At Router `R`**: Strips L2 frame, decrements IP `TTL` (recomputes IP checksum!), looks up `IP_S` in routing table, wraps in new L2 frame.\n- **Link 2 (`R -> S`)**: SrcMAC=`MAC_R2`, DstMAC=`MAC_S`, while **SrcIP, DstIP, SrcPort, DstPort remain unchanged**.',
          },
          {
            id: 13,
            text: 'Compare the **End-to-End Principle** (Saltzer, Reed, Clark) with hop-by-hop reliability, explaining why TCP runs at L4 while IP stays "best-effort" at L3.',
            difficulty: 'Exam-Level',
            hint: 'Even if every link layer guarantees error-free hops, a router\'s own RAM/buffer can still drop or corrupt a packet!',
            solution: 'The End-to-End Principle argues that application-level correctness (like reliable ordered file delivery) can *only* be completely guaranteed by endpoints anyway (because routers crash, reboot, or corrupt memory between links). Keeping L3 (IP) simple and best-effort makes the core network fast, stateless, and able to run over any physical medium, while putting reliability and congestion control at the edges (L4 TCP).',
          },
          {
            id: 14,
            text: 'A $10\\text{ Gbps}$ link has $\\text{RTT} = 100\\text{ ms}$. If a single TCP flow uses a classical $64\\text{ KB}$ max receive window (no Window Scaling option), compute the **maximum achievable throughput** and **link utilization**.',
            difficulty: 'Exam-Level',
            hint: 'Max throughput $= \\frac{\\text{Window Size in bits}}{\\text{RTT}}$.',
            solution: 'Window $= 64\\text{ KB} = 65{,}536 \\times 8 = 524{,}288\\text{ bits}$.\nMax throughput $= \\frac{524{,}288\\text{ bits}}{0.1\\text{ s}} \\approx \\mathbf{5.24\\text{ Mbps}}$.\nLink utilization $= \\frac{5.24\\text{ Mbps}}{10{,}000\\text{ Mbps}} = \\mathbf{0.052\\%}$! (Which is why RFC 1323 **TCP Window Scaling** up to $1\\text{ GB}$ is essential on Long Fat Networks with $\\text{BDP} = 10\\text{ Gbps} \\times 0.1\\text{ s} = 125\\text{ MB}$.)',
          },
          {
            id: 15,
            text: 'In **Queuing Theory ($M/M/1$)**, average queuing delay is $d_q = \\frac{\\rho}{\\mu(1 - \\rho)}$ where $\\rho = \\lambda / \\mu$. Explain why network engineers target link utilization $\\le 70\\%$ rather than $99\\%$.',
            difficulty: 'Exam-Level',
            hint: 'Evaluate the $(1 - \\rho)$ denominator at $\\rho = 0.5, 0.7, 0.99$!',
            solution: 'As traffic intensity $\\rho \\to 1$, $\\frac{1}{1 - \\rho} \\to \\infty$ hyperbolically: going from $\\rho = 0.5$ ($1\\times$ service time) to $\\rho = 0.9$ ($9\\times$) to $\\rho = 0.99$ ($99\\times$) causes queue lengths, latency jitter, and buffer overflows to explode catastrophically even for tiny traffic bursts.',
          },
        ],
      },
      {
        id: 'csl317-data-link',
        title: 'Data Link',
        order: 2,
        estimatedTime: 55,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Lec-36: Carrier Sense Multiple Access/ Collision Detection | CSMA/CD | Computer Networks',
            embedUrl: 'https://www.youtube.com/embed/v_z888gQWq0?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=v_z888gQWq0',
            duration: '14:39',
            instructor: 'Gate Smashers',
          },
          {
            platform: 'YouTube',
            title: 'Sliding Window Protocol',
            embedUrl: 'https://www.youtube.com/embed/LnbvhoxHn8M?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=LnbvhoxHn8M',
            duration: '7:54',
            instructor: 'Neso Academy',
          },
        ],
        quickFormulas: `**Data Link Layer Formulas:**
- **Hamming Distance $d$**: Detect up to $d - 1$ bit errors; Correct up to $\\lfloor (d - 1) / 2 \\rfloor$ bit errors.
- **Hamming Parity Bits $r$** for $m$ data bits: $2^r \\ge m + r + 1$.
- **CRC**: Append $r = \\deg(G)$ zeros to message $M$, divide modulo-2 (XOR) by generator $G(x)$, append $r$-bit remainder $R$.
- **Stop-and-Wait Efficiency**: $\\eta = \\frac{T_t}{T_t + 2 T_p} = \\frac{1}{1 + 2a}$ where $a = T_p / T_t$.
- **Sliding Window ($W$ frames)**: $\\eta = \\min\\left(1,\\; \\frac{W}{1 + 2a}\\right)$.
  - **Go-Back-N**: Max sender window $W_S \\le 2^k - 1$ ($k$-bit seq num), $W_R = 1$.
  - **Selective Repeat**: $W_S = W_R \\le 2^{k-1}$.
- **Random Access**: Pure ALOHA $\\eta_{\\max} = \\frac{1}{2e} \\approx 18.4\\%$; Slotted ALOHA $\\eta_{\\max} = \\frac{1}{e} \\approx 36.8\\%$.
- **CSMA/CD Constraint**: $T_{\\text{trans}} \\ge 2 T_{\\text{prop}} \\implies L_{\\min} = 2 \\cdot T_p \\cdot R$ (64 bytes in 10 Mbps Ethernet).`,
        lectureNotes: `### Data Link Layer: Framing, Error Control, ARQ & MAC

The **Data Link Layer (L2)** delivers frames across a single physical link between adjacent nodes, providing **framing**, **error detection/correction**, **flow control (ARQ)**, and **medium access control (MAC)** on shared channels.

#### 1. Framing & Error Control (CRC & Hamming)
Framing marks boundaries via **byte stuffing** or **bit stuffing** (inserting a \`0\` after five consecutive \`1\`s so the flag \`01111110\` never appears in payload).
- **Hamming Codes**: Place parity bits at powers of 2 ($1, 2, 4, \\dots$) satisfying $2^r \\ge m + r + 1$ for single-bit error correction ($d_{\\min} = 3$).
- **CRC (Cyclic Redundancy Check)**: Treats bits as polynomials over $\\text{GF}(2)$. Dividing $M(x) \\cdot x^r$ by generator $G(x)$ detects all single-bit, double-bit, odd-weight (if $(x+1) \\mid G$), and burst errors up to length $r$.

#### 2. Sliding Window ARQ Protocols
In **Stop-and-Wait**, utilization collapses when $a = T_p / T_t$ is large ($\\eta = \\frac{1}{1+2a}$). **Pipelined ARQ** keeps $W$ frames in flight:
- **Go-Back-N (GBN)**: Receiver accepts only in-order frames ($W_R=1$); losing 1 frame retransmits all subsequent frames, limiting $W_S \\le 2^k - 1$.
- **Selective Repeat (SR)**: Receiver buffers out-of-order frames ($W_R = W_S$); retransmits only the lost frame, requiring $W_S \\le 2^{k-1}$ to avoid sequence-number wraparound ambiguity.

#### 3. Multiple Access Protocols & Ethernet Switches
On shared broadcast media, **CSMA/CD** (wired Ethernet) listens before sending and aborts on collision using **Binary Exponential Backoff**, requiring $T_{\\text{trans}} \\ge 2 T_{\\text{prop}}$ so the sender detects collisions before finishing transmission. Modern switched Ethernet eliminates collisions via self-learning MAC tables and **Spanning Tree Protocol (STP)** to break L2 loops.

\`\`\`python
def crc_remainder(data_bits, gen_bits):
    """Compute modulo-2 CRC remainder of bitstrings."""
    r = len(gen_bits) - 1
    buf = list(map(int, data_bits)) + [0] * r
    gen = list(map(int, gen_bits))
    for i in range(len(data_bits)):
        if buf[i] == 1:
            for j in range(len(gen)):
                buf[i + j] ^= gen[j]
    return ''.join(map(str, buf[-r:]))
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Perform **bit stuffing** on the payload `011111101111100` assuming the frame flag is `01111110`.',
            difficulty: 'Easy',
            hint: 'Insert a `0` immediately after every five consecutive `1`s.',
            solution: 'Input: `011111` (stuff `0`) `1011111` (stuff `0`) `00` $\\implies$ Stuffed payload: **`01111101011111000`**.',
          },
          {
            id: 2,
            text: 'A code has minimum **Hamming distance** $d_{\\min} = 7$. How many bit errors can it **detect**, and how many can it **correct**?',
            difficulty: 'Easy',
            hint: 'Detect $d_{\\min}-1$; correct $\\lfloor(d_{\\min}-1)/2\\rfloor$.',
            solution: 'Detects up to $7 - 1 = \\mathbf{6}$ errors; corrects up to $\\lfloor (7 - 1)/2 \\rfloor = \\mathbf{3}$ errors.',
          },
          {
            id: 3,
            text: 'How many **Hamming parity bits** $r$ are needed to protect an $11$-bit data word against single-bit errors?',
            difficulty: 'Easy',
            hint: 'Find smallest $r$ with $2^r \\ge 11 + r + 1$.',
            solution: 'Test $r = 4$: $2^4 = 16 \\ge 11 + 4 + 1 = 16$ (exact!). So **$r = 4$** parity bits (forming a $(15, 11)$ Hamming code).',
          },
          {
            id: 4,
            text: 'Why is **CSMA/CD** (Collision Detection) used in wired Ethernet, whereas Wi-Fi (802.11) uses **CSMA/CA** (Collision Avoidance with RTS/CTS)?',
            difficulty: 'Easy',
            hint: 'Two wireless hazards: radios cannot transmit and listen simultaneously (self-interference), and the **Hidden Terminal Problem**!',
            solution: 'Wireless transceivers cannot easily detect collisions while transmitting because their own signal drowns out incoming signals, AND two stations out of each other\'s range (**Hidden Terminal Problem**) cannot hear each other\'s transmissions until colliding at the Access Point. Thus Wi-Fi uses **CSMA/CA** with ACKs and optional RTS/CTS.',
          },
          {
            id: 5,
            text: 'What are the maximum efficiencies of **Pure ALOHA** and **Slotted ALOHA**, and why is Slotted ALOHA twice as efficient?',
            difficulty: 'Easy',
            hint: 'Vulnerable collision period shrinks from $2 T_{\\text{frame}}$ to $1 T_{\\text{frame}}$.',
            solution: 'Pure ALOHA has vulnerable window $2T$ ($G e^{-2G}$, max $\\frac{1}{2e} \\approx \\mathbf{18.4\\%}$). Slotted ALOHA restricts starts to slot boundaries, halving the vulnerable window to $T$ ($G e^{-G}$, max $\\frac{1}{e} \\approx \\mathbf{36.8\\%}$).',
          },
          {
            id: 6,
            text: 'Compute the **CRC transmitted codeword** for message `1011001` using generator polynomial $G(x) = x^3 + x + 1$ (`1011`).',
            difficulty: 'Medium',
            hint: 'Append `000` (degree 3) to `1011001` $\\to$ `1011001000` and XOR-divide by `1011`.',
            solution: 'Divide `1011001000` by `1011` mod-2:\n- First 4 bits `1011 ^ 1011 = 0000`, bring down `001000` $\\to$ skip zeros until `1000`.\n- `1000 ^ 1011 = 0011`? Wait carefully: positions `1 0 1 1 0 0 1 0 0 0`:\n  - pos 0: `1011 ^ 1011 = 0000`\n  - next `1` is at pos 6 (`1000`): `1000 ^ 1011 = 0011`! Remainder is **`011`**.\nTransmitted codeword = **`1011001011`** (check: `1011001011` mod `1011` = `000`).',
          },
          {
            id: 7,
            text: 'A $1\\text{ Gbps}$ link is $500\\text{ km}$ long (speed $2 \\times 10^8\\text{ m/s}$) using $1250$-byte frames. Compute link utilization under (a) **Stop-and-Wait** and (b) **Sliding Window ($W = 128$)**.',
            difficulty: 'Medium',
            hint: '$T_t = \\frac{10{,}000}{10^9} = 10\\;\\mu\\text{s}$; $T_p = \\frac{500{,}000}{2 \\times 10^8} = 2.5\\text{ ms}$.',
            solution: '$T_t = 10\\;\\mu\\text{s} = 0.01\\text{ ms}$, $T_p = 2.5\\text{ ms}$, so $a = T_p / T_t = 250$.\n- (a) Stop-and-Wait: $\\eta = \\frac{1}{1 + 2(250)} = \\frac{1}{501} \\approx \\mathbf{0.2\\%}$.\n- (b) Sliding Window ($W=128$): $\\eta = \\frac{128}{501} \\approx \\mathbf{25.55\\%}$ (need $W \\ge 501$ frames for $100\\%$!).',
          },
          {
            id: 8,
            text: 'With **3-bit sequence numbers** ($0..7$), explain with an explicit counterexample why **Selective Repeat** fails if $W_S = W_R = 5$ (whereas $W_S = W_R = 4$ works).',
            difficulty: 'Medium',
            hint: 'Send frames `0,1,2,3,4`; receiver receives all 5 and advances window to `[5,6,7,0,1]`, then ALL 5 ACKs are lost!',
            solution: 'Sender sends frames `0,1,2,3,4`. Receiver accepts all 5 and advances its receive window to **`[5, 6, 7, 0, 1]`**. Suppose all 5 ACKs are lost in transit! Sender times out and retransmits frame `0`. Receiver sees `0` inside its new expected window `[5, 6, 7, 0, 1]` and **mistakenly accepts the old duplicate `0` as the NEW `0`**! Requiring $W_S + W_R \\le 2^k$ ($W \\le 2^{k-1} = 4$) guarantees old and new windows never overlap.',
          },
          {
            id: 9,
            text: 'Compute the **minimum Ethernet frame size** required for **CSMA/CD** on a $100\\text{ Mbps}$ cable of length $2.5\\text{ km}$ (signal speed $2 \\times 10^8\\text{ m/s}$).',
            difficulty: 'Medium',
            hint: '$L_{\\min} = 2 \\cdot T_p \\cdot R$.',
            solution: '$T_p = \\frac{2500}{2 \\times 10^8} = 12.5\\;\\mu\\text{s}$. Round-trip collision window $2 T_p = 25\\;\\mu\\text{s}$.\n$L_{\\min} = 25 \\times 10^{-6}\\text{ s} \\times 100 \\times 10^6\\text{ bps} = 2500\\text{ bits} = \\mathbf{312.5\\text{ bytes}}$ (rounded to $313\\text{ bytes}$).',
          },
          {
            id: 10,
            text: 'Given an **8-bit Hamming codeword**? Actually a **7-bit Hamming codeword** (even parity, positions `1..7`, parity at `1, 2, 4`) received as **`1011010`** (indexed $1$ to $7$ left-to-right), locate and fix the single-bit error.',
            difficulty: 'Medium',
            hint: 'Check parity groups: $P_1 = \\{1,3,5,7\\}$, $P_2 = \\{2,3,6,7\\}$, $P_4 = \\{4,5,6,7\\}$.',
            solution: 'Bits `1..7`: `b1=1, b2=0, b3=1, b4=1, b5=0, b6=1, b7=0`.\n- $C_1 = b_1 \\oplus b_3 \\oplus b_5 \\oplus b_7 = 1 \\oplus 1 \\oplus 0 \\oplus 0 = 0$.\n- $C_2 = b_2 \\oplus b_3 \\oplus b_6 \\oplus b_7 = 0 \\oplus 1 \\oplus 1 \\oplus 0 = 0$.\n- $C_4 = b_4 \\oplus b_5 \\oplus b_6 \\oplus b_7 = 1 \\oplus 0 \\oplus 1 \\oplus 0 = 0$? Wait: if $C_4 C_2 C_1 = 000$, zero error! What if received is `1011110` ($b_5$ flipped to `1`)? Then $C_1 = 1$, $C_2 = 0$, $C_4 = 1 \\implies$ binary `101` = position **5**! Flipping bit 5 restores the valid codeword.',
          },
          {
            id: 11,
            text: 'Using **Stop-and-Wait** over a channel with frame error probability $p$ (ACKs never lost, timeout $= 2 T_p + T_t$), derive the **expected throughput / effective utilization**.',
            difficulty: 'Exam-Level',
            hint: 'Expected number of transmissions per successful frame is $\\frac{1}{1 - p}$ (geometric distribution)!',
            solution: 'Each transmission attempt takes $T_t + 2T_p$ (whether successful or timed out). Since each attempt succeeds independently with probability $(1 - p)$, the expected number of attempts per frame is $\\mathbb{E}[N] = \\frac{1}{1 - p}$. Therefore, effective utilization is:\n$$\\eta = \\frac{T_t}{\\frac{1}{1 - p}(T_t + 2T_p)} = \\frac{1 - p}{1 + 2a}.$$',
          },
          {
            id: 12,
            text: 'Prove why **Go-Back-N** requires $W_S \\le 2^k - 1$ (and why $W_S = 2^k$ fails even though $W_R = 1$).',
            difficulty: 'Exam-Level',
            hint: 'Send $2^k$ frames `0..7` ($k=3$), receiver expects `0` next, all 8 ACKs are lost, sender resends `0`!',
            solution: 'Suppose $k = 3$ ($8$ sequence numbers `0..7`) and $W_S = 8$. Sender sends frames `0..7`. Receiver accepts all 8, delivers them, sends ACKs `1..8` (next expected $= 0$), and sets its expected next frame to `0`. If all ACKs are lost, sender times out and retransmits frame `0`. Receiver sees frame `0 == expected`, **accepting the old `0` as a brand-new 9th frame**! With $W_S \\le 2^k - 1 = 7$, the receiver expects `7` after accepting `0..6`, which differs from retransmitted `0`!',
          },
          {
            id: 13,
            text: 'State the exact conditions on a **CRC generator polynomial $G(x)$** that guarantee detection of: (a) **all single-bit errors**, (b) **all double-bit errors**, (c) **all odd numbers of bit errors**, and (d) **any burst error of length $\\le r$**.',
            difficulty: 'Exam-Level',
            hint: 'Think of divisibility of $E(x) = x^i + x^j$ and evaluation at $x = 1$!',
            solution: '- **(a) Single-bit ($E(x) = x^i$)**: $G(x)$ has **$\ge 2$ nonzero terms** (constant term $1$ and highest term $x^r$).\n- **(b) Double-bit ($E(x) = x^i(x^{j-i} + 1)$)**: $G(x)$ does not divide $x^k + 1$ for any $k$ up to frame length (choose $G(x)$ as a **primitive polynomial**).\n- **(c) Odd number of errors**: **$(x + 1)$ divides $G(x)$** (since any odd-weight polynomial has $E(1) = 1 \\neq 0$, whereas $G(1) = 0$).\n- **(d) Burst $\\le r$ ($E(x) = x^i B(x), \\deg B < r$)**: Always detected as long as $x^0$ and $x^r$ coefficients of $G(x)$ are `1` (since $\\deg G = r > \\deg B$).',
          },
          {
            id: 14,
            text: 'Explain how **Self-Learning L2 Switches** avoid broadcast storms using **Spanning Tree Protocol (STP, 802.1D)** when redundant physical loops exist.',
            difficulty: 'Exam-Level',
            hint: 'Elect Root Bridge (lowest Bridge ID), find Root Ports, Designated Ports, and block remaining redundant ports.',
            solution: 'Switches forward unknown-destination and broadcast frames out of *all* ports except the arrival port; any L2 loop multiplies broadcast frames endlessly (no TTL in Ethernet headers!). STP exchanges **BPDUs** to: (1) elect one **Root Bridge** (smallest Bridge ID = Priority + MAC), (2) select one **Root Port** per non-root switch (shortest path cost to root), (3) pick one **Designated Port** per LAN segment, and (4) place all remaining redundant ports into **Blocking** state—creating a loop-free spanning tree.',
          },
          {
            id: 15,
            text: 'Suppose stations `A` and `B` collide in Ethernet **CSMA/CD** for the 1st time, and again on the 2nd attempt. Under **Binary Exponential Backoff**, what slot ranges can they choose from after collisions $1, 2, k$, and why does BEB drop collision probability rapidly?',
            difficulty: 'Exam-Level',
            hint: 'After $c$ collisions ($c \\le 10$), pick $K$ uniformly from $\\{0, 1, \\dots, 2^c - 1\\}$ and wait $K \\cdot 512\\text{ bit-times}$.',
            solution: '- After 1st collision ($c=1$): pick from $\\{0, 1\\}$ ($2$ slots; $P(\\text{re-collide}) = 1/2$).\n- After 2nd collision ($c=2$): pick from $\\{0, 1, 2, 3\\}$ ($4$ slots; $P(\\text{re-collide}) = 1/4$).\n- After $c$ collisions: $\\{0, \\dots, 2^{\\min(c, 10)} - 1\\}$ slots (gives up at $c = 16$). Exponentially doubling the contention window adapts dynamically to heavy load without central coordination.',
          },
        ],
      },
      {
        id: 'csl317-network-layer',
        title: 'Network Layer',
        order: 3,
        estimatedTime: 55,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Lec -21: Subnet in CIDR addressing with Easiest Example | Subnet in IP Addressing',
            embedUrl: 'https://www.youtube.com/embed/jNC1DOO6zK8?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=jNC1DOO6zK8',
            duration: '15:27',
            instructor: 'Gate Smashers',
          },
          {
            platform: 'YouTube',
            title: 'Lec-61: What is Routing Protocols | Various types of Routing Protocols',
            embedUrl: 'https://www.youtube.com/embed/rA0p0ouD3aE?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=rA0p0ouD3aE',
            duration: '6:57',
            instructor: 'Gate Smashers',
          },
        ],
        quickFormulas: `**IPv4 Addressing, Subnetting & Routing:**
- **CIDR Block \`/p\`**: Network bits $= p$, Host bits $= h = 32 - p$.
  - Total IPs $= 2^h$; Usable host IPs $= 2^h - 2$ (subtract Network ID + Broadcast IP).
- **IPv4 Fragmentation**: Fragment offset is in **8-byte units**, so every non-final fragment's payload size MUST be a multiple of $8$ bytes!
- **Routing Algorithms**:
  - **Distance Vector (Bellman-Ford, RIP)**: Shares full vector with neighbors; suffers **Count-to-Infinity** (mitigated by Split Horizon / Poison Reverse).
  - **Link State (Dijkstra, OSPF)**: Floods LSPs to all routers; builds full topology graph; $O(V^2)$ or $O(E \\log V)$.
  - **Path Vector (BGP)**: Inter-AS routing using AS-PATH loop detection + policy preferences.
- **NAT / DHCP / ARP**: ARP maps IP $\\to$ MAC locally; DHCP assigns IP dynamically (DORA); NAT multiplexes private IPs (\`10/8, 172.16/12, 192.168/16\`) over public IP + ports.`,
        lectureNotes: `### Network Layer: IPv4/CIDR, Fragmentation, NAT & Routing

The **Network Layer (L3)** provides logical addressing and global packet forwarding across heterogeneous networks. Its control plane computes forwarding tables via routing protocols while its data plane performs **Longest Prefix Matching** on every packet.

#### 1. CIDR, Subnetting & Supernetting
Classless Inter-Domain Routing (**CIDR**) replaces rigid Class A/B/C boundaries with variable-length prefixes \`a.b.c.d/p\`, dramatically reducing IPv4 exhaustion and shrinking global BGP tables via **route aggregation (supernetting)**. Routers forward packets using **Longest Prefix Match (LPM)**—matching the most specific (largest \`/p\`) prefix in TCAM or multibit tries.

#### 2. IPv4 Header, Fragmentation & NAT
The minimum IPv4 header is $20\\text{ bytes}$ (no options). When an IP packet exceeds a link's MTU, routers split it into fragments sharing the same \`Identification\`, setting \`MF = 1\` (More Fragments) on all except the last, and encoding \`Fragment Offset = byte_offset / 8\`. Meanwhile, **NAPT (Port-based NAT)** translates private LAN \`(IP, Port)\` tuples to a public \`(WAN_IP, ext_Port)\` at edge routers.

#### 3. Intra-AS & Inter-AS Routing
- **Link-State (OSPF)**: Every router floods neighbor link costs via Link-State Advertisements (LSAs) to the entire Autonomous System (AS) and runs **Dijkstra's Shortest Path First** independently in $O(E \\log V)$ time—giving fast convergence and loop-free forwarding at the cost of global topology memory.
- **Distance-Vector (RIP)**: Asynchronous distributed **Bellman-Ford** updating $D_x(y) = \\min_v \\{c(x,v) + D_v(y)\\}$ using only direct neighbor vectors; suffers **Count-to-Infinity** on link failures (mitigated partially by Split Horizon and Poison Reverse).
- **BGP (Inter-AS)**: Path-vector protocol exchanging entire AS-PATHs across organizational boundaries so routers enforce commercial peering policies and reject looped paths immediately. Additionally, **ICMP** handles diagnostics (\`ping\`, \`traceroute\`, fragmentation-needed) while **ARP** resolves L3 IPv4 addresses into L2 MAC addresses on local broadcast domains.

\`\`\`python
import ipaddress

net = ipaddress.ip_network('192.168.10.0/26')
print('Netmask:', net.netmask, 'Broadcast:', net.broadcast_address, 'Usable:', net.num_addresses - 2)
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'For the CIDR block `192.168.25.130/27`, find the **Network Address**, **Broadcast Address**, **Subnet Mask**, and number of **usable host IPs**.',
            difficulty: 'Easy',
            hint: '`/27` leaves $32 - 27 = 5$ host bits $\\implies$ block size $32$.',
            solution: 'Block size $= 2^5 = 32$. Multiples of 32 in last octet: `0, 32, 64, 96, 128, 160...`. `130` falls in `[128, 159]`.\n- **Network**: `192.168.25.128`\n- **Broadcast**: `192.168.25.159`\n- **Subnet Mask**: `255.255.255.224`\n- **Usable Hosts**: $32 - 2 = \\mathbf{30}$ (`129..158`).',
          },
          {
            id: 2,
            text: 'What are the three **RFC 1918 private IPv4 address ranges**?',
            difficulty: 'Easy',
            hint: 'One `/8`, one `/12`, and one `/16`.',
            solution: '`10.0.0.0/8`, `172.16.0.0/12` (`172.16.0.0` – `172.31.255.255`), and `192.168.0.0/16`.',
          },
          {
            id: 3,
            text: 'Explain the roles of **ARP**, **DHCP**, and **ICMP** in IP networks.',
            difficulty: 'Easy',
            hint: 'L3->L2 resolution, dynamic IP lease (DORA), error/diagnostic signaling (`ping`/`traceroute`).',
            solution: '- **ARP**: Resolves a local IPv4 address to its hardware MAC address via L2 broadcast.\n- **DHCP**: Dynamically leases IP, subnet mask, default gateway, and DNS server via Discover-Offer-Request-Ack.\n- **ICMP**: Reports L3 network errors (`TTL Exceeded`, `Destination Unreachable`) and powers `ping` and `traceroute`.',
          },
          {
            id: 4,
            text: 'Why is the **IPv4 Fragment Offset** measured in **8-byte units** instead of 1-byte units?',
            difficulty: 'Easy',
            hint: 'IPv4 `Total Length` is 16 bits (max $65{,}535$ bytes), whereas `Fragment Offset` is only **13 bits**!',
            solution: 'Because `Fragment Offset` is a 13-bit field ($2^{13} = 8192$ values) while max IP packet length is $2^{16}-1 = 65{,}535$ bytes ($8192 \\times 8 = 65{,}536$), multiplying the 13-bit offset by 8 covers the entire 64 KB packet range.',
          },
          {
            id: 5,
            text: 'How does `traceroute` discover every intermediate router hop along an Internet path?',
            difficulty: 'Easy',
            hint: 'Increment `TTL = 1, 2, 3, ...` and inspect incoming ICMP `Time Exceeded` packets!',
            solution: '`traceroute` sends probe packets starting with `TTL = 1`, `2`, `3`, etc. Each $k$-th hop router decrements `TTL` to `0`, drops the packet, and sends back an **ICMP Time Exceeded (Type 11)** packet containing its own source IP.',
          },
          {
            id: 6,
            text: 'An organization is assigned `200.10.20.0/24` and needs **3 subnets** for Departments A ($100$ hosts), B ($50$ hosts), and C ($25$ hosts). Design a **VLSM (Variable Length Subnet Mask)** allocation.',
            difficulty: 'Medium',
            hint: 'Allocate largest requirement first: A needs $\\ge 102$ IPs ($/25$), B needs $\\ge 52$ IPs ($/26$), C needs $\\ge 27$ IPs ($/27$).',
            solution: '- **Dept A (100 hosts)**: needs $128 = 2^7$ block (`200.10.20.0/25`, usable `.1–.126`, broadcast `.127`).\n- **Dept B (50 hosts)**: needs $64 = 2^6$ block (`200.10.20.128/26`, usable `.129–.190`, broadcast `.191`).\n- **Dept C (25 hosts)**: needs $32 = 2^5$ block (`200.10.20.192/27`, usable `.193–.222`, broadcast `.223`).\nRemaining `200.10.20.224/27` stays free!',
          },
          {
            id: 7,
            text: 'A `4000`-byte IPv4 datagram (`20`-byte IP header + `3980`-byte payload, `ID = 777`) arrives at a router whose outgoing link has **MTU = $1500$ bytes**. Show the `Total Length`, `MF`, and `Fragment Offset` for every resulting fragment.',
            difficulty: 'Medium',
            hint: 'Max payload per fragment $= \\lfloor (1500 - 20) / 8 \\rfloor \\times 8 = 1480$ bytes (which is already divisible by 8!).',
            solution: 'Max payload per fragment $= 1480$ bytes ($1480 / 8 = 185$). Total payload $= 3980$ bytes:\n1. **Frag 1**: Total Len $= 1500$ ($1480$ payload), `MF = 1`, `Offset = 0`.\n2. **Frag 2**: Total Len $= 1500$ ($1480$ payload), `MF = 1`, `Offset = 1480 / 8 = 185`.\n3. **Frag 3**: Remaining payload $= 3980 - 2960 = 1020$ bytes $\\implies$ Total Len $= 1040$, `MF = 0`, `Offset = 2960 / 8 = 370`.',
          },
          {
            id: 8,
            text: 'Aggregate the four contiguous prefixes `172.16.12.0/24`, `172.16.13.0/24`, `172.16.14.0/24`, and `172.16.15.0/24` into a single **CIDR supernet**.',
            difficulty: 'Medium',
            hint: 'Write `12, 13, 14, 15` in 8-bit binary (`00001100` through `00001111`) and find the longest common prefix!',
            solution: '`12 = 00001100`, `13 = 00001101`, `14 = 00001110`, `15 = 00001111`. First 6 bits (`000011`) match across all four! Common prefix length $= 16 + 6 = 22$. Supernet: **`172.16.12.0/22`**.',
          },
          {
            id: 9,
            text: 'A router forwarding table has entries: `192.168.0.0/16 -> A`, `192.168.16.0/20 -> B`, `192.168.18.0/23 -> C`, `0.0.0.0/0 -> Default`. Where are packets to `192.168.19.5` and `192.168.20.1` routed?',
            difficulty: 'Medium',
            hint: 'Check `19` (`00010011`) vs `18` (`00010010`) in `/23` (top 7 bits match!).',
            solution: '- `192.168.19.5`: matches `/16`, `/20` (`16..31`), AND `/23` (`18..19`). Longest prefix `/23` wins $\\implies$ **Interface C**.\n- `192.168.20.1`: matches `/16` and `/20` (`16..31`), NOT `/23`. Longest prefix `/20` wins $\\implies$ **Interface B**.',
          },
          {
            id: 10,
            text: 'Demonstrate the **Count-to-Infinity** problem in Distance Vector routing on a 3-node line `X --1-- Y --1-- Z` when link `(X, Y)` breaks, and show why **Split Horizon with Poison Reverse** fixes 2-node loops (yet still fails on 3-node loops!).',
            difficulty: 'Medium',
            hint: 'When `(X, Y)` fails, `Y` hears `Z` advertise distance `2` to `X` (which actually routes *through `Y`*!).',
            solution: 'Initially `Y` routes to `X` directly (cost 1), `Z` routes `Z->Y->X` (cost 2). When `(X, Y)` breaks, `Y` updates its cost to `X` using `Z`\'s old advertisement (`2 + 1 = 3`), then `Z` updates to `3 + 1 = 4`, bouncing `Y` and `Z` up to $\\infty$ (`16` in RIP).\n**Poison Reverse**: Since `Z` routes to `X` *via `Y`*, `Z` advertises `dist(X) = infinity` back to `Y`, preventing `Y` from forming the 2-node loop! (On 3-node triangles `Y-Z-W`, however, loops can still bounce.)',
          },
          {
            id: 11,
            text: 'Compare **IPv4 vs. IPv6** header design: why did IPv6 drop the **Header Checksum** and **router fragmentation**, and replace ARP with **NDP**?',
            difficulty: 'Exam-Level',
            hint: 'Speeding up router forwarding in hardware!',
            solution: '1. **No Header Checksum**: Every L2 (CRC) and L4 (TCP/UDP) already verifies integrity; dropping IPv6\'s checksum avoids recomputing it at every router solely because `Hop Limit` (TTL) decremented!\n2. **No Router Fragmentation**: Eliminates CPU slow-path overhead at core routers; hosts perform Path MTU Discovery instead.\n3. **Fixed 40-byte header**: No variable options field (uses optional Extension Headers), simplifying hardware ASIC parsing.\n4. **NDP (ICMPv6 Neighbor Discovery)**: Replaces broadcast ARP with multicast ICMPv6 + stateless address autoconfiguration (SLAAC).',
          },
          {
            id: 12,
            text: 'Explain **BGP (Border Gateway Protocol)** routing policy using **Customer, Provider, and Peer** relationships (**Gao-Rexford Valley-Free rule**).',
            difficulty: 'Exam-Level',
            hint: 'An AS earns money from customers, pays providers, and exchanges for free with peers—so it should NEVER act as free transit between two providers or peers!',
            solution: 'ASes advertise:\n- **To Customers**: all known routes (customers pay for full transit).\n- **To Providers & Peers**: *only* their own routes and **customer** routes (never routes learned from another provider or peer!).\nThis enforces the **Valley-Free Routing** rule (an AS-path may climb customer-to-provider links, cross at most one peer link, and descend provider-to-customer links, never going down-then-up) ensuring global BGP stability without economic free-riding.',
          },
          {
            id: 13,
            text: 'How does **NAT (NAPT)** break peer-to-peer (P2P) connectivity and **IPsec**, and how does **UDP Hole Punching (STUN)** traverse two symmetric/cone NATs?',
            difficulty: 'Exam-Level',
            hint: 'Unsolicited inbound packets arriving at a NAT are dropped unless an outbound state entry already exists!',
            solution: 'NAT violates end-to-end reachability (clients behind NAT have no public IP for incoming connections) and breaks protocols encrypting/signing L3/L4 headers (IPsec AH/ESP) or embedding IPs inside payload (FTP/SIP).\n**STUN / UDP Hole Punching**: Both peers `A` and `B` send outbound UDP packets to a public STUN/rendezvous server `S` to discover their external `(IP, port)` mappings and open firewall/NAT state entries; `S` exchanges their public endpoints so `A` and `B` send UDP packets directly to each other\'s punched NAT port.',
          },
          {
            id: 14,
            text: 'Suppose a router receives a $1500$-byte packet destined for `128.119.40.129` while another link has MTU $620$ bytes (payload max multiple of 8 is $\\lfloor 600/8\\rfloor \\times 8 = 600$! Wait: what if MTU is **$600$ bytes** with $20$-byte IP header?). Compute exact fragments for a $1480$-byte payload.',
            difficulty: 'Exam-Level',
            hint: '$600 - 20 = 580$ is NOT divisible by 8! Round down to nearest multiple of 8: $576 = 72 \\times 8$.',
            solution: 'Max payload $= \\lfloor (600 - 20)/8 \\rfloor \\times 8 = 72 \\times 8 = \\mathbf{576}$ bytes.\n1. **Frag 1**: Payload `0..575` (`576` B), Total Len $= 596$, `MF = 1`, `Offset = 0`.\n2. **Frag 2**: Payload `576..1151` (`576` B), Total Len $= 596$, `MF = 1`, `Offset = 576 / 8 = 72`.\n3. **Frag 3**: Payload `1152..1479` (`328` B), Total Len $= 348$, `MF = 0`, `Offset = 1152 / 8 = 144`.',
          },
          {
            id: 15,
            text: 'Compare **SDN (Software-Defined Networking)** (OpenFlow, centralized control plane) with traditional distributed OSPF/BGP control planes on failure recovery, global traffic engineering, and scalability.',
            difficulty: 'Exam-Level',
            hint: 'Data plane match-action tables vs. logically centralized controller.',
            solution: 'Traditional routers run both control plane (OSPF/BGP) and data plane locally, reacting fast to local link faults without external controller latency, but struggling with global multi-path load balancing. **SDN** decouples the control plane into a logically centralized controller programming switch **match-action flow tables** (e.g., OpenFlow), enabling global traffic engineering, instant policy/ACL deployment, and L2–L4 unified forwarding—while requiring replicated controllers (Raft/Paxos) for fault tolerance and control-plane scalability.',
          },
        ],
      },
      {
        id: 'csl317-transport-layer',
        title: 'Transport Layer',
        order: 4,
        estimatedTime: 65,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Lec-77: TCP vs UDP differences in hindi',
            embedUrl: 'https://www.youtube.com/embed/jJyXpMmXJI0?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=jJyXpMmXJI0',
            duration: '11:58',
            instructor: 'Gate Smashers',
          },
          {
            platform: 'YouTube',
            title: 'Flow Control',
            embedUrl: 'https://www.youtube.com/embed/ReQiSK8W3Ag?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=ReQiSK8W3Ag',
            duration: '5:15',
            instructor: 'Neso Academy',
          },
        ],
        lectureNotes: `### Role of the Transport Layer
The Transport Layer provides **logical process-to-process communication** across hosts via **ports** (16-bit integers $0\\text{–}65535$; well-known $0\\text{–}1023$, ephemeral $49152\\text{–}65535$), multiplexing application messages at the sender and demultiplexing segments at the receiver.

### UDP vs. TCP
- **UDP (User Datagram Protocol, RFC 768)**: Minimal 8-byte header (Source Port, Dest Port, Length, Checksum). Connectionless, best-effort, no ordering, no flow or congestion control. Used by DNS, DHCP, VoIP, QUIC/HTTP3, and live video where low latency beats retransmission jitter.
- **TCP (Transmission Control Protocol, RFC 9293)**: Connection-oriented, reliable, byte-stream oriented, full-duplex, with a 20–60 byte header containing 32-bit \`Seq\` and \`Ack\` numbers, \`SYN/ACK/FIN/RST/PSH/URG\` flags, and 16-bit \`rwnd\` (Receive Window).

### Connection Management
- **3-Way Handshake**:
  1. Client $\\to$ Server: \`SYN\`, \`Seq = x\`
  2. Server $\\to$ Client: \`SYN+ACK\`, \`Seq = y, Ack = x + 1\`
  3. Client $\\to$ Server: \`ACK\`, \`Seq = x + 1, Ack = y + 1\`
- **4-Way Teardown & \`TIME_WAIT\`**: Either side sends \`FIN\` and waits for \`ACK\`. The active closer stays in \`TIME_WAIT\` for $2\\,\\text{MSL}$ (Maximum Segment Lifetime, typically $60\\text{–}120\\text{ s}$) so delayed duplicates from the old connection expire and the final \`ACK\` can be retransmitted if lost.

### RTT Estimation & Timeout
TCP updates smoothed RTT and deviation using exponential weighted moving averages:
$$\\text{EstimatedRTT} = (1 - \\alpha)\\,\\text{EstimatedRTT} + \\alpha\\,\\text{SampleRTT}, \\quad \\alpha = 0.125$$
$$\\text{DevRTT} = (1 - \\beta)\\,\\text{DevRTT} + \\beta\\,|\\text{SampleRTT} - \\text{EstimatedRTT}|, \\quad \\beta = 0.25$$
$$\\text{TimeoutInterval (RTO)} = \\text{EstimatedRTT} + 4\\cdot\\text{DevRTT}$$

### Flow Control vs. Congestion Control
- **Flow control** prevents overwhelming the *receiver buffer*: effective sending window is $W = \\min(\\text{cwnd}, \\text{rwnd})$.
- **Congestion control** prevents overwhelming the *network* using **Slow Start** (exponential growth: $\\text{cwnd} \\mathrel{+}= 1\\text{ MSS}$ per ACK $\\Rightarrow 2\\times$ per RTT until $\\text{cwnd} \\ge \\text{ssthresh}$), **Congestion Avoidance (AIMD)** ($\\text{cwnd} \\mathrel{+}= \\frac{\\text{MSS}^2}{\\text{cwnd}}$ per ACK $\\Rightarrow +1\\text{ MSS}$ per RTT), **Fast Retransmit** (on **3 duplicate ACKs**), and **Fast Recovery** (TCP Reno sets $\\text{ssthresh} = \\text{cwnd}/2$, $\\text{cwnd} = \\text{ssthresh} + 3\\text{ MSS}$ on 3 dup ACKs; on **RTO timeout**, TCP drops $\\text{ssthresh} = \\text{cwnd}/2$ and resets $\\text{cwnd} = 1\\text{ MSS}$).

\`\`\`python
# TCP Reno cwnd simulation (units of MSS)
def step_tcp_reno(cwnd: float, ssthresh: float, event: str) -> tuple[float, float]:
    if event == "ACK":
        if cwnd < ssthresh:
            return cwnd + 1.0, ssthresh               # Slow Start
        return cwnd + 1.0 / cwnd, ssthresh            # Congestion Avoidance (AIMD)
    elif event == "3_DUP_ACK":
        new_ssthresh = max(2.0, cwnd / 2.0)
        return new_ssthresh + 3.0, new_ssthresh       # Fast Retransmit / Recovery
    elif event == "TIMEOUT":
        new_ssthresh = max(2.0, cwnd / 2.0)
        return 1.0, new_ssthresh                      # Back to Slow Start
    return cwnd, ssthresh
\`\`\`

### Silly Window Syndrome & Nagle's Algorithm
- **Nagle's Algorithm**: Buffers small writes so at most one small unacknowledged segment is in flight, reducing tiny-packet header overhead.
- **Clark's Solution**: Receiver advertises $\\text{rwnd} = 0$ until buffer space $\\ge \\min(\\text{MSS}, \\text{Buffer}/2)$ is free, preventing Silly Window Syndrome.`,
        quickFormulas: `- **UDP Header**: $8$ bytes; **TCP Header**: $20 + \\text{Options}$ bytes (up to $60$ B)
- **Effective Window**: $W = \\min(\\text{cwnd}, \\text{rwnd})$
- **Throughput Bound**: $\\text{Throughput} \\le \\frac{W}{\\text{RTT}}$; TCP Mathis steady-state: $T \\approx \\frac{1.22 \\cdot \\text{MSS}}{\\text{RTT}\\sqrt{p}}$
- **Wraparound Time**: $\\frac{2^{32} \\times 8}{R}$ seconds (PAWS / timestamps needed for $\\ge 1\\text{ Gbps}$)
- **RTO**: $\\text{EstimatedRTT} + 4\\cdot\\text{DevRTT}$
- **Reno Loss**: Timeout $\\to \\text{ssthresh}=\\frac{\\text{cwnd}}{2},\\,\\text{cwnd}=1$; 3 Dup ACKs $\\to \\text{ssthresh}=\\frac{\\text{cwnd}}{2},\\,\\text{cwnd}=\\text{ssthresh}+3$`,
        questions: [
          {
            id: 1,
            text: 'How are TCP and UDP sockets uniquely identified (demultiplexed) at the destination host?',
            difficulty: 'Easy',
            hint: 'UDP uses a 2-tuple; TCP uses a 4-tuple.',
            solution: 'A **UDP socket** is identified by a 2-tuple `(dest_IP, dest_port)` (multiple clients sending to the same port reach the same socket). A **TCP connection socket** is identified by a 4-tuple `(src_IP, src_port, dest_IP, dest_port)`, allowing a server listening on port 80/443 to maintain independent sockets per client.',
          },
          {
            id: 2,
            text: 'What is the size of a UDP header and what fields does it contain?',
            difficulty: 'Easy',
            hint: 'Four 16-bit fields.',
            solution: 'A UDP header is **8 bytes** long and consists of four 16-bit (2-byte) fields: **Source Port**, **Destination Port**, **Length** (header + payload in bytes), and **Checksum** (over pseudo-header + UDP header + payload).',
          },
          {
            id: 3,
            text: 'State the three segments exchanged during a **TCP 3-way handshake** with sequence and acknowledgment numbers starting from client `ISN = 1000` and server `ISN = 5000`.',
            difficulty: 'Easy',
            hint: '`SYN` and `FIN` each consume 1 sequence number.',
            solution: '1. Client $\\to$ Server: `SYN=1, Seq=1000`\n2. Server $\\to$ Client: `SYN=1, ACK=1, Seq=5000, Ack=1001`\n3. Client $\\to$ Server: `ACK=1, Seq=1001, Ack=5001` (this 3rd packet may piggyback application data).',
          },
          {
            id: 4,
            text: 'Distinguish between **flow control** (`rwnd`) and **congestion control** (`cwnd`) in TCP.',
            difficulty: 'Easy',
            hint: 'Who are we protecting in each case?',
            solution: '**Flow control** (`rwnd`, advertised in the TCP header) protects the **receiver\'s application buffer** from overflowing when the sender is faster than the receiver reads. **Congestion control** (`cwnd`, inferred locally from ACKs/losses) protects **intermediate routers and links** from packet drops and queueing collapse. The sender limits bytes in flight to $\\min(\\text{cwnd}, \\text{rwnd})$.',
          },
          {
            id: 5,
            text: 'Why is the TCP header `Data Offset` (HLEN) field $4$ bits wide and scaled in $32$-bit words?',
            difficulty: 'Easy',
            hint: 'Max value of 4 bits is 15.',
            solution: 'Because `HLEN` represents header length in 4-byte (32-bit) words: minimum `HLEN = 5` gives $5 \\times 4 = 20$ bytes (no options), and maximum `HLEN = 15` gives $15 \\times 4 = 60$ bytes (up to 40 bytes of TCP options).',
          },
          {
            id: 6,
            text: 'Suppose `EstimatedRTT = 100 ms` and `DevRTT = 15 ms`. A new `SampleRTT = 140 ms` arrives. Using $\\alpha = 0.125$ and $\\beta = 0.25$, compute the new `EstimatedRTT`, `DevRTT`, and `TimeoutInterval (RTO)`.',
            difficulty: 'Medium',
            hint: 'Apply RFC 6298 EWMA formulas directly.',
            solution: '$\\text{EstimatedRTT} = 0.875(100) + 0.125(140) = 87.5 + 17.5 = \\mathbf{105\\text{ ms}}$.\n$|\\text{SampleRTT} - \\text{EstimatedRTT}_{\\text{new}}| = |140 - 105| = 35\\text{ ms}$ (or $|140 - 100| = 40$ in pre-update variant; RFC 6298 uses old `EstimatedRTT` in DevRTT: $0.75(15) + 0.25(40) = 11.25 + 10 = \\mathbf{21.25\\text{ ms}}$; using updated gives $0.75(15) + 0.25(35) = 20\\text{ ms}$).\nUnder RFC 6298: $\\text{RTO} = 105 + 4(21.25) = \\mathbf{190\\text{ ms}}$.',
          },
          {
            id: 7,
            text: 'A TCP connection has $\\text{MSS} = 1\\text{ KB}$ and $\\text{ssthresh} = 8\\text{ KB}$. Starting from $\\text{cwnd} = 1\\text{ KB}$ (RTT 1), trace `cwnd` through RTT 7 assuming no loss.',
            difficulty: 'Medium',
            hint: 'Slow start doubles up to `ssthresh`, then linear $+1\\text{ MSS}$ per RTT.',
            solution: 'In MSS units (`ssthresh = 8`):\n- RTT 1: `1` (Slow Start)\n- RTT 2: `2`\n- RTT 3: `4`\n- RTT 4: `8` (hits `ssthresh = 8`, enters Congestion Avoidance)\n- RTT 5: `9`\n- RTT 6: `10`\n- RTT 7: `11` MSS ($\\mathbf{11\\text{ KB}}$).',
          },
          {
            id: 8,
            text: 'Why does **Karn\'s Algorithm** forbid updating `EstimatedRTT` from retransmitted segments?',
            difficulty: 'Medium',
            hint: 'Retransmission ambiguity!',
            solution: 'When an ACK arrives after a segment has been retransmitted, the sender cannot tell whether the ACK acknowledges the **original** transmission (yielding an inflated `SampleRTT`) or the **retransmission** (yielding an artificially tiny `SampleRTT`). Excluding retransmitted samples prevents corrupting `EstimatedRTT` and `RTO`; in addition, RTO is doubled on consecutive timeouts (**exponential backoff**).',
          },
          {
            id: 9,
            text: 'What is the **TCP `TIME_WAIT` state**, how long does it last ($2\\,\\text{MSL}$), and why do high-churn servers sometimes hit ephemeral port exhaustion because of it?',
            difficulty: 'Medium',
            hint: 'Two purposes: lost final ACK and stale duplicate packets.',
            solution: '`TIME_WAIT` (duration $2\\,\\text{MSL}$, e.g. $60\\text{ s}$ or $120\\text{ s}$) ensures: (1) if the final `ACK` to the peer\'s `FIN` is lost, the active closer can retransmit it when the peer resends `FIN`; (2) all delayed segments from the old 4-tuple drain from the network before a new socket reuses that 4-tuple. If a client/proxy initiates thousands of short-lived connections to one `(server_IP, port)`, its ephemeral ports stay tied up in `TIME_WAIT`, causing `EADDRNOTAVAIL` unless `SO_REUSEADDR` / connection pooling / keep-alive is used.',
          },
          {
            id: 10,
            text: 'Explain **Nagle\'s Algorithm** and why combining Nagle\'s algorithm with **Delayed ACKs** causes a $200\\text{–}500\\text{ ms}$ stall in interactive RPCs (motivating `TCP_NODELAY`).',
            difficulty: 'Medium',
            hint: 'Sender waits for ACK of 1st small write before sending 2nd small write; receiver waits for piggyback data before ACKing 1st write.',
            solution: 'In an application doing two consecutive small `write()` calls (`header` then `body`) for one request: Nagle sends `header`, then buffers `body` waiting for `header`\'s ACK. Meanwhile, the server holds `header`\'s ACK up to $200\\text{ ms}$ waiting for an application reply (Delayed ACK), which cannot be computed until `body` arrives — a temporary **deadlock** until the delayed-ACK timer fires. Setting `TCP_NODELAY` disables Nagle.',
          },
          {
            id: 11,
            text: 'On a **$10\\text{ Gbps}$** link with $\\text{RTT} = 100\\text{ ms}$, calculate (a) the Bandwidth-Delay Product (BDP) in bytes, (b) the minimum TCP `Window Scale` shift count needed if the unscaled window is $65535$ B, and (c) the wraparound time of the 32-bit sequence number.',
            difficulty: 'Exam-Level',
            hint: '$\\text{BDP} = R \\times \\text{RTT}$; scaled window $= \\text{rwnd}_{16} \\times 2^S$.',
            solution: '(a) $\\text{BDP} = 10 \\times 10^9 \\times 0.1\\text{ s} = 10^9\\text{ bits} = \\mathbf{125\\text{ MB}}$ ($125{,}000{,}000$ B).\n(b) Need $65535 \\times 2^S \\ge 125{,}000{,}000 \\implies 2^S \\ge 1907.38 \\implies S = \\mathbf{11}$ ($2^{11} = 2048$, max window $\\approx 134.2\\text{ MB}$; RFC 7323 allows $S \\le 14$).\n(c) Wraparound $= \\frac{2^{32}\\text{ B}}{1.25\\text{ GB/s}} = \\frac{4.295 \\times 10^9}{1.25 \\times 10^9} \\approx \\mathbf{3.44\\text{ s}}$ (much shorter than $2\\,\\text{MSL}$, making **PAWS** TCP timestamps mandatory!).',
          },
          {
            id: 12,
            text: 'A TCP Reno sender has `cwnd = 24 KB`, `ssthresh = 16 KB`, `MSS = 1 KB`. At RTT 10 it receives **3 duplicate ACKs**. Trace `cwnd` and `ssthresh` for RTTs 10, 11, 12, and then suppose a **Timeout** occurs at RTT 13.',
            difficulty: 'Exam-Level',
            hint: 'On 3 dup ACKs: `ssthresh = cwnd/2`, `cwnd = ssthresh + 3` (Fast Recovery), then drops to `ssthresh` on new ACK.',
            solution: '- **RTT 10 (3 dup ACKs)**: `ssthresh = 24/2 = 12 KB`. Fast Retransmit retransmits the lost segment; Fast Recovery sets `cwnd = 12 + 3 = 15 KB` (inflated for the 3 dup ACKs).\n- **RTT 11 (new ACK arrives, exits Fast Recovery)**: `cwnd` deflates to `ssthresh = 12 KB` (Congestion Avoidance).\n- **RTT 12 (full window ACKed)**: `cwnd = 12 + 1 = 13 KB`.\n- **RTT 13 (Timeout)**: `ssthresh = max(2, floor(13/2)) = 6 KB` (or `6.5 KB` unrounded), and `cwnd = 1 KB` (Slow Start).',
          },
          {
            id: 13,
            text: 'Derive the **TCP macroscopic throughput formula** $T \\approx \\frac{1.22 \\cdot \\text{MSS}}{\\text{RTT} \\sqrt{p}}$ for an AIMD sawtooth oscillation between $\\frac{W}{2}$ and $W$ with packet loss rate $p$.',
            difficulty: 'Exam-Level',
            hint: 'Area under one sawtooth cycle = total packets sent per loss event = $1/p$.',
            solution: 'In steady-state Congestion Avoidance, `cwnd` rises linearly from $W/2$ to $W$ over $W/2$ RTTs (growing $+1$ MSS/RTT). The packets sent in one sawtooth cycle equal the trapezoid area:\n$$N = \\frac{W}{2} \\cdot \\frac{W/2 + W}{2} = \\frac{3}{8}W^2$$\nSince 1 loss occurs per $N$ packets, $p = 1/N = \\frac{8}{3W^2} \\implies W = \\sqrt{\\frac{8}{3p}}$. Average window is $\\bar{W} = \\frac{3}{4}W = \\sqrt{\\frac{3}{2p}} \\approx \\frac{1.225}{\\sqrt{p}}$ segments, so throughput is:\n$$T = \\frac{\\bar{W} \\cdot \\text{MSS}}{\\text{RTT}} \\approx \\frac{1.22 \\cdot \\text{MSS}}{\\text{RTT}\\sqrt{p}}$$',
          },
          {
            id: 14,
            text: 'Explain **SYN Flood attacks** and how **SYN Cookies** defend servers without maintaining per-half-open-connection state.',
            difficulty: 'Exam-Level',
            hint: 'Encode the connection parameters into the server\'s initial sequence number `y`!',
            solution: 'In a SYN flood, attackers send thousands of spoofed `SYN` packets, exhausting the server\'s `SYN` backlog queue (`Half-Open` TCB entries). With **SYN Cookies**, the server allocates **no TCB** upon receiving `SYN`. Instead, it sets its ISN $y = \\text{hash}(\\text{srcIP}, \\text{srcPort}, \\text{dstIP}, \\text{dstPort}, t, \\text{secret}) \\mid \\text{MSS\\_idx}$. Only when the valid client returns the 3rd handshake packet with `Ack = y + 1` does the server recompute the hash, verify `Ack - 1`, and allocate socket state.',
          },
          {
            id: 15,
            text: 'Why does **QUIC (RFC 9000)** run over UDP and implement its own stream multiplexing and TLS 1.3 integration instead of building directly inside TCP?',
            difficulty: 'Exam-Level',
            hint: 'Head-of-Line (HoL) blocking in TCP + middlebox ossification.',
            solution: '1. **Eliminates Transport HoL Blocking**: HTTP/2 over a single TCP connection stalls *all* multiplexed streams if one TCP packet is lost; QUIC gives each stream independent delivery/retransmission.\n2. **0-RTT / 1-RTT Combined Handshake**: Integrates transport and TLS 1.3 handshake.\n3. **Connection Migration**: Uses a 64-bit `Connection ID` independent of IP/port tuples, surviving Wi-Fi $\\to$ 5G switches.\n4. **Deployability**: Middleboxes ossified TCP options, whereas UDP runs in user space and encrypts transport headers.',
          },
        ],
      },
      {
        id: 'csl317-application-layer',
        title: 'Application Layer',
        order: 5,
        estimatedTime: 55,
        examTags: ['end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Lec-83: HTTP, FTP, SMTP, POP | All Application Layer Protocols | Computer Networks',
            embedUrl: 'https://www.youtube.com/embed/pnoWCK82apU?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=pnoWCK82apU',
            duration: '17:45',
            instructor: 'Gate Smashers',
          },
          {
            platform: 'YouTube',
            title: 'How DNS Works - Computerphile',
            embedUrl: 'https://www.youtube.com/embed/uOfonONtIuk?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=uOfonONtIuk',
            duration: '8:04',
            instructor: 'Computerphile',
          },
        ],
        lectureNotes: `### Application-Layer Architectures
Network applications follow either **Client–Server** (always-on server with well-known IP/port, e.g., Web, Email, DNS) or **Peer-to-Peer (P2P)** (self-scaling direct host-to-host exchange via DHTs/BitTorrent, where upload capacity grows with peer count $N$).

### DNS (Domain Name System, Port 53 UDP/TCP)
DNS translates human hostnames to IP addresses using a hierarchical distributed database: **Root Servers** (13 logical clusters \`a..m\`) $\\to$ **TLD Servers** (\`.com\`, \`.in\`, \`.ac.in\`) $\\to$ **Authoritative Servers**.
- **Iterative vs. Recursive Query**: Usually the client sends a **recursive** query to its local resolver, which performs **iterative** queries to Root $\\to$ TLD $\\to$ Authoritative servers and caches results for \`TTL\` seconds.
- **Resource Records (RR)**: \`(Name, Value, Type, TTL)\` where \`A\` maps to IPv4, \`AAAA\` to IPv6, \`NS\` to authoritative nameserver, \`CNAME\` to canonical alias, and \`MX\` to mail server.

### HTTP Evolution & Latency Analysis
Suppose a base HTML page references $N$ objects, each taking RTT for TCP handshake + HTTP request/response (neglecting transmission time):
- **HTTP/1.0 (Non-persistent)**: Opens a new TCP connection per object $\\Rightarrow$ total latency $= (1 + N) \\times 2\\,\\text{RTT}$ (or $2\\,\\text{RTT}$ per object sequentially).
- **HTTP/1.1 (Persistent + Pipelining)**: Reuses one TCP connection $\\Rightarrow$ $1\\,\\text{RTT}$ (TCP) $+ 1\\,\\text{RTT}$ (HTML) $+ N\\,\\text{RTT}$ (sequential) or $+ 1\\,\\text{RTT}$ if pipelined (still suffers from HTTP/1.1 **Head-of-Line blocking**).
- **HTTP/2 (RFC 7540)**: Binary framing, header compression (**HPACK**), server push, and multiplexed concurrent streams over a single TCP connection.
- **HTTP/3 (RFC 9114)**: Runs over **QUIC (UDP)**, eliminating TCP-level HoL blocking and supporting 0-RTT resumption.

\`\`\`python
# Total object fetch time comparison (ignoring transmission delay)
def http_load_time(num_objects: int, rtt_ms: float, persistent: bool, parallel: int = 1) -> float:
    batches = (num_objects + parallel - 1) // parallel
    if not persistent:
        # 2 RTT per batch (1 TCP handshake + 1 HTTP GET) plus initial base HTML (2 RTT)
        return (2 + 2 * batches) * rtt_ms
    # 1 RTT TCP + 1 RTT base HTML + 1 RTT per parallel batch
    return (2 + batches) * rtt_ms
\`\`\`

### Electronic Mail & Other Core Protocols
- **SMTP (Port 25/587, TCP)**: Push protocol used between sender MUA $\\to$ sender MTA $\\to$ receiver MTA using 7-bit ASCII commands (\`HELO/EHLO\`, \`MAIL FROM\`, \`RCPT TO\`, \`DATA\`). Binary attachments use **MIME** encoding.
- **IMAP (Port 143/993) & POP3 (Port 110/995)**: Pull protocols for reading mail from the receiver's mailbox server; IMAP keeps folder/state synced on the server.
- **TLS / HTTPS (Port 443)**: Combines asymmetric cryptography (RSA/ECDSA/ECDHE key exchange + X.509 certificates) to agree on symmetric session keys (AES-GCM / ChaCha20-Poly1305) for confidentiality, integrity, and server authentication.
- **DHCP (Ports 67/68, UDP)**: Dynamic IP lease via **DORA** (**D**iscover, **O**ffer, **R**equest, **A**cknowledge).`,
        quickFormulas: `- **Well-Known Ports**: FTP \`20/21\`, SSH \`22\`, SMTP \`25/587\`, DNS \`53\`, DHCP \`67/68\`, HTTP \`80\`, POP3 \`110\`, IMAP \`143\`, HTTPS \`443\`
- **Non-Persistent HTTP (sequential)**: $2(N+1)\\,\\text{RTT} + \\text{Transmission}$; **Persistent (sequential)**: $(N+2)\\,\\text{RTT} + \\text{Transmission}$
- **P2P Minimum Distribution Time** (file size $F$, server upload $u_s$, peer upload $u_i$, min peer download $d_{\\min}$):
$$D_{\\text{P2P}} = \\max\\left(\\frac{F}{u_s},\\; \\frac{F}{d_{\\min}},\\; \\frac{N F}{u_s + \\sum_{i=1}^N u_i}\\right)$$
- **Client–Server Distribution Time**: $D_{\\text{CS}} = \\max\\left(\\frac{N F}{u_s},\\; \\frac{F}{d_{\\min}}\\right)$`,
        questions: [
          {
            id: 1,
            text: 'Match the following application protocols to their default transport protocol and port numbers: **DNS, HTTP, HTTPS, SMTP, SSH, DHCP**.',
            difficulty: 'Easy',
            hint: 'Recall which two rely primarily on UDP.',
            solution: '- **DNS**: UDP/TCP port `53`\n- **HTTP**: TCP port `80`\n- **HTTPS**: TCP (or QUIC/UDP for HTTP/3) port `443`\n- **SMTP**: TCP port `25` (submission `587`)\n- **SSH**: TCP port `22`\n- **DHCP**: UDP ports `67` (server) and `68` (client)',
          },
          {
            id: 2,
            text: 'Distinguish between DNS **Type `A`**, **`AAAA`**, **`NS`**, **`CNAME`**, and **`MX`** resource records.',
            difficulty: 'Easy',
            hint: 'Alias vs. mail exchange vs. IPv4/IPv6.',
            solution: '- `A`: Maps hostname to 32-bit **IPv4** address.\n- `AAAA`: Maps hostname to 128-bit **IPv6** address.\n- `NS`: Delegates domain to an **authoritative nameserver**.\n- `CNAME`: Maps an alias hostname to its **canonical** hostname.\n- `MX`: Specifies the **mail server** hostname (plus priority) for a domain.',
          },
          {
            id: 3,
            text: 'Why is HTTP called a **stateless** protocol, and how do modern web apps maintain user sessions across requests?',
            difficulty: 'Easy',
            hint: 'Think `Set-Cookie` and `Cookie` HTTP headers.',
            solution: 'An HTTP server stores no built-in state about previous client requests. Sessions are layered on top using **HTTP Cookies** (`Set-Cookie` response header, `Cookie` request header containing an opaque session ID or signed JWT token) or `Authorization: Bearer ...` headers.',
          },
          {
            id: 4,
            text: 'Contrast **SMTP** and **IMAP** in the Internet email delivery pipeline.',
            difficulty: 'Easy',
            hint: 'Push vs. pull.',
            solution: '**SMTP** is a **push** protocol used to transfer email from sender to sender\'s mail server and between mail servers (MTAs). **IMAP** is a **pull** protocol used by the recipient\'s mail client (MUA) to inspect, organize, and download messages from their mailbox server while keeping folders synchronized.',
          },
          {
            id: 5,
            text: 'What are the four steps (**DORA**) of a **DHCP** IP lease acquisition?',
            difficulty: 'Easy',
            hint: 'Client starts with `0.0.0.0` $\\to$ `255.255.255.255`.',
            solution: '1. **D**iscover: Client broadcasts `DHCPDISCOVER` to `255.255.255.255:67`.\n2. **O**ffer: Server(s) reply with `DHCPOFFER` proposing an IP, subnet mask, gateway, DNS, and lease time.\n3. **R**equest: Client broadcasts `DHCPREQUEST` accepting one server\'s offer.\n4. **A**cknowledge: Chosen server sends `DHCPACK` finalizing the lease.',
          },
          {
            id: 6,
            text: 'A web page consists of a $20\\text{ KB}$ HTML base file referencing $8$ images of $50\\text{ KB}$ each. With $\\text{RTT} = 40\\text{ ms}$ and negligible transmission time, compute the total page load time under (a) **Non-persistent HTTP/1.0** (sequential), (b) **Non-persistent HTTP/1.0** with $4$ parallel TCP connections, and (c) **Persistent HTTP/1.1** without pipelining.',
            difficulty: 'Medium',
            hint: 'Base HTML takes 2 RTTs in all cases (1 TCP + 1 GET).',
            solution: '(a) **Sequential non-persistent**: $2 + 8 \\times 2 = 18\\text{ RTTs} = 18 \\times 40 = \\mathbf{720\\text{ ms}}$.\n(b) **4 parallel non-persistent**: $2\\text{ RTT}$ (base HTML) $+ \\lceil 8/4 \\rceil \\times 2\\text{ RTT} = 6\\text{ RTTs} = \\mathbf{240\\text{ ms}}$.\n(c) **Persistent sequential**: $1\\text{ RTT}$ (TCP) $+ 1\\text{ RTT}$ (HTML) $+ 8\\text{ RTT}$ (8 sequential GETs) $= 10\\text{ RTTs} = \\mathbf{400\\text{ ms}}$.',
          },
          {
            id: 7,
            text: 'Trace the exact DNS queries sent when a browser requests `cse.vnit.ac.in` assuming an empty local resolver cache: identify **recursive** vs. **iterative** steps.',
            difficulty: 'Medium',
            hint: 'Stub resolver $\\to$ local resolver is recursive; local resolver $\\to$ Root/TLD/Auth is iterative.',
            solution: '1. Host $\\to$ Local Resolver: **Recursive** query for `cse.vnit.ac.in` (`A`).\n2. Local Resolver $\\to$ Root DNS: **Iterative** query $\\to$ referral to `.in` TLD servers (`NS`).\n3. Local Resolver $\\to$ `.in` / `.ac.in` TLD: **Iterative** query $\\to$ referral to `vnit.ac.in` authoritative NS.\n4. Local Resolver $\\to$ `vnit.ac.in` Authoritative DNS: **Iterative** query $\\to$ returns `A` record IP + `TTL`.\n5. Local Resolver caches record and returns IP to Host.',
          },
          {
            id: 8,
            text: 'Compare **FTP Active Mode** vs. **FTP Passive Mode** and explain why Passive Mode works behind client-side NAT/firewalls.',
            difficulty: 'Medium',
            hint: 'Who initiates the TCP data connection on port 20 vs. an ephemeral server port?',
            solution: 'FTP separates control (`TCP 21`) and data connections. In **Active Mode**, the client opens a listening port and sends `PORT`, forcing the server (from port `20`) to initiate an *inbound* TCP connection to the client — which client-side NATs/firewalls block. In **Passive Mode (`PASV`)**, the server returns an ephemeral port and the **client initiates** the outbound data connection, passing smoothly through client NAT/firewall.',
          },
          {
            id: 9,
            text: 'What is **HTTP Conditional `GET`** (`If-Modified-Since` / `ETag`) and how does it reduce bandwidth without serving stale content?',
            difficulty: 'Medium',
            hint: 'What HTTP status code does the origin server return when the cached copy is still fresh?',
            solution: 'When a cache holds a stale object with `Last-Modified` or `ETag`, it sends a `GET` including `If-Modified-Since` or `If-None-Match`. If unchanged, the origin server replies **`304 Not Modified`** with an empty body — saving payload bandwidth while confirming freshness.',
          },
          {
            id: 10,
            text: 'Why does **DNS** use **UDP** by default yet fall back to **TCP** for certain responses and zone transfers?',
            difficulty: 'Medium',
            hint: 'Single-RTT latency vs. 512-byte UDP limit / DNSSEC / AXFR.',
            solution: 'Standard DNS lookups fit in one small packet and benefit from UDP\'s **zero handshake overhead** (1 RTT total). DNS falls back to **TCP** when: (1) a response exceeds the 512-byte classic UDP limit (or EDNS0 size) and sets the **`TC` (Truncated)** flag (common with large DNSSEC signatures/TXT records), or (2) performing reliable **Zone Transfers (`AXFR`/`IXFR`)** between primary and secondary nameservers.',
          },
          {
            id: 11,
            text: 'A file of size $F = 15\\text{ Gbits}$ must be distributed to $N = 100$ peers. Server upload rate is $u_s = 30\\text{ Mbps}$, each peer has upload rate $u = 2\\text{ Mbps}$ and download rate $d_i = 20\\text{ Mbps}$. Compute the minimum distribution time in **(a) Client–Server** mode and **(b) P2P** mode.',
            difficulty: 'Exam-Level',
            hint: 'Evaluate all terms in $D_{\\text{CS}}$ and $D_{\\text{P2P}}$.',
            solution: '(a) **Client–Server**:\n$$D_{\\text{CS}} = \\max\\left(\\frac{N F}{u_s}, \\frac{F}{d_{\\min}}\\right) = \\max\\left(\\frac{100 \\times 15000}{30}, \\frac{15000}{20}\\right) = \\max(50000, 750) = \\mathbf{50{,}000\\text{ s}}$$\n(b) **P2P**:\n$$D_{\\text{P2P}} = \\max\\left(\\frac{F}{u_s}, \\frac{F}{d_{\\min}}, \\frac{N F}{u_s + N u}\\right) = \\max\\left(\\frac{15000}{30}, \\frac{15000}{20}, \\frac{100 \\times 15000}{30 + 200}\\right)$$\n$$= \\max(500,\\; 750,\\; 6521.74) \\approx \\mathbf{6521.74\\text{ s}}$$ (nearly $7.7\\times$ faster than Client–Server!).',
          },
          {
            id: 12,
            text: 'How does **HTTP/2** fix HTTP/1.1 Application-level Head-of-Line blocking, why does TCP-level HoL blocking still remain in HTTP/2, and how does **BitTorrent Tit-for-Tat** prevent free-riding in P2P swarms?',
            difficulty: 'Exam-Level',
            hint: 'Binary streams on one TCP socket + BitTorrent unchoking top-4 uploaders every 10 s.',
            solution: 'HTTP/2 interleaves frames from independent logical **streams** over one TCP connection, removing HTTP/1.1 FIFO response stalling. However, because TCP delivers an in-order byte stream, one lost TCP packet stalls *all* HTTP/2 streams inside the receiver\'s kernel buffer (**TCP HoL blocking**, solved by HTTP/3 over QUIC).\nIn **BitTorrent**, each peer measures upload rates received from neighbors and **unchokes the top 4 uploaders** every $10\\text{ s}$ (**tit-for-tat**), plus 1 **optimistic unchoke** every $30\\text{ s}$ to discover faster peers and bootstrap newcomers.',
          },
          {
            id: 13,
            text: 'Walk through a **TLS 1.3 handshake** (`1-RTT`) over TCP and explain why `ECDHE` provides **Forward Secrecy** while static RSA key transport did not.',
            difficulty: 'Exam-Level',
            hint: 'Ephemeral Diffie-Hellman keys are discarded after the session.',
            solution: 'In TLS 1.3: Client sends `ClientHello` (supported ciphers + `key_share` ECDHE public key). Server responds with `ServerHello` (`key_share`), `EncryptedExtensions`, `Certificate`, `CertificateVerify` (signature using server\'s long-term private key), and `Finished` — enabling encrypted application data after **1 RTT** (or **0-RTT** with PSK). Because session keys derive from **ephemeral ECDHE** secrets erased immediately after the session, compromising the server\'s long-term private key later **cannot decrypt** past recorded traffic (**Perfect Forward Secrecy**), unlike static RSA key transport.',
          },
          {
            id: 14,
            text: 'Suppose an institutional network has a local **Web Proxy Cache** connected to the origin Internet over a $15\\text{ Mbps}$ access link, while the LAN runs at $1\\text{ Gbps}$. Average object size is $1\\text{ Mbit}$, browser request rate is $14\\text{ req/s}$, average Internet RTT is $1.8\\text{ s}$, and cache hit ratio is $0.4$. Compare average total delay **without** vs. **with** the proxy.',
            difficulty: 'Exam-Level',
            hint: 'Link utilization $\\rho = \\lambda / \\mu$; queuing + transmission delay $\\approx \\frac{1}{\\mu - \\lambda} = \\frac{L/R}{1 - \\rho}$.',
            solution: 'Access link service rate $\\mu = \\frac{15\\text{ Mbps}}{1\\text{ Mbit}} = 15\\text{ req/s}$.\n- **Without cache**: $\\lambda = 14\\text{ req/s} \\implies \\rho = 14/15 = 0.933$. Access delay $= \\frac{1}{15 - 14} = 1.0\\text{ s}$; total delay $\\approx 1.8 + 1.0 = \\mathbf{2.8\\text{ s}}$.\n- **With cache ($40\\%$ hit rate)**: Access link sees $\\lambda\' = 0.6 \\times 14 = 8.4\\text{ req/s} \\implies \\rho\' = 8.4/15 = 0.56$. Access delay $= \\frac{1}{15 - 8.4} = 0.1515\\text{ s}$. Cache miss delay $= 1.8 + 0.1515 = 1.9515\\text{ s}$; cache hit delay $\\approx 1\\text{ ms}$ on $1\\text{ Gbps}$ LAN. Average delay $= 0.4(0.001) + 0.6(1.9515) \\approx \\mathbf{1.17\\text{ s}}$.',
          },
          {
            id: 15,
            text: 'Why can **DNSSEC** guarantee integrity and origin authentication of DNS records without providing confidentiality, and how does **DoH / DoT** complement it?',
            difficulty: 'Exam-Level',
            hint: 'Digital signatures (`RRSIG`) vs. encrypted transport.',
            solution: '**DNSSEC** signs RRsets with zone private keys (`RRSIG`, `DNSKEY`, `DS` chain of trust from Root) so resolvers detect forged/poisoned responses, but queries and responses still travel in **plaintext**. **DoT** (DNS over TLS, port 853) and **DoH** (DNS over HTTPS, port 443) encrypt the transport channel between stub resolver and recursive resolver, protecting user browsing privacy against eavesdroppers and on-path tampering.',
          },
        ],
      },
    ],
  },
];
