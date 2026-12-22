import type { Subject } from '@/data/schema';

export const cseSemester3: Subject[] = [
  {
    id: 'cse-csl202',
    code: 'CSL202',
    name: 'Discrete Mathematics & Graph Theory',
    type: 'DC',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'cse',
    semesterNumber: 3,
    topics: [
      {
        id: 'cse-csl202-t1',
        title: 'Sets & Logic',
        order: 1,
        estimatedTime: 60,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Tautology, Contradiction, Contingency & Satisfiability',
            embedUrl: 'https://www.youtube.com/embed/yo7aULLUz_0?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=yo7aULLUz_0',
            duration: '5:05',
            instructor: 'Neso Academy',
          },
          {
            platform: 'YouTube',
            title: 'L-1.1: Introduction to Set Theory | Set, Subset, Proper Subset',
            embedUrl: 'https://www.youtube.com/embed/QMutqqG7CJE?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=QMutqqG7CJE',
            duration: '9:23',
            instructor: 'Gate Smashers',
          },
        ],
        quickFormulas: `- De Morgan's Laws (Sets): $(A \\cup B)' = A' \\cap B'$, $(A \\cap B)' = A' \\cup B'$
- De Morgan's Laws (Logic): $\\neg(p \\lor q) \\equiv \\neg p \\land \\neg q$, $\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q$
- Implication Equivalence: $p \\rightarrow q \\equiv \\neg p \\lor q \\equiv \\neg q \\rightarrow \\neg p$
- Cardinality (Inclusion-Exclusion): $|A \\cup B| = |A| + |B| - |A \\cap B|$
- Power Set Size: $|\\mathcal{P}(A)| = 2^{|A|}$
- Quantifier Negation: $\\neg \\forall x\\, P(x) \\equiv \\exists x\\, \\neg P(x)$`,
        lectureNotes: `## Foundations of Sets and Mathematical Logic

Set theory and formal logic form the bedrock of theoretical computer science, database query languages, program verification, and digital circuit design. A **set** is an unordered collection of distinct objects, called *elements* or *members*. We write $x \\in A$ if $x$ belongs to set $A$, and $A \\subseteq B$ if every element of $A$ is also in $B$.

### Set Operations and Power Sets
Given a universal set $U$ and subsets $A, B \\subseteq U$:
- **Union**: $A \\cup B = \\{x \\mid x \\in A \\lor x \\in B\\}$
- **Intersection**: $A \\cap B = \\{x \\mid x \\in A \\land x \\in B\\}$
- **Difference**: $A - B = \\{x \\mid x \\in A \\land x \\notin B\\} = A \\cap B'$
- **Symmetric Difference**: $A \\oplus B = (A - B) \\cup (B - A) = (A \\cup B) - (A \\cap B)$
- **Cartesian Product**: $A \\times B = \\{(a, b) \\mid a \\in A \\land b \\in B\\}$, with $|A \\times B| = |A| \\cdot |B|$

The **power set** $\\mathcal{P}(A)$ is the set of all subsets of $A$. If $|A| = n$, then $|\\mathcal{P}(A)| = 2^n$. For inclusion-exclusion over three sets:

$$|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |B \\cap C| - |A \\cap C| + |A \\cap B \\cap C|$$

### Propositional Logic
A **proposition** is a declarative sentence that is either true ($T$) or false ($F$), never both. Compound propositions are built using logical connectives: negation ($\\neg p$), conjunction ($p \\land q$), disjunction ($p \\lor q$), conditional ($p \\rightarrow q$), and biconditional ($p \\leftrightarrow q$). A compound proposition is a **tautology** if it is always true, a **contradiction** if always false, and a **contingency** otherwise.

Key logical equivalences include:
$$p \\rightarrow q \\equiv \\neg p \\lor q \\qquad \\text{and} \\qquad p \\leftrightarrow q \\equiv (p \\rightarrow q) \\land (q \\rightarrow p)$$

From an implication $p \\rightarrow q$, we derive its **converse** ($q \\rightarrow p$), **inverse** ($\\neg p \\rightarrow \\neg q$), and **contrapositive** ($\\neg q \\rightarrow \\neg p$). Only the contrapositive is logically equivalent to the original implication.

### Predicate Logic and Rules of Inference
**Predicate logic** extends propositional logic with variables, predicates $P(x)$, and quantifiers: universal ($\\forall x\\, P(x)$) and existential ($\\exists x\\, P(x)$). Note that $\\forall x\\, \\exists y\\, P(x, y)$ is generally *not* equivalent to $\\exists y\\, \\forall x\\, P(x, y)$ because the choice of $y$ may depend on $x$ in the first statement. Standard rules of inference—such as *Modus Ponens* ($(p \\land (p \\rightarrow q)) \\Rightarrow q$), *Modus Tollens* ($(\\neg q \\land (p \\rightarrow q)) \\Rightarrow \\neg p$), and *Resolution*—enable automated theorem proving and SAT solvers.

\`\`\`python
# Checking propositional tautology via truth table evaluation
from itertools import product

def is_tautology(expr, vars_count):
    for vals in product([False, True], repeat=vars_count):
        if not expr(*vals):
            return False
    return True

# Verify Modus Ponens: ((p -> q) and p) -> q
modus_ponens = lambda p, q: (not ((not p or q) and p)) or q
print("Modus Ponens is tautology:", is_tautology(modus_ponens, 2))
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'If $|A| = 4$, how many elements are in the power set $\\mathcal{P}(A)$, and how many proper subsets does $A$ have?',
            difficulty: 'Easy',
            hint: 'Recall $|\\mathcal{P}(A)| = 2^n$, and a proper subset excludes $A$ itself.',
            solution: '$|\\mathcal{P}(A)| = 2^4 = 16$. Proper subsets exclude $A$ itself, so there are $16 - 1 = 15$ proper subsets.',
          },
          {
            id: 2,
            text: 'Write the contrapositive, converse, and inverse of the statement: "If it rains, then the ground is wet."',
            difficulty: 'Easy',
            hint: 'Let $p$: it rains, $q$: the ground is wet.',
            solution: 'Converse ($q \\rightarrow p$): If the ground is wet, then it rains. Inverse ($\\neg p \\rightarrow \\neg q$): If it does not rain, then the ground is not wet. Contrapositive ($\\neg q \\rightarrow \\neg p$): If the ground is not wet, then it does not rain.',
          },
          {
            id: 3,
            text: 'In a class of 50 students, 30 study C++, 25 study Python, and 10 study both. How many students study neither?',
            difficulty: 'Easy',
            hint: 'Apply inclusion-exclusion to find $|C \\cup P|$.',
            solution: '$|C \\cup P| = 30 + 25 - 10 = 45$. Students studying neither = $50 - 45 = 5$.',
          },
          {
            id: 4,
            text: 'Construct the truth table for $(p \\lor q) \\land \\neg(p \\land q)$ and identify what logical operator it represents.',
            difficulty: 'Easy',
            hint: 'Check when the expression evaluates to True.',
            solution: 'For $(T,T) \\to F$, $(T,F) \\to T$, $(F,T) \\to T$, $(F,F) \\to F$. This is the exclusive OR (XOR), $p \\oplus q$.',
          },
          {
            id: 5,
            text: 'Negate the quantified statement: $\\forall x \\in \\mathbb{R},\\, \\exists y \\in \\mathbb{R}\\, (x + y = 0)$.',
            difficulty: 'Easy',
            hint: 'Flip $\\forall$ to $\\exists$, $\\exists$ to $\\forall$, and negate the inner predicate.',
            solution: '$\\exists x \\in \\mathbb{R},\\, \\forall y \\in \\mathbb{R}\\, (x + y \\neq 0)$.',
          },
          {
            id: 6,
            text: 'Prove using set identities that $A - (B \\cup C) = (A - B) \\cap (A - C)$.',
            difficulty: 'Medium',
            hint: 'Rewrite set difference $X - Y$ as $X \\cap Y\'$ and apply De Morgan\'s law.',
            solution: '$A - (B \\cup C) = A \\cap (B \\cup C)\' = A \\cap (B\' \\cap C\') = (A \\cap A) \\cap (B\' \\cap C\') = (A \\cap B\') \\cap (A \\cap C\') = (A - B) \\cap (A - C)$.',
          },
          {
            id: 7,
            text: 'Determine whether $[(p \\rightarrow q) \\land (q \\rightarrow r)] \\rightarrow (p \\rightarrow r)$ is a tautology without using a truth table.',
            difficulty: 'Medium',
            hint: 'Assume the conclusion $p \\rightarrow r$ is False and derive a contradiction.',
            solution: 'Suppose $p \\rightarrow r$ is False. Then $p = T$ and $r = F$. For the premise $(p \\rightarrow q) \\land (q \\rightarrow r)$ to be True, $p \\rightarrow q$ must be True (forcing $q = T$ since $p = T$), and $q \\rightarrow r$ must be True (forcing $q = F$ since $r = F$). Contradiction ($q$ cannot be both $T$ and $F$). Thus it is a tautology.',
          },
          {
            id: 8,
            text: 'How many integers between 1 and 1000 (inclusive) are divisible by neither 2, 3, nor 5?',
            difficulty: 'Medium',
            hint: 'Use inclusion-exclusion for 3 sets: $A_2, A_3, A_5$.',
            solution: '$|A_2|=500, |A_3|=333, |A_5|=200$. Pairwise: $|A_6|=166, |A_{10}|=100, |A_{15}|=66$. Triple: $|A_{30}|=33$. $|A_2 \\cup A_3 \\cup A_5| = 500+333+200 - (166+100+66) + 33 = 734$. Count divisible by none = $1000 - 734 = 266$.',
          },
          {
            id: 9,
            text: 'Show that $p \\oplus q \\equiv (p \\lor q) \\land (\\neg p \\lor \\neg q)$ and express $p \\oplus q$ using only NAND ($\\uparrow$) gates.',
            difficulty: 'Medium',
            hint: 'Use De Morgan\'s law on $\\neg(p \\land q)$ and double negation.',
            solution: 'First, $\\neg p \\lor \\neg q \\equiv \\neg(p \\land q)$, giving $(p \\lor q) \\land \\neg(p \\land q) \\equiv p \\oplus q$. Using NAND: $x \\uparrow y = \\neg(x \\land y)$. Let $t = p \\uparrow q$. Then $p \\oplus q = (p \\uparrow t) \\uparrow (q \\uparrow t)$ (4 NAND gates).',
          },
          {
            id: 10,
            text: 'If $A \\oplus B = A \\oplus C$, prove that $B = C$.',
            difficulty: 'Medium',
            hint: 'Take symmetric difference with $A$ on both sides and use associativity.',
            solution: 'Symmetric difference is associative with identity $\\emptyset$ and $X \\oplus X = \\emptyset$. Applying $A \\oplus (\\cdot)$ on both sides: $A \\oplus (A \\oplus B) = A \\oplus (A \\oplus C) \\implies (A \\oplus A) \\oplus B = (A \\oplus A) \\oplus C \\implies \\emptyset \\oplus B = \\emptyset \\oplus C \\implies B = C$.',
          },
          {
            id: 11,
            text: 'Prove the validity of the argument: Premises: $\\forall x (P(x) \\rightarrow (Q(x) \\land R(x)))$ and $\\exists x (P(x) \\land S(x))$. Conclusion: $\\exists x (R(x) \\land S(x))$.',
            difficulty: 'Exam-Level',
            hint: 'Use Existential Instantiation on the second premise, then Universal Instantiation on the first.',
            solution: '1. By Existential Instantiation on $\\exists x (P(x) \\land S(x))$, pick $c$ such that $P(c) \\land S(c)$. 2. Simplification gives $P(c)$ and $S(c)$. 3. Universal Instantiation on premise 1 gives $P(c) \\rightarrow (Q(c) \\land R(c))$. 4. Modus Ponens gives $Q(c) \\land R(c)$, and simplification gives $R(c)$. 5. Conjunction gives $R(c) \\land S(c)$. 6. Existential Generalization yields $\\exists x (R(x) \\land S(x))$.',
          },
          {
            id: 12,
            text: 'Find the Disjunctive Normal Form (DNF) and Conjunctive Normal Form (CNF) of $f(p, q, r) = (p \\rightarrow q) \\land (\\neg r \\lor p)$.',
            difficulty: 'Exam-Level',
            hint: 'Convert implication first, distribute, or read minterms/maxterms from the 8-row truth table.',
            solution: 'Rewrite $p \\rightarrow q \\equiv \\neg p \\lor q$. So $f = (\\neg p \\lor q) \\land (p \\lor \\neg r)$ (already a 2-clause CNF!). Expanding to full CNF: add missing literals to get $( \\neg p \\lor q \\lor r) \\land (\\neg p \\lor q \\lor \\neg r) \\land (p \\lor q \\lor \\neg r) \\land (p \\lor \\neg q \\lor \\neg r)$. For DNF, $f$ is true on minterms: $(0,0,0), (0,1,0), (1,1,0), (1,1,1)$, so DNF $= (\\neg p \\land \\neg q \\land \\neg r) \\lor (\\neg p \\land q \\land \\neg r) \\lor (p \\land q \\land \\neg r) \\lor (p \\land q \\land r)$.',
          },
          {
            id: 13,
            text: 'Prove by mathematical induction that $\\mathcal{P}(A)$ has $2^n$ elements for any finite set $A$ of size $n \\ge 0$.',
            difficulty: 'Exam-Level',
            hint: 'For the inductive step, split subsets of $A \\cup \\{a_{n+1}\\}$ into those containing $a_{n+1}$ and those not containing it.',
            solution: 'Base case $n=0$: $A = \\emptyset$, $\\mathcal{P}(\\emptyset) = \\{\\emptyset\\}$, size $1 = 2^0$. Inductive hypothesis: assume $|\\mathcal{P}(B)| = 2^k$ for $|B|=k$. Let $|A| = k+1$ and pick $x \\in A$, with $B = A - \\{x\\}$. Every subset of $A$ either excludes $x$ (is a subset of $B$, $2^k$ choices) or includes $x$ (is $S \\cup \\{x\\}$ for $S \\subseteq B$, $2^k$ choices). Disjoint union gives $2^k + 2^k = 2^{k+1}$.',
          },
          {
            id: 14,
            text: 'Using Resolution refutation, verify whether the clauses $\{p \\lor q, \\neg p \\lor r, \\neg q \\lor r, \\neg r\}$ are unsatisfiable.',
            difficulty: 'Exam-Level',
            hint: 'Resolve pairs of clauses with complementary literals until the empty clause $\\square$ is derived.',
            solution: '1. Resolve $(p \\lor q)$ and $(\\neg p \\lor r)$ on $p$ to get $(q \\lor r)$. 2. Resolve $(q \\lor r)$ and $(\\neg q \\lor r)$ on $q$ to get $r$. 3. Resolve $r$ and $\\neg r$ to derive the empty clause $\\square$. Therefore, the clause set is unsatisfiable.',
          },
          {
            id: 15,
            text: 'Determine if the domain of discourse $\\mathbb{Z}^+$ satisfies: $\\forall x\\, \\exists y\\, (x < y) \\land \\neg(\\exists y\\, \\forall x\\, (x < y))$. Justify rigorously.',
            difficulty: 'Exam-Level',
            hint: 'Test whether there is a single integer larger than all positive integers.',
            solution: 'For any $x \\in \\mathbb{Z}^+$, choose $y = x + 1 \\in \\mathbb{Z}^+$, so $x < y$ holds; hence $\\forall x\\, \\exists y\\, (x < y)$ is True. For the second part, suppose $\\exists y\\, \\forall x\\, (x < y)$ were True for some $y_0 \\in \\mathbb{Z}^+$. Taking $x = y_0$ gives $y_0 < y_0$, a contradiction. Thus $\\neg(\\exists y\\, \\forall x\\, (x < y))$ is True, and the conjunction is True.',
          },
        ],
      },
      {
        id: 'cse-csl202-t2',
        title: 'Relations & Functions',
        order: 2,
        estimatedTime: 65,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Introduction to Partial Ordering',
            embedUrl: 'https://www.youtube.com/embed/saAkSk_arPA?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=saAkSk_arPA',
            duration: '15:34',
            instructor: 'Neso Academy',
          },
          {
            platform: 'YouTube',
            title: 'Surjective (onto) and injective (one-to-one) functions | Linear Algebra | Khan Academy',
            embedUrl: 'https://www.youtube.com/embed/xKNX8BUWR0g?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=xKNX8BUWR0g',
            duration: '9:32',
            instructor: 'Khan Academy',
          },
        ],
        quickFormulas: `- Number of binary relations on $n$-element set: $2^{n^2}$
- Reflexive relations: $2^{n(n-1)}$; Symmetric relations: $2^{n(n+1)/2}$
- Equivalence Relation: Reflexive + Symmetric + Transitive $\\iff$ Partitions set into Equivalence Classes
- Number of equivalence relations on $n$ elements: Bell number $B_n$
- Partial Order (Poset): Reflexive + Antisymmetric + Transitive
- Functions from $A$ ($|A|=m$) to $B$ ($|B|=n$): Total $= n^m$; Injective $= P(n, m)$ if $n \\ge m$`,
        lectureNotes: `## Binary Relations, Equivalence Classes, Posets, and Functions

A **binary relation** $R$ from set $A$ to set $B$ is any subset of the Cartesian product: $R \\subseteq A \\times B$. When $A = B$, $R$ is a relation *on* $A$. Relations can be represented as directed graphs (digraphs) or $n \\times n$ Boolean adjacency matrices $M_R$.

### Properties of Relations on a Set $A$
1. **Reflexive**: $\\forall a \\in A,\\, (a, a) \\in R$ (all diagonal entries of $M_R$ are $1$).
2. **Irreflexive**: $\\forall a \\in A,\\, (a, a) \\notin R$.
3. **Symmetric**: $\\forall a, b \\in A,\\, (a, b) \\in R \\implies (b, a) \\in R$ ($M_R = M_R^T$).
4. **Antisymmetric**: $\\forall a, b \\in A,\\, ((a, b) \\in R \\land (b, a) \\in R) \\implies a = b$.
5. **Transitive**: $\\forall a, b, c \\in A,\\, ((a, b) \\in R \\land (b, c) \\in R) \\implies (a, c) \\in R$.

The **transitive closure** $R^+$ is the smallest transitive relation containing $R$, computed in $O(n^3)$ via **Warshall's algorithm**.

### Equivalence Relations and Partial Orders
- An **equivalence relation** is reflexive, symmetric, and transitive. Every equivalence relation on $A$ induces a unique **partition** of $A$ into disjoint equivalence classes $[a] = \\{x \\in A \\mid (a, x) \\in R\\}$. For example, congruence modulo $m$ ($a \\equiv b \\pmod m$) partitions $\\mathbb{Z}$ into $m$ residue classes.
- A **partial order** (giving a **poset** $(A, \\preceq)$) is reflexive, antisymmetric, and transitive. Posets are visualized using **Hasse diagrams** (removing self-loops, transitive edges, and orienting edges upward). A poset where every pair has a least upper bound (join, $a \\lor b$) and greatest lower bound (meet, $a \\land b$) is a **lattice**.

### Functions and Cardinality
A **function** $f: A \\to B$ is a relation where every $a \\in A$ maps to a unique $b \\in B$.
- **Injective (one-to-one)**: $f(a_1) = f(a_2) \\implies a_1 = a_2$.
- **Surjective (onto)**: $\\forall b \\in B,\\, \\exists a \\in A\\, (f(a) = b)$.
- **Bijective**: Both injective and surjective; invertible via $f^{-1}: B \\to A$.

By the **Pigeonhole Principle**, if $|A| > |B|$, no function $f: A \\to B$ can be injective. By Cantor's theorem, there is no surjection from $A$ onto $\\mathcal{P}(A)$, establishing uncountable infinities such as $|\\mathbb{R}| > |\\mathbb{N}|$.

\`\`\`python
# Warshall's Algorithm for Transitive Closure
def transitive_closure(matrix):
    n = len(matrix)
    reach = [row[:] for row in matrix]
    for k in range(n):
        for i in range(n):
            for j in range(n):
                reach[i][j] = reach[i][j] or (reach[i][k] and reach[k][j])
    return reach
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'How many binary relations exist on a set $A$ with $|A| = 3$?',
            difficulty: 'Easy',
            hint: 'Each relation is a subset of $A \\times A$.',
            solution: '$|A \\times A| = 3^2 = 9$. The number of subsets is $2^9 = 512$.',
          },
          {
            id: 2,
            text: 'Determine if the relation $R = \\{(1,1), (2,2), (3,3), (1,2), (2,1)\\}$ on $A = \\{1, 2, 3\\}$ is reflexive, symmetric, antisymmetric, or transitive.',
            difficulty: 'Easy',
            hint: 'Check each property against all elements and pairs.',
            solution: 'Reflexive: Yes ($(1,1),(2,2),(3,3) \\in R$). Symmetric: Yes ($(1,2),(2,1) \\in R$). Antisymmetric: No ($(1,2),(2,1) \\in R$ with $1 \\neq 2$). Transitive: Yes (all composable pairs produce pairs already in $R$). Thus $R$ is an equivalence relation.',
          },
          {
            id: 3,
            text: 'If $|A| = 3$ and $|B| = 4$, how many total functions and how many injective functions exist from $A$ to $B$?',
            difficulty: 'Easy',
            hint: 'Each element of $A$ chooses independently from $B$; for injections, no repeats.',
            solution: 'Total functions $= 4^3 = 64$. Injective functions $= 4 \\times 3 \\times 2 = 24$.',
          },
          {
            id: 4,
            text: 'Find the inverse of the bijection $f: \\mathbb{R} \\to \\mathbb{R}$ defined by $f(x) = 3x - 5$.',
            difficulty: 'Easy',
            hint: 'Set $y = 3x - 5$ and solve for $x$.',
            solution: '$y + 5 = 3x \\implies x = \\frac{y + 5}{3}$. So $f^{-1}(x) = \\frac{x + 5}{3}$.',
          },
          {
            id: 5,
            text: 'List the equivalence classes of $\\mathbb{Z}$ under congruence modulo $4$.',
            difficulty: 'Easy',
            hint: 'Group integers by their remainder when divided by 4.',
            solution: '$[0] = \\{\\dots,-4,0,4,8,\\dots\\}$, $[1] = \\{\\dots,-3,1,5,9,\\dots\\}$, $[2] = \\{\\dots,-2,2,6,10,\\dots\\}$, $[3] = \\{\\dots,-1,3,7,11,\\dots\\}$.',
          },
          {
            id: 6,
            text: 'How many reflexive and symmetric relations exist on a set of $n = 4$ elements?',
            difficulty: 'Medium',
            hint: 'Diagonal entries are fixed to 1; off-diagonal symmetric pairs $(i,j),(j,i)$ are chosen together.',
            solution: 'There are $\\binom{4}{2} = 6$ unordered off-diagonal pairs. Each pair is either both in $R$ or both absent: $2^6 = 64$.',
          },
          {
            id: 7,
            text: 'Draw the Hasse diagram for the poset $(D_{12}, \\mid)$ where $D_{12} = \\{1, 2, 3, 4, 6, 12\\}$ and $\\mid$ is divisibility. Identify maximal, minimal, greatest, and least elements.',
            difficulty: 'Medium',
            hint: 'Connect $a$ below $b$ iff $b/a$ is a prime.',
            solution: 'Cover relations: $1 \\to 2, 1 \\to 3, 2 \\to 4, 2 \\to 6, 3 \\to 6, 4 \\to 12, 6 \\to 12$. Minimal and least element: $1$. Maximal and greatest element: $12$.',
          },
          {
            id: 8,
            text: 'Find the number of surjective functions from a set $A$ of size $4$ to a set $B$ of size $3$.',
            difficulty: 'Medium',
            hint: 'Use inclusion-exclusion on functions missing at least one element of $B$.',
            solution: '$3^4 - \\binom{3}{1}2^4 + \\binom{3}{2}1^4 = 81 - 48 + 3 = 36$.',
          },
          {
            id: 9,
            text: 'Let $R = \\{(1,2), (2,3), (3,4)\\}$ on $\\{1,2,3,4\\}$. Compute the transitive closure $R^+$ using Warshall\'s algorithm.',
            difficulty: 'Medium',
            hint: 'Follow directed paths of length $\\ge 1$.',
            solution: '$R^+ = \\{(1,2),(1,3),(1,4),(2,3),(2,4),(3,4)\\}$ (all pairs $(i,j)$ with $i < j$).',
          },
          {
            id: 10,
            text: 'Prove that the composition of two bijections $f: A \\to B$ and $g: B \\to C$ is a bijection.',
            difficulty: 'Medium',
            hint: 'Prove injectivity and surjectivity of $g \\circ f$ separately.',
            solution: 'Injective: $(g \\circ f)(x) = (g \\circ f)(y) \\implies g(f(x)) = g(f(y)) \\implies f(x) = f(y)$ (since $g$ is injective) $\\implies x = y$ (since $f$ is injective). Surjective: for any $c \\in C$, $\\exists b \\in B$ with $g(b)=c$ (surjectivity of $g$), and $\\exists a \\in A$ with $f(a)=b$ (surjectivity of $f$), so $(g \\circ f)(a) = c$.',
          },
          {
            id: 11,
            text: 'Find the number of equivalence relations on a set of 4 elements using Bell numbers / Stirling numbers of the second kind.',
            difficulty: 'Exam-Level',
            hint: 'Sum $S(4, k)$ for $k = 1, 2, 3, 4$.',
            solution: '$S(4,1) = 1$, $S(4,2) = 7$ (partitions of sizes $3+1$ give 4, $2+2$ give 3), $S(4,3) = 6$ (sizes $2+1+1$), $S(4,4) = 1$. Total $B_4 = 1 + 7 + 6 + 1 = 15$.',
          },
          {
            id: 12,
            text: 'Is the poset $(\\{1, 2, 3, 4, 6, 12\\}, \\mid)$ a lattice? Is it a Boolean algebra? Justify.',
            difficulty: 'Exam-Level',
            hint: 'Check if $\\text{lcm}(a,b)$ and $\\gcd(a,b)$ stay in the set, and check complements.',
            solution: 'Since $\\gcd(a,b)$ (meet) and $\\text{lcm}(a,b)$ (join) of any two divisors of 12 are also divisors of 12, it is a lattice. However, it is not a Boolean algebra because $|D_{12}| = 6 \\neq 2^k$ (and element $2$ has no complement $x$ with $\\gcd(2,x)=1$ and $\\text{lcm}(2,x)=12$).',
          },
          {
            id: 13,
            text: 'Let $R$ be a relation on $\\mathbb{Z} \\times \\mathbb{Z}^+$ defined by $(a,b) R (c,d) \\iff ad = bc$. Prove $R$ is an equivalence relation.',
            difficulty: 'Exam-Level',
            hint: 'Since $b, d \\neq 0$, $ad = bc$ represents equality of fractions $a/b = c/d$.',
            solution: 'Reflexive: $ab = ba \\implies (a,b)R(a,b)$. Symmetric: $ad = bc \\implies cb = da \\implies (c,d)R(a,b)$. Transitive: if $ad=bc$ and $cf=de$, multiply first by $f$: $adf = bcf = bde$. Since $d \\in \\mathbb{Z}^+$ ($d \\neq 0$), divide by $d$ to get $af = be$, so $(a,b)R(e,f)$.',
          },
          {
            id: 14,
            text: 'Prove Cantor\'s Theorem: For any set $A$, there is no surjective function $f: A \\to \\mathcal{P}(A)$.',
            difficulty: 'Exam-Level',
            hint: 'Use Cantor\'s diagonalization argument by defining $D = \\{x \\in A \\mid x \\notin f(x)\\}$.',
            solution: 'Suppose $f: A \\to \\mathcal{P}(A)$ is surjective. Define $D = \\{x \\in A \\mid x \\notin f(x)\\} \\subseteq A$, so $D \\in \\mathcal{P}(A)$. By surjectivity, $\\exists a \\in A$ such that $f(a) = D$. Ask if $a \\in D$: if $a \\in D$, by definition $a \\notin f(a) = D$, contradiction; if $a \\notin D$, then $a \\notin f(a)$, so by definition $a \\in D$, contradiction. Hence no such surjection exists.',
          },
          {
            id: 15,
            text: 'A relation $R$ on $A$ is both symmetric and antisymmetric. What can you conclude about $R$?',
            difficulty: 'Exam-Level',
            hint: 'Assume $(a,b) \\in R$ and apply symmetry, then antisymmetry.',
            solution: 'Suppose $(a, b) \\in R$. By symmetry, $(b, a) \\in R$. Now both $(a,b) \\in R$ and $(b,a) \\in R$, so by antisymmetry, $a = b$. Thus $R \\subseteq \\{(a,a) \\mid a \\in A\\}$ (every element in $R$ is a self-loop).',
          },
        ],
      },
      {
        id: 'cse-csl202-t3',
        title: 'Graph Theory Basics',
        order: 3,
        estimatedTime: 65,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Euler Graph in Graph Theory | Euler Path & Euler Circuit with examples',
            embedUrl: 'https://www.youtube.com/embed/FoiLXsV-bnI?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=FoiLXsV-bnI',
            duration: '6:45',
            instructor: 'Gate Smashers',
          },
          {
            platform: 'YouTube',
            title: 'Graph Theory: 64. Vertex Colouring',
            embedUrl: 'https://www.youtube.com/embed/4FE79y_JkCE?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=4FE79y_JkCE',
            duration: '7:53',
            instructor: 'Sarada Herke',
          },
        ],
        quickFormulas: `- Handshaking Lemma: $\\sum_{v \\in V} \\deg(v) = 2|E|$
- Complete Graph $K_n$: $|E| = \\frac{n(n-1)}{2}$; Complete Bipartite $K_{m,n}$: $|E| = mn$
- Euler's Planar Formula (connected): $V - E + F = 2$; Simple planar ($V \\ge 3$): $E \\le 3V - 6$
- Triangle-free planar ($V \\ge 3$): $E \\le 2V - 4$
- Eulerian Circuit $\\iff$ connected & every vertex has even degree
- Bipartite $\\iff$ no odd-length cycles ($\\chi(G) \\le 2$)`,
        lectureNotes: `## Graph Theory Fundamentals, Connectivity, and Planarity

A **graph** $G = (V, E)$ consists of a finite non-empty vertex set $V$ and an edge set $E$ connecting pairs of vertices. In a *simple* graph, there are no self-loops or parallel edges. The **degree** $\\deg(v)$ of a vertex is the number of edges incident to it.

### Handshaking Lemma and Special Graphs
Summing degrees counts every edge twice:
$$\\sum_{v \\in V} \\deg(v) = 2|E|$$
An immediate corollary is that every graph has an **even** number of odd-degree vertices. Important families include:
- **Complete graph $K_n$**: Every pair of vertices is adjacent; $|E| = \\binom{n}{2}$.
- **Bipartite graph**: $V = V_1 \\sqcup V_2$ with all edges between $V_1$ and $V_2$. A graph is bipartite if and only if it contains **no odd-length cycle**.

### Graph Isomorphism, Eulerian & Hamiltonian Graphs
Two graphs $G_1$ and $G_2$ are **isomorphic** ($G_1 \\cong G_2$) if there exists an adjacency-preserving bijection between their vertex sets. Necessary invariants include vertex count, edge count, degree sequence, and cycle structure.
- An **Eulerian circuit** traverses every *edge* exactly once and returns to the start. A connected graph has an Eulerian circuit iff every vertex has **even degree**; it has an open Eulerian trail iff exactly $0$ or $2$ vertices have odd degree.
- A **Hamiltonian cycle** visits every *vertex* exactly once. Dirac's theorem guarantees a Hamiltonian cycle if $n \\ge 3$ and $\\deg(v) \\ge n/2$ for all $v$.

### Planar Graphs and Graph Coloring
A graph is **planar** if it can be drawn in the plane without edge crossings. For any connected planar embedding with $V$ vertices, $E$ edges, and $F$ faces:
$$V - E + F = 2$$
For simple planar graphs with $V \\ge 3$, $E \\le 3V - 6$ (and $E \\le 2V - 4$ if triangle-free). By **Kuratowski's Theorem**, a graph is planar iff it contains no subgraph homeomorphic to $K_5$ or $K_{3,3}$. The **chromatic number** $\\chi(G)$ is the minimum colors needed to properly color $V$; for all planar graphs, $\\chi(G) \\le 4$.

\`\`\`python
# Bipartite check using BFS 2-coloring
from collections import deque

def is_bipartite(adj, n):
    color = [-1] * n
    for start in range(n):
        if color[start] == -1:
            q = deque([start])
            color[start] = 0
            while q:
                u = q.popleft()
                for v in adj[u]:
                    if color[v] == -1:
                        color[v] = 1 - color[u]
                        q.append(v)
                    elif color[v] == color[u]:
                        return False
    return True
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'A simple graph has 6 vertices with degrees 2, 2, 3, 3, 4, 4. How many edges does it have?',
            difficulty: 'Easy',
            hint: 'Use the Handshaking Lemma.',
            solution: '$\\sum \\deg(v) = 2+2+3+3+4+4 = 18 = 2|E| \\implies |E| = 9$.',
          },
          {
            id: 2,
            text: 'How many edges are in the complete graph $K_7$ and the complete bipartite graph $K_{4,5}$?',
            difficulty: 'Easy',
            hint: 'Use $\\binom{n}{2}$ for $K_n$ and $m \\cdot n$ for $K_{m,n}$.',
            solution: '$|E(K_7)| = \\frac{7 \\times 6}{2} = 21$. $|E(K_{4,5})| = 4 \\times 5 = 20$.',
          },
          {
            id: 3,
            text: 'What is the chromatic number $\\chi(G)$ of: (a) $K_5$, (b) an odd cycle $C_7$, (c) a tree with 10 vertices?',
            difficulty: 'Easy',
            hint: 'Trees are bipartite; odd cycles need 3 colors.',
            solution: '(a) $\\chi(K_5) = 5$. (b) $\\chi(C_7) = 3$. (c) $\\chi(T) = 2$ (since $n \\ge 2$).',
          },
          {
            id: 4,
            text: 'A connected planar graph has 8 vertices and 13 edges. How many faces does its planar embedding have?',
            difficulty: 'Easy',
            hint: 'Apply Euler\'s formula $V - E + F = 2$.',
            solution: '$8 - 13 + F = 2 \\implies F = 7$ faces (including the outer infinite face).',
          },
          {
            id: 5,
            text: 'Does $K_4$ have an Eulerian circuit? Does it have a Hamiltonian cycle?',
            difficulty: 'Easy',
            hint: 'Every vertex in $K_4$ has degree 3.',
            solution: 'No Eulerian circuit because all vertices have odd degree $3$. Yes, it has a Hamiltonian cycle (e.g., $1-2-3-4-1$).',
          },
          {
            id: 6,
            text: 'Can a simple graph on 7 vertices have degree sequence $(6, 5, 4, 3, 2, 1, 0)$? Explain.',
            difficulty: 'Medium',
            hint: 'Check what degree 6 implies about the vertex of degree 0.',
            solution: 'No. A vertex of degree $6$ in a simple graph on $7$ vertices must be adjacent to all other $6$ vertices, so no vertex can have degree $0$.',
          },
          {
            id: 7,
            text: 'Prove using Euler\'s formula that $K_5$ is non-planar.',
            difficulty: 'Medium',
            hint: 'Check the inequality $E \\le 3V - 6$.',
            solution: 'For $K_5$, $V = 5$ and $E = 10$. Any simple planar graph with $V \\ge 3$ satisfies $E \\le 3V - 6 = 3(5) - 6 = 9$. Since $10 > 9$, $K_5$ cannot be planar.',
          },
          {
            id: 8,
            text: 'Prove using Euler\'s formula that $K_{3,3}$ is non-planar.',
            difficulty: 'Medium',
            hint: '$K_{3,3}$ is bipartite, so it has no triangles ($C_3$).',
            solution: 'For $K_{3,3}$, $V = 6$ and $E = 9$. Since it is bipartite, the shortest cycle has length $\\ge 4$, so every face is bounded by $\\ge 4$ edges. Thus $4F \\le 2E \\implies F \\le E/2$. Substituting into $V - E + F = 2$ gives $E \\le 2V - 4 = 2(6) - 4 = 8$. Since $9 > 8$, $K_{3,3}$ is non-planar.',
          },
          {
            id: 9,
            text: 'For which values of $n$ does the complete graph $K_n$ have an Eulerian circuit? What about $K_{m,n}$?',
            difficulty: 'Medium',
            hint: 'Every vertex must have even degree.',
            solution: 'In $K_n$, every vertex has degree $n - 1$, which is even iff $n$ is odd ($n \\ge 3$, or trivially $n=1$). In $K_{m,n}$, degrees are $m$ and $n$, so it has an Eulerian circuit iff both $m$ and $n$ are even ($m, n \\ge 2$).',
          },
          {
            id: 10,
            text: 'Find the chromatic polynomial of the cycle $C_4$ and compute the number of proper 3-colorings of $C_4$.',
            difficulty: 'Medium',
            hint: 'Use deletion-contraction: $P(C_4, k) = P(P_4, k) - P(C_3, k)$ or casework on opposite vertices.',
            solution: 'Using $P(C_n, k) = (k-1)^n + (-1)^n(k-1)$: for $n=4$, $P(C_4, k) = (k-1)^4 + (k-1)$. For $k=3$: $2^4 + 2 = 18$ proper colorings.',
          },
          {
            id: 11,
            text: 'A simple graph $G$ with $n$ vertices has $k$ connected components. Prove that the maximum number of edges in $G$ is $\\frac{(n-k)(n-k+1)}{2}$.',
            difficulty: 'Exam-Level',
            hint: 'To maximize $\\sum \\binom{n_i}{2}$ subject to $\\sum n_i = n$ and $n_i \\ge 1$, put $k-1$ components of size 1 and one component of size $n-k+1$.',
            solution: 'Let component sizes be $n_1, \\dots, n_k \\ge 1$ with $\\sum n_i = n$. Max edges $= \\sum \\binom{n_i}{2}$. If two components have sizes $a \\ge b \\ge 2$, replacing $(a, b)$ by $(a+1, b-1)$ changes edge count by $\\binom{a+1}{2} + \\binom{b-1}{2} - \\binom{a}{2} - \\binom{b}{2} = a - (b - 1) > 0$. Repeating this shifts sizes to $(n-k+1, 1, 1, \\dots, 1)$, yielding $\\binom{n-k+1}{2} = \\frac{(n-k)(n-k+1)}{2}$.',
          },
          {
            id: 12,
            text: 'Prove that in any simple planar graph, there exists at least one vertex of degree $\\le 5$.',
            difficulty: 'Exam-Level',
            hint: 'Assume $\\deg(v) \\ge 6$ for all $v$ and compare $2E = \\sum \\deg(v)$ with $E \\le 3V - 6$.',
            solution: 'Suppose for contradiction $\\deg(v) \\ge 6$ for all $v \\in V$ (hence $V \\ge 7$). Then $2E = \\sum_{v \\in V} \\deg(v) \\ge 6V \\implies E \\ge 3V$. However, for any simple planar graph with $V \\ge 3$, $E \\le 3V - 6$ (applied per connected component). Thus $3V \\le E \\le 3V - 6$, a contradiction.',
          },
          {
            id: 13,
            text: 'Determine if the Petersen graph ($10$ vertices, $3$-regular, girth $5$) is planar and find its chromatic number.',
            difficulty: 'Exam-Level',
            hint: 'The Petersen graph contracts to $K_5$ (and has girth 5, check $E \\le \\frac{5}{3}(V-2)$).',
            solution: 'It has $V=10$, $E = 15$. With girth $5$, every face has length $\\ge 5$, so $5F \\le 2E \\implies F \\le \\frac{2}{5}E$. Euler\'s formula requires $E \\le \\frac{5}{3}(V - 2) = \\frac{5}{3}(8) = 13.33$, violated by $15 > 13.33$ (alternatively, contracting the 5 spoke edges yields $K_5$). So it is non-planar. It has an odd cycle ($C_5$), so $\\chi \\ge 3$, and a 3-coloring is easily constructed (outer 5-cycle alternates 1,2,3; inner star uses 1,2,3 properly), so $\\chi = 3$.',
          },
          {
            id: 14,
            text: 'Show that a graph $G$ is bipartite if and only if it contains no odd-length cycle.',
            difficulty: 'Exam-Level',
            hint: 'For sufficiency, BFS-color each connected component by distance parity from a root.',
            solution: '($\\Rightarrow$) In any bipartite graph $(V_1, V_2)$, walking along a cycle alternates between $V_1$ and $V_2$, so returning to the starting vertex requires an even number of steps. ($\\Leftarrow$) Assume $G$ has no odd cycle. In each component, pick a root $r$ and set $V_1 = \\{v : d(r,v) \\text{ is even}\\}$, $V_2 = \\{v : d(r,v) \\text{ is odd}\\}$. If an edge $(u,v)$ connected two vertices in the same set, the shortest paths from $r$ to $u$ and $v$ up to their lowest common ancestor plus edge $(u,v)$ would form an odd cycle, contradiction.',
          },
          {
            id: 15,
            text: 'Find the number of labeled graphs on $n$ vertices where every vertex has even degree.',
            difficulty: 'Exam-Level',
            hint: 'Fix edges on the first $n-1$ vertices arbitrarily, and use the $n$-th vertex to fix odd degrees.',
            solution: 'Choose any graph arbitrarily on the first $n - 1$ vertices $v_1, \\dots, v_{n-1}$: there are $2^{\\binom{n-1}{2}}$ choices. Then connect $v_n$ to $v_i$ iff $v_i$ currently has odd degree in the induced subgraph on $\\{v_1,\\dots,v_{n-1}\\}$. By the Handshaking Lemma, an even number of vertices in $v_1,\\dots,v_{n-1}$ have odd degree, so $v_n$ also gets even degree! This bijection yields $2^{\\binom{n-1}{2}}$.',
          },
        ],
      },
      {
        id: 'cse-csl202-t4',
        title: 'Trees & Spanning Trees',
        order: 4,
        estimatedTime: 60,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: '3.5 Prims and Kruskals Algorithms - Greedy Method',
            embedUrl: 'https://www.youtube.com/embed/4ZlRH0eK-qQ?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=4ZlRH0eK-qQ',
            duration: '20:12',
            instructor: 'Abdul Bari',
          },
          {
            platform: 'YouTube',
            title: '5.5 Binary Tree Traversals (Inorder, Preorder and Postorder) | Data structures and algorithms',
            embedUrl: 'https://www.youtube.com/embed/-b2lciNd2L4?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=-b2lciNd2L4',
            duration: '11:07',
            instructor: 'Jenny\'s Lectures CS IT',
          },
        ],
        quickFormulas: `- Tree on $n$ vertices: connected, acyclic, $|E| = n - 1$
- Forest with $k$ components on $n$ vertices: $|E| = n - k$
- Cayley's Formula: Number of labeled spanning trees of $K_n$ is $n^{n-2}$
- Full $m$-ary tree with $i$ internal vertices: $n = mi + 1$ vertices, $l = (m-1)i + 1$ leaves
- Kirchhoff's Matrix-Tree Theorem: Number of spanning trees = any cofactor of Laplacian $L = D - A$`,
        lectureNotes: `## Trees, Rooted Trees, and Spanning Trees

A **tree** $T$ is a connected, acyclic undirected graph. Equivalent characterizations for an $n$-vertex graph $T$ include:
1. $T$ is connected and has $n - 1$ edges.
2. $T$ is acyclic and has $n - 1$ edges.
3. Between any two vertices in $T$, there exists a **unique** simple path.
4. $T$ is minimally connected (removing any edge disconnects it) and maximally acyclic (adding any edge creates a unique fundamental cycle).

### Rooted and $m$-ary Trees
In a **rooted tree**, one vertex is designated as the root, inducing parent-child relationships. In a **full $m$-ary tree** where every internal vertex has exactly $m$ children:
$$n = mi + 1 \\qquad \\text{and} \\qquad l = (m - 1)i + 1$$
where $n$ is total vertices, $i$ is internal vertices, and $l$ is leaves. For binary trees ($m=2$) of height $h$, $l \\le 2^h$, giving the information-theoretic lower bound $h \\ge \\lceil \\log_2 l \\rceil$.

### Spanning Trees and Cayley's Formula
A **spanning tree** of a connected graph $G = (V, E)$ is a subgraph $T = (V, E')$ that is a tree. Removing the $n-1$ tree edges leaves $|E| - (n - 1)$ *chords*; adding any chord creates one fundamental cycle.
- **Cayley's Formula**: The number of labeled spanning trees of $K_n$ is $n^{n-2}$ (proved elegantly via **Prüfer sequences** of length $n-2$).
- **Kirchhoff's Matrix-Tree Theorem**: For any graph $G$, construct the Laplacian matrix $L = D - A$ (where $D$ is the degree diagonal matrix and $A$ is the adjacency matrix). Every cofactor of $L$ equals the exact number of spanning trees of $G$.

### Minimum Spanning Trees (MST)
Given a weighted connected graph, an MST minimizes $\\sum_{e \\in T} w(e)$. Both **Kruskal's** ($O(E \\log E)$) and **Prim's** ($O(E \\log V)$) algorithms rely on the **Cut Property**: the minimum-weight edge crossing any cut $(S, V \\setminus S)$ belongs to some MST.

\`\`\`python
# Prüfer code to labeled tree (Cayley's bijection verification)
def prufer_to_tree(code):
    n = len(code) + 2
    degree = [1] * (n + 1)
    for node in code:
        degree[node] += 1
    edges = []
    for node in code:
        for leaf in range(1, n + 1):
            if degree[leaf] == 1:
                edges.append((leaf, node))
                degree[leaf] -= 1
                degree[node] -= 1
                break
    u, v = [i for i in range(1, n + 1) if degree[i] == 1]
    edges.append((u, v))
    return edges
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'A forest has 25 vertices and 18 edges. How many connected components (trees) does it have?',
            difficulty: 'Easy',
            hint: 'Use $|E| = n - k$.',
            solution: '$k = n - |E| = 25 - 18 = 7$ connected components.',
          },
          {
            id: 2,
            text: 'How many labeled spanning trees does the complete graph $K_5$ have?',
            difficulty: 'Easy',
            hint: 'Apply Cayley\'s formula $n^{n-2}$.',
            solution: '$5^{5-2} = 5^3 = 125$ spanning trees.',
          },
          {
            id: 3,
            text: 'A full ternary ($3$-ary) tree has 12 internal vertices. How many leaves and how many total vertices does it have?',
            difficulty: 'Easy',
            hint: 'Use $n = mi + 1$ and $l = n - i$.',
            solution: '$n = 3(12) + 1 = 37$ total vertices. Leaves $l = 37 - 12 = 25$.',
          },
          {
            id: 4,
            text: 'What is the maximum number of leaves in a binary tree of height $h = 4$?',
            difficulty: 'Easy',
            hint: 'Each level doubles the maximum node count: $2^h$.',
            solution: '$2^4 = 16$ leaves.',
          },
          {
            id: 5,
            text: 'If a connected graph $G$ has 10 vertices and 16 edges, how many fundamental cycles does any spanning tree of $G$ define?',
            difficulty: 'Easy',
            hint: 'Number of chords = $|E| - (|V| - 1)$.',
            solution: '$16 - (10 - 1) = 7$ fundamental cycles.',
          },
          {
            id: 6,
            text: 'Construct the labeled tree corresponding to the Prüfer sequence $(4, 4, 1, 2)$ on vertices $\{1, 2, 3, 4, 5, 6\}$.',
            difficulty: 'Medium',
            hint: 'Degrees are $1 + \\text{frequency in sequence}$: $\\deg = (2, 2, 1, 3, 1, 1)$.',
            solution: 'Step 1: smallest leaf is 3, connect $(3,4)$, remaining code $(4,1,2)$. Step 2: smallest leaf is 5, connect $(5,4)$. Step 3: smallest leaf is 4, connect $(4,1)$. Step 4: smallest leaf is 1, connect $(1,2)$. Remaining leaves 2 and 6: connect $(2,6)$. Edges: $(3,4),(5,4),(4,1),(1,2),(2,6)$.',
          },
          {
            id: 7,
            text: 'Show that every tree with at least $2$ vertices has at least $2$ leaves (vertices of degree 1).',
            difficulty: 'Medium',
            hint: 'Consider the endpoints of a longest simple path in the tree.',
            solution: 'Let $P = v_0 v_1 \\dots v_k$ ($k \\ge 1$) be a longest simple path in $T$. If $v_0$ had another neighbor $u \\neq v_1$, either $u$ is not on $P$ (extending $P$, contradiction) or $u$ is on $P$ (forming a cycle, contradiction). Thus $\\deg(v_0) = 1$, and similarly $\\deg(v_k) = 1$.',
          },
          {
            id: 8,
            text: 'A tree has 4 vertices of degree 3, 2 vertices of degree 2, and the remaining vertices are leaves (degree 1). How many leaves does it have?',
            difficulty: 'Medium',
            hint: 'Let $l$ be the number of leaves, express $n$ and $|E|$ in terms of $l$, and use the Handshaking Lemma.',
            solution: 'Total vertices $n = 4 + 2 + l = 6 + l$, so $|E| = n - 1 = 5 + l$. Sum of degrees: $4(3) + 2(2) + l(1) = 2(5 + l) \\implies 16 + l = 10 + 2l \\implies l = 6$ leaves.',
          },
          {
            id: 9,
            text: 'Find the number of spanning trees of $K_4$ minus one edge ($K_4 - e$) using Kirchhoff\'s Matrix-Tree Theorem.',
            difficulty: 'Medium',
            hint: 'Form $L = D - A$ for vertices with degrees $3, 3, 2, 2$ and compute a $3 \\times 3$ cofactor.',
            solution: 'Let $v_1, v_2$ have degree 3 and $v_3, v_4$ have degree 2 (missing edge $(3,4)$). Deleting row 4 and column 4 from $L$ gives $L_{44} = \\begin{bmatrix} 3 & -1 & -1 \\\\ -1 & 3 & -1 \\\\ -1 & -1 & 2 \\end{bmatrix}$. Determinant $= 3(6-1) + 1(-2-1) - 1(1+3) = 15 - 3 - 4 = 8$ spanning trees.',
          },
          {
            id: 10,
            text: 'What is the maximum height and minimum height of a binary tree with $n = 31$ nodes?',
            difficulty: 'Medium',
            hint: 'Max height is a skewed path; min height is a complete binary tree.',
            solution: 'Max height (path): $n - 1 = 30$. Min height (complete tree): $\\lfloor \\log_2(31) \\rfloor = 4$.',
          },
          {
            id: 11,
            text: 'Prove that if all edge weights in a connected graph $G$ are distinct, then $G$ has a unique Minimum Spanning Tree.',
            difficulty: 'Exam-Level',
            hint: 'Assume two distinct MSTs $T_1, T_2$ and consider the minimum-weight edge in their symmetric difference.',
            solution: 'Suppose $T_1 \\neq T_2$ are two MSTs. Let $e = (u,v)$ be the minimum-weight edge in $(T_1 \\setminus T_2) \\cup (T_2 \\setminus T_1)$; WLOG $e \\in T_1 \\setminus T_2$. Adding $e$ to $T_2$ creates a unique cycle $C$. Not all edges of $C$ are in $T_1$ (since $T_1$ is acyclic), so there is an edge $e\' \\in C \\setminus T_1$. By choice of $e$ and distinct weights, $w(e) < w(e\')$. Replacing $e\'$ with $e$ in $T_2$ gives a spanning tree $T_2\'$ with $w(T_2\') < w(T_2)$, contradicting optimality of $T_2$.',
          },
          {
            id: 12,
            text: 'Find the number of labeled trees on $6$ vertices in which vertex $1$ has degree $3$ and vertex $2$ has degree $2$.',
            difficulty: 'Exam-Level',
            hint: 'Use Prüfer sequences of length $n - 2 = 4$, where vertex $v$ appears $\\deg(v) - 1$ times.',
            solution: 'A Prüfer sequence of length 4 must contain `1` exactly $3-1=2$ times, `2` exactly $2-1=1$ time, and one remaining position from $\\{3,4,5,6\\}$ (4 choices). Number of arrangements: choose which of the 4 remaining vertices appears ($4$ ways), then arrange the multiset of length 4 with counts $2, 1, 1$: $4 \\times \\frac{4!}{2!1!1!} = 4 \\times 12 = 48$ trees.',
          },
          {
            id: 13,
            text: 'Using Huffman coding for symbol frequencies $\{A: 5, B: 9, C: 12, D: 13, E: 16, F: 45\}$, compute the optimal prefix tree and average bits per symbol.',
            difficulty: 'Exam-Level',
            hint: 'Repeatedly merge the two smallest frequencies.',
            solution: 'Merge $(5,9)\\to 14$; merge $(12,13)\\to 25$; merge $(14,16)\\to 30$; merge $(25,30)\\to 55$; merge $(45,55)\\to 100$. Lengths: $F:1, C:3, D:3, E:3, A:4, B:4$. Total weighted length $= 45(1) + (12+13+16)(3) + (5+9)(4) = 45 + 123 + 56 = 224$. Average bits $= 224 / 100 = 2.24$.',
          },
          {
            id: 14,
            text: 'Prove that any tree $T$ is a bipartite graph, and determine the maximum size of an independent set in a path $P_n$.',
            difficulty: 'Exam-Level',
            hint: 'A tree has no cycles, hence no odd cycles.',
            solution: 'Since a tree is acyclic, it contains no odd-length cycles; by the bipartite characterization theorem, every tree is bipartite (alternatively, 2-color by BFS level parity from any root). In $P_n$, taking every alternate vertex starting from vertex 1 gives an independent set of size $\\lceil n/2 \\rceil$, which is maximum because $\\lfloor n/2 \\rfloor$ disjoint edges cover at most one vertex each plus at most 1 leftover.',
          },
          {
            id: 15,
            text: 'In a connected weighted graph, show that the cycle property holds: the strictly heaviest edge on any cycle $C$ cannot belong to any MST.',
            difficulty: 'Exam-Level',
            hint: 'If that heaviest edge $e$ were in an MST $T$, removing $e$ splits $T$ into two components bridged by another edge of $C$.',
            solution: 'Suppose $e$ is the strictly heaviest edge in cycle $C$ and $e \\in T$ for an MST $T$. Removing $e$ partitions $T$ into two trees $T_1, T_2$. Since $C \\setminus \\{e\\}$ connects the endpoints of $e$, some edge $e\' \\in C \\setminus \\{e\\}$ crosses between $T_1$ and $T_2$. Replacing $e$ with $e\'$ gives a spanning tree $T\'$ with weight $w(T\') = w(T) - w(e) + w(e\') < w(T)$, contradicting that $T$ is an MST.',
          },
        ],
      },
      {
        id: 'cse-csl202-t5',
        title: 'Combinatorics',
        order: 5,
        estimatedTime: 65,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'MIT OCW',
            title: '3.5.1 The Pigeonhole Principle: Video',
            embedUrl: 'https://www.youtube.com/embed/4Dz4vNUxnZM?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=4Dz4vNUxnZM',
            duration: '4:14',
            instructor: 'MIT OpenCourseWare',
          },
          {
            platform: 'YouTube',
            title: 'Writing Recurrence Relations',
            embedUrl: 'https://www.youtube.com/embed/63422umKubg?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=63422umKubg',
            duration: '15:33',
            instructor: 'Neso Academy',
          },
        ],
        quickFormulas: `- Permutations: $P(n, r) = \\frac{n!}{(n-r)!}$; Combinations: $\\binom{n}{r} = \\frac{n!}{r!(n-r)!}$
- Stars & Bars (non-negative solutions to $x_1+\\dots+x_k=n$): $\\binom{n+k-1}{k-1}$
- Derangements: $D_n = n! \\sum_{i=0}^{n} \\frac{(-1)^i}{i!} \\approx \\frac{n!}{e}$
- Generalized Pigeonhole: $\\lceil N / k \\rceil$ items in at least one of $k$ boxes
- Linear Homogeneous Recurrence: $a_n = c_1 a_{n-1} + c_2 a_{n-2} \\implies r^2 - c_1 r - c_2 = 0$
- Catalan Number: $C_n = \\frac{1}{n+1}\\binom{2n}{n}$`,
        lectureNotes: `## Combinatorics, Generating Functions, and Recurrence Relations

Combinatorics studies systematic counting of discrete structures—essential for algorithm analysis, probability, and cryptography.

### Permutations, Combinations, and Distribution Models
- **Sum and Product Rules**: Disjoint choices add; sequential independent choices multiply.
- **Combinations with Repetition (Stars and Bars)**: The number of ways to distribute $n$ identical objects into $k$ distinct bins (or non-negative integer solutions to $x_1 + \\dots + x_k = n$) is $\\binom{n + k - 1}{k - 1}$. If each bin requires at least $1$ object ($x_i \\ge 1$), the count becomes $\\binom{n - 1}{k - 1}$.
- **Derangements ($D_n$)**: Permutations of $n$ items with *no fixed points* ($\pi(i) \\neq i$). By Inclusion-Exclusion:
$$D_n = n! \\left(1 - \\frac{1}{1!} + \\frac{1}{2!} - \\dots + \\frac{(-1)^n}{n!}\\right)$$

### Pigeonhole Principle and Catalan Numbers
If $N$ objects are placed into $k$ boxes, at least one box contains $\\ge \\lceil N / k \\rceil$ objects. **Catalan numbers** count balanced parentheses strings of length $2n$, full binary trees with $n+1$ leaves, and valid stack-sortable permutations:
$$C_n = \\frac{1}{n+1}\\binom{2n}{n}, \\qquad C_0=1, C_1=1, C_2=2, C_3=5, C_4=14$$

### Recurrence Relations and Generating Functions
A linear homogeneous recurrence $a_n + c_1 a_{n-1} + \\dots + c_k a_{n-k} = 0$ is solved via its **characteristic equation** $r^k + c_1 r^{k-1} + \\dots + c_k = 0$. Distinct roots $r_i$ contribute $A_i r_i^n$; a root $r$ of multiplicity $m$ contributes $(A_0 + A_1 n + \\dots + A_{m-1}n^{m-1})r^n$.

The **ordinary generating function (OGF)** of sequence $(a_n)$ is $G(x) = \\sum_{n=0}^{\\infty} a_n x^n$. Multiplication of OGFs corresponds to sequence convolution, allowing closed-form solutions to recurrences and constrained integer partition problems.

\`\`\`python
# Exact computation of Derangements D_n and Catalan numbers C_n
def derangement(n):
    if n == 0: return 1
    if n == 1: return 0
    d0, d1 = 1, 0
    for i in range(2, n + 1):
        d0, d1 = d1, (i - 1) * (d0 + d1)
    return d1

def catalan(n):
    c = [0] * (n + 1)
    c[0] = 1
    for i in range(1, n + 1):
        c[i] = sum(c[j] * c[i - 1 - j] for j in range(i))
    return c[n]
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'How many distinct 5-letter permutations can be formed from the letters of the word `LEVEL`?',
            difficulty: 'Easy',
            hint: 'Account for repeated letters: two Ls and two Es.',
            solution: '$\\frac{5!}{2!\\,2!\\,1!} = \\frac{120}{4} = 30$.',
          },
          {
            id: 2,
            text: 'Find the number of non-negative integer solutions to $x_1 + x_2 + x_3 + x_4 = 10$.',
            difficulty: 'Easy',
            hint: 'Use Stars and Bars: $\\binom{n+k-1}{k-1}$.',
            solution: '$\\binom{10 + 4 - 1}{4 - 1} = \\binom{13}{3} = \\frac{13 \\times 12 \\times 11}{6} = 286$.',
          },
          {
            id: 3,
            text: 'What is the minimum number of students needed in a room to guarantee that at least 4 of them were born in the same month?',
            difficulty: 'Easy',
            hint: 'Apply the generalized Pigeonhole Principle with $k = 12$ months.',
            solution: 'To avoid 4 in one month, at most $3 \\times 12 = 36$ students can exist. Thus $36 + 1 = 37$ students guarantee at least 4 in one month.',
          },
          {
            id: 4,
            text: 'Compute the number of derangements $D_4$ of 4 elements.',
            difficulty: 'Easy',
            hint: 'Use $D_n = (n-1)(D_{n-1} + D_{n-2})$ with $D_0 = 1, D_1 = 0$.',
            solution: '$D_2 = 1$, $D_3 = 2(1+0) = 2$, $D_4 = 3(2+1) = 9$.',
          },
          {
            id: 5,
            text: 'How many balanced parenthesizations exist for 4 pairs of parentheses?',
            difficulty: 'Easy',
            hint: 'Compute the 4th Catalan number $C_4$.',
            solution: '$C_4 = \\frac{1}{5}\\binom{8}{4} = \\frac{70}{5} = 14$.',
          },
          {
            id: 6,
            text: 'Find the number of positive integer solutions to $x_1 + x_2 + x_3 = 12$ such that $x_1 \\ge 2, x_2 \\ge 1, x_3 \\ge 3$.',
            difficulty: 'Medium',
            hint: 'Substitute $y_1 = x_1 - 2$, $y_2 = x_2 - 1$, $y_3 = x_3 - 3$.',
            solution: '$y_1 + y_2 + y_3 = 12 - 2 - 1 - 3 = 6$ with $y_i \\ge 0$. Count $= \\binom{6+3-1}{3-1} = \\binom{8}{2} = 28$.',
          },
          {
            id: 7,
            text: 'Solve the recurrence relation $a_n = 5a_{n-1} - 6a_{n-2}$ for $n \\ge 2$, with $a_0 = 2$ and $a_1 = 5$.',
            difficulty: 'Medium',
            hint: 'Factor the characteristic polynomial $r^2 - 5r + 6 = 0$.',
            solution: 'Roots are $r = 2, 3$, so $a_n = A \\cdot 2^n + B \\cdot 3^n$. Using initial values: $A + B = 2$ and $2A + 3B = 5 \\implies B = 1, A = 1$. Thus $a_n = 2^n + 3^n$.',
          },
          {
            id: 8,
            text: 'Find the coefficient of $x^8$ in the expansion of $(1 + x^2 + x^4)(1 - x)^{-3}$.',
            difficulty: 'Medium',
            hint: 'Use $[x^k](1-x)^{-3} = \\binom{k+2}{2}$.',
            solution: 'Coefficient of $x^8$ equals $[x^8](1-x)^{-3} + [x^6](1-x)^{-3} + [x^4](1-x)^{-3} = \\binom{10}{2} + \\binom{8}{2} + \\binom{6}{2} = 45 + 28 + 15 = 88$.',
          },
          {
            id: 9,
            text: 'How many bit strings of length $8$ either start with `1` or end with `00`?',
            difficulty: 'Medium',
            hint: 'Apply Inclusion-Exclusion on the two conditions.',
            solution: 'Start with `1`: $2^7 = 128$. End with `00`: $2^6 = 64$. Both (start with `1` and end with `00`): $2^5 = 32$. Total $= 128 + 64 - 32 = 160$.',
          },
          {
            id: 10,
            text: 'Prove that among any $n + 1$ integers chosen from $\{1, 2, \\dots, 2n\}$, there is at least one pair where one divides the other.',
            difficulty: 'Medium',
            hint: 'Write each integer as $2^k \\cdot m$ where $m$ is odd.',
            solution: 'Every integer in $\\{1,\\dots,2n\\}$ can be uniquely written as $2^k m$ where $m \\in \\{1, 3, \\dots, 2n-1\\}$ is an odd integer. There are only $n$ odd integers in $\\{1,\\dots,2n\\}$. Choosing $n+1$ numbers forces two of them to share the same odd part $m$: $2^{k_1}m$ and $2^{k_2}m$. The smaller power of $2$ divides the larger.',
          },
          {
            id: 11,
            text: 'Solve the non-homogeneous recurrence $a_n = 2a_{n-1} + 3 \\cdot 2^n$ for $n \\ge 1$, with $a_0 = 1$.',
            difficulty: 'Exam-Level',
            hint: 'Since $2$ is a root of the homogeneous characteristic polynomial $r - 2 = 0$, try particular solution $a_n^{(p)} = C n 2^n$.',
            solution: 'Homogeneous: $a_n^{(h)} = A \\cdot 2^n$. Try $a_n^{(p)} = C n 2^n$: substituting gives $C n 2^n = 2 C (n-1) 2^{n-1} + 3 \\cdot 2^n \\implies C n = C(n-1) + 3 \\implies C = 3$. General solution: $a_n = (A + 3n)2^n$. From $a_0 = 1$, $A = 1$, so $a_n = (1 + 3n)2^n$.',
          },
          {
            id: 12,
            text: 'Use generating functions to find the number of ways to make change for 10 units using unlimited coins of denominations 1, 2, and 5.',
            difficulty: 'Exam-Level',
            hint: 'Find $[x^{10}] \\frac{1}{(1-x)(1-x^2)(1-x^5)}$.',
            solution: 'Coins of value 5 can be chosen $0, 1,$ or $2$ times. For remaining sum $s \\in \\{10, 5, 0\\}$ using 1s and 2s, the number of ways is $\\lfloor s/2 \\rfloor + 1$. Thus for $5$-coin count $0$: $\\lfloor 10/2 \\rfloor + 1 = 6$; for $1$: $\\lfloor 5/2 \\rfloor + 1 = 3$; for $2$: $\\lfloor 0/2 \\rfloor + 1 = 1$. Total $= 6 + 3 + 1 = 10$ ways.',
          },
          {
            id: 13,
            text: 'How many integer solutions to $x_1 + x_2 + x_3 = 15$ satisfy $0 \\le x_i \\le 6$ for each $i = 1, 2, 3$?',
            difficulty: 'Exam-Level',
            hint: 'Use Inclusion-Exclusion subtracting cases where $x_i \\ge 7$.',
            solution: 'Total unconstrained: $\\binom{17}{2} = 136$. One variable $\\ge 7$: $3 \\binom{15-7+2}{2} = 3 \\binom{10}{2} = 135$. Two variables $\\ge 7$: $3 \\binom{15-14+2}{2} = 3 \\binom{3}{2} = 9$. Three variables $\\ge 7$ is impossible ($21 > 15$). Count $= 136 - 135 + 9 = 10$.',
          },
          {
            id: 14,
            text: 'Find the closed-form generating function for the Fibonacci sequence $F_0 = 0, F_1 = 1, F_n = F_{n-1} + F_{n-2}$ ($n \\ge 2$).',
            difficulty: 'Exam-Level',
            hint: 'Multiply the recurrence by $x^n$ and sum for $n \\ge 2$.',
            solution: 'Let $G(x) = \\sum_{n=0}^{\\infty} F_n x^n$. Then $G(x) - F_0 - F_1 x = x(G(x) - F_0) + x^2 G(x)$, giving $G(x) - x = x G(x) + x^2 G(x) \\implies G(x)(1 - x - x^2) = x \\implies G(x) = \\frac{x}{1 - x - x^2}$.',
          },
          {
            id: 15,
            text: 'Prove the identity $\\sum_{k=0}^{n} \\binom{n}{k}^2 = \\binom{2n}{n}$ combinatorially and via generating functions.',
            difficulty: 'Exam-Level',
            hint: 'Consider choosing $n$ people from $n$ men and $n$ women, or $[x^n](1+x)^n(1+x)^n$.',
            solution: 'Combinatorial: Choosing a committee of $n$ from $n$ men and $n$ women takes $\\binom{2n}{n}$ ways. Conditioning on $k$ men and $n-k$ women gives $\\sum_{k=0}^n \\binom{n}{k}\\binom{n}{n-k} = \\sum_{k=0}^n \\binom{n}{k}^2$. Generating function: $[x^n](1+x)^{2n} = \\binom{2n}{n}$, while multiplying $(1+x)^n(1+x)^n$ gives $\\sum_{k=0}^n \\binom{n}{k}\\binom{n}{n-k} = \\sum_{k=0}^n \\binom{n}{k}^2$.',
          },
        ],
      },
    ],
  },
  {
    id: 'cse-csl213',
    code: 'CSL213',
    name: 'Data Structures & Program Design I',
    type: 'DC',
    ltp: [3, 1, 2],
    credits: 5,
    departmentId: 'cse',
    semesterNumber: 3,
    topics: [
      {
        id: 'cse-csl213-t1',
        title: 'Arrays & Linked Lists',
        order: 1,
        estimatedTime: 65,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: '2.3 Arrays vs Linked List | Data structures',
            embedUrl: 'https://www.youtube.com/embed/qauEA64G1Ds?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=qauEA64G1Ds',
            duration: '21:20',
            instructor: 'Jenny\'s Lectures CS IT',
          },
          {
            platform: 'YouTube',
            title: 'Single Linked List (Inserting a Node at the Beginning)',
            embedUrl: 'https://www.youtube.com/embed/jgqg6Qw68_Q?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=jgqg6Qw68_Q',
            duration: '5:37',
            instructor: 'Neso Academy',
          },
        ],
        quickFormulas: `- Row-major 2D array $A[M][N]$ address: $\\text{Base} + ((i \\cdot N) + j) \\cdot w$
- Column-major 2D array $A[M][N]$ address: $\\text{Base} + ((j \\cdot M) + i) \\cdot w$
- Array random access: $O(1)$; Insert/Delete at index $i$: $O(n)$
- Singly Linked List insert/delete at head: $O(1)$; search by key: $O(n)$
- Dynamic array amortized append cost: $O(1)$ (doubling strategy)`,
        lectureNotes: `## Contiguous Arrays and Linked Lists

Arrays and linked lists are the two fundamental linear data structures that trade off **random access** against **dynamic structural modification**.

### Contiguous Arrays & Address Calculation
An **array** stores homogeneous elements in contiguous memory locations, enabling $O(1)$ random access via pointer arithmetic. For a $0$-indexed 2D array $A[M][N]$ with element size $w$ bytes starting at base address $B$:
- **Row-major order** (C/C++/Python): $\\text{Addr}(A[i][j]) = B + (i \\cdot N + j) \\cdot w$
- **Column-major order** (Fortran/MATLAB): $\\text{Addr}(A[i][j]) = B + (j \\cdot M + i) \\cdot w$

Because memory is contiguous, inserting or deleting an element at index $i$ requires shifting $n - i$ elements, taking $\\Theta(n)$ worst-case time. **Dynamic arrays** (like C++ \`std::vector\`) double capacity upon overflow, achieving $O(1)$ *amortized* insertion by the potential method ($\\Phi = 2n - \\text{cap}$).

### Singly, Doubly, and Circular Linked Lists
A **linked list** stores elements in dynamically allocated nodes connected via pointers.
- **Singly Linked List (SLL)**: Each node holds \`data\` and \`next\`. Insertion or deletion at the head takes $O(1)$, whereas accessing the $k$-th node takes $O(k)$.
- **Doubly Linked List (DLL)**: Each node holds \`prev\`, \`data\`, and \`next\`, allowing $O(1)$ deletion of a *given node pointer* and bidirectional traversal, at the cost of extra pointer memory.
- **Circular Linked List (CLL)**: The tail's \`next\` points back to the head, ideal for round-robin scheduling and ring buffers.

### Classic Pointer Techniques
Floyd's **tortoise and hare** two-pointer technique detects cycles in $O(n)$ time and $O(1)$ space: if \`slow\` moves 1 step and \`fast\` moves 2 steps, they meet inside any cycle. Resetting one pointer to \`head\` and advancing both by 1 step locates the cycle entry in $O(n)$.

\`\`\`cpp
struct Node {
    int data;
    Node* next;
    Node(int val) : data(val), next(nullptr) {}
};

Node* reverseList(Node* head) {
    Node *prev = nullptr, *curr = head;
    while (curr != nullptr) {
        Node* nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }
    return prev;
}
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Given a 0-indexed integer array `int A[10][20]` stored in row-major order starting at address $1000$ with `sizeof(int) = 4`, find the address of `A[4][7]`.',
            difficulty: 'Easy',
            hint: 'Use $\\text{Base} + (i \\cdot N + j) \\cdot w$.',
            solution: '$1000 + (4 \\times 20 + 7) \\times 4 = 1000 + 87 \\times 4 = 1348$.',
          },
          {
            id: 2,
            text: 'What is the time complexity to insert a node at the beginning of a singly linked list vs. at the beginning of an unsorted array of size $n$?',
            difficulty: 'Easy',
            hint: 'Arrays must shift elements; linked lists update only the head pointer.',
            solution: 'Singly linked list: $O(1)$. Array: $O(n)$ (all $n$ elements must shift right by 1).',
          },
          {
            id: 3,
            text: 'How many pointer updates are required to insert a new node between two existing nodes in a doubly linked list?',
            difficulty: 'Easy',
            hint: 'Update `new->prev`, `new->next`, `prevNode->next`, and `nextNode->prev`.',
            solution: '$4$ pointer updates.',
          },
          {
            id: 4,
            text: 'Why is binary search inefficient on a sorted singly linked list even though its elements are ordered?',
            difficulty: 'Easy',
            hint: 'How fast can you jump to the middle node?',
            solution: 'Finding the middle element requires $O(n)$ traversal due to lack of $O(1)$ random access, making binary search $T(n) = T(n/2) + \\Theta(n) = \\Theta(n)$ instead of $O(\\log n)$.',
          },
          {
            id: 5,
            text: 'Given only a pointer to a non-tail node `p` in a singly linked list (no `head` pointer), how can you delete `p` in $O(1)$ time?',
            difficulty: 'Easy',
            hint: 'Copy the data from `p->next` into `p`, then bypass `p->next`.',
            solution: 'Copy `p->next->data` into `p->data`, store `temp = p->next`, set `p->next = temp->next`, and free `temp`. (Fails if `p` is the last node.)',
          },
          {
            id: 6,
            text: 'Repeat address calculation for `A[4][7]` in `int A[10][20]` (base $1000$, $w=4$) if stored in column-major order.',
            difficulty: 'Medium',
            hint: 'In column-major, column index $j$ is the outer stride of length $M = 10$.',
            solution: '$1000 + (7 \\times 10 + 4) \\times 4 = 1000 + 74 \\times 4 = 1296$.',
          },
          {
            id: 7,
            text: 'Write an $O(n)$-time, $O(1)$-space algorithm to find the middle element of a singly linked list in a single pass.',
            difficulty: 'Medium',
            hint: 'Advance `slow` by 1 and `fast` by 2.',
            solution: 'Initialize `slow = fast = head`. While `fast != nullptr && fast->next != nullptr`, do `slow = slow->next; fast = fast->next->next;`. When the loop ends, `slow` points to the middle node.',
          },
          {
            id: 8,
            text: 'Explain why appending $n$ elements to a dynamic array starting at capacity $1$ (doubling when full) takes $O(n)$ total time.',
            difficulty: 'Medium',
            hint: 'Sum the geometric series of copy costs at capacities $1, 2, 4, \\dots, 2^k$.',
            solution: 'Total insertions take $n$ units. Resizing copies happen at sizes $1, 2, 4, \\dots, 2^{\\lfloor \\log_2 n \\rfloor}$, summing to $< 2n$. Total work $< 3n = O(n)$, so amortized cost per append is $O(1)$.',
          },
          {
            id: 9,
            text: 'How do you merge two sorted singly linked lists of lengths $m$ and $n$ in-place in $O(m+n)$ time and $O(1)$ extra space?',
            difficulty: 'Medium',
            hint: 'Use a dummy head node and a `tail` pointer comparing nodes from both lists.',
            solution: 'Create a stack-allocated dummy node `dummy` with `tail = &dummy`. Repeatedly compare `l1->data` and `l2->data`, attach the smaller node to `tail->next`, and advance both `tail` and that list pointer. Finally attach whichever list remains non-null and return `dummy.next`.',
          },
          {
            id: 10,
            text: 'Compare sparse matrix representations using a 2D array vs. a Triplet (Coordinate / COO) array vs. Linked List representation.',
            difficulty: 'Medium',
            hint: 'Consider space usage when $k \\ll M \\times N$ non-zero elements exist.',
            solution: 'A 2D array uses $\\Theta(MN)$ space regardless of sparsity. COO stores $(row, col, val)$ in $\\Theta(k)$ space, optimal when $k < MN/3$. Linked representations (or CSR) also use $\\Theta(k + M)$ space and allow dynamic row insertions without shifting.',
          },
          {
            id: 11,
            text: 'Prove why Floyd\'s cycle-finding algorithm correctly locates the exact start node of a cycle when resetting `slow = head` and moving both pointers at speed 1.',
            difficulty: 'Exam-Level',
            hint: 'Let $L$ be distance from head to cycle start, $C$ be cycle length, and $d$ be meeting offset from cycle start.',
            solution: 'When `slow` and `fast` meet at offset $d$ inside the cycle, `slow` traveled $L + d$ and `fast` traveled $L + d + kC$ for some integer $k \\ge 1$. Since `fast` moves twice as fast: $2(L + d) = L + d + kC \\implies L + d = kC \\implies L = kC - d$. Thus moving one pointer from `head` by $L$ steps reaches the cycle start, while the other pointer from offset $d$ advances $kC - d$ steps to arrive at offset $d + (kC - d) = kC \\equiv 0 \\pmod C$, i.e., the exact cycle start.',
          },
          {
            id: 12,
            text: 'Design an XOR Linked List and analyze its memory savings and traversal mechanism.',
            difficulty: 'Exam-Level',
            hint: 'Store `npx = prev_addr ^ next_addr` in a single pointer-sized field.',
            solution: 'Each node stores a single integer `npx = (uintptr_t)prev ^ (uintptr_t)next`, saving one pointer per node compared to a standard DLL. Given `(prev, curr)`, the next node is `(Node*)((uintptr_t)prev ^ curr->npx)`. Similarly, backward traversal uses `(curr, next)` to recover `prev = next ^ curr->npx`. Head has `prev = 0` and tail has `next = 0`.',
          },
          {
            id: 13,
            text: 'Given two singly linked lists that merge into a common Y-shaped tail, find the intersection node in $O(m+n)$ time and $O(1)$ space without modifying either list.',
            difficulty: 'Exam-Level',
            hint: 'Use the two-pointer switching trick so both pointers traverse exactly $m + n$ nodes.',
            solution: 'Initialize `p = headA`, `q = headB`. On each step, advance `p = (p == nullptr) ? headB : p->next` and `q = (q == nullptr) ? headA : q->next`. If the lists have non-shared prefixes $a, b$ and shared suffix $c$, after $a + b + c$ steps both pointers arrive simultaneously at the intersection node (or `nullptr` if disjoint).',
          },
          {
            id: 14,
            text: 'Reverse a singly linked list in groups of size $k$ in $O(n)$ time and $O(1)$ auxiliary space.',
            difficulty: 'Exam-Level',
            hint: 'Track `prevGroupTail` and iteratively reverse $k$ nodes per block.',
            solution: 'Count nodes or check if $k$ nodes remain. For each full block of $k$ nodes, reverse the $k$ links iteratively using `(prev, curr, nxt)`, connect `prevGroupTail->next` to the new block head (`prev`), and connect the block\'s original head (now its tail) to the next block\'s first node. Advance `prevGroupTail` to that tail. Runs in $O(n)$ time and $O(1)$ space.',
          },
          {
            id: 15,
            text: 'A polynomial $P(x) = \\sum_{i=0}^{d} a_i x^{e_i}$ is represented as a sorted linked list of `(coeff, exp)` nodes. Write the time complexity and algorithm to multiply two sparse polynomials with $m$ and $n$ terms.',
            difficulty: 'Exam-Level',
            hint: 'Generating all products takes $O(mn)$ terms; combining like exponents can be done via sorting or a merge.',
            solution: 'Multiply every term of $P_1$ with every term of $P_2$ to produce $mn$ terms. Alternatively, for each of the $m$ terms in $P_1$, multiplying by $P_2$ produces a sorted list of length $n$. Merging $m$ sorted lists of length $n$ using a min-heap (or divide-and-conquer merge) takes $O(mn \\log m)$ time, whereas naive insertion into a single linked list takes $O(m^2 n)$ if unsorted or $O(mn \\cdot (m+n))$ if merging linearly.',
          },
        ],
      },
      {
        id: 'cse-csl213-t2',
        title: 'Stacks & Queues',
        order: 2,
        estimatedTime: 60,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: '3.1 Stack in Data Structure | Introduction to Stack | Data Structures Tutorials',
            embedUrl: 'https://www.youtube.com/embed/bxRVz8zklWM?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=bxRVz8zklWM',
            duration: '17:40',
            instructor: 'Jenny\'s Lectures CS IT',
          },
          {
            platform: 'YouTube',
            title: 'Lec-46: Introduction to Queue Data structure with real life example | Data Structure #queue',
            embedUrl: 'https://www.youtube.com/embed/YMzZTTO2MpE?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=YMzZTTO2MpE',
            duration: '9:05',
            instructor: 'Gate Smashers',
          },
        ],
        quickFormulas: `- Stack (LIFO): \`push\`, \`pop\`, \`peek\` in $O(1)$
- Queue (FIFO): \`enqueue\`, \`dequeue\` in $O(1)$
- Circular array queue of capacity $N$: \`rear = (rear + 1) % N\`, \`front = (front + 1) % N\`
- Queue full condition (1-slot-empty method): \`(rear + 1) % N == front\`
- Infix to Postfix: Shunting-yard algorithm in $O(n)$ time and space
- Catalan count of distinct stack permutations of $1..n$: $\\frac{1}{n+1}\\binom{2n}{n}$`,
        lectureNotes: `## Stacks, Queues, and Circular Buffers

Stacks and queues are restricted-access linear abstract data types (ADTs) that enforce deterministic ordering disciplines.

### The Stack ADT (LIFO)
A **stack** follows Last-In, First-Out (LIFO) ordering with core operations \`push(x)\`, \`pop()\`, \`top()\`, and \`isEmpty()\`, all executing in $O(1)$ time. Hardware call stacks use this exact model to track function activation records (return addresses, local variables, saved registers).

Key algorithmic applications of stacks include:
1. **Expression Conversion & Evaluation**: Dijkstra's *Shunting-Yard* algorithm converts infix expressions like $(A + B) * C$ to postfix \`A B + C *\` in $O(n)$ time using operator precedence and associativity rules. Postfix expressions evaluate in a single left-to-right scan without parentheses.
2. **Balanced Delimiters & Monotonic Stacks**: Finding the *Next Greater Element* or *Largest Rectangle in a Histogram* in $O(n)$ amortized time by maintaining strictly increasing or decreasing elements on the stack.
3. **Depth-First Search (DFS)** and backtracking.

### The Queue ADT (FIFO) and Variants
A **queue** follows First-In, First-Out (FIFO) ordering with \`enqueue(x)\` at \`rear\` and \`dequeue()\` at \`front\`. A naive linear array wastes dequeued slots as \`front\` advances; a **circular queue** wraps indices modulo capacity $N$:
$$\\text{next}(i) = (i + 1) \\bmod N$$
To distinguish full from empty in an $N$-slot buffer, either maintain an explicit \`size\` counter or sacrifice one slot so full is \`(rear + 1) % N == front\` and empty is \`front == rear\`.

- **Deque (Double-Ended Queue)**: Supports $O(1)$ insertion and deletion at both ends; powers the $O(n)$ sliding-window maximum algorithm.
- **Circular Buffers** are foundational in OS producer-consumer IPC and network packet queues.

\`\`\`cpp
class CircularQueue {
    int *arr, front, rear, cap, count;
public:
    CircularQueue(int k) : cap(k), front(0), rear(0), count(0) {
        arr = new int[k];
    }
    bool enqueue(int val) {
        if (count == cap) return false;
        arr[rear] = val;
        rear = (rear + 1) % cap;
        count++;
        return true;
    }
    int dequeue() {
        if (count == 0) return -1;
        int val = arr[front];
        front = (front + 1) % cap;
        count--;
        return val;
    }
};
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Evaluate the postfix expression `6 2 3 + - 3 8 2 / + * 2 ^ 3 +` (where `^` is exponentiation).',
            difficulty: 'Easy',
            hint: 'Scan left to right, pushing operands and popping two operands on each binary operator.',
            solution: '`2+3=5`; `6-5=1`; `8/2=4`; `3+4=7`; `1*7=7`; `7^2=49`; `49+3=52`. Result: $52$.',
          },
          {
            id: 2,
            text: 'Convert the infix expression `A + B * C - (D / E ^ F) * G` to postfix notation.',
            difficulty: 'Easy',
            hint: 'Precedence: `^` (right-assoc) > `* /` (left-assoc) > `+ -` (left-assoc).',
            solution: '`A B C * + D E F ^ / G * -`.',
          },
          {
            id: 3,
            text: 'In a circular array queue of size $N = 8$ using the empty-slot convention (`front = 5`, `rear = 2`), how many elements are currently in the queue?',
            difficulty: 'Easy',
            hint: 'Compute `(rear - front + N) % N`.',
            solution: '$(2 - 5 + 8) \\bmod 8 = 5$ elements.',
          },
          {
            id: 4,
            text: 'Which data structure is best suited for Breadth-First Search (BFS) and which for Depth-First Search (DFS)?',
            difficulty: 'Easy',
            hint: 'BFS explores level by level; DFS explores deepest paths first.',
            solution: 'BFS uses a Queue (FIFO); DFS uses a Stack (LIFO, either explicit or the call stack).',
          },
          {
            id: 5,
            text: 'A stack is initially empty. Execute: `push(10), push(20), pop(), push(30), push(40), pop(), top()`. What value does `top()` return?',
            difficulty: 'Easy',
            hint: 'Trace the stack contents step by step.',
            solution: '`[10]` $\\to$ `[10,20]` $\\to$ `[10]` $\\to$ `[10,30]` $\\to$ `[10,30,40]` $\\to$ `[10,30]`. `top()` returns $30$.',
          },
          {
            id: 6,
            text: 'How do you implement a Queue using two Stacks `S1` and `S2` so that `enqueue` and `dequeue` run in $O(1)$ amortized time?',
            difficulty: 'Medium',
            hint: 'Push to `S1`; pop from `S2`, transferring `S1` into `S2` only when `S2` is empty.',
            solution: '`enqueue(x)`: push $x$ onto `S1` ($O(1)$). `dequeue()`: if `S2` is empty, pop all elements from `S1` and push them onto `S2`, then pop from `S2`. Each element is pushed/popped at most twice across `S1` and `S2`, giving $O(1)$ amortized cost.',
          },
          {
            id: 7,
            text: 'How do you implement TWO stacks in a single array `A[0..N-1]` such that neither overflows unless the total number of elements equals $N$?',
            difficulty: 'Medium',
            hint: 'Grow Stack 1 upward from index $0$ and Stack 2 downward from index $N-1$.',
            solution: 'Initialize `top1 = -1` and `top2 = N`. Stack 1 pushes at `++top1`; Stack 2 pushes at `--top2`. Full condition is `top1 + 1 == top2`. Both operations take $O(1)$ time with 100% space utilization.',
          },
          {
            id: 8,
            text: 'Given input sequence `1, 2, 3, 4`, which of the following output sequences CANNOT be produced by a single stack: `(a) 2, 4, 3, 1`, `(b) 3, 1, 4, 2`, `(c) 4, 3, 2, 1`?',
            difficulty: 'Medium',
            hint: 'An output is invalid if any element $k$ is followed later by two elements $i < j$ in order $j, i$? Wait: $k$ must be popped, then smaller before larger? Specifically, pattern `3-1-2` (largest-smallest-middle) is impossible.',
            solution: '`(b) 3, 1, 4, 2` is impossible: to output `3` first, `1` and `2` must already be on the stack with `2` above `1`, so `2` must be popped before `1`, contradicting `1` appearing before `2`. `(a)` and `(c)` are valid.',
          },
          {
            id: 9,
            text: 'Design a stack that supports `push`, `pop`, `top`, and `getMin` all in $O(1)$ worst-case time.',
            difficulty: 'Medium',
            hint: 'Maintain an auxiliary stack storing the running minimum (or encode `2*val - min` in $O(1)$ space).',
            solution: 'Method 1 ($O(n)$ extra space): maintain `minStack` where pushing `x` pushes `min(x, minStack.top())` onto `minStack`; popping pops both. Method 2 ($O(1)$ extra space): when pushing `x < curMin`, push `2*x - curMin` and update `curMin = x`; when popping `y < curMin`, recover previous min as `2*curMin - y`.',
          },
          {
            id: 10,
            text: 'Explain the $O(n)$ monotonic-deque algorithm for finding the maximum in every sliding window of size $k$ over an array of size $n$.',
            difficulty: 'Medium',
            hint: 'Store indices in the deque in decreasing order of array values.',
            solution: 'Maintain a deque of indices whose array values are strictly decreasing from front to back. For index $i$: (1) pop front if `dq.front() <= i - k` (out of window), (2) while back has value $\\le A[i]$, pop back (dominated by newer larger value), (3) push $i$ at back. For $i \\ge k-1$, `A[dq.front()]` is the window maximum. Each index enters and leaves the deque once: $O(n)$ total.',
          },
          {
            id: 11,
            text: 'Prove that the number of valid stack-sortable permutations of $(1, 2, \\dots, n)$ equals the $n$-th Catalan number $C_n = \\frac{1}{n+1}\\binom{2n}{n}$.',
            difficulty: 'Exam-Level',
            hint: 'Map `push` to `(` and `pop` to `)`, forming a Dyck path of length $2n$.',
            solution: 'Every valid sequence of $n$ pushes (`+1`) and $n$ pops (`-1`) satisfies the prefix-sum invariant $\\sum_{j=1}^m s_j \\ge 0$ (cannot pop from an empty stack) and ends at $0$. Distinct operation sequences produce distinct output permutations because the output determines when each element leaves. Counting valid balanced strings of $n$ `(` and $n$ `)` via Andre\'s Reflection Principle gives $\\binom{2n}{n} - \\binom{2n}{n-1} = \\frac{1}{n+1}\\binom{2n}{n}$.',
          },
          {
            id: 12,
            text: 'Find the largest rectangular area under a histogram of bar heights $H = [2, 1, 5, 6, 2, 3]$ using a monotonic stack, showing all stack states.',
            difficulty: 'Exam-Level',
            hint: 'Maintain increasing bar heights on the stack; pop when a smaller bar arrives.',
            solution: 'Append sentinel height $0$. `i=0(h=2)`: push `0`. `i=1(h=1)`: pop `0` (area $2 \\times 1=2$), push `1`. `i=2(h=5)`: push `2`. `i=3(h=6)`: push `3`. `i=4(h=2)`: pop `3` (h=6, width $4-2-1=1$, area $6$); pop `2` (h=5, width $4-1-1=2$, area $10$), push `4`. `i=5(h=3)`: push `5`. `i=6(h=0)`: pop `5` (area $3 \\times 1=3$); pop `4` (h=2, width $6-1-1=4$, area $8$); pop `1` (h=1, width $6$, area $6$). Max area $= 10$.',
          },
          {
            id: 13,
            text: 'Show how to implement a Stack using a single Queue (or two Queues) and analyze the time complexities of `push` and `pop`.',
            difficulty: 'Exam-Level',
            hint: 'In a single queue, rotate the preceding $k$ elements behind the newly pushed element.',
            solution: 'Using one queue `Q`: on `push(x)`, let $sz = Q.size()$, enqueue $x$, then dequeue and re-enqueue $sz$ times. Thus $x$ moves to the front of `Q`. Complexity: `push` is $\\Theta(n)$, while `pop` and `top` are $O(1)$. (Alternatively, `push` in $O(1)$ and `pop` in $\\Theta(n)$ by rotating $n-1$ elements during `pop`.)',
          },
          {
            id: 14,
            text: 'Convert prefix expression `* + A B - C / D E` to both infix and postfix without constructing an explicit binary expression tree in memory.',
            difficulty: 'Exam-Level',
            hint: 'Scan the prefix expression from right to left using a string stack.',
            solution: 'Scan right-to-left: push operands. When an operator $\\oplus$ is encountered, pop `op1` then `op2` (top is left operand). For postfix: push `op1 + op2 + op`. Trace: `E, D`, `/` $\\to$ `D E /`; `C`, `-` $\\to$ `C D E / -`; `B, A`, `+` $\\to$ `A B +`; `*` $\\to$ `A B + C D E / - *`. Infix: `(A + B) * (C - D / E)`.',
          },
          {
            id: 15,
            text: 'In a circular queue with $N$ slots using the explicit `count` variable, why is it safe in single-producer single-consumer lock-free ring buffers to use atomic head/tail indices instead of a shared `count`?',
            difficulty: 'Exam-Level',
            hint: 'A shared `count` creates a read-modify-write data race between producer and consumer.',
            solution: 'If both producer and consumer mutate `count`, concurrent `count++` and `count--` cause race conditions requiring locks or CAS loops. With the empty-slot (or monotonic wrap-around index) convention, ONLY the producer writes `rear` and ONLY the consumer writes `front`. Using acquire-release memory ordering, single-producer single-consumer (SPSC) lock-free queues operate wait-free in $O(1)$.',
          },
        ],
      },
      {
        id: 'cse-csl213-t3',
        title: 'Trees & BST',
        order: 3,
        estimatedTime: 70,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: '5.10 Binary Search Trees (BST) - Insertion and Deletion | DSA Full Course',
            embedUrl: 'https://www.youtube.com/embed/cySVml6e_Fc?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=cySVml6e_Fc',
            duration: '16:41',
            instructor: 'Jenny\'s Lectures CS IT',
          },
          {
            platform: 'YouTube',
            title: 'Lec-56: Preorder, Inorder and Postorder in 5 minute | Tree Traversal | Easiest and Shortest Trick',
            embedUrl: 'https://www.youtube.com/embed/XRcC7bAtL3c?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=XRcC7bAtL3c',
            duration: '6:47',
            instructor: 'Gate Smashers',
          },
        ],
        quickFormulas: `- Binary tree with $n$ nodes: $n + 1$ \`NULL\` pointers
- Traversals: Preorder (NLR), Inorder (LNR), Postorder (LRN), Level-order (BFS)
- BST Inorder traversal produces keys in **sorted ascending order**
- BST Search / Insert / Delete: $O(h)$ where $h \\in [\\lfloor \\log_2 n \\rfloor, n - 1]$
- Unlabeled binary trees on $n$ nodes: Catalan number $C_n = \\frac{1}{n+1}\\binom{2n}{n}$`,
        lectureNotes: `## Binary Trees, Tree Traversals, and Binary Search Trees

A **binary tree** is a rooted tree in which each node has at most two children: \`left\` and \`right\`. A binary tree of $n$ nodes always has $n - 1$ edges and $n + 1$ null child pointers (exploited in *threaded binary trees* to store inorder predecessors/successors).

### Binary Tree Properties and Traversals
- **Full (Strictly) Binary Tree**: Every node has $0$ or $2$ children. If there are $i$ internal nodes, there are $i + 1$ leaves ($n = 2i + 1$).
- **Complete Binary Tree**: All levels except possibly the last are completely filled, and the last level is filled from left to right. Height $h = \\lfloor \\log_2 n \\rfloor$.
- **Traversals**:
  - **Preorder (Root, Left, Right)**: Used to serialize/clone trees and generate prefix expressions.
  - **Inorder (Left, Root, Right)**: Yields sorted sequence in a BST.
  - **Postorder (Left, Right, Root)**: Used for bottom-up tree DP, directory size calculation, and freeing tree nodes.

A binary tree is uniquely reconstructed from **(Inorder + Preorder)** or **(Inorder + Postorder)**, provided keys are distinct. Preorder + Postorder alone does *not* uniquely determine a binary tree unless it is full.

### Binary Search Trees (BST)
A **BST** satisfies the *BST invariant*: for every node $x$, all keys in $x.\\text{left}$ are $< x.\\text{key}$ and all keys in $x.\\text{right}$ are $> x.\\text{key}$.
- **Search / Insert**: Follow comparisons down a root-to-leaf path in $O(h)$ time.
- **Deletion** of node $z$ has three cases:
  1. $z$ is a leaf: remove directly.
  2. $z$ has one child: replace $z$ with its child.
  3. $z$ has two children: replace $z.\\text{key}$ with its **inorder successor** (minimum in right subtree) or **inorder predecessor** (maximum in left subtree), then delete that successor/predecessor (which has at most one child).

While random insertions give expected height $O(\\log n)$, sorted insertions degenerate a BST into a linked list of height $h = n - 1$, motivating self-balancing trees (AVL, Red-Black).

\`\`\`cpp
struct BSTNode {
    int key;
    BSTNode *left, *right;
    BSTNode(int k) : key(k), left(nullptr), right(nullptr) {}
};

BSTNode* deleteNode(BSTNode* root, int key) {
    if (!root) return nullptr;
    if (key < root->key) root->left = deleteNode(root->left, key);
    else if (key > root->key) root->right = deleteNode(root->right, key);
    else {
        if (!root->left) return root->right;
        if (!root->right) return root->left;
        BSTNode* succ = root->right;
        while (succ->left) succ = succ->left;
        root->key = succ->key;
        root->right = deleteNode(root->right, succ->key);
    }
    return root;
}
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'A binary tree has $15$ nodes. How many `NULL` child pointers does its linked representation contain?',
            difficulty: 'Easy',
            hint: 'Total pointer fields = $2n$, edges used = $n - 1$.',
            solution: '$n + 1 = 15 + 1 = 16$ `NULL` pointers.',
          },
          {
            id: 2,
            text: 'Insert keys `50, 30, 70, 20, 40, 60, 80` into an initially empty BST and list its Preorder, Inorder, and Postorder traversals.',
            difficulty: 'Easy',
            hint: '50 is root; 30 and 70 are its children.',
            solution: 'Preorder: `50, 30, 20, 40, 70, 60, 80`. Inorder: `20, 30, 40, 50, 60, 70, 80`. Postorder: `20, 40, 30, 60, 80, 70, 50`.',
          },
          {
            id: 3,
            text: 'If a strictly (full) binary tree has 19 leaves, how many total nodes does it have?',
            difficulty: 'Easy',
            hint: 'For a full binary tree, $l = i + 1$.',
            solution: 'Internal nodes $i = l - 1 = 18$. Total nodes $n = 19 + 18 = 37$.',
          },
          {
            id: 4,
            text: 'What is the worst-case time complexity of searching for a key in an unbalanced BST with $n$ nodes?',
            difficulty: 'Easy',
            hint: 'Consider inserting sorted keys $1, 2, \\dots, n$.',
            solution: '$O(n)$, because a skewed BST has height $n - 1$.',
          },
          {
            id: 5,
            text: 'In a BST, where is the minimum element located, and what is the maximum number of children it can have?',
            difficulty: 'Easy',
            hint: 'Follow left pointers from the root as far as possible.',
            solution: 'The leftmost node (obtained by following `left` pointers until `left == nullptr`). It can have at most $1$ child (a right child).',
          },
          {
            id: 6,
            text: 'Reconstruct the unique binary tree from Inorder `D B E A F C G` and Preorder `A B D E C F G`. Give its Postorder traversal.',
            difficulty: 'Medium',
            hint: '`A` is root from Preorder; split Inorder at `A` into left (`D B E`) and right (`F C G`).',
            solution: 'Root `A`. Left subtree Inorder `D B E`, Preorder `B D E` $\\implies$ root `B`, left `D`, right `E`. Right subtree Inorder `F C G`, Preorder `C F G` $\\implies$ root `C`, left `F`, right `G`. Postorder: `D E B F G C A`.',
          },
          {
            id: 7,
            text: 'Given a BST and a key `k`, write an $O(h)$ iterative algorithm to find the inorder successor of `k` (even if `k` has no right subtree).',
            difficulty: 'Medium',
            hint: 'Track the last ancestor where you branched left while searching for `k`.',
            solution: 'If node `x` with key `k` has a right child, return minimum of `x->right`. Otherwise, walk from `root`: whenever `k < curr->key`, record `succ = curr` and move `curr = curr->left`; else move `curr = curr->right`. Return `succ`. Time $O(h)$, space $O(1)$.',
          },
          {
            id: 8,
            text: 'Suppose the Preorder traversal of a BST is `10, 5, 1, 7, 40, 50`. Reconstruct the BST and give its Postorder traversal.',
            difficulty: 'Medium',
            hint: 'In a BST, Inorder is uniquely determined by sorting Preorder: `1, 5, 7, 10, 40, 50`.',
            solution: 'Root `10`; left subtree `(5, 1, 7)` has root `5`, left `1`, right `7`; right subtree `(40, 50)` has root `40`, right `50`. Postorder: `1, 7, 5, 50, 40, 10`.',
          },
          {
            id: 9,
            text: 'How do you validate whether a given binary tree is a valid BST? Why is checking only `node->left->key < node->key < node->right->key` wrong?',
            difficulty: 'Medium',
            hint: 'A node in the right subtree of the root might satisfy local parent checks yet be smaller than the root.',
            solution: 'Local check fails on e.g. root `10`, right child `15`, left child of 15 = `6` (`6 < 15` locally, but `6 < 10` violates BST). Correct validation passes `(minBound, maxBound)` recursively down the tree (or checks strictly increasing Inorder traversal) in $O(n)$ time.',
          },
          {
            id: 10,
            text: 'How many distinct structural binary trees can be formed with 4 unlabeled nodes? How many distinct BSTs can be formed with keys $\{1, 2, 3, 4\}$?',
            difficulty: 'Medium',
            hint: 'Every unlabeled binary tree shape admits exactly one valid assignment of sorted keys $\{1..n\}$ via Inorder.',
            solution: 'Both equal the 4th Catalan number $C_4 = \\frac{1}{5}\\binom{8}{4} = 14$.',
          },
          {
            id: 11,
            text: 'Design an $O(n)$-time, $O(1)$-space (Morris Traversal) algorithm to perform Inorder traversal of a binary tree without recursion or a stack.',
            difficulty: 'Exam-Level',
            hint: 'Temporarily thread the rightmost node of `curr->left` to point to `curr`.',
            solution: 'While `curr != nullptr`: if `curr->left == nullptr`, visit `curr` and set `curr = curr->right`. Else find inorder predecessor `pred` (rightmost in `curr->left` stopping before `curr`). If `pred->right == nullptr`, set `pred->right = curr` and move `curr = curr->left`. Else (`pred->right == curr`), restore `pred->right = nullptr`, visit `curr`, and move `curr = curr->right`. Each edge is traversed at most 3 times: $O(n)$ time, $O(1)$ space.',
          },
          {
            id: 12,
            text: 'Given two nodes `u` and `v` in a binary tree (not necessarily a BST), prove the correctness of the recursive Lowest Common Ancestor (LCA) algorithm in $O(n)$ time.',
            difficulty: 'Exam-Level',
            hint: 'Consider what the function returns when one node lies inside the subtree of the other vs. in separate subtrees.',
            solution: '`lca(root, u, v)` returns `root` if `root == nullptr || root == u || root == v`. Otherwise compute `L = lca(root->left, u, v)` and `R = lca(root->right, u, v)`. If both `L` and `R` are non-null, `u` and `v` lie in opposite subtrees, so `root` is the LCA. If only one is non-null (say `L`), either both `u, v` are in `root->left` (so `L` is their LCA) or only one was found in this subtree (propagated upward). Time $O(n)$.',
          },
          {
            id: 13,
            text: 'A binary tree is searched using Postorder `2, 9, 5, 12, 18, 15, 10`. Assuming it is a BST, determine if this Postorder is valid, reconstruct the BST, and delete node `10`.',
            difficulty: 'Exam-Level',
            hint: 'Last element `10` is root; elements `< 10` (`2, 9, 5`) precede elements `> 10` (`12, 18, 15`).',
            solution: 'Valid BST postorder: root `10`, left `(2, 9, 5)` $\\to$ root `5`, left `2`, right `9`; right `(12, 18, 15)` $\\to$ root `15`, left `12`, right `18`. Deleting `10` replaces it with inorder successor `12` (or predecessor `9`), leaving `15` with only right child `18` (if successor used).',
          },
          {
            id: 14,
            text: 'Prove that the expected height of a randomly built BST on $n$ distinct keys (each of the $n!$ insertion orders equally likely) has average search depth $O(\\log n)$.',
            difficulty: 'Exam-Level',
            hint: 'Relate random BST insertion to QuickSort partitioning, where $H_n = \\sum_{k=1}^n 1/k = \\Theta(\\ln n)$.',
            solution: 'The root is chosen uniformly at random among $n$ keys, partitioning into left and right subtrees of sizes $k-1$ and $n-k$. The expected internal path length $I(n)$ satisfies $I(n) = (n - 1) + \\frac{1}{n}\\sum_{k=1}^n (I(k-1) + I(n-k))$, which solves to $2n \\ln n + O(n)$ (identical to QuickSort comparisons). Dividing by $n$ gives average node depth $2 \\ln n \\approx 1.386 \\log_2 n = O(\\log n)$.',
          },
          {
            id: 15,
            text: 'Given a sorted array of $n$ keys with access probabilities $p_1, \\dots, p_n$, explain how Optimal Binary Search Tree (OBST) DP differs from a height-balanced BST.',
            difficulty: 'Exam-Level',
            hint: 'OBST minimizes $\\sum p_i (\\text{depth}(i) + 1)$, placing frequent keys near the root even if the tree becomes unbalanced.',
            solution: 'A balanced BST minimizes worst-case height $\\lceil \\log_2(n+1) \\rceil$ assuming uniform access. An OBST minimizes expected search cost using DP: $C[i][j] = \\min_{i \\le r \\le j} (C[i][r-1] + C[r+1][j]) + \\sum_{k=i}^j p_k$ in $O(n^3)$ (or $O(n^2)$ with Knuth\'s optimization). Frequently queried keys move closer to the root, reducing average lookup cost.',
          },
        ],
      },
      {
        id: 'cse-csl213-t4',
        title: 'Heaps & Priority Queues',
        order: 4,
        estimatedTime: 60,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: '2.6.3 Heap - Heap Sort - Heapify - Priority Queues',
            embedUrl: 'https://www.youtube.com/embed/HqPJF2L5h9U?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=HqPJF2L5h9U',
            duration: '51:08',
            instructor: 'Abdul Bari',
          },
          {
            platform: 'YouTube',
            title: '7.8 Max Heap Insertion and Deletion | Heap Tree Insertion and Deletion with example| Data Structure',
            embedUrl: 'https://www.youtube.com/embed/NEtwJASLU8Q?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=NEtwJASLU8Q',
            duration: '34:28',
            instructor: 'Jenny\'s Lectures CS IT',
          },
        ],
        quickFormulas: `- 0-indexed binary heap for node $i$: \`parent = (i-1)/2\`, \`left = 2i+1\`, \`right = 2i+2\`
- 1-indexed binary heap for node $i$: \`parent = i/2\`, \`left = 2i\`, \`right = 2i+1\`
- \`insert\` / \`extractMax\` / \`decreaseKey\`: $O(\\log n)$
- \`getMax\` / \`getMin\`: $O(1)$
- Floyd's \`buildHeap\` (bottom-up heapify): $\\Theta(n)$ time`,
        lectureNotes: `## Binary Heaps and Priority Queues

A **Priority Queue** is an ADT where each element carries a priority, supporting \`insert(x, p)\`, \`peekTop()\`, and \`extractTop()\`. While an unsorted array gives $O(1)$ insert and $O(n)$ extract, and a sorted array gives $O(n)$ insert and $O(1)$ extract, a **binary heap** balances both in $O(\\log n)$ time.

### Structural and Heap-Order Invariants
A binary heap is a **complete binary tree** stored implicitly in a contiguous array (zero pointer overhead!). For 0-based index $i$:
$$\\text{parent}(i) = \\left\\lfloor \\frac{i - 1}{2} \\right\\rfloor, \\quad \\text{left}(i) = 2i + 1, \\quad \\text{right}(i) = 2i + 2$$
In a **Max-Heap**, every node satisfies $A[\\text{parent}(i)] \\ge A[i]$ (so the global maximum sits at $A[0]$); in a **Min-Heap**, $A[\\text{parent}(i)] \\le A[i]$.

### Core Operations & Floyd's $O(n)$ Build-Heap
- **Insertion (Sift-Up / Percolate-Up)**: Place the new key at $A[n]$ (preserving completeness) and swap upward with its parent until the heap property holds: $O(\\log n)$.
- **Extract-Max (Sift-Down / \`heapify\`)**: Replace $A[0]$ with $A[n-1]$, decrement size, and sift $A[0]$ downward by swapping with its larger child until restored: $O(\\log n)$.
- **Build-Heap (Floyd's Algorithm)**: Calling \`siftDown\` from index $\\lfloor n/2 \\rfloor - 1$ down to $0$ (skipping leaves) constructs a valid heap in **linear time $\\Theta(n)$** rather than $O(n \\log n)$:
$$T(n) \\le \\sum_{h=0}^{\\lfloor \\log_2 n \\rfloor} \\left\\lceil \\frac{n}{2^{h+1}} \\right\\rceil O(h) = O\\left(n \\sum_{h=0}^{\\infty} \\frac{h}{2^h}\\right) = O(n)$$

Heaps power **HeapSort** ($O(n \\log n)$ worst-case, $O(1)$ auxiliary space), Dijkstra's shortest path, Prim's MST, Huffman coding, and streaming median maintenance (using a max-heap + min-heap pair).

\`\`\`cpp
void maxHeapify(int A[], int n, int i) {
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;
    if (l < n && A[l] > A[largest]) largest = l;
    if (r < n && A[r] > A[largest]) largest = r;
    if (largest != i) {
        std::swap(A[i], A[largest]);
        maxHeapify(A, n, largest);
    }
}

void buildMaxHeap(int A[], int n) {
    for (int i = n / 2 - 1; i >= 0; --i)
        maxHeapify(A, n, i);
}
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'In a 0-indexed binary heap of size $15$, what are the indices of the parent, left child, and right child of the node at index $5$?',
            difficulty: 'Easy',
            hint: 'Use `(i-1)/2`, `2i+1`, and `2i+2`.',
            solution: 'Parent: $\\lfloor (5-1)/2 \\rfloor = 2$. Left child: $2(5)+1 = 11$. Right child: $2(5)+2 = 12$.',
          },
          {
            id: 2,
            text: 'Is the array `[90, 80, 70, 50, 60, 65, 30]` a valid Max-Heap? Justify.',
            difficulty: 'Easy',
            hint: 'Check every internal node $i = 0, 1, 2$ against its children.',
            solution: 'Yes. `90 >= 80, 70`; `80 >= 50, 60`; `70 >= 65, 30`. All parent-child pairs satisfy Max-Heap order.',
          },
          {
            id: 3,
            text: 'Where can the smallest element reside in a Max-Heap of $n$ distinct elements?',
            difficulty: 'Easy',
            hint: 'Could an internal node with a child be the global minimum?',
            solution: 'Only in one of the **leaves** (indices $\\lfloor n/2 \\rfloor$ to $n - 1$), because any internal node is strictly larger than its children.',
          },
          {
            id: 4,
            text: 'What is the time complexity of finding the minimum element in a Max-Heap of $n$ elements?',
            difficulty: 'Easy',
            hint: 'You must inspect all leaf nodes.',
            solution: '$\\Theta(n)$, since there are $\\lceil n/2 \\rceil$ leaves and no ordering exists across leaves.',
          },
          {
            id: 5,
            text: 'Insert `45` into the Max-Heap `[50, 30, 40, 10, 20, 35]` and show the resulting array.',
            difficulty: 'Easy',
            hint: 'Append `45` at index 6 (child of index 2 = `40`) and sift up.',
            solution: 'Append `45` at index 6: parent at index 2 is `40 < 45`, swap $\\to$ `[50, 30, 45, 10, 20, 35, 40]`. Parent of index 2 is `50 > 45`, stop.',
          },
          {
            id: 6,
            text: 'Trace `buildMaxHeap` (bottom-up Floyd\'s algorithm) on the array `[4, 1, 3, 2, 16, 9, 10, 14, 8, 7]`.',
            difficulty: 'Medium',
            hint: 'Start `maxHeapify` from `i = 10/2 - 1 = 4` down to `0`.',
            solution: '`i=4(16)` ok; `i=3(2)` swaps with `14`; `i=2(3)` swaps with `10`; `i=1(1)` swaps with `16`, then `7`; `i=0(4)` swaps with `16`, then `14`, then `8`. Final Max-Heap: `[16, 14, 10, 8, 7, 9, 3, 2, 4, 1]`.',
          },
          {
            id: 7,
            text: 'Delete an arbitrary element at index $i$ from a Min-Heap in $O(\\log n)$ time.',
            difficulty: 'Medium',
            hint: 'Replace `A[i]` with `A[n-1]`, then either sift up or sift down depending on `A[i]` vs `A[parent(i)]`.',
            solution: 'Set `A[i] = A[n-1]` and decrement `n`. If `i > 0 && A[i] < A[(i-1)/2]`, sift up until restored; otherwise, run `minHeapify(i)` (sift down). Both take $O(\\log n)$ time.',
          },
          {
            id: 8,
            text: 'How do you find the $k$-th largest element in an unsorted array of $n$ elements in $O(n \\log k)$ time and $O(k)$ space?',
            difficulty: 'Medium',
            hint: 'Maintain a Min-Heap of size $k$!',
            solution: 'Build a Min-Heap of the first $k$ elements in $O(k)$. For each remaining $n - k$ elements $x$, if $x > \\text{heap.min()}$, replace the root with $x$ and sift down ($O(\\log k)$). At the end, the Min-Heap holds the $k$ largest elements and its root is the $k$-th largest. Time $O(n \\log k)$, space $O(k)$.',
          },
          {
            id: 9,
            text: 'What is the maximum and minimum number of elements in a binary heap of height $h$?',
            difficulty: 'Medium',
            hint: 'Height $h$ means root is at level 0 and deepest leaf is at level $h$.',
            solution: 'Minimum: $2^h$ (only 1 node at level $h$). Maximum: $2^{h+1} - 1$ (perfect binary tree).',
          },
          {
            id: 10,
            text: 'Merge $k$ sorted arrays of total size $N$ into one sorted array in $O(N \\log k)$ time.',
            difficulty: 'Medium',
            hint: 'Keep one `(value, array_id, idx)` tuple per non-empty array inside a Min-Heap of size $k$.',
            solution: 'Push the first element of each of the $k$ arrays into a Min-Heap ($O(k)$). Repeatedly extract the minimum tuple, append its value to output, and push the next element from that same array into the Min-Heap ($O(\\log k)$ per element). Total time $O(N \\log k)$, space $O(k)$.',
          },
          {
            id: 11,
            text: 'Prove rigorously that Floyd\'s bottom-up `buildHeap` takes $\\Theta(n)$ time in the worst case.',
            difficulty: 'Exam-Level',
            hint: 'At height $h$ from the bottom, there are at most $\\lceil n / 2^{h+1} \\rceil$ nodes, each sifting at most $h$ levels.',
            solution: 'An $n$-element heap has height $H = \\lfloor \\log_2 n \\rfloor$ and at most $\\lceil n / 2^{h+1} \\rceil$ nodes of height $h$ (measured upward from leaves). Calling `heapify` on a height-$h$ node performs at most $2h$ comparisons. Total work $\\le \\sum_{h=0}^{H} \\frac{n}{2^{h+1}} \\cdot 2h = n \\sum_{h=1}^{H} \\frac{h}{2^h} < n \\sum_{h=1}^{\\infty} \\frac{h}{2^h} = 2n = O(n)$. Since every node must be inspected, it is $\\Theta(n)$.',
          },
          {
            id: 12,
            text: 'Design a data structure to maintain the running **median** of a dynamic stream of integers supporting `addNum(x)` in $O(\\log n)$ and `findMedian()` in $O(1)$.',
            difficulty: 'Exam-Level',
            hint: 'Partition the stream into a Max-Heap `low` (smaller half) and a Min-Heap `high` (larger half).',
            solution: 'Maintain `low` (Max-Heap) and `high` (Min-Heap) with invariant `0 <= low.size() - high.size() <= 1` and `low.top() <= high.top()`. On `addNum(x)`: push `x` to `low`, pop `low.top()` and push to `high`; if `high.size() > low.size()`, pop `high.top()` and push to `low`. On `findMedian()`: if `low.size() > high.size()` return `low.top()`, else return `(low.top() + high.top()) / 2.0`.',
          },
          {
            id: 13,
            text: 'In a $d$-ary heap (each node has $d$ children), derive the parent/child index formulas and compare the time complexities of `insert` and `extractMin` as a function of $d$ and $n$.',
            difficulty: 'Exam-Level',
            hint: 'Height is $\\log_d n$; `extractMin` scans all $d$ children at each level.',
            solution: '0-indexed: `parent(i) = (i - 1) / d`, $k$-th child ($0 \\le k < d$) is `d * i + k + 1`. Height is $\\Theta(\\log_d n) = \\Theta(\\frac{\\log n}{\\log d})$. `insert` / `decreaseKey` sift up once per level: $O(\\log_d n)$. `extractMin` checks all $d$ children per level: $O(d \\log_d n)$. Choosing $d \\approx E/V$ optimizes Dijkstra\'s algorithm on dense graphs.',
          },
          {
            id: 14,
            text: 'How many distinct Min-Heaps can be formed using the set of distinct keys $\{1, 2, 3, 4, 5, 6, 7\}$?',
            difficulty: 'Exam-Level',
            hint: 'Root must be `1`; partition the remaining 6 keys into left subtree (size 3) and right subtree (size 3).',
            solution: 'Root is fixed as `1`. A complete tree of size 7 has left subtree size 3 and right subtree size 3. Choose 3 of the 6 remaining keys for the left subtree in $\\binom{6}{3} = 20$ ways. On any 3 distinct keys, the root is fixed as the minimum and the 2 leaves can be ordered in $2! = 2$ ways. Total Min-Heaps $= 20 \\times 2 \\times 2 = 80$.',
          },
          {
            id: 15,
            text: 'Show how to convert a Max-Heap into a Min-Heap in $O(n)$ time, and explain whether a valid Max-Heap sorted in reverse level-order is always sorted.',
            difficulty: 'Exam-Level',
            hint: 'Simply run bottom-up `buildMinHeap` on the array.',
            solution: 'Ignore the Max-Heap property and treat the array as an arbitrary array; run Floyd\'s `buildMinHeap` from `i = n/2 - 1` down to `0` in $\\Theta(n)$ time. Reverse level-order of a Max-Heap is NOT guaranteed sorted (e.g., `[10, 5, 8, 4, 3, 7, 6]` has `4 < 7` even though `7` is at the same level to the right).',
          },
        ],
      },
      {
        id: 'cse-csl213-t5',
        title: 'Hashing',
        order: 5,
        estimatedTime: 60,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'L-6.4: Linear Probing in Hashing with example',
            embedUrl: 'https://www.youtube.com/embed/ZEyPqqRTO00?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=ZEyPqqRTO00',
            duration: '12:40',
            instructor: 'Gate Smashers',
          },
          {
            platform: 'YouTube',
            title: 'Hash table open addressing',
            embedUrl: 'https://www.youtube.com/embed/xIejolxzZS8?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=xIejolxzZS8',
            duration: '11:09',
            instructor: 'WilliamFiset',
          },
        ],
        quickFormulas: `- Load factor: $\\alpha = n / m$ ($n$ keys, $m$ table slots)
- Separate Chaining expected search time: $\\Theta(1 + \\alpha)$
- Open Addressing (uniform hashing) expected unsuccessful search: $\\frac{1}{1 - \\alpha}$
- Open Addressing expected successful search: $\\frac{1}{\\alpha} \\ln\\left(\\frac{1}{1 - \\alpha}\\right)$
- Linear Probing: $h(k, i) = (h'(k) + i) \\bmod m$
- Quadratic Probing: $h(k, i) = (h'(k) + c_1 i + c_2 i^2) \\bmod m$
- Double Hashing: $h(k, i) = (h_1(k) + i \\cdot h_2(k)) \\bmod m$`,
        lectureNotes: `## Hash Tables, Hash Functions, and Collision Resolution

A **hash table** implements the dictionary ADT (\`insert\`, \`search\`, \`delete\`) in **$O(1)$ expected time** by mapping keys from a large universe $U$ into an array of $m$ slots via a hash function $h: U \\to \\{0, 1, \\dots, m - 1\\}$.

### Hash Functions and Load Factor
Good hash functions distribute keys uniformly and break input patterns:
- **Division Method**: $h(k) = k \\bmod m$ (choose $m$ prime, not near a power of $2$).
- **Multiplication Method**: $h(k) = \\lfloor m (kA \\bmod 1) \\rfloor$, where $A \\approx (\\sqrt{5}-1)/2 \\approx 0.6180339$.
- **Universal Hashing**: Randomly selecting $h$ from a family $\\mathcal{H}$ where $\\Pr[h(x)=h(y)] \\le 1/m$ guarantees $O(1)$ expected lookup even against adversarial inputs.

The **load factor** is $\\alpha = n / m$. When $\\alpha$ exceeds a threshold (e.g., $0.75$), **rehashing** allocates a $2\\times$ larger table and reinserts all keys in $O(n)$ time ($O(1)$ amortized).

### Collision Resolution Strategies
1. **Separate Chaining**: Each slot holds a linked list (or dynamic bucket) of colliding keys. Unsuccessful and successful searches take $\\Theta(1 + \\alpha)$ expected time under Simple Uniform Hashing. Even $\\alpha > 1$ is allowed.
2. **Open Addressing**: All keys live inside the table array itself ($\\alpha \\le 1$), following a probe sequence $h(k, 0), h(k, 1), \\dots, h(k, m-1)$:
   - **Linear Probing**: $h(k, i) = (h'(k) + i) \\bmod m$. Cache-friendly, but suffers **primary clustering** (long contiguous runs grow faster).
   - **Quadratic Probing**: $h(k, i) = (h'(k) + c_1 i + c_2 i^2) \\bmod m$. Eliminates primary clustering, suffers mild **secondary clustering** (same initial hash follows same probe sequence).
   - **Double Hashing**: $h(k, i) = (h_1(k) + i \\cdot h_2(k)) \\bmod m$ with $\\gcd(h_2(k), m) = 1$. Eliminates both clusterings and closely approximates uniform probing.

In open addressing, deletion cannot simply clear a slot to \`EMPTY\` (that would break probe chains); it must write a \`DELETED\` (tombstone) sentinel.

\`\`\`cpp
// Double hashing insertion & search
int insertDoubleHash(int table[], int m, int key) {
    int h1 = key % m;
    int h2 = 1 + (key % (m - 1)); // guarantees h2 != 0
    for (int i = 0; i < m; ++i) {
        int idx = (h1 + i * h2) % m;
        if (table[idx] == -1 || table[idx] == -2) { // -1: empty, -2: deleted
            table[idx] = key;
            return idx;
        }
    }
    return -1; // table full
}
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Insert keys `12, 22, 32, 42` into a hash table of size $m = 10$ using linear probing with $h(k) = k \\bmod 10$. Show the final table.',
            difficulty: 'Easy',
            hint: 'All four keys hash initially to slot `2`.',
            solution: '`12 -> 2`, `22 -> 3`, `32 -> 4`, `42 -> 5`. Table slots `[2..5]` hold `[12, 22, 32, 42]`.',
          },
          {
            id: 2,
            text: 'What is the load factor $\\alpha$ of a hash table of size $100$ storing $75$ elements? Can $\\alpha$ exceed $1$ in open addressing?',
            difficulty: 'Easy',
            hint: 'Recall $\\alpha = n / m$.',
            solution: '$\\alpha = 75 / 100 = 0.75$. In open addressing, $\\alpha$ cannot exceed $1$ because each slot holds at most one key.',
          },
          {
            id: 3,
            text: 'Why is a prime number preferred as the table size $m$ in the division hash method $h(k) = k \\bmod m$?',
            difficulty: 'Easy',
            hint: 'Consider powers of 2 or numbers sharing common factors with keys.',
            solution: 'A prime $m$ avoids common divisors with patterned keys (e.g., multiples of $2$ or $10$), ensuring all bits/digits of $k$ influence the remainder.',
          },
          {
            id: 4,
            text: 'Compare Separate Chaining and Open Addressing on cache locality and sensitivity to $\\alpha \\to 1$.',
            difficulty: 'Easy',
            hint: 'Chaining uses pointers; open addressing uses a contiguous array.',
            solution: 'Open addressing has superior cache locality (contiguous array probes) but degrades sharply as $\\alpha \\to 1$. Separate chaining degrades gracefully linearly in $\\alpha$ and works for $\\alpha > 1$, at the cost of pointer chasing and extra memory per node.',
          },
          {
            id: 5,
            text: 'Why must deletion in an open-addressed hash table mark a slot as `DELETED` (tombstone) rather than `EMPTY`?',
            difficulty: 'Easy',
            hint: 'Think about searching for a key placed later in the probe sequence.',
            solution: 'If a slot is reset to `EMPTY`, searching for a key that previously collided at that slot and probed past it will stop prematurely at `EMPTY` and falsely report "not found".',
          },
          {
            id: 6,
            text: 'Insert keys `10, 22, 31, 4, 15, 28, 17, 88, 59` into a table of size $m = 11$ using quadratic probing $h(k, i) = (k + i + 3i^2) \\bmod 11$.',
            difficulty: 'Medium',
            hint: 'Evaluate $h(k,0)=k \\bmod 11$, then $i=1, 2, \\dots$ on collisions.',
            solution: '`10->10`; `22->0`; `31->9`; `4->4`; `15->4` (col: $i=1 \\to (4+1+3)=8$); `28->6`; `17->6` (col: $i=1 \\to (6+4)=10$ occ, $i=2 \\to (6+2+12)=20\\equiv 9$ occ, $i=3 \\to (6+3+27)=36\\equiv 3$); `88->0` (col: $i=1 \\to 4$ occ, $i=2 \\to 3$ occ, $i=3 \\to 8$ occ, $i=4 \\to (0+4+48)=52\\equiv 8$ occ, $i=5 \\to (0+5+75)=80\\equiv 3$ occ, wait $i=2$ gives $14\\equiv 3$! Let us check $i=1:4, i=2:3, i=3:8, i=4:8, i=5:3$, check $i=6: (0+6+108)=114\\equiv 4$, actually standard quadratic $c_1=1, c_2=3$ misses some slots—try $c_1=0,c_2=1$ or $i$ up to 10: $i=7 \\to 154\\equiv 0, i=8 \\to 200\\equiv 2$). Let us note slot `2` for `88`, and `59->4` probes `8,7` $\\to 7$ ($i=1\\to 8, i=2\\to (4+2+12)=7$).',
          },
          {
            id: 7,
            text: 'Insert `79, 69, 98, 72, 14, 50` into a table of size $m = 13$ using double hashing: $h_1(k) = k \\bmod 13$, $h_2(k) = 1 + (k \\bmod 11)$.',
            difficulty: 'Medium',
            hint: 'Compute $h_1(k)$ first; on collision step by $h_2(k) \\bmod 13$.',
            solution: '`79 -> 1`; `69 -> 4`; `98 -> 7`; `72 -> 7` (col: $h_2=1+(72\\bmod 11)=7$, $(7+7)\\bmod 13 = 1$ occ, $(1+7)=8$, so `72 -> 8`); `14 -> 1` (col: $h_2=1+3=4$, $(1+4)=5$, so `14 -> 5`); `50 -> 11`.',
          },
          {
            id: 8,
            text: 'Under Simple Uniform Hashing with separate chaining, if $n = 200$ keys are inserted into $m = 50$ buckets, what is the expected number of comparisons in an unsuccessful search and a successful search?',
            difficulty: 'Medium',
            hint: 'Load factor $\\alpha = 200/50 = 4$. Successful search examines $\\approx 1 + \\alpha/2$ elements.',
            solution: '$\\alpha = 4$. Expected unsuccessful search: $\\Theta(1 + \\alpha) = 4$ list comparisons (plus 1 hash). Expected successful search: $1 + \\frac{\\alpha}{2} - \\frac{\\alpha}{2n} \\approx 1 + 2 = 3$ comparisons.',
          },
          {
            id: 9,
            text: 'Explain why in quadratic probing $h(k, i) = (h\'(k) + i^2) \\bmod m$ with prime $m$, at most $(m+1)/2$ distinct slots are ever probed, and why $\\alpha < 0.5$ guarantees insertion success.',
            difficulty: 'Medium',
            hint: 'Consider $(i)^2 \\equiv (m - i)^2 \\pmod m$.',
            solution: 'Because $(m - i)^2 \\equiv i^2 \\pmod m$, the first $\\lceil m/2 \\rceil$ values $i = 0, 1, \\dots, (m-1)/2$ produce all distinct quadratic residues modulo prime $m$. For any $0 \\le i < j \\le (m-1)/2$, $j^2 - i^2 = (j-i)(j+i) \\not\\equiv 0 \\pmod m$ since $0 < j-i < j+i < m$. Thus the first $(m+1)/2$ probes are guaranteed distinct; if table occupancy $< m/2$, an empty slot is guaranteed.',
          },
          {
            id: 10,
            text: 'What is the **Birthday Paradox** probability bound for hash collisions, and how many keys are needed before a collision has $> 50\\%$ chance in a $32$-bit hash space ($2^{32}$)?',
            difficulty: 'Medium',
            hint: 'Collision becomes likely around $\\approx 1.177\\sqrt{m}$ keys.',
            solution: 'For $m = 2^{32}$, $\\sqrt{2\\ln(2) \\cdot 2^{32}} \\approx 1.177 \\times 2^{16} \\approx 77{,}163$ keys suffice for a $>50\\%$ collision probability.',
          },
          {
            id: 11,
            text: 'Prove that under uniform open-addressing hashing with load factor $\\alpha = n/m < 1$, the expected number of probes in an unsuccessful search is at most $\\frac{1}{1 - \\alpha}$.',
            difficulty: 'Exam-Level',
            hint: 'Bound the probability that the first $i$ probes all hit occupied slots by $\\alpha^i$, and sum $1 + \\sum_{i=1}^{\\infty} \\Pr[X \\ge i+1]$.',
            solution: 'Let $X$ be the number of probes in an unsuccessful search. Probe $1$ hits an occupied slot with probability $n/m = \\alpha$. Given the first $i$ probes hit occupied slots, probe $i+1$ hits an occupied slot with probability $\\frac{n-i}{m-i} \\le \\frac{n}{m} = \\alpha$. Thus $\\Pr[X \\ge k] \\le \\alpha^{k-1}$. Therefore $E[X] = \\sum_{k=1}^{\\infty} \\Pr[X \\ge k] \\le \\sum_{k=1}^{\\infty} \\alpha^{k-1} = \\frac{1}{1 - \\alpha}$.',
          },
          {
            id: 12,
            text: 'Define **Universal Hashing** formally and prove that for any fixed key $x$ and $n$ stored keys in a chained table of size $m$, the expected chain length containing $x$ is at most $1 + \\alpha$.',
            difficulty: 'Exam-Level',
            hint: 'Use indicator random variables $I_{x,y} = 1$ iff $h(x) = h(y)$ for each stored key $y \\neq x$.',
            solution: 'A family $\\mathcal{H}$ of hash functions is *universal* if for every pair of distinct keys $x \\neq y$, $\\Pr_{h \\sim \\mathcal{H}}[h(x) = h(y)] \\le 1/m$. Let $Y$ be the number of stored keys $y \\neq x$ colliding with $x$. By linearity of expectation, $E[Y] = \\sum_{y \\in S, y \\neq x} \\Pr[h(x) = h(y)] \\le \\frac{n}{m} = \\alpha$ (if $x \\notin S$) or $\\frac{n-1}{m} < \\alpha$ (if $x \\in S$). Total expected probes $\\le 1 + \\alpha$.',
          },
          {
            id: 13,
            text: 'Describe **Cuckoo Hashing** and explain how it achieves $O(1)$ *worst-case* lookup time.',
            difficulty: 'Exam-Level',
            hint: 'Use two tables $T_1, T_2$ and two hash functions $h_1, h_2$; each key resides at either $T_1[h_1(k)]$ or $T_2[h_2(k)]$.',
            solution: 'Cuckoo hashing uses two tables $T_1, T_2$ with independent hash functions $h_1, h_2$. Any key $x$ must be stored either in $T_1[h_1(x)]$ or $T_2[h_2(x)]$, so `search(x)` checks at most 2 slots: strict $O(1)$ worst-case lookup and deletion! On `insert(x)`, place $x$ in $T_1[h_1(x)]$; if occupied by $y$, evict $y$ to $T_2[h_2(y)]$, repeating until an empty slot is found or a cycle limit triggers rehashing ($O(1)$ amortized insertion for $\\alpha < 0.5$).',
          },
          {
            id: 14,
            text: 'Compare **Consistent Hashing** with standard $k \\bmod m$ hashing in distributed caching systems when a node is added or removed among $m$ servers storing $n$ keys.',
            difficulty: 'Exam-Level',
            hint: 'How many keys must move when $m$ changes to $m+1$?',
            solution: 'With $k \\bmod m$, changing $m$ to $m+1$ remaps almost $\\approx 100\\%$ ($\\frac{m}{m+1}$) of all keys, causing cache stampedes. Consistent hashing maps both servers and keys onto a ring $[0, 2^{32}-1]$, assigning each key clockwise to the next server. Adding or removing a server moves only $O(n / m)$ keys on average (minimal disruption).',
          },
          {
            id: 15,
            text: 'Explain **Bloom Filters**: how insertion and membership testing work, and why false positives occur while false negatives never occur.',
            difficulty: 'Exam-Level',
            hint: 'A bit array of size $m$ with $k$ independent hash functions sets $k$ bits to 1 on insert.',
            solution: 'A Bloom filter is an $m$-bit array initialized to 0 with $k$ hash functions $h_1, \\dots, h_k$. `insert(x)` sets bits $h_1(x), \\dots, h_k(x)$ to $1$. `contains(x)` returns True iff all $k$ bits are $1$. Since bits are never cleared, any inserted $x$ always has all $k$ bits set (zero false negatives). However, a non-member $y$ can have its $k$ bit positions incidentally set by a combination of other inserted keys, causing a false positive with probability $\\approx (1 - e^{-kn/m})^k$.',
          },
        ],
      },
      {
        id: 'cse-csl213-t6',
        title: 'Sorting Algorithms',
        order: 6,
        estimatedTime: 70,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: '2.8.1  QuickSort Algorithm',
            embedUrl: 'https://www.youtube.com/embed/7h1s2SojIRw?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=7h1s2SojIRw',
            duration: '13:43',
            instructor: 'Abdul Bari',
          },
          {
            platform: 'YouTube',
            title: '7.7 Merge Sort in Data Structure | Sorting Algorithms| DSA Full Course',
            embedUrl: 'https://www.youtube.com/embed/jlHkDBEumP0?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=jlHkDBEumP0',
            duration: '35:28',
            instructor: 'Jenny\'s Lectures CS IT',
          },
        ],
        quickFormulas: `- Comparison-sort lower bound: $\\Omega(n \\log n)$ (decision tree height $\\ge \\log_2(n!)$)
- Insertion Sort: Best $O(n)$, Worst $O(n^2)$, In-place, **Stable**
- Merge Sort: Worst $\\Theta(n \\log n)$, Aux space $\\Theta(n)$, **Stable**
- Quick Sort: Avg $\\Theta(n \\log n)$, Worst $\\Theta(n^2)$, Space $O(\\log n)$ avg, **Unstable**
- Heap Sort: Worst $\\Theta(n \\log n)$, Space $O(1)$, **Unstable**
- Counting / Radix Sort: $O(d(n + k))$ linear time for bounded-range integers`,
        lectureNotes: `## Sorting Algorithms, Stability, and Lower Bounds

Sorting rearranges $n$ elements into non-decreasing order. Sorting algorithms are classified by **time complexity**, **auxiliary space**, **in-place** property ($O(1)$ or $O(\\log n)$ stack space), **adaptivity** (faster on nearly sorted input), and **stability** (preserving relative order of equal keys).

### Quadratic Sorts ($O(n^2)$)
- **Insertion Sort**: Inserts each element into the sorted prefix. Runs in $\\Theta(n + I)$ where $I$ is the number of *inversions*, making it $O(n)$ on nearly sorted inputs and fast for small subarrays ($n \\le 32$, used in Timsort/Introsort). Stable and in-place.
- **Selection Sort**: Performs $\\Theta(n^2)$ comparisons always, but at most $n - 1$ swaps (useful when writes are expensive). Unstable.

### $O(n \\log n)$ Divide-and-Conquer & Heap Sorts
- **Merge Sort**: Splits array in half, recursively sorts, and merges in $\\Theta(n)$:
$$T(n) = 2T(n/2) + \\Theta(n) \\implies T(n) = \\Theta(n \\log n)$$
Guaranteed worst-case $O(n \\log n)$ and stable, but requires $\\Theta(n)$ auxiliary buffer.
- **Quick Sort**: Partitions around a pivot in $\\Theta(n)$ and recurses on both sides. Average case (or randomized pivot) is $\\Theta(n \\log n)$ with exceptional cache locality; worst case (sorted input with endpoint pivot) is $\\Theta(n^2)$. In-place ($O(\\log n)$ stack with tail-call elimination), unstable.
- **Heap Sort**: Builds a max-heap in $\\Theta(n)$ and extracts $n$ times in $\\Theta(n \\log n)$. Strictly $O(n \\log n)$ worst-case and $O(1)$ space, unstable.

### Decision-Tree Lower Bound & Linear-Time Sorts
Any comparison-based sort must distinguish among $n!$ permutations in a binary decision tree of height $h$:
$$2^h \\ge n! \\implies h \\ge \\log_2(n!) = \\Omega(n \\log n)$$
To beat $\\Omega(n \\log n)$, non-comparison sorts inspect key structure: **Counting Sort** runs in $\\Theta(n + k)$ for integers in $[0, k)$, and **Radix Sort** sorts $d$-digit base-$b$ numbers in $\\Theta(d(n + b))$ using a *stable* inner sort.

\`\`\`cpp
int lomutoPartition(int A[], int low, int high) {
    int pivot = A[high], i = low - 1;
    for (int j = low; j < high; ++j) {
        if (A[j] <= pivot) std::swap(A[++i], A[j]);
    }
    std::swap(A[i + 1], A[high]);
    return i + 1;
}
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Which of the following sorting algorithms are **stable** in their standard implementations: Insertion Sort, Selection Sort, Merge Sort, Quick Sort, Heap Sort?',
            difficulty: 'Easy',
            hint: 'Long-distance swaps usually break stability.',
            solution: 'Stable: **Insertion Sort** and **Merge Sort**. Unstable: Selection Sort, Quick Sort, and Heap Sort.',
          },
          {
            id: 2,
            text: 'What is the best-case time complexity of Insertion Sort, and on what kind of input does it occur?',
            difficulty: 'Easy',
            hint: 'How many shifts occur when the array is already sorted?',
            solution: '$\\Theta(n)$, occurring when the input is already sorted (each element makes 1 comparison and 0 shifts).',
          },
          {
            id: 3,
            text: 'How many swaps does Selection Sort perform in the worst case on an array of $n$ elements?',
            difficulty: 'Easy',
            hint: 'One swap per outer loop iteration.',
            solution: 'At most $n - 1$ swaps ($O(n)$ writes).',
          },
          {
            id: 4,
            text: 'Why is Quick Sort often faster in practice than Merge Sort despite having a worse worst-case complexity?',
            difficulty: 'Easy',
            hint: 'Think about memory allocation and CPU cache lines.',
            solution: 'Quick Sort operates in-place with sequential memory scans (excellent spatial cache locality) and avoids $\\Theta(n)$ auxiliary memory allocations/copies.',
          },
          {
            id: 5,
            text: 'When can Counting Sort beat the $\\Omega(n \\log n)$ sorting lower bound?',
            difficulty: 'Easy',
            hint: 'Does Counting Sort compare elements against each other?',
            solution: 'Counting Sort is not a comparison-based sort; it indexes directly by integer key value, running in $\\Theta(n + k)$ when keys lie in a small range $[0, k)$ ($k = O(n)$).',
          },
          {
            id: 6,
            text: 'Prove that the number of inversions in an array of $n$ distinct elements is at most $\\frac{n(n-1)}{2}$, and relate this to Insertion Sort\'s running time.',
            difficulty: 'Medium',
            hint: 'An inversion is a pair $(i, j)$ with $i < j$ and $A[i] > A[j]$; reverse-sorted input maximizes it.',
            solution: 'There are $\\binom{n}{2} = \\frac{n(n-1)}{2}$ pairs $(i, j)$ with $i < j$, achieved when the array is strictly decreasing. Each swap of adjacent out-of-order elements in Insertion Sort removes exactly 1 inversion, so Insertion Sort takes $\\Theta(n + I)$ time where $I$ is the inversion count.',
          },
          {
            id: 7,
            text: 'Show how to count the exact number of inversions in an array in $O(n \\log n)$ time.',
            difficulty: 'Medium',
            hint: 'Modify Merge Sort\'s merge step.',
            solution: 'During `merge(L, R)`: whenever `R[j] < L[i]`, `R[j]` forms an inversion with `L[i]` and ALL remaining elements `L[i..mid]` (since `L` is sorted), so add `(mid - i + 1)` to the inversion count. Total time matches Merge Sort: $\\Theta(n \\log n)$.',
          },
          {
            id: 8,
            text: 'Why MUST Radix Sort use a **stable** sorting algorithm (such as Counting Sort) for each digit pass when sorting from least-significant digit (LSD) to most-significant digit (MSD)?',
            difficulty: 'Medium',
            hint: 'Consider sorting `(21, 12, 22)` on the units digit first, then the tens digit.',
            solution: 'When sorting by a more significant digit $d_k$, elements with equal $d_k$ must retain the ordering already established by digits $d_1, \\dots, d_{k-1}$. An unstable digit sort would scramble that previously established lower-digit order.',
          },
          {
            id: 9,
            text: 'Trace Hoare vs. Lomuto partitioning on `[8, 3, 7, 1, 9, 4]` and explain why Hoare partitioning performs fewer swaps on average.',
            difficulty: 'Medium',
            hint: 'Hoare uses two pointers moving inward; Lomuto scans left-to-right.',
            solution: 'Lomuto (pivot `4`): scans all elements, swapping `3` and `1` to front then placing `4` at index 2 (`[3, 1, 4, 8, 9, 7]`, 3 swaps). Hoare moves `i` right and `j` left until `A[i] >= pivot` and `A[j] <= pivot`, swapping only genuinely out-of-partition pairs (up to 3x fewer swaps on average, and handles all-equal elements cleanly in $O(n \\log n)$ instead of Lomuto\'s $O(n^2)$).',
          },
          {
            id: 10,
            text: 'How can you modify Quick Sort so that its recursion stack depth is strictly $O(\\log n)$ even in the worst case?',
            difficulty: 'Medium',
            hint: 'Always recurse on the smaller partition first and iterate (tail-call) on the larger partition.',
            solution: 'After partitioning, compare the sizes of the left and right subarrays. Recursively call `quickSort` on the **smaller** half, then update `low`/`high` and loop on the **larger** half (tail-recursion elimination). Since the smaller half has size $\\le n/2$, stack depth is bounded by $\\lfloor \\log_2 n \\rfloor + 1 = O(\\log n)$.',
          },
          {
            id: 11,
            text: 'Prove the $\\Omega(n \\log n)$ comparison-sorting lower bound using Stirling\'s approximation on a decision tree.',
            difficulty: 'Exam-Level',
            hint: 'A binary tree of height $h$ has at most $2^h$ leaves, and each of the $n!$ permutations must be a distinct leaf.',
            solution: 'Every comparison sort on $n$ distinct keys corresponds to a binary decision tree where internal nodes are comparisons ($a_i \\le a_j$) and leaves are output permutations. Since all $n!$ permutations are possible outputs, the tree has at least $n!$ leaves. A binary tree of height $h$ has at most $2^h$ leaves, so $2^h \\ge n! \\implies h \\ge \\log_2(n!)$. Using $n! \\ge (n/e)^n$ (or taking the top $n/2$ terms $\\ge (n/2)^{n/2}$), $h \\ge \\frac{n}{2} \\log_2(n/2) = \\Omega(n \\log n)$.',
          },
          {
            id: 12,
            text: 'How can you sort an array of $n$ integers in the range $[0, n^3 - 1]$ in $O(n)$ worst-case time?',
            difficulty: 'Exam-Level',
            hint: 'Represent each integer in base $n$!',
            solution: 'Write each integer in base $n$. Since the maximum value is $n^3 - 1$, each integer has at most $d = 3$ base-$n$ digits (each in $[0, n-1]$). Run LSD Radix Sort with Counting Sort per digit: $d = 3$ passes, each taking $\\Theta(n + n) = \\Theta(n)$, giving $3 \\cdot \\Theta(n) = \\Theta(n)$ total time.',
          },
          {
            id: 13,
            text: 'Explain **Introsort** (used in C++ `std::sort`) and how it combines Quick Sort, Heap Sort, and Insertion Sort to achieve $O(n \\log n)$ worst-case time and high practical speed.',
            difficulty: 'Exam-Level',
            hint: 'Start with Quick Sort, track recursion depth limit $2 \\lfloor \\log_2 n \\rfloor$, and fall back.',
            solution: 'Introsort begins with Quick Sort (median-of-three pivot) for cache speed. It tracks recursion depth with budget $2 \\lfloor \\log_2 n \\rfloor$; if depth hits $0$ (adversarial input triggering $O(n^2)$ behavior), it switches that subarray to **Heap Sort** ($O(n \\log n)$ worst-case). Subarrays of size $\\le 16$ are finished with **Insertion Sort**. Result: $\\Theta(n \\log n)$ worst-case guarantee with Quick Sort\'s practical speed.',
          },
          {
            id: 14,
            text: 'Given an array of $n$ elements where every element is at most $k$ positions away from its final sorted position ($k$-sorted array), design an $O(n \\log k)$ sorting algorithm.',
            difficulty: 'Exam-Level',
            hint: 'The minimum element of the entire array must lie within the first $k + 1$ elements.',
            solution: 'Insert the first $k + 1$ elements into a Min-Heap ($O(k)$). Repeatedly extract the minimum to the output array and insert the next array element into the Min-Heap ($O(\\log k)$ per step). After scanning the array, drain the remaining $k$ elements from the Min-Heap. Total time $O(n \\log k)$, space $O(k)$.',
          },
          {
            id: 15,
            text: 'Prove that Randomized Quick Sort makes $O(n \\log n)$ expected comparisons on ANY input array of $n$ distinct elements.',
            difficulty: 'Exam-Level',
            hint: 'Compute the probability that elements $z_i$ and $z_j$ ($i < j$ in sorted order) are ever compared: iff one of them is the first pivot chosen from $\{z_i, \\dots, z_j\}$.',
            solution: 'Let $z_1 < z_2 < \\dots < z_n$ be the sorted elements. Elements $z_i$ and $z_j$ ($i < j$) are compared at most once, and ONLY if either $z_i$ or $z_j$ is chosen as a pivot before any element strictly between them in $Z_{ij} = \\{z_i, z_{i+1}, \\dots, z_j\\}$. Since pivots are chosen uniformly at random, all $j - i + 1$ elements in $Z_{ij}$ are equally likely to be chosen first, so $\\Pr[z_i \\text{ compared with } z_j] = \\frac{2}{j - i + 1}$. By linearity of expectation: $E[X] = \\sum_{i=1}^{n-1} \\sum_{j=i+1}^n \\frac{2}{j-i+1} = \\sum_{i=1}^{n-1} \\sum_{k=1}^{n-i} \\frac{2}{k+1} < 2n H_n = O(n \\log n)$.',
          },
        ],
      },
    ],
  },
  {
    id: 'cse-csl222',
    code: 'CSL222',
    name: 'Computer Organization',
    type: 'DC',
    ltp: [4, 0, 0],
    credits: 4,
    departmentId: 'cse',
    semesterNumber: 3,
    topics: [
      {
        id: 'cse-csl222-t1',
        title: 'Number Systems & Boolean Algebra',
        order: 1,
        estimatedTime: 60,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Decimal to Binary and Binary to Decimal Conversion',
            embedUrl: 'https://www.youtube.com/embed/AHQwhdz3tlg?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=AHQwhdz3tlg',
            duration: '16:17',
            instructor: 'Neso Academy',
          },
          {
            platform: 'YouTube',
            title: 'Lec 11: K-Map Minimization Explained | Introduction to Karnaugh Map | Digital Electronics',
            embedUrl: 'https://www.youtube.com/embed/y-aYzGdlM-8?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=y-aYzGdlM-8',
            duration: '4:44',
            instructor: 'Gate Smashers',
          },
        ],
        quickFormulas: `- $n$-bit 2's complement range: $[-2^{n-1},\\, 2^{n-1} - 1]$
- Signed 2's complement overflow: $C_{\\text{in}}(\\text{MSB}) \\oplus C_{\\text{out}}(\\text{MSB}) = 1$
- IEEE 754 Single Precision (32-bit): 1 sign, 8 exponent (bias $127$), 23 mantissa
- Value $= (-1)^S \\times (1.M)_2 \\times 2^{E - 127}$
- Consensus Theorem: $XY + X'Z + YZ = XY + X'Z$
- Universal Gates: NAND and NOR can each implement any Boolean function`,
        lectureNotes: `## Number Representation, IEEE 754, and Boolean Minimization

Digital computers represent all integers, floating-point numbers, and instructions as binary bit patterns manipulated via Boolean logic gates.

### Fixed-Point and Signed Integer Representations
An $n$-bit unsigned integer spans $[0, 2^n - 1]$. For signed integers, **2's complement** is universal because addition and subtraction share identical hardware and zero has a unique representation:
$$-X = \\overline{X} + 1 \\pmod{2^n}, \\qquad \\text{Range: } [-2^{n-1},\\, 2^{n-1} - 1]$$
Overflow occurs during 2's complement addition iff two numbers of the *same sign* yield a result of the *opposite sign*, equivalently $C_{n-1} \\oplus C_n = 1$ (carry-in to MSB differs from carry-out).

### IEEE 754 Floating-Point Standard
Single-precision (**32-bit**) stores 1 sign bit $S$, 8 biased exponent bits $E$ (bias $= 127$), and 23 fraction bits $M$:
- **Normalized ($1 \\le E \\le 254$)**: $(-1)^S \\times (1.M)_2 \\times 2^{E - 127}$
- **Subnormal ($E = 0, M \\neq 0$)**: $(-1)^S \\times (0.M)_2 \\times 2^{-126}$ (gradual underflow)
- **Specials**: $E=0, M=0$ is $\\pm 0$; $E=255, M=0$ is $\\pm \\infty$; $E=255, M \\neq 0$ is \`NaN\`.

### Boolean Algebra & Karnaugh Maps (K-Maps)
A Boolean function of $n$ variables has $2^{2^n}$ possible truth tables and is expressed canonically as a **Sum of Minterms** ($\\sum m(\\dots)$) or **Product of Maxterms** ($\\prod M(\\dots)$). Using Boolean axioms—notably Absorption ($X + XY = X$), De Morgan's Laws, and Consensus ($XY + X'Z + YZ = XY + X'Z$)—or **Karnaugh Maps (K-Maps)**, we group adjacent $1$-cells (in powers of $2$: $1, 2, 4, 8$) using Gray-code ordering to find minimal **Prime Implicants** and **Essential Prime Implicants**, yielding minimum two-level SOP/POS circuits.

\`\`\`verilog
// 4-bit 2's complement adder/subtractor with overflow detection in Verilog
module add_sub_4bit (
    input  [3:0] A, B,
    input        sub,       // 0 = add, 1 = subtract
    output [3:0] Sum,
    output       Overflow
);
    wire [3:0] B_eff = B ^ {4{sub}};
    wire [4:0] C;
    assign C[0] = sub;
    assign Sum  = A + B_eff + C[0];
    // Overflow when sign of A == sign of B_eff != sign of Sum
    assign Overflow = (A[3] == B_eff[3]) && (Sum[3] != A[3]);
endmodule
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Convert the decimal number $-43$ into an 8-bit 2\'s complement binary representation and hexadecimal.',
            difficulty: 'Easy',
            hint: 'First write $+43$ in 8-bit binary, then invert all bits and add 1.',
            solution: '$+43 = 00101011_2$. Invert: $11010100_2$. Add 1: $11010101_2 = \\text{0xD5}$.',
          },
          {
            id: 2,
            text: 'What is the range of representable integers in 16-bit signed 2\'s complement?',
            difficulty: 'Easy',
            hint: 'Use $[-2^{n-1}, 2^{n-1}-1]$ with $n = 16$.',
            solution: '$[-2^{15}, 2^{15} - 1] = [-32768, 32767]$.',
          },
          {
            id: 3,
            text: 'Simplify the Boolean expression $F(A, B, C) = A\'BC + AB\'C + ABC\' + ABC$ algebraically.',
            difficulty: 'Easy',
            hint: 'Duplicate $ABC$ or factor common terms.',
            solution: '$F = BC(A\'+A) + AC(B\'+B) + AB(C\'+C) = BC + AC + AB$ (Majority function).',
          },
          {
            id: 4,
            text: 'How many distinct Boolean functions of $n = 3$ variables exist?',
            difficulty: 'Easy',
            hint: 'Truth table has $2^3 = 8$ rows, each assigned 0 or 1.',
            solution: '$2^{2^3} = 2^8 = 256$.',
          },
          {
            id: 5,
            text: 'Represent $+13.625$ in IEEE 754 single-precision (32-bit) floating-point format (hexadecimal).',
            difficulty: 'Easy',
            hint: '$13.625 = 1101.101_2 = 1.101101_2 \\times 2^3$.',
            solution: 'Sign $S = 0$. Biased exponent $E = 3 + 127 = 130 = 10000010_2$. Mantissa $M = 10110100000000000000000_2$. Bits: `0 10000010 1011010...0` $= \\text{0x415A0000}$.',
          },
          {
            id: 6,
            text: 'Minimize $F(A, B, C, D) = \\sum m(0, 1, 2, 5, 8, 9, 10) + d(4, 12)$ using a K-Map.',
            difficulty: 'Medium',
            hint: 'Look for a group of 4 covering $0, 1, 8, 9$ ($B\'C\'$) and another covering $0, 2, 8, 10$ ($B\'D\'$), plus $1, 5$ or $4, 5, 12, ?$.',
            solution: 'Group of 4: $m(0,1,8,9) \\to B\'C\'$. Group of 4: $m(0,2,8,10) \\to B\'D\'$. For $m(5)$: pair with don\'t-care $d(4)$ and $m(1)$ or $m(0,1,4,5) \\to A\'C\'$! With $m(0,1,4,5)$ ($A\'C\'$), all minterms $0,1,2,5,8,9,10$ are covered: $F = B\'C\' + B\'D\' + A\'C\'$ (or $B\'D\' + A\'C\' + B\'C\'$).',
          },
          {
            id: 7,
            text: 'Implement $F = AB + CD$ using ONLY 2-input NAND gates (minimum gate count).',
            difficulty: 'Medium',
            hint: 'Double negate $AB + CD$ and apply De Morgan\'s law.',
            solution: '$F = \\overline{\\overline{AB + CD}} = \\overline{\\overline{AB} \\cdot \\overline{CD}}$. This requires exactly **3** 2-input NAND gates: $G_1 = \\text{NAND}(A, B)$, $G_2 = \\text{NAND}(C, D)$, $F = \\text{NAND}(G_1, G_2)$.',
          },
          {
            id: 8,
            text: 'Perform the 8-bit 2\'s complement operation $(-75) + (-60)$ and check whether signed overflow occurs.',
            difficulty: 'Medium',
            hint: 'Sum is $-135$; check against $[-128, 127]$.',
            solution: '$-75 = 10110101_2$, $-60 = 11000100_2$. Adding: $10110101 + 11000100 = (1)\\,01111001_2$. Carry-in to MSB is $0$, carry-out is $1$ ($C_{\\text{in}} \\oplus C_{\\text{out}} = 1$), and two negative inputs produced a positive MSB (`0`). Signed overflow occurred!',
          },
          {
            id: 9,
            text: 'Decode the IEEE 754 single-precision hex word `0xC1C80000` into its decimal value.',
            difficulty: 'Medium',
            hint: '`0xC1C80000` in binary starts with `1 10000011 1001000...`.',
            solution: '`C` = `1100`, `1` = `0001`, `C` = `1100`, `8` = `1000`. $S = 1$ (negative). $E = 10000011_2 = 131$, so true exponent $= 131 - 127 = 4$. $M = 1001000\\dots_2 \\implies 1.1001_2 = 1 + 0.5 + 0.0625 = 1.5625$. Value $= -1.5625 \\times 2^4 = -25.0$.',
          },
          {
            id: 10,
            text: 'Identify all Prime Implicants (PIs) and Essential Prime Implicants (EPIs) of $F(W, X, Y, Z) = \\sum m(0, 2, 3, 5, 7, 8, 9, 10, 11, 13, 15)$.',
            difficulty: 'Medium',
            hint: 'Check which minterms are covered by only one maximal group in the 4-variable K-Map.',
            solution: 'Maximal groups (PIs): $XZ$ ($m(5,7,13,15)$), $W\'Z$? No, $m(3,7,11,15) \\to YZ$; $X\'Y$ ($m(2,3,10,11)$); $X\'Z\'$ ($m(0,2,8,10)$); $WX\'$ ($m(8,9,10,11)$); $WZ$ ($m(9,11,13,15)$). EPIs: $m(5)$ is only in $XZ$; $m(0)$ is only in $X\'Z\'$. Together $XZ + X\'Z\' + WX\' + YZ$ (or $X\'Y$) covers all minterms.',
          },
          {
            id: 11,
            text: 'Prove that a 4-input Boolean function $F(A,B,C,D)$ is **self-dual** iff for every minterm $m_i$, exactly one of $m_i$ and $m_{15-i}$ is in the on-set, and count the total number of 4-variable self-dual functions.',
            difficulty: 'Exam-Level',
            hint: '$F$ is self-dual iff $F(A,B,C,D) = \\overline{F(\\overline{A},\\overline{B},\\overline{C},\\overline{D})}$.',
            solution: 'Complementing all 4 inputs maps minterm index $i$ to bitwise complement $15 - i$. Self-duality requires $F(i) = \\overline{F(15-i)}$, meaning each complementary pair $\{i, 15-i\}$ has one $1$ and one $0$. Among $2^4 = 16$ rows, there are $16/2 = 8$ independent pairs, each chosen in $2$ ways: $2^8 = 256$ self-dual functions.',
          },
          {
            id: 12,
            text: 'Explain why IEEE 754 floating-point uses a **biased** exponent ($E - 127$) rather than 2\'s complement for the exponent field.',
            difficulty: 'Exam-Level',
            hint: 'Think about comparing two positive floating-point numbers as raw unsigned 32-bit integers.',
            solution: 'With a biased exponent placed in the upper bits (below the sign bit) and the mantissa in the lower bits, the lexicographical bit order of positive IEEE 754 floats matches their numerical order! Thus hardware (or integer `memcmp`) can compare two positive floats using a single unsigned integer comparator.',
          },
          {
            id: 13,
            text: 'What is the smallest positive normal number and smallest positive subnormal number in IEEE 754 single precision, and what is the ULP (Unit in the Last Place) around $1.0$?',
            difficulty: 'Exam-Level',
            hint: 'Smallest normal has $E=1, M=0$; smallest subnormal has $E=0, M=2^{-23}$.',
            solution: 'Smallest positive normal: $1.0 \\times 2^{1 - 127} = 2^{-126} \\approx 1.175 \\times 10^{-38}$. Smallest positive subnormal: $2^{-23} \\times 2^{-126} = 2^{-149} \\approx 1.4 \\times 10^{-45}$. ULP at $1.0$ ($E=127$): $2^{-23} \\approx 1.192 \\times 10^{-7}$.',
          },
          {
            id: 14,
            text: 'In a 32-bit float, what is the largest consecutive integer $N$ such that all integers $0, 1, \\dots, N$ can be represented **exactly** without rounding?',
            difficulty: 'Exam-Level',
            hint: 'An integer requires exact representation up to 24 bits of significand ($1 + 23$ mantissa bits).',
            solution: 'Single precision has $24$ bits of significand precision. All integers up to $2^{24} = 16{,}777{,}216$ are exact! At $2^{24} + 1 = 16{,}777{,}217$, the spacing (ULP) becomes $2^{24-23} = 2$, so $2^{24} + 1$ cannot be represented exactly (it rounds to $2^{24}$).',
          },
          {
            id: 15,
            text: 'Using Quine-McCluskey or K-Map, find the minimal POS (Product of Sums) expression for $F(A,B,C,D) = \\sum m(0, 1, 2, 5, 8, 9, 10)$.',
            difficulty: 'Exam-Level',
            hint: 'Group the $0$s ($\\overline{F}$ maxterms: $3, 4, 6, 7, 11, 12, 13, 14, 15$) and complement.',
            solution: 'Zeros of $F$: $m(3,4,6,7,11,12,13,14,15)$. Grouping zeros: $m(4,6,12,14) \\to B\\overline{D}$; $m(12,13,14,15) \\to AB$; $m(3,7,11,15) \\to CD$; $m(6,7,14,15) \\to BC$.Wait: check $m(4,5,6,7)$? No, $m(5)=1$. So $\\overline{F} = AB + BC + CD + B\\overline{D}$ (covers $12,13,14,15$; $6,7,14,15$; $3,7,11,15$; $4,6,12,14$). Wait: $m(4)$ is covered by $B\\overline{D}$; $m(13)$ by $AB$. Complementing $\\overline{F}$ via De Morgan gives minimal POS: $F = (\\overline{A}+\\overline{B})(\\overline{B}+\\overline{C})(\\overline{C}+\\overline{D})(\\overline{B}+D)$.',
          },
        ],
      },
      {
        id: 'cse-csl222-t2',
        title: 'Combinational Circuits',
        order: 2,
        estimatedTime: 60,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Full Adder Implementation using Decoder',
            embedUrl: 'https://www.youtube.com/embed/u863cwgdlnA?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=u863cwgdlnA',
            duration: '5:50',
            instructor: 'Neso Academy',
          },
          {
            platform: 'YouTube',
            title: 'Lec -15: Half Adder | Combinational Circuits |Digital Electronics',
            embedUrl: 'https://www.youtube.com/embed/zm71wFsj-fs?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=zm71wFsj-fs',
            duration: '5:45',
            instructor: 'Gate Smashers',
          },
        ],
        quickFormulas: `- Half Adder: $S = A \\oplus B$, $C = AB$
- Full Adder: $S = A \\oplus B \\oplus C_{\\text{in}}$, $C_{\\text{out}} = AB + C_{\\text{in}}(A \\oplus B)$
- Carry-Lookahead Adder (CLA): $G_i = A_i B_i$, $P_i = A_i \\oplus B_i$, $C_{i+1} = G_i + P_i C_i$
- $2^n : 1$ Multiplexer can implement any Boolean function of $n+1$ variables (with 1 inverter)
- $n : 2^n$ Decoder generates all $2^n$ minterms simultaneously`,
        lectureNotes: `## Combinational Logic Design and Arithmetic Circuits

A **combinational circuit** has outputs that depend *solely* on its current inputs (no memory or feedback). Design proceeds from truth table $\\to$ K-Map minimization $\\to$ gate-level implementation.

### Arithmetic Circuits: Adders and Carry-Lookahead
- **Half Adder (HA)**: Adds 2 bits: $S = A \\oplus B$, $C = A \\cdot B$.
- **Full Adder (FA)**: Adds 3 bits ($A, B, C_{\\text{in}}$): $S = A \\oplus B \\oplus C_{\\text{in}}$, $C_{\\text{out}} = AB + BC_{\\text{in}} + AC_{\\text{in}}$.
- **Ripple-Carry Adder (RCA)**: Chains $n$ FAs; carry propagation delay is $\\Theta(n)$ gate delays ($2n$ gate levels).
- **Carry-Lookahead Adder (CLA)**: Computes carries in $O(1)$ two-level logic (or $O(\\log n)$ hierarchical blocks) using **Generate** ($G_i = A_i B_i$) and **Propagate** ($P_i = A_i \\oplus B_i$):
$$C_{i+1} = G_i + P_i C_i \\implies C_2 = G_1 + P_1 G_0 + P_1 P_0 C_0$$

### Multiplexers, Demultiplexers, Decoders, and Encoders
- **Multiplexer ($2^n : 1$ MUX)**: Selects one of $2^n$ data inputs via $n$ select lines: $Y = \\sum_{i=0}^{2^n-1} m_i D_i$. Because it embeds a minterm expansion, a $2^n : 1$ MUX implements *any* $n$-variable function directly (tie $D_i \\in \\{0, 1\\}$) and *any* $(n+1)$-variable function by feeding the $(n+1)$-th variable (or its complement) into $D_i$.
- **Decoder ($n : 2^n$)**: Asserts the single output line matching the $n$-bit binary input. With an **Enable** pin, decoders cascade to build larger decoders or act as demultiplexers. Any Boolean function is realized by OR-ing the decoder's minterm outputs.
- **Priority Encoder**: Outputs the binary index of the highest-priority active input line along with a \`Valid\` bit.

\`\`\`verilog
// 4-bit Carry-Lookahead Logic Block
module cla_4bit (
    input  [3:0] G, P,
    input        C0,
    output [4:1] C
);
    assign C[1] = G[0] | (P[0] & C0);
    assign C[2] = G[1] | (P[1] & G[0]) | (P[1] & P[0] & C0);
    assign C[3] = G[2] | (P[2] & G[1]) | (P[2] & P[1] & G[0]) | (P[2] & P[1] & P[0] & C0);
    assign C[4] = G[3] | (P[3] & G[2]) | (P[3] & P[2] & G[1]) | (P[3] & P[2] & P[1] & G[0])
                | (P[3] & P[2] & P[1] & P[0] & C0);
endmodule
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'How many Half Adders and OR gates are needed to build one Full Adder?',
            difficulty: 'Easy',
            hint: 'Split $A + B + C_{\\text{in}}$ into $(A + B) + C_{\\text{in}}$.',
            solution: '$2$ Half Adders and $1$ OR gate.',
          },
          {
            id: 2,
            text: 'How many select lines does a $64 : 1$ Multiplexer require?',
            difficulty: 'Easy',
            hint: 'Solve $2^n = 64$.',
            solution: '$\\log_2(64) = 6$ select lines.',
          },
          {
            id: 3,
            text: 'How many $2 : 1$ Multiplexers are required to construct a $16 : 1$ Multiplexer?',
            difficulty: 'Easy',
            hint: 'Form a binary tree of $2:1$ MUXes: $8 + 4 + 2 + 1$.',
            solution: '$16 - 1 = 15$ two-to-one MUXes.',
          },
          {
            id: 4,
            text: 'What Boolean function does a $2:1$ MUX implement when select is $A$, input $D_0 = B$, and input $D_1 = \\overline{B}$?',
            difficulty: 'Easy',
            hint: 'Expand $Y = \\overline{A} D_0 + A D_1$.',
            solution: '$Y = \\overline{A}B + A\\overline{B} = A \\oplus B$ (XOR gate).',
          },
          {
            id: 5,
            text: 'How many $3 : 8$ Decoders (with Enable inputs) are needed to construct a $6 : 64$ Decoder without extra logic gates?',
            difficulty: 'Easy',
            hint: 'One $3:8$ decoder selects among eight downstream $3:8$ decoders.',
            solution: '$1 + 8 = 9$ decoders.',
          },
          {
            id: 6,
            text: 'Implement $F(A, B, C, D) = \\sum m(0, 1, 3, 4, 8, 9, 15)$ using an $8 : 1$ Multiplexer with select lines $A, B, C$ and data inputs driven by $0, 1, D, \\overline{D}$.',
            difficulty: 'Medium',
            hint: 'Pair minterms $(2i, 2i+1)$ for each $(A,B,C)$ combination $i = 0..7$.',
            solution: '$i=0 (0,1)$: both $1 \\implies D_0=1$. $i=1 (2,3)$: only $3 \\implies D_1=D$. $i=2 (4,5)$: only $4 \\implies D_2=\\overline{D}$. $i=3 (6,7)$: neither $\\implies D_3=0$. $i=4 (8,9)$: both $1 \\implies D_4=1$. $i=5 (10,11)$: $0 \\implies D_5=0$. $i=6 (12,13)$: $0 \\implies D_6=0$. $i=7 (14,15)$: only $15 \\implies D_7=D$.',
          },
          {
            id: 7,
            text: 'If each basic gate (AND, OR, XOR) has a delay of $\\tau = 2\\text{ ns}$, compare the worst-case addition delay of a 16-bit Ripple-Carry Adder vs. a 4-bit-block Carry-Lookahead Adder (assuming 2-level CLA per 4-bit block, rippled between blocks).',
            difficulty: 'Medium',
            hint: 'In RCA, each stage adds $2\\tau$ carry delay; in CLA, each 4-bit block computes its carry-out in $2\\tau$.',
            solution: 'RCA: $C_1$ takes $2\\tau$, $C_{16}$ takes $16 \\times 2\\tau = 32\\tau = 64\\text{ ns}$ (plus XOR sum = $64\\text{ ns}$). 4-bit CLA blocks: $G_i, P_i$ take $1\\tau$, block $C_4, C_8, C_{12}, C_{16}$ take $2\\tau$ per block $= 8\\tau$, final sum XOR takes $1\\tau \\implies 10\\tau = 20\\text{ ns}$ (over $3\\times$ faster).',
          },
          {
            id: 8,
            text: 'Design a 4-bit Binary-to-Gray code converter using minimal logic gates.',
            difficulty: 'Medium',
            hint: 'Write $G_3 = B_3$, and $G_i = B_{i+1} \\oplus B_i$ for $i = 2, 1, 0$.',
            solution: '$G_3 = B_3$, $G_2 = B_3 \\oplus B_2$, $G_1 = B_2 \\oplus B_1$, $G_0 = B_1 \\oplus B_0$. Requires exactly 3 XOR gates.',
          },
          {
            id: 9,
            text: 'Why can a $4 : 1$ MUX implement ANY 3-variable Boolean function, and can it implement EVERY 4-variable Boolean function?',
            difficulty: 'Medium',
            hint: 'A $4:1$ MUX has 2 select lines and 4 data inputs.',
            solution: 'With 2 select lines, any 3-variable function reduces to $0, 1, C, \\overline{C}$ on each of the 4 data inputs (always possible). For 4 variables, each data input becomes a 2-variable function of $(C,D)$, which cannot be generated just from $\{0, 1, C, \\overline{C}, D, \\overline{D}\}$ without extra gates (e.g., $C \\oplus D$).',
          },
          {
            id: 10,
            text: 'Design a 2-bit Magnitude Comparator ($A = A_1 A_0$, $B = B_1 B_0$) giving outputs $A > B$, $A = B$, and $A < B$.',
            difficulty: 'Medium',
            hint: 'Define $x_i = \\overline{A_i \\oplus B_i}$ (XNOR).',
            solution: '$E = (A=B) = x_1 x_0$. $G = (A>B) = A_1 \\overline{B_1} + x_1 A_0 \\overline{B_0}$. $L = (A<B) = \\overline{A_1} B_1 + x_1 \\overline{A_0} B_0$ (or $\\overline{E + G}$).',
          },
          {
            id: 11,
            text: 'What is a **static-1 hazard** in a combinational circuit? Identify the hazard in $F = AB + \\overline{A}C$ when $B=C=1$ and $A$ transitions $1 \\to 0$, and show how to eliminate it.',
            difficulty: 'Exam-Level',
            hint: 'Add the redundant consensus term $BC$ to bridge adjacent 1s on the K-Map.',
            solution: 'A static-1 hazard is a momentary $1 \\to 0 \\to 1$ glitch caused by unequal path delays when an input changes and the output should stay $1$. When $B=C=1$ and $A: 1 \\to 0$, $AB$ turns off before $\\overline{A}C$ turns on (due to inverter delay), dipping $F$ to $0$. Adding the consensus term $BC$ ($F = AB + \\overline{A}C + BC$) keeps $F = 1$ continuously across the transition.',
          },
          {
            id: 12,
            text: 'Implement a Full Adder using the minimum number of $4 : 1$ Multiplexers.',
            difficulty: 'Exam-Level',
            hint: 'Use $A, B$ as select lines and express $S$ and $C_{\\text{out}}$ in terms of $\{0, 1, C_{\\text{in}}, \\overline{C_{\\text{in}}}\}$.',
            solution: 'Using $2$ four-to-one MUXes (select lines $A, B$): For Sum $S$: $(0,0) \\to C_{\\text{in}}, (0,1) \\to \\overline{C_{\\text{in}}}, (1,0) \\to \\overline{C_{\\text{in}}}, (1,1) \\to C_{\\text{in}}$. For Carry $C_{\\text{out}}$: $(0,0) \\to 0, (0,1) \\to C_{\\text{in}}, (1,0) \\to C_{\\text{in}}, (1,1) \\to 1$. (Plus 1 inverter for $\\overline{C_{\\text{in}}}$).',
          },
          {
            id: 13,
            text: 'Design a BCD-to-Excess-3 code converter and derive the simplified SOP equation for the MSB output $E_3$.',
            difficulty: 'Exam-Level',
            hint: 'Inputs $10..15$ are don\'t-cares; Excess-3 adds $3$ ($0011_2$) to valid BCD $0..9$.',
            solution: '$E_3 = 1$ for BCD inputs $5, 6, 7, 8, 9$ ($0101$ to $1001$), with $10..15$ as don\'t-cares. K-Map minimization yields $E_3 = A + BC + BD = A + B(C + D)$.',
          },
          {
            id: 14,
            text: 'Compare PLA (Programmable Logic Array) and PAL (Programmable Array Logic) architectures when implementing multiple multi-variable Boolean functions.',
            difficulty: 'Exam-Level',
            hint: 'Which plane (AND vs. OR) is programmable in each?',
            solution: 'A **PLA** has both a programmable AND array and a programmable OR array, allowing product terms to be shared across multiple outputs (maximum flexibility, slightly slower/costlier). A **PAL** has a programmable AND array and a *fixed* OR array, making it faster and simpler but unable to share product terms between different OR-gate outputs.',
          },
          {
            id: 15,
            text: 'Construct a 4-bit Carry-Save Adder (CSA) tree step to add three 4-bit numbers $X, Y, Z$ simultaneously and explain its advantage in hardware multipliers.',
            difficulty: 'Exam-Level',
            hint: 'Each bit position uses an independent Full Adder producing a Sum vector $S$ and Carry vector $C$ without carry propagation.',
            solution: 'A CSA runs $n$ independent Full Adders in parallel (one per bit $i$): $S_i = X_i \\oplus Y_i \\oplus Z_i$ and $C_{i+1} = X_i Y_i + Y_i Z_i + X_i Z_i$. This reduces 3 operands to 2 operands $(S, C)$ in $O(1)$ gate delay (1 FA delay) instead of $O(n)$, making Wallace-tree multipliers take $O(\\log n)$ delay to sum $n$ partial products.',
          },
        ],
      },
      {
        id: 'cse-csl222-t3',
        title: 'Sequential Circuits',
        order: 3,
        estimatedTime: 65,
        examTags: ['sessional-1', 'sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Introduction to SR Flip Flop',
            embedUrl: 'https://www.youtube.com/embed/HZg7fNu-l24?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=HZg7fNu-l24',
            duration: '8:23',
            instructor: 'Neso Academy',
          },
          {
            platform: 'YouTube',
            title: 'Lec - 41:Introduction to Counters | Digital Electronics',
            embedUrl: 'https://www.youtube.com/embed/Mxfsl5dhsyo?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=Mxfsl5dhsyo',
            duration: '14:18',
            instructor: 'Gate Smashers',
          },
        ],
        quickFormulas: `- Characteristic Equations:
  - D Flip-Flop: $Q(t+1) = D$
  - T Flip-Flop: $Q(t+1) = T \\oplus Q(t)$
  - SR Flip-Flop: $Q(t+1) = S + \\overline{R}Q(t)$ ($SR = 0$)
  - JK Flip-Flop: $Q(t+1) = J\\overline{Q(t)} + \\overline{K}Q(t)$
- Max Clock Frequency: $f_{\\max} = \\frac{1}{t_{cq} + t_{\\text{comb,max}} + t_{\\text{setup}} - t_{\\text{skew}}}$
- Hold-Time Constraint: $t_{cq,\\min} + t_{\\text{comb,min}} \\ge t_{\\text{hold}} + t_{\\text{skew}}$
- Mod-$N$ counter requires $\\lceil \\log_2 N \\rceil$ flip-flops`,
        lectureNotes: `## Latches, Flip-Flops, Counters, and Finite State Machines

Unlike combinational circuits, **sequential circuits** contain memory elements whose outputs depend on both current inputs and past history (stored as internal *state*).

### Latches vs. Edge-Triggered Flip-Flops
A **latch** is level-sensitive (transparent whenever \`Enable = 1\`), whereas a **flip-flop** is edge-triggered (samples inputs only at a rising or falling clock transition). Level-triggered JK latches suffer the **race-around condition** when $J = K = 1$ and clock pulse width $t_p > t_{pd}$, causing continuous toggling; this is eliminated by **Master-Slave** or edge-triggered designs.

| Flip-Flop | Characteristic Equation $Q^+$ | Excitation ($0\\to 0, 0\\to 1, 1\\to 0, 1\\to 1$) |
| :--- | :--- | :--- |
| **SR** | $S + \\overline{R}Q$ ($SR=0$) | $0X,\\; 10,\\; 01,\\; X0$ |
| **JK** | $J\\overline{Q} + \\overline{K}Q$ | $0X,\\; 1X,\\; X1,\\; X0$ |
| **D** | $D$ | $0,\\; 1,\\; 0,\\; 1$ |
| **T** | $T \\oplus Q$ | $0,\\; 1,\\; 1,\\; 0$ |

### Registers, Counters, and Timing Constraints
- **Ripple (Asynchronous) Counter**: Each flip-flop clocks the next; cumulative propagation delay limits clock speed.
- **Synchronous Counter**: All flip-flops share one common clock; next-state logic is derived from excitation tables and K-Maps.
- **Static Timing Analysis**: Setup time ($t_{\\text{su}}$) requires data to stabilize *before* the clock edge ($T_{\\text{clk}} \\ge t_{cq} + t_{\\text{comb}} + t_{\\text{su}}$); hold time ($t_h$) requires data to remain stable *after* the clock edge ($t_{cq,\\min} + t_{\\text{comb,min}} \\ge t_h$). Hold violations cannot be fixed by slowing the clock!

### Mealy vs. Moore Finite State Machines
In a **Moore FSM**, outputs depend solely on the current state (glitch-free, synchronous, may need one extra state). In a **Mealy FSM**, outputs depend on both current state and inputs (responds immediately in the same cycle, typically fewer states).

\`\`\`verilog
// Synchronous Mod-6 Up Counter in Verilog
module mod6_counter (
    input            clk, rst,
    output reg [2:0] q
);
    always @(posedge clk) begin
        if (rst || q == 3'd5)
            q <= 3'd0;
        else
            q <= q + 3'd1;
    end
endmodule
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Write the characteristic equation and excitation table of a JK Flip-Flop.',
            difficulty: 'Easy',
            hint: 'JK sets when $J=1, K=0$, resets when $J=0, K=1$, holds on $00$, toggles on $11$.',
            solution: 'Characteristic equation: $Q(t+1) = J\\overline{Q} + \\overline{K}Q$. Excitation table ($Q \\to Q^+$): $0\\to 0: (0,X)$, $0\\to 1: (1,X)$, $1\\to 0: (X,1)$, $1\\to 1: (X,0)$.',
          },
          {
            id: 2,
            text: 'How many flip-flops are required to design a Mod-$12$ counter, and how many unused states exist?',
            difficulty: 'Easy',
            hint: 'Find smallest $n$ with $2^n \\ge 12$.',
            solution: '$\\lceil \\log_2 12 \\rceil = 4$ flip-flops ($2^4 = 16$ total states). Unused states $= 16 - 12 = 4$.',
          },
          {
            id: 3,
            text: 'Convert a D flip-flop into a T flip-flop using minimal external logic.',
            difficulty: 'Easy',
            hint: 'Set $D = Q^+$ from the T flip-flop characteristic equation.',
            solution: 'Connect $D = T \\oplus Q$ using one 2-input XOR gate.',
          },
          {
            id: 4,
            text: 'What is the output frequency of a 4-bit binary ripple counter driven by a $16\\text{ MHz}$ clock?',
            difficulty: 'Easy',
            hint: 'Each flip-flop stage divides frequency by 2; 4 stages divide by $2^4$.',
            solution: '$16\\text{ MHz} / 2^4 = 16 / 16 = 1\\text{ MHz}$ at the MSB ($Q_3$).',
          },
          {
            id: 5,
            text: 'State the key structural difference between a Moore state machine and a Mealy state machine.',
            difficulty: 'Easy',
            hint: 'Look at what inputs drive the output combinational logic.',
            solution: 'Moore FSM outputs depend ONLY on the current state; Mealy FSM outputs depend on BOTH current state and current external inputs.',
          },
          {
            id: 6,
            text: 'Explain the **race-around condition** in a level-triggered JK latch and list two ways to eliminate it.',
            difficulty: 'Medium',
            hint: 'What happens when $J=K=1$ and the clock stays HIGH longer than the flip-flop propagation delay?',
            solution: 'When $J=K=1$ and $CLK=1$, the output toggles after delay $t_{pd}$. If pulse width $t_p > t_{pd}$, the new output feeds back while $CLK=1$, causing repeated uncontrolled toggling. Elimination: (1) use **edge-triggered** flip-flops, or (2) use a **Master-Slave** JK flip-flop (or enforce $t_p < t_{pd}$).',
          },
          {
            id: 7,
            text: 'Design a synchronous Mod-6 counter ($0 \\to 1 \\to 2 \\to 3 \\to 4 \\to 5 \\to 0$) using T flip-flops ($Q_2 Q_1 Q_0$).',
            difficulty: 'Medium',
            hint: 'Use T excitation ($T_i = Q_i \\oplus Q_i^+$) with states $6, 7$ as don\'t-cares.',
            solution: 'Transitions give: $T_0 = 1$ (always toggles). $Q_1$ toggles at $1 \\to 2$ and $3 \\to 4$, NOT at $5 \\to 0$: $T_1 = Q_0 \\overline{Q_2}$. $Q_2$ toggles at $3 \\to 4$ and $5 \\to 0$: $T_2 = Q_1 Q_0 + Q_2 Q_0 = Q_0(Q_1 + Q_2)$.',
          },
          {
            id: 8,
            text: 'Given $t_{cq} = 3\\text{ ns}$, combinational critical path $t_{\\text{comb}} = 11\\text{ ns}$, $t_{\\text{setup}} = 2\\text{ ns}$, $t_{\\text{hold}} = 1\\text{ ns}$, and zero skew, find the maximum clock frequency and verify if the hold constraint is met (assume $t_{cq,\\min} = 2\\text{ ns}$, $t_{\\text{comb,min}} = 1\\text{ ns}$).',
            difficulty: 'Medium',
            hint: 'Check $T_{\\min} = t_{cq} + t_{\\text{comb}} + t_{\\text{setup}}$.',
            solution: 'Min period $T_{\\min} = 3 + 11 + 2 = 16\\text{ ns}$, so $f_{\\max} = 1 / 16\\text{ ns} = 62.5\\text{ MHz}$. Hold check: $t_{cq,\\min} + t_{\\text{comb,min}} = 2 + 1 = 3\\text{ ns} \\ge t_{\\text{hold}} = 1\\text{ ns}$, satisfied.',
          },
          {
            id: 9,
            text: 'Convert a JK flip-flop into a D flip-flop and an SR flip-flop into a JK flip-flop.',
            difficulty: 'Medium',
            hint: 'Match characteristic equations.',
            solution: 'JK to D: connect $J = D$ and $K = \\overline{D}$. SR to JK: set $S = J\\overline{Q}$ and $R = KQ$ (guarantees $SR = 0$ even when $J=K=1$).',
          },
          {
            id: 10,
            text: 'How many distinct states does a 4-bit Ring Counter have vs. a 4-bit Johnson (twisted-ring) Counter?',
            difficulty: 'Medium',
            hint: 'Ring feeds $Q_3$ back to $D_0$; Johnson feeds $\\overline{Q_3}$ back to $D_0$.',
            solution: '4-bit Ring Counter: $n = 4$ valid states. 4-bit Johnson Counter: $2n = 8$ valid states.',
          },
          {
            id: 11,
            text: 'Design a minimal **Mealy** FSM (state diagram and state table) that detects the overlapping serial bit pattern `1011` on input $X$, asserting $Z = 1$ on the cycle the final `1` arrives.',
            difficulty: 'Exam-Level',
            hint: 'Use 4 states representing longest matched prefix: $S_0$ (none), $S_1$ (`1`), $S_2$ (`10`), $S_3$ (`101`).',
            solution: 'States: $S_0$ (empty), $S_1$ (`1`), $S_2$ (`10`), $S_3$ (`101`). Transitions $(X=0 / X=1)$: $S_0 \\to S_0/0, S_1/0$; $S_1 \\to S_2/0, S_1/0$; $S_2 \\to S_0/0, S_3/0$; $S_3 \\to S_2/0$ (suffix `10`!), $S_1/1$ (overlapping `1` starts next `1011` and outputs $Z=1$). Minimum $4$ states.',
          },
          {
            id: 12,
            text: 'A 4-bit synchronous counter has a positive clock skew of $t_{\\text{skew}} = +2.5\\text{ ns}$ (receiving FF gets clock later than launching FF), $t_{cq,\\min} = 1\\text{ ns}$, $t_{\\text{comb,min}} = 1\\text{ ns}$, $t_{\\text{hold}} = 1.5\\text{ ns}$. Does a hold violation occur? Can lowering clock frequency fix it?',
            difficulty: 'Exam-Level',
            hint: 'Positive skew tightens the hold requirement: $t_{cq,\\min} + t_{\\text{comb,min}} \\ge t_{\\text{hold}} + t_{\\text{skew}}$.',
            solution: 'Data arrives at $1 + 1 = 2\\text{ ns}$, but required hold window after skewed capture clock is $1.5 + 2.5 = 4.0\\text{ ns}$. Since $2.0 < 4.0$, a **hold violation** ($2.0\\text{ ns}$ deficit) occurs! Lowering clock frequency does NOT fix hold violations because hold depends only on the same single clock edge; buffers must be inserted in the combinational path or clock skew reduced.',
          },
          {
            id: 13,
            text: 'Determine the sequence generated by a 3-bit Linear Feedback Shift Register (LFSR) with $Q_2^+=Q_1$, $Q_1^+=Q_0$, $Q_0^+ = Q_2 \\oplus Q_0$ starting from `001`. What is its period?',
            difficulty: 'Exam-Level',
            hint: 'Trace `(Q2, Q1, Q0) -> (Q1, Q0, Q2 ^ Q0)` until returning to `001`.',
            solution: '`001 -> 011 -> 111 -> 110 -> 101 -> 010 -> 100 -> 001`. It visits all $2^3 - 1 = 7$ non-zero states, so it is a maximal-length LFSR with period $7$.',
          },
          {
            id: 14,
            text: 'A Mod-10 ripple counter uses flip-flops each with propagation delay $t_{pd} = 12\\text{ ns}$ and an AND reset gate with delay $8\\text{ ns}$. Find the maximum safe clock frequency.',
            difficulty: 'Exam-Level',
            hint: 'Worst-case delay occurs when all 4 flip-flops toggle or when resetting from `1010`.',
            solution: 'Worst-case ripple across 4 FFs: $4 \\times 12 = 48\\text{ ns}$ (while `1010` reset takes $2 \\times 12 + 8 + 12 = 44\\text{ ns}$ or $48\\text{ ns}$). Taking $\\max(48, 44) = 48\\text{ ns}$ (plus setup if specified), $f_{\\max} = 1 / 48\\text{ ns} \\approx 20.83\\text{ MHz}$.',
          },
          {
            id: 15,
            text: 'Minimize the given 5-state machine using the Partitioning / Implication-Table method: $A(0\\to B/0, 1\\to C/0)$, $B(0\\to D/0, 1\\to E/1)$, $C(0\\to D/0, 1\\to E/1)$, $D(0\\to A/0, 1\\to B/0)$, $E(0\\to A/0, 1\\to C/0)$.',
            difficulty: 'Exam-Level',
            hint: 'First group states with identical output tuples, then refine by next-state equivalence.',
            solution: '0-equivalence (outputs): $P_0 = \\{A, D, E\\}, \\{B, C\\}$ (since $B,C$ output $0/1$ and $A,D,E$ output $0/0$). Check $B$ vs $C$: both go to $D$ on 0 and $E$ on 1 $\\implies B \\equiv C$. Check $D$ vs $E$: both go to $A$ on 0 and $\{B, C\}$ on 1 $\\implies D \\equiv E$. Check $A$ vs $D$: on 0, $A \\to B$ (in $\{B,C\}$) while $D \\to A$ (in $\{A,D,E\}$), distinct! So $P_1 = \\{A\\}, \\{D, E\\}, \\{B, C\\}$. Minimal FSM has **3 states**.',
          },
        ],
      },
      {
        id: 'cse-csl222-t4',
        title: 'CPU Organization',
        order: 4,
        estimatedTime: 65,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'L-1.16: General Register CPU Organisation | Two and Three Address Instructions | COA',
            embedUrl: 'https://www.youtube.com/embed/Za7ozdjE8VI?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=Za7ozdjE8VI',
            duration: '7:19',
            instructor: 'Gate Smashers',
          },
          {
            platform: 'YouTube',
            title: 'L-2.13: RISC vs CISC | Computer Organization & Architecture',
            embedUrl: 'https://www.youtube.com/embed/ZW1gb3h-f9k?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=ZW1gb3h-f9k',
            duration: '8:22',
            instructor: 'Gate Smashers',
          },
        ],
        quickFormulas: `- CPU Execution Time: $T_{\\text{CPU}} = \\text{IC} \\times \\text{CPI} \\times T_{\\text{clk}} = \\frac{\\text{IC} \\times \\text{CPI}}{f_{\\text{clk}}}$
- Amdahl's Law: $S = \\frac{1}{(1 - f) + f / k}$
- $k$-stage Pipeline Speedup (with $n$ instructions): $S = \\frac{n \\cdot k}{k + n - 1} \\xrightarrow{n \\to \\infty} k$
- Pipelined Clock Period: $T_{\\text{pipe}} = \\max_i(t_i) + t_{\\text{latch}}$
- Effective CPI with Stalls: $\\text{CPI}_{\\text{eff}} = \\text{CPI}_{\\text{ideal}} + \\text{Stall cycles per instruction}$`,
        lectureNotes: `## CPU Datapath, Control Unit, Addressing Modes, and Pipelining

The Central Processing Unit (CPU) executes programs via the **Fetch–Decode–Execute** instruction cycle, orchestrated by registers (\`PC\`, \`IR\`, \`MAR\`, \`MDR\`, General-Purpose Registers) and the ALU.

### Instruction Formats & Addressing Modes
Instructions specify an opcode and zero to three operands. **Addressing modes** determine how an operand's Effective Address (EA) is computed:
- **Immediate**: Operand value is embedded in the instruction (\`ADDI R1, R2, #10\`).
- **Register / Register Indirect**: Operand is in \`R1\`, or at memory address \`M[R1]\`.
- **Displacement (Base + Offset)**: \`EA = Rbase + offset\`, crucial for stack frames and struct fields.
- **PC-Relative**: \`EA = PC + offset\`, enabling position-independent branches.

### Control Unit Design: Hardwired vs. Microprogrammed
- **Hardwired Control**: Implements control signals as combinational/FSM logic. Very fast (used in **RISC**), harder to modify.
- **Microprogrammed Control**: Stores control words in a *Control Store* (ROM) indexed by micro-PC; supports complex variable-length **CISC** instructions (x86) via horizontal (unencoded, wider, faster) or vertical (encoded, narrower) microinstructions.

### Instruction Pipelining & Hazards
A classic 5-stage RISC pipeline (**IF, ID, EX, MEM, WB**) overlaps execution of up to 5 instructions simultaneously, targeting ideal $\\text{CPI} = 1$. Performance follows the Iron Law:
$$T_{\\text{CPU}} = \\text{Instruction Count} \\times \\text{CPI} \\times T_{\\text{clk}}$$
Three classes of **hazards** stall the pipeline:
1. **Structural Hazards**: Hardware resource conflicts (solved by separating I-cache and D-cache).
2. **Data Hazards** (RAW, WAR, WAW): Solved by **operand forwarding (bypassing)** from \`EX/MEM\` or \`MEM/WB\` latches, or 1-cycle stall on load-use hazards.
3. **Control Hazards**: Branch direction unknown until decode/execute. Mitigated via **branch prediction**, delayed branches, and **Branch Target Buffers (BTB)**.

\`\`\`asm
; Load-use data hazard example in MIPS assembly
LW   R1, 0(R2)    ; Data available after MEM stage
ADD  R3, R1, R4   ; Needs R1 at EX stage -> 1 stall bubble even with forwarding!
SUB  R5, R3, R6   ; Receives R3 via EX/MEM -> EX forwarding (0 stalls)
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Define the roles of the `PC`, `IR`, `MAR`, and `MDR` registers during instruction fetch.',
            difficulty: 'Easy',
            hint: 'Trace how an instruction moves from memory to the CPU.',
            solution: '`PC` holds the address of the next instruction; it is copied to `MAR` (Memory Address Register). Memory places the fetched word into `MDR` (Memory Data Register), which is transferred to `IR` (Instruction Register) for decoding while `PC` increments.',
          },
          {
            id: 2,
            text: 'A CPU executes $10^8$ instructions with $\\text{CPI} = 1.5$ at $2.5\\text{ GHz}$. Compute the total CPU execution time.',
            difficulty: 'Easy',
            hint: 'Use $T = (\\text{IC} \\times \\text{CPI}) / f$.',
            solution: '$T = \\frac{10^8 \\times 1.5}{2.5 \\times 10^9} = 0.06\\text{ seconds} = 60\\text{ ms}$.',
          },
          {
            id: 3,
            text: 'Identify the addressing mode best suited for: (a) loop constants, (b) array indexing `A[i]`, (c) conditional branch targets.',
            difficulty: 'Easy',
            hint: 'Match constant, base+index, and PC offset.',
            solution: '(a) Immediate, (b) Indexed / Base-Displacement, (c) PC-Relative addressing.',
          },
          {
            id: 4,
            text: 'Distinguish between RISC and CISC architectures across instruction length, addressing modes, and register count.',
            difficulty: 'Easy',
            hint: 'Think ARM/MIPS vs. x86.',
            solution: 'RISC uses fixed-length instructions, load/store memory access, few addressing modes, and many GPRs ($\\ge 32$) with hardwired control. CISC uses variable-length instructions, memory-to-memory operations, many addressing modes, and often microprogrammed control.',
          },
          {
            id: 5,
            text: 'What are the three types of data dependencies that can cause data hazards? Which one is a "true" dependency?',
            difficulty: 'Easy',
            hint: 'Read/Write combinations between earlier and later instructions.',
            solution: 'RAW (Read After Write — **true dependency**), WAR (Write After Read — anti-dependency), and WAW (Write After Write — output dependency). WAR and WAW are name dependencies removable by register renaming.',
          },
          {
            id: 6,
            text: 'An unpipelined processor has a $10\\text{ ns}$ cycle time (stages: $2, 3, 2, 2, 1\\text{ ns}$). If pipelined into 5 stages with $0.5\\text{ ns}$ inter-stage register latch overhead, what is the pipelined clock frequency and steady-state speedup?',
            difficulty: 'Medium',
            hint: 'Pipelined clock period $= \\max(\\text{stage}) + t_{\\text{latch}}$.',
            solution: 'Max stage $= 3\\text{ ns}$, so $T_{\\text{pipe}} = 3 + 0.5 = 3.5\\text{ ns}$, $f_{\\text{pipe}} = 1 / 3.5\\text{ ns} \\approx 285.7\\text{ MHz}$. Steady-state speedup $= 10 / 3.5 \\approx 2.86\\times$.',
          },
          {
            id: 7,
            text: 'Suppose a 2-bit saturating counter branch predictor starts in state `Weakly Taken (10)` and observes branch outcomes `T, NT, NT, T, T`. Show the state transitions and number of mispredictions.',
            difficulty: 'Medium',
            hint: 'States: `00` (SNT), `01` (WNT), `10` (WT), `11` (ST).',
            solution: '1. `WT(10)` predicts T, actual T (correct) $\\to$ `ST(11)`. 2. `ST(11)` predicts T, actual NT (miss) $\\to$ `WT(10)`. 3. `WT(10)` predicts T, actual NT (miss) $\\to$ `WNT(01)`. 4. `WNT(01)` predicts NT, actual T (miss) $\\to$ `WT(10)`. 5. `WT(10)` predicts T, actual T (correct) $\\to$ `ST(11)`. Total: $3$ mispredictions.',
          },
          {
            id: 8,
            text: 'A program has $20\\%$ branch instructions; $60\\%$ of branches are taken. If branch target/outcome is resolved at the end of the EX stage (2-cycle penalty on misprediction) and a static "predict not-taken" scheme is used, compute the effective CPI (ideal CPI = 1).',
            difficulty: 'Medium',
            hint: 'Only *taken* branches cause a 2-cycle penalty under predict-not-taken.',
            solution: 'Misprediction rate $= 0.20 \\times 0.60 = 0.12$. $\\text{CPI}_{\\text{eff}} = 1 + 0.12 \\times 2 = 1.24$.',
          },
          {
            id: 9,
            text: 'Compare horizontal and vertical microprogramming in terms of control word width, decoding hardware, and execution speed.',
            difficulty: 'Medium',
            hint: 'One bit per control signal vs. encoded $k$-bit fields decoded by $k : 2^k$ decoders.',
            solution: 'Horizontal microprogramming assigns 1 bit per control line: wide control memory, zero/minimal decoding delay, supports high parallelism within one microcycle. Vertical microprogramming encodes mutually exclusive signals into $k$-bit fields: narrower control memory, requires external decoders (slower), less parallelism.',
          },
          {
            id: 10,
            text: 'Using Amdahl\'s Law, if floating-point operations account for $40\\%$ of execution time and we speed up the FPU by $5\\times$, what is the overall speedup? What is the maximum speedup possible even with an infinitely fast FPU?',
            difficulty: 'Medium',
            hint: 'Apply $S = \\frac{1}{(1 - f) + f / k}$.',
            solution: '$S = \\frac{1}{0.6 + 0.4/5} = \\frac{1}{0.68} \\approx 1.47\\times$. As $k \\to \\infty$, $S_{\\max} = \\frac{1}{1 - 0.4} = 1.67\\times$.',
          },
          {
            id: 11,
            text: 'Count the minimum number of clock cycles required to execute the following 5-instruction sequence on a 5-stage MIPS pipeline (IF, ID, EX, MEM, WB) **with** full forwarding vs. **without** forwarding (assume register write happens in first half of WB and read in second half of ID): `LW R1, 0(R2)`; `ADD R3, R1, R4`; `SUB R5, R3, R1`; `OR R6, R5, R2`; `SW R6, 4(R2)`.',
            difficulty: 'Exam-Level',
            hint: 'With forwarding: only `LW -> ADD` stalls 1 cycle; without forwarding: each RAW dependency stalls 2 cycles (since ID reads in 2nd half of WB).',
            solution: 'With forwarding: `LW` (1..5), `ADD` stalls 1 cycle after ID so EX starts at cycle 5 (completes WB at 7), `SUB` forwards from EX/MEM and MEM/WB (no extra stall, WB at 8), `OR` forwards from `SUB` (WB at 9), `SW` forwards `R6` to MEM/EX (WB at 10). Total $= 10$ cycles! Without forwarding: `ADD` waits 2 cycles for `LW` WB (`ADD` WB at 8); `SUB` waits 2 cycles for `ADD` WB (`SUB` WB at 11); `OR` waits 2 cycles for `SUB` (`OR` WB at 14); `SW` waits 2 cycles for `OR` (`SW` WB at 17). Total $= 17$ cycles.',
          },
          {
            id: 12,
            text: 'A computer uses 32-bit instructions and 128 registers. If the ISA has 14 two-address instructions and 250 one-address instructions, how many zero-address instructions can be supported using expanding opcodes?',
            difficulty: 'Exam-Level',
            hint: 'Each register specifier needs $\\log_2(128) = 7$ bits!',
            solution: 'Register field = 7 bits. Two-address instruction uses $2 \\times 7 = 14$ bits for operands, leaving $32 - 14 = 18$ bits for opcode ($2^{18}$ patterns). Used by 2-addr: $14$. Remaining 18-bit prefixes $= 2^{18} - 14$. Expanding into 1-addr (consuming 7 more bits): $(2^{18} - 14) \\times 2^7$ patterns. Subtract $250$ used by 1-addr: $((2^{18} - 14) \\cdot 128 - 250)$ prefixes remain, each expanding by $2^7 = 128$ into 0-addr opcodes: $((262144 - 14)\\times 128 - 250) \\times 128 = (33{,}552{,}640 - 250) \\times 128 = 4{,}294{,}705{,}920$ instructions.',
          },
          {
            id: 13,
            text: 'Explain **Tomasulo\'s Algorithm** and how Reservation Stations + Common Data Bus (CDB) eliminate WAR and WAW hazards dynamically.',
            difficulty: 'Exam-Level',
            hint: 'Instructions wait in reservation stations tagged by source producer IDs rather than architectural register names.',
            solution: 'Tomasulo\'s algorithm performs dynamic **register renaming** at Issue: architectural register operands are replaced either by ready values or by tags pointing to the Reservation Station (RS) producing them. Subsequent writes update the Register Alias Table (RAT) without clobbering older reads waiting in RSs (eliminating WAR), and only the latest writer\'s tag remains in RAT (eliminating WAW). Results broadcast on the CDB wake up all dependent RS entries simultaneously, allowing out-of-order execution.',
          },
          {
            id: 14,
            text: 'A processor has a 3-cycle branch misprediction penalty and 20% branches (50% taken). Compare static "always not-taken" vs. a 90%-accurate dynamic branch predictor on a base CPI = 1.0 machine, and compute the speedup.',
            difficulty: 'Exam-Level',
            hint: 'Compute $\\text{CPI}_1$ and $\\text{CPI}_2$, then speedup $= \\text{CPI}_1 / \\text{CPI}_2$.',
            solution: 'Static predict-not-taken: mispredicts on all taken branches ($0.20 \\times 0.50 = 0.10$), so $\\text{CPI}_1 = 1 + 0.10 \\times 3 = 1.30$. Dynamic predictor (10% miss on 20% branches): $\\text{CPI}_2 = 1 + (0.20 \\times 0.10) \\times 3 = 1.06$. Speedup $= 1.30 / 1.06 \\approx 1.226\\times$.',
          },
          {
            id: 15,
            text: 'Explain **Interrupt-driven I/O** vs. **DMA (Direct Memory Access)** and compute the CPU overhead percentage for transferring a $1\\text{ MB}$ block from disk at $4\\text{ MB/s}$ in 32-bit words if an interrupt takes $2\\,\\mu\\text{s}$ vs. DMA setup/completion taking $50\\,\\mu\\text{s}$ total.',
            difficulty: 'Exam-Level',
            hint: 'Transfer time $= 1\\text{ MB} / (4\\text{ MB/s}) = 0.25\\text{ s}$. Interrupt-driven triggers 1 interrupt per 4-byte word.',
            solution: 'Total transfer duration $= 0.25\\text{ s}$. Interrupt-driven I/O triggers $1\\text{ MB} / 4\\text{ B} = 262{,}144$ interrupts; CPU time spent $= 262{,}144 \\times 2\\,\\mu\\text{s} = 0.524\\text{ s}$ (impossible at $4\\text{ MB/s}$—100%+ saturated!). DMA transfers the entire block directly to RAM with only 1 start + 1 completion interrupt ($50\\,\\mu\\text{s}$), taking $50\\,\\mu\\text{s} / 0.25\\text{ s} = 0.02\\%$ CPU overhead.',
          },
        ],
      },
      {
        id: 'cse-csl222-t5',
        title: 'Memory Hierarchy',
        order: 5,
        estimatedTime: 65,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'L-3.10: Set Associative Mapping with Examples in Hindi | Cache Mapping | Computer Organisation',
            embedUrl: 'https://www.youtube.com/embed/pFndaJARM4Q?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=pFndaJARM4Q',
            duration: '10:52',
            instructor: 'Gate Smashers',
          },
          {
            platform: 'YouTube',
            title: 'Memory Hierarchy & Interfacing',
            embedUrl: 'https://www.youtube.com/embed/lQcU4WwVALI?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=lQcU4WwVALI',
            duration: '8:03',
            instructor: 'Neso Academy',
          },
        ],
        quickFormulas: `- Address split (Direct / $k$-way Set-Associative): \`[ Tag | Set Index | Block Offset ]\`
- Block Offset bits $= \\log_2(\\text{Block Size in bytes})$
- Number of Sets $S = \\frac{\\text{Cache Size}}{k \\cdot \\text{Block Size}}$, Index bits $= \\log_2 S$
- Tag bits $= \\text{Address Bits} - \\text{Index Bits} - \\text{Offset Bits}$
- AMAT $= T_{\\text{hit}} + \\text{Miss Rate} \\times \\text{Miss Penalty}$
- Effective Memory Access Time with TLB (hit rate $h_t$, cache hit $h_c$):
  $\\text{EMAT} = h_t(T_{\\text{TLB}} + T_{\\text{cache}}) + (1 - h_t)(T_{\\text{TLB}} + T_{\\text{PT}} + T_{\\text{cache}}) + \\dots$`,
        lectureNotes: `## Cache Mapping, Virtual Memory, and Replacement Policies

The **memory hierarchy** bridges the processor–memory speed gap by exploiting **temporal locality** (recently accessed data is likely reused soon) and **spatial locality** (nearby addresses are accessed soon): Registers $\\to$ L1/L2/L3 SRAM Cache $\\to$ DRAM Main Memory $\\to$ NVMe/Disk.

### Cache Organization and Address Mapping
Given a $P$-bit physical address, block size $B$, and cache capacity $C$:
1. **Direct-Mapped ($k=1$)**: Each memory block maps to exactly one cache line: $\\text{Line} = (\\text{Block Addr}) \\bmod L$, where $L = C / B$. Fast ($1$ comparator), but suffers **conflict misses**.
2. **Fully Associative ($S=1$)**: A block can reside in any line ($0$ index bits; Tag = $P - \\log_2 B$ bits). Zero conflict misses, but requires $L$ parallel tag comparators (expensive).
3. **$k$-Way Set-Associative**: $S = C / (k \\cdot B)$ sets, each holding $k$ lines. Address splits into \`[Tag | Index (log2 S) | Offset (log2 B)]\`. Balances hardware cost and conflict misses.

Total cache SRAM size includes data bits plus **metadata** (valid bit, dirty bit, tag bits, replacement bits per line).

### Write Policies & Performance (AMAT)
- **Write-Through** updates cache and memory together (simple, uses write buffer); **Write-Back** sets a *dirty bit* and writes to RAM only on eviction (saves memory bandwidth).
- **Average Memory Access Time (AMAT)**:
$$\\text{AMAT} = T_{\\text{hit}} + \\text{Miss Rate} \\times \\text{Miss Penalty}$$
For multi-level caches (L1 + L2): $\\text{AMAT} = T_{\\text{L1}} + \\text{MR}_{\\text{L1}} \\times (T_{\\text{L2}} + \\text{MR}_{\\text{L2}} \\times T_{\\text{MEM}})$.

### Virtual Memory, Paging, and the TLB
Virtual memory translates a **Virtual Address** \`(VPN | Page Offset)\` into a **Physical Address** \`(PFN | Page Offset)\` via page tables stored in RAM. To avoid doubling memory latency, a hardware **TLB (Translation Lookaside Buffer)** caches recent \`VPN -> PFN\` translations. Multi-level page tables (and inverted page tables) avoid allocating gigabytes of contiguous page tables for sparse 64-bit address spaces.

\`\`\`c
// Cache address decomposition helper
typedef struct {
    unsigned int tag;
    unsigned int set_index;
    unsigned int offset;
} CacheAddr;

CacheAddr parse_addr(unsigned int addr, int offset_bits, int index_bits) {
    CacheAddr res;
    res.offset    = addr & ((1u << offset_bits) - 1);
    res.set_index = (addr >> offset_bits) & ((1u << index_bits) - 1);
    res.tag       = addr >> (offset_bits + index_bits);
    return res;
}
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'A 32-bit byte-addressable CPU has a $32\\text{ KB}$ direct-mapped cache with $64$-byte blocks. Find the number of Tag, Index, and Block Offset bits.',
            difficulty: 'Easy',
            hint: 'Lines $= 32\\text{ KB} / 64\\text{ B} = 512 = 2^9$.',
            solution: 'Offset $= \\log_2(64) = 6$ bits. Index $= \\log_2(512) = 9$ bits. Tag $= 32 - 9 - 6 = 17$ bits.',
          },
          {
            id: 2,
            text: 'Repeat the Tag, Index, and Offset bit calculation if the same $32\\text{ KB}$, $64$-byte-block cache is $4$-way set-associative.',
            difficulty: 'Easy',
            hint: 'Sets $S = \\text{Total Lines} / 4 = 512 / 4 = 128$.',
            solution: 'Offset $= 6$ bits. Sets $S = 128 = 2^7 \\implies$ Index $= 7$ bits. Tag $= 32 - 7 - 6 = 19$ bits.',
          },
          {
            id: 3,
            text: 'Compute the AMAT of a cache with $T_{\\text{hit}} = 2\\text{ ns}$, miss rate $= 4\\%$, and miss penalty $= 50\\text{ ns}$.',
            difficulty: 'Easy',
            hint: 'Use $\\text{AMAT} = T_{\\text{hit}} + \\text{MR} \\times \\text{MP}$.',
            solution: '$\\text{AMAT} = 2 + 0.04 \\times 50 = 2 + 2 = 4\\text{ ns}$.',
          },
          {
            id: 4,
            text: 'What are the "3 Cs" of cache misses?',
            difficulty: 'Easy',
            hint: 'Think first access, cache capacity, and set collisions.',
            solution: '**Compulsory** (cold-start first reference), **Capacity** (working set exceeds cache size), and **Conflict** (multiple blocks map to the same set in limited-associativity caches).',
          },
          {
            id: 5,
            text: 'In a virtual memory system with $4\\text{ KB}$ pages and 32-bit virtual addresses, how many bits are in the Virtual Page Number (VPN) and how many entries does a single-level page table have?',
            difficulty: 'Easy',
            hint: '$4\\text{ KB} = 2^{12}$ bytes.',
            solution: 'Page offset $= 12$ bits. VPN $= 32 - 12 = 20$ bits. Page table entries $= 2^{20} = 1{,}048{,}576$ (1M entries).',
          },
          {
            id: 6,
            text: 'Compute the **total SRAM bits** (data + tag + valid + dirty bits) required to build a $64\\text{ KB}$, 4-way set-associative write-back cache for a 36-bit physical address space with $32$-byte blocks.',
            difficulty: 'Medium',
            hint: 'Lines $= 64\\text{ KB} / 32\\text{ B} = 2048$. Sets $= 2048 / 4 = 512$.',
            solution: 'Offset $= 5$ bits, Index $= \\log_2(512) = 9$ bits, Tag $= 36 - 9 - 5 = 22$ bits. Per line overhead: $22\\text{ (tag)} + 1\\text{ (valid)} + 1\\text{ (dirty)} = 24$ bits. Data per line $= 32 \\times 8 = 256$ bits. Total bits per line $= 256 + 24 = 280$ bits. Total SRAM $= 2048 \\times 280 = 573{,}440\\text{ bits} = 71{,}680\\text{ bytes} = 70\\text{ KB}$.',
          },
          {
            id: 7,
            text: 'Trace the block address reference sequence `0, 4, 8, 2, 0, 6, 8, 6, 4, 8` on a 4-line cache that is: (a) Direct-mapped, (b) 2-way set-associative with LRU. Count hits and misses for each.',
            difficulty: 'Medium',
            hint: 'Direct-mapped uses `addr % 4`; 2-way uses `addr % 2` for set index.',
            solution: '(a) Direct-mapped (`addr % 4`): `0->S0(M), 4->S0(M), 8->S0(M), 2->S2(M), 0->S0(M), 6->S2(M), 8->S0(M), 6->S2(H), 4->S0(M), 8->S0(M)`: **1 Hit, 9 Misses**. (b) 2-way (`addr % 2`, all keys are even so all map to Set 0 of capacity 2!): `0(M:[0]), 4(M:[0,4]), 8(M:[4,8]), 2(M:[8,2]), 0(M:[2,0]), 6(M:[0,6]), 8(M:[6,8]), 6(H:[8,6]), 4(M:[6,4]), 8(M:[4,8])`: **1 Hit, 9 Misses** (due to all even blocks colliding in Set 0).',
          },
          {
            id: 8,
            text: 'A two-level cache has $T_{\\text{L1}} = 1\\text{ ns}$ (local miss rate $5\\%$), $T_{\\text{L2}} = 8\\text{ ns}$ (local miss rate $20\\%$), and $T_{\\text{MEM}} = 80\\text{ ns}$. Compute the AMAT and global L2 miss rate.',
            difficulty: 'Medium',
            hint: 'Global L2 miss rate $= \\text{MR}_{\\text{L1}} \\times \\text{MR}_{\\text{L2}}$.',
            solution: 'Global L2 miss rate $= 0.05 \\times 0.20 = 0.01$ ($1\\%$). $\\text{AMAT} = 1 + 0.05 \\times (8 + 0.20 \\times 80) = 1 + 0.05 \\times 24 = 2.2\\text{ ns}$.',
          },
          {
            id: 9,
            text: 'In a paged virtual memory system, TLB lookup takes $1\\text{ ns}$ (hit rate $95\\%$), and main memory access takes $50\\text{ ns}$ (single-level page table in RAM). Ignoring page faults, compute the Effective Memory Access Time (EMAT).',
            difficulty: 'Medium',
            hint: 'TLB hit accesses RAM once; TLB miss accesses RAM twice (page table + data).',
            solution: '$\\text{EMAT} = 0.95(1 + 50) + 0.05(1 + 50 + 50) = 48.45 + 5.05 = 53.5\\text{ ns}$.',
          },
          {
            id: 10,
            text: 'Explain **Bélády\'s Anomaly**: which page replacement algorithm suffers from it, and why does LRU never suffer from it?',
            difficulty: 'Medium',
            hint: 'Stack algorithms satisfy the inclusion property: frames with $k$ capacity $\\subseteq$ frames with $k+1$ capacity.',
            solution: 'Bélády\'s Anomaly occurs when increasing page frames *increases* page faults; **FIFO** suffers from it (e.g., on `1,2,3,4,1,2,5,1,2,3,4,5` with 3 vs 4 frames). **LRU** and **Optimal** are *stack algorithms*: the set of pages in a $k$-frame memory is always a subset of those in a $(k+1)$-frame memory, guaranteeing monotonic non-increasing faults.',
          },
          {
            id: 11,
            text: 'A processor has a base CPI of $1.2$ (with perfect cache), clock rate $2\\text{ GHz}$, $30\\%$ load/store instructions, L1 I-cache miss rate $2\\%$, L1 D-cache miss rate $6\\%$, and miss penalty $40\\text{ ns}$. Calculate the actual effective CPI.',
            difficulty: 'Exam-Level',
            hint: 'Convert $40\\text{ ns}$ penalty into clock cycles ($40 \\times 2 = 80$ cycles); note EVERY instruction accesses I-cache, while $30\\%$ access D-cache.',
            solution: 'Miss penalty in cycles $= 40\\text{ ns} \\times 2\\text{ cycles/ns} = 80$ cycles. I-cache stall per instruction $= 1.0 \\times 0.02 \\times 80 = 1.60$ cycles. D-cache stall per instruction $= 0.30 \\times 0.06 \\times 80 = 1.44$ cycles. $\\text{CPI}_{\\text{eff}} = 1.2 + 1.60 + 1.44 = 4.24$.',
          },
          {
            id: 12,
            text: 'Why do modern L1 caches use **VIPT (Virtually Indexed, Physically Tagged)** addressing, and what constraint on cache size $C$, associativity $k$, and page size $P$ prevents **cache aliasing (homonyms/synonyms)** without OS coloring?',
            difficulty: 'Exam-Level',
            hint: 'The index + offset bits must fall completely within the page offset bits (which are invariant across virtual-to-physical translation)!',
            solution: 'VIPT lets the CPU index the cache using virtual address bits *in parallel* with TLB translation, then compare the physical tag once the TLB returns the PFN. To ensure the index bits do not change during translation (preventing synonyms/aliasing), we require $\\text{Index Bits} + \\text{Offset Bits} \\le \\text{Page Offset Bits}$, i.e., $\\frac{C}{k} \\le P$ (e.g., for $4\\text{ KB}$ pages and $32\\text{ KB}$ L1 cache, associativity must be $k \\ge 8$).',
          },
          {
            id: 13,
            text: 'A 48-bit virtual address space uses $4\\text{ KB}$ pages and $8$-byte page table entries (PTEs). Design a multi-level page table where each page table node fits inside exactly one $4\\text{ KB}$ page. How many levels are needed and how are the 48 bits partitioned?',
            difficulty: 'Exam-Level',
            hint: 'Each $4\\text{ KB}$ page holds $4096 / 8 = 512 = 2^9$ PTEs, so each level indexes 9 bits.',
            solution: 'Page offset $= \\log_2(4096) = 12$ bits. Remaining VPN $= 48 - 12 = 36$ bits. Since one $4\\text{ KB}$ page holds $4096 / 8 = 512$ PTEs ($9$ index bits per level), we need $36 / 9 = 4$ levels (identical to x86-64 4-level paging: `9 + 9 + 9 + 9 + 12 = 48` bits).',
          },
          {
            id: 14,
            text: 'Describe the **MESI** cache coherence protocol states and trace what happens on a bus snooping write miss when another core holds the line in Modified (`M`) state.',
            difficulty: 'Exam-Level',
            hint: 'Core holding `M` must flush the dirty block to memory (or intervene directly) and transition to `I` (on Read-For-Ownership).',
            solution: 'States: **M** (Modified, dirty & exclusive), **E** (Exclusive, clean & sole copy), **S** (Shared, clean & possibly multiple copies), **I** (Invalid). When Core A has a write miss, it broadcasts a *Read-For-Ownership (RFO)* on the bus. Core B (holding `M`) snoops the RFO, aborts/intervenes to supply the up-to-date block (and writes it back to RAM), and transitions its own line from `M` $\\to$ `I`. Core A receives the block, writes to it, and enters `M`.',
          },
          {
            id: 15,
            text: 'Compare **write-allocate** vs. **no-write-allocate** combined with write-back and write-through policies, and explain which pairing is standard in modern CPUs.',
            difficulty: 'Exam-Level',
            hint: 'Write-back pairs with write-allocate to absorb repeated writes in cache; write-through pairs with no-write-allocate.',
            solution: 'On a write miss, **write-allocate** loads the block into cache before writing, whereas **no-write-allocate** writes directly to lower memory without loading into cache. Modern L1/L2 caches use **Write-Back + Write-Allocate** because subsequent writes/reads to the same cache line hit in L1 without generating bus traffic. Write-Through typically pairs with No-Write-Allocate.',
          },
        ],
      },
    ],
  },
  {
    id: 'cse-mal208',
    code: 'MAL208',
    name: 'Probability & Statistics',
    type: 'BS',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'cse',
    semesterNumber: 3,
    topics: [
      {
        id: 'cse-mal208-t1',
        title: 'Probability Theory',
        order: 1,
        estimatedTime: 60,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Bayes theorem, the geometry of changing beliefs',
            embedUrl: 'https://www.youtube.com/embed/HZGCoVF3YvM?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=HZGCoVF3YvM',
            duration: '15:11',
            instructor: '3Blue1Brown',
          },
          {
            platform: 'MIT OCW',
            title: 'L01.4 Probability Axioms',
            embedUrl: 'https://www.youtube.com/embed/pA83XtLeVig?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=pA83XtLeVig',
            duration: '8:55',
            instructor: 'MIT OpenCourseWare',
          },
        ],
        quickFormulas: `- Kolmogorov Axioms: $P(A) \\ge 0$, $P(\\Omega) = 1$, $P(\\bigsqcup A_i) = \\sum P(A_i)$
- Conditional Probability: $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$ ($P(B) > 0$)
- Multiplication Rule: $P(A \\cap B) = P(A \\mid B)P(B)$
- Law of Total Probability: $P(A) = \\sum_{i} P(A \\mid B_i)P(B_i)$
- Bayes' Theorem: $P(B_k \\mid A) = \\frac{P(A \\mid B_k)P(B_k)}{\\sum_i P(A \\mid B_i)P(B_i)}$
- Independence: $P(A \\cap B) = P(A)P(B)$`,
        lectureNotes: `## Axiomatic Probability, Independence, and Bayes' Theorem

Probability theory quantifies uncertainty over a **sample space** $\\Omega$ of outcomes and a $\\sigma$-algebra $\\mathcal{F}$ of events. By **Kolmogorov's axioms**, a probability measure $P: \\mathcal{F} \\to [0, 1]$ satisfies:
1. $P(E) \\ge 0$ for every event $E \\in \\mathcal{F}$.
2. $P(\\Omega) = 1$.
3. **Countable Additivity**: For mutually disjoint events $E_1, E_2, \\dots$, $P(\\bigcup_{i=1}^\\infty E_i) = \\sum_{i=1}^\\infty P(E_i)$.

### Conditional Probability and Independence
Given $P(B) > 0$, the conditional probability of $A$ given $B$ is:
$$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$$
Two events $A, B$ are **independent** iff $P(A \\cap B) = P(A)P(B)$ (equivalently $P(A \\mid B) = P(A)$). Caution: for $\\ge 3$ events, **pairwise independence** does *not* imply **mutual independence** (e.g., tossing two fair coins: $A$=H on 1st, $B$=H on 2nd, $C$=same face). Also, disjoint events with positive probability are *strongly dependent* ($P(A \\cap B) = 0 \\neq P(A)P(B)$).

### Total Probability and Bayes' Theorem
If $\\{B_1, \\dots, B_n\\}$ partitions $\\Omega$, then for any event $A$:
$$P(A) = \\sum_{i=1}^{n} P(A \\mid B_i)P(B_i)$$
**Bayes' Theorem** inverts conditioning to update prior beliefs $P(B_k)$ into posterior beliefs $P(B_k \\mid A)$ after observing evidence $A$:
$$P(B_k \\mid A) = \\frac{P(A \\mid B_k)P(B_k)}{\\sum_{i=1}^{n} P(A \\mid B_i)P(B_i)}$$
This underpins spam filtering (Naive Bayes), medical diagnostics, and Bayesian machine learning. Notice the **Base Rate Fallacy**: even when a diagnostic test has $99\\%$ sensitivity and $95\\%$ specificity, if disease prevalence is low ($1\\%$), false positives outnumber true positives roughly $5:1$, yielding $P(\\text{Sick} \\mid +) \\approx 16.7\\%$. Always distinguish **prior odds** from **likelihood ratios** $\\frac{P(A \\mid B)}{P(A \\mid B^c)}$ when updating beliefs sequentially across multiple observations.

### Independence vs. Conditional Independence
Two events $A, B$ are **conditionally independent given $C$** iff $P(A \\cap B \\mid C) = P(A \\mid C)P(B \\mid C)$. Neither marginal independence nor conditional independence implies the other—a cornerstone of **Bayesian Networks** and graphical models.

\`\`\`python
# Monte Carlo verification of Bayes' Theorem (Medical Test Paradox)
import random

def simulate_bayes(trials=200000, prev=0.01, sens=0.99, spec=0.95):
    pos_total, true_pos = 0, 0
    for _ in range(trials):
        sick = random.random() < prev
        test_pos = (random.random() < sens) if sick else (random.random() < (1 - spec))
        if test_pos:
            pos_total += 1
            if sick:
                true_pos += 1
    return true_pos / pos_total

print("Simulated P(Sick | +):", round(simulate_bayes(), 4)) # ~0.1667
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'If $P(A) = 0.5$, $P(B) = 0.4$, and $P(A \\cup B) = 0.7$, find $P(A \\cap B)$ and $P(A \\mid B)$.',
            difficulty: 'Easy',
            hint: 'Use $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.',
            solution: '$P(A \\cap B) = 0.5 + 0.4 - 0.7 = 0.2$. $P(A \\mid B) = \\frac{0.2}{0.4} = 0.5$.',
          },
          {
            id: 2,
            text: 'Two fair 6-sided dice are rolled. What is the probability that their sum is $8$, given that the first die shows an even number?',
            difficulty: 'Easy',
            hint: 'Restrict sample space to first die $\\in \\{2, 4, 6\\}$ ($18$ outcomes).',
            solution: 'Even first die gives $3 \\times 6 = 18$ outcomes. Pairs summing to $8$ with even first die: $(2,6), (4,4), (6,2)$ ($3$ outcomes). Probability $= 3/18 = 1/6$.',
          },
          {
            id: 3,
            text: 'Can two mutually exclusive events $A$ and $B$ with $P(A) > 0$ and $P(B) > 0$ ever be independent?',
            difficulty: 'Easy',
            hint: 'Compare $P(A \\cap B) = 0$ with $P(A)P(B)$.',
            solution: 'No. Mutual exclusivity means $P(A \\cap B) = 0$, whereas independence requires $P(A \\cap B) = P(A)P(B) > 0$, a contradiction.',
          },
          {
            id: 4,
            text: 'A bag has 4 red and 6 blue balls. Two balls are drawn without replacement. What is the probability that both are red?',
            difficulty: 'Easy',
            hint: 'Use the multiplication rule.',
            solution: '$P(R_1 \\cap R_2) = \\frac{4}{10} \\times \\frac{3}{9} = \\frac{12}{90} = \\frac{2}{15}$.',
          },
          {
            id: 5,
            text: 'If $A$ and $B$ are independent with $P(A) = 0.3$ and $P(B) = 0.6$, find $P(A' + "' '" + '\\cap B' + "'" + ')$.',
            difficulty: 'Easy',
            hint: 'Complements of independent events are also independent.',
            solution: '$P(A\' \\cap B\') = P(A\')P(B\') = (1 - 0.3)(1 - 0.6) = 0.7 \\times 0.4 = 0.28$.',
          },
          {
            id: 6,
            text: 'A rare disease affects $1\\%$ of a population. A diagnostic test has $99\\%$ sensitivity ($P(+ \\mid D) = 0.99$) and $95\\%$ specificity ($P(- \\mid D\') = 0.95$). If a random person tests positive, what is the probability they actually have the disease?',
            difficulty: 'Medium',
            hint: 'Apply Bayes\' Theorem with $P(D) = 0.01$ and $P(+ \\mid D\') = 0.05$.',
            solution: '$P(D \\mid +) = \\frac{0.99 \\times 0.01}{0.99 \\times 0.01 + 0.05 \\times 0.99} = \\frac{0.0099}{0.0099 + 0.0495} = \\frac{0.0099}{0.0594} = \\frac{1}{6} \\approx 16.67\\%$.',
          },
          {
            id: 7,
            text: 'Three factories $F_1, F_2, F_3$ produce $20\\%, 30\\%, 50\\%$ of total microchips, with defect rates $5\\%, 4\\%, 2\\%$, respectively. A randomly chosen chip is defective. What is the probability it came from $F_3$?',
            difficulty: 'Medium',
            hint: 'Compute total $P(\\text{Def})$ first, then Bayes\' formula.',
            solution: '$P(\\text{Def}) = 0.2(0.05) + 0.3(0.04) + 0.5(0.02) = 0.01 + 0.012 + 0.01 = 0.032$. $P(F_3 \\mid \\text{Def}) = \\frac{0.01}{0.032} = \\frac{5}{16} = 0.3125$.',
          },
          {
            id: 8,
            text: 'Show by an explicit counterexample that three events $A, B, C$ can be pairwise independent without being mutually independent.',
            difficulty: 'Medium',
            hint: 'Toss two fair coins; define $A$: coin 1 is H, $B$: coin 2 is H, $C$: both coins show the same face.',
            solution: '$P(A)=P(B)=P(C)=1/2$. $P(A \\cap B) = P(HH) = 1/4 = P(A)P(B)$, $P(A \\cap C) = P(HH) = 1/4 = P(A)P(C)$, $P(B \\cap C) = P(HH) = 1/4 = P(B)P(C)$ (pairwise independent!). However, $P(A \\cap B \\cap C) = P(HH) = 1/4 \\neq 1/8 = P(A)P(B)P(C)$.',
          },
          {
            id: 9,
            text: 'A binary communication channel transmits `0` with probability $0.6$ and `1` with probability $0.4$. Noise flips `0 -> 1` with prob $0.05$ and `1 -> 0` with prob $0.10$. Find the probability that `1` was transmitted given `1` was received.',
            difficulty: 'Medium',
            hint: 'Compute $P(R=1)$ via Total Probability, then invert via Bayes.',
            solution: '$P(R=1) = 0.6(0.05) + 0.4(0.90) = 0.03 + 0.36 = 0.39$. $P(T=1 \\mid R=1) = \\frac{0.36}{0.39} = \\frac{12}{13} \\approx 0.9231$.',
          },
          {
            id: 10,
            text: 'A and B play a game taking turns rolling a fair die, with A going first. The first to roll a `6` wins. Find the probability that A wins.',
            difficulty: 'Medium',
            hint: 'Condition on the first two rolls or sum the geometric series $\\frac{1}{6} + \\frac{5}{6}\\frac{5}{6}\\frac{1}{6} + \\dots$.',
            solution: 'Let $p = P(\\text{A wins})$. A wins immediately with prob $1/6$, or both fail ($(5/6)^2$) and the game resets: $p = \\frac{1}{6} + \\frac{25}{36} p \\implies \\frac{11}{36}p = \\frac{1}{6} \\implies p = \\frac{6}{11}$.',
          },
          {
            id: 11,
            text: 'Prove Boole\'s Inequality (Union Bound): $P\\left(\\bigcup_{i=1}^n A_i\\right) \\le \\sum_{i=1}^n P(A_i)$, and Bonferroni\'s Inequality: $P\\left(\\bigcap_{i=1}^n A_i\\right) \\ge 1 - \\sum_{i=1}^n P(A_i\')$.',
            difficulty: 'Exam-Level',
            hint: 'Use induction with $P(X \\cup Y) = P(X) + P(Y) - P(X \\cap Y) \\le P(X) + P(Y)$, then apply De Morgan\'s law.',
            solution: 'Base $n=2$: $P(A_1 \\cup A_2) = P(A_1) + P(A_2) - P(A_1 \\cap A_2) \\le P(A_1) + P(A_2)$. Inducting on $n$ gives Boole\'s inequality. Applying Boole\'s inequality to complements $A_i\'$: $P(\\bigcap A_i) = 1 - P(\\bigcup A_i\') \\ge 1 - \\sum_{i=1}^n P(A_i\')$.',
          },
          {
            id: 12,
            text: 'In the **Monty Hall Problem** (3 doors, 1 car, 2 goats), you pick Door 1; the host (knowing where the car is) opens Door 3 showing a goat. Prove rigorously using Bayes\' Theorem why switching to Door 2 gives win probability $2/3$.',
            difficulty: 'Exam-Level',
            hint: 'Let $C_i$ be the event the car is behind door $i$, and $H_3$ be host opens door 3.',
            solution: 'Priors: $P(C_1)=P(C_2)=P(C_3)=1/3$. Likelihoods of $H_3$: $P(H_3 \\mid C_1) = 1/2$ (host picks 2 or 3), $P(H_3 \\mid C_2) = 1$ (host forced to pick 3), $P(H_3 \\mid C_3) = 0$. By Bayes: $P(C_2 \\mid H_3) = \\frac{1 \\cdot (1/3)}{(1/2)(1/3) + 1(1/3) + 0} = \\frac{1/3}{1/2} = \\frac{2}{3}$, while $P(C_1 \\mid H_3) = 1/3$.',
          },
          {
            id: 13,
            text: 'A system has 3 independent components $C_1, C_2, C_3$ with reliabilities $0.9, 0.8, 0.7$. $C_1$ is in series with the parallel subsystem $(C_2 \\parallel C_3)$. Compute system reliability and find which component\'s failure has the highest posterior probability given the system failed.',
            difficulty: 'Exam-Level',
            hint: 'System works iff $C_1$ works AND (at least one of $C_2, C_3$ works).',
            solution: '$P(C_2 \\cup C_3) = 1 - (1-0.8)(1-0.7) = 1 - 0.06 = 0.94$. System reliability $R = 0.9 \\times 0.94 = 0.846$, so $P(\\text{Fail}) = 0.154$. Posteriors: $P(C_1\' \\mid \\text{Fail}) = 0.10 / 0.154 \\approx 0.649$; $P(C_2\' \\mid \\text{Fail}) = \\frac{0.2(0.1 + 0.9(0.3))}{0.154}$? Actually $P(C_2\' \\cap \\text{Fail}) = P(C_2\') P(\\text{Fail} \\mid C_2\') = 0.2 \\times (1 - 0.9 \\times 0.7) = 0.2 \\times 0.37 = 0.074$, so $0.074 / 0.154 \\approx 0.481$; $P(C_3\' \\mid \\text{Fail}) = 0.3 \\times (1 - 0.9 \\times 0.8) / 0.154 = 0.084 / 0.154 \\approx 0.545$. Thus $C_1$ is most likely.',
          },
          {
            id: 14,
            text: 'Prove that if $A$ and $B$ are independent, then $A$ and $B\'$ are also independent.',
            difficulty: 'Exam-Level',
            hint: 'Use $P(A) = P(A \\cap B) + P(A \\cap B\')$.',
            solution: '$P(A \\cap B\') = P(A) - P(A \\cap B) = P(A) - P(A)P(B) = P(A)(1 - P(B)) = P(A)P(B\')$. Hence $A$ and $B\'$ are independent.',
          },
          {
            id: 15,
            text: 'In a packet-switched network, a packet passes through $k$ independent hops, each dropping packets with probability $p$. What is the probability a packet arrives safely, and how many transmissions are expected if an ACK/retransmission protocol repeats until success?',
            difficulty: 'Exam-Level',
            hint: 'End-to-end success is $(1-p)^k$; geometric trial mean is $1/q$.',
            solution: 'Safe delivery probability per attempt: $q = (1 - p)^k$. Since attempts are independent Geometric($q$) trials, the expected number of transmissions until success is $\\frac{1}{q} = (1 - p)^{-k}$.',
          },
        ],
      },
      {
        id: 'cse-mal208-t2',
        title: 'Random Variables & Distributions',
        order: 2,
        estimatedTime: 65,
        examTags: ['sessional-1', 'sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Random variables | Probability and Statistics | Khan Academy',
            embedUrl: 'https://www.youtube.com/embed/3v9w79NhsfI?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=3v9w79NhsfI',
            duration: '5:32',
            instructor: 'Khan Academy',
          },
          {
            platform: 'YouTube',
            title: 'Introduction to Poisson Distribution - Probability & Statistics',
            embedUrl: 'https://www.youtube.com/embed/m0o-585xwW0?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=m0o-585xwW0',
            duration: '16:12',
            instructor: 'The Organic Chemistry Tutor',
          },
        ],
        quickFormulas: `- Variance: $\\text{Var}(X) = E[X^2] - (E[X])^2$; $\\text{Var}(aX + b) = a^2 \\text{Var}(X)$
- Binomial $B(n, p)$: $E[X] = np$, $\\text{Var}(X) = np(1 - p)$
- Poisson($\\lambda$): $P(X = k) = \\frac{e^{-\\lambda}\\lambda^k}{k!}$, $E[X] = \\text{Var}(X) = \\lambda$
- Exponential($\\lambda$): $f(x) = \\lambda e^{-\\lambda x}$ ($x \\ge 0$), $E[X] = 1/\\lambda$, $\\text{Var}(X) = 1/\\lambda^2$ (Memoryless)
- Normal $\\mathcal{N}(\\mu, \\sigma^2)$: $Z = \\frac{X - \\mu}{\\sigma} \\sim \\mathcal{N}(0, 1)$
- Chebyshev's Inequality: $P(|X - \\mu| \\ge k\\sigma) \\le \\frac{1}{k^2}$`,
        lectureNotes: `## Random Variables, Expectation, Moments, and Key Distributions

A **random variable (RV)** $X: \\Omega \\to \\mathbb{R}$ maps random outcomes to real numbers.
- **Discrete RV**: Characterized by its **PMF** $p_X(x) = P(X = x)$ with $\\sum_x p_X(x) = 1$.
- **Continuous RV**: Characterized by its **PDF** $f_X(x) \\ge 0$ with $\\int_{-\\infty}^{\\infty} f_X(x)\\,dx = 1$, and **CDF** $F_X(x) = P(X \\le x) = \\int_{-\\infty}^x f_X(t)\\,dt$.

### Expectation, Variance, and Moment Generating Functions
The **expected value** is $E[X] = \\sum x p_X(x)$ (or $\\int x f_X(x)\\,dx$), which is linear even for *dependent* RVs: $E[\\sum a_i X_i] = \\sum a_i E[X_i]$. The **variance** measures spread:
$$\\text{Var}(X) = E[(X - \\mu)^2] = E[X^2] - (E[X])^2$$
For independent RVs, $\\text{Var}(X + Y) = \\text{Var}(X) + \\text{Var}(Y)$. In general, $\\text{Var}(X + Y) = \\text{Var}(X) + \\text{Var}(Y) + 2\\text{Cov}(X, Y)$. The **Moment Generating Function** $M_X(t) = E[e^{tX}]$ uniquely determines distributions and generates moments via $M_X^{(k)}(0) = E[X^k]$.

### Classical Discrete and Continuous Distributions
1. **Binomial($n, p$)**: Number of successes in $n$ independent Bernoulli($p$) trials.
2. **Geometric($p$)**: Trials until first success; *memoryless* discrete distribution ($E[X] = 1/p$).
3. **Poisson($\\lambda$)**: Rare-event counts ($n \\to \\infty, p \\to 0, np = \\lambda$): $P(X=k) = e^{-\\lambda}\\lambda^k / k!$.
4. **Exponential($\\lambda$)**: Inter-arrival times in a Poisson process; *memoryless* continuous distribution: $P(X > s + t \\mid X > s) = P(X > t)$.
5. **Gaussian / Normal $\\mathcal{N}(\\mu, \\sigma^2)$**: Ubiquitous due to the **Central Limit Theorem (CLT)**: for i.i.d. RVs with mean $\\mu$ and finite variance $\\sigma^2$, $\\frac{\\bar{X}_n - \\mu}{\\sigma / \\sqrt{n}} \\xrightarrow{d} \\mathcal{N}(0, 1)$. Standardizing via $Z = (X - \\mu)/\\sigma$ lets us evaluate arbitrary normal probabilities from $\\Phi(z)$, with roughly $68\\%$, $95\\%$, and $99.7\\%$ of mass falling within $1\\sigma$, $2\\sigma$, and $3\\sigma$.

### Tail Bounds & Joint Distributions
When exact distributions are unknown, **Markov's Inequality** ($P(X \\ge a) \\le E[X]/a$ for $X \\ge 0$) and **Chebyshev's Inequality** ($P(|X - \\mu| \\ge k\\sigma) \\le 1/k^2$) provide distribution-free guarantees. For jointly distributed RVs $(X, Y)$, marginal distributions follow by summing/integrating out the other variable, and $X \\perp Y$ iff $f_{X,Y}(x, y) = f_X(x) f_Y(y)$ everywhere.

\`\`\`python
import math

def poisson_pmf(k, lam):
    return math.exp(-lam) * (lam ** k) / math.factorial(k)

def normal_pdf(x, mu=0.0, sigma=1.0):
    z = (x - mu) / sigma
    return math.exp(-0.5 * z * z) / (sigma * math.sqrt(2 * math.pi))
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Find the constant $c$ so that $f(x) = c x^2$ on $[0, 3]$ (and $0$ elsewhere) is a valid PDF, then compute $E[X]$.',
            difficulty: 'Easy',
            hint: 'Set $\\int_0^3 c x^2\\,dx = 1$.',
            solution: '$\\int_0^3 c x^2\\,dx = c \\cdot 9 = 1 \\implies c = 1/9$. Then $E[X] = \\int_0^3 \\frac{1}{9} x^3\\,dx = \\frac{1}{9} \\cdot \\frac{81}{4} = \\frac{9}{4} = 2.25$.',
          },
          {
            id: 2,
            text: 'If $E[X] = 4$ and $E[X^2] = 25$, find $\\text{Var}(X)$ and $\\text{Var}(3X - 7)$.',
            difficulty: 'Easy',
            hint: 'Use $\\text{Var}(aX + b) = a^2 \\text{Var}(X)$.',
            solution: '$\\text{Var}(X) = 25 - 4^2 = 9$. $\\text{Var}(3X - 7) = 3^2 \\times 9 = 81$.',
          },
          {
            id: 3,
            text: 'A server receives on average $\\lambda = 3$ requests per second (Poisson). What is the probability of receiving at most $1$ request in a given second?',
            difficulty: 'Easy',
            hint: 'Compute $P(X=0) + P(X=1)$ with $\\lambda = 3$.',
            solution: '$P(X \\le 1) = e^{-3}\\left(\\frac{3^0}{0!} + \\frac{3^1}{1!}\\right) = 4e^{-3} \\approx 0.1991$.',
          },
          {
            id: 4,
            text: 'Which two standard probability distributions possess the **memoryless property**?',
            difficulty: 'Easy',
            hint: 'One is discrete (waiting time for Bernoulli success) and one is continuous (Poisson inter-arrival).',
            solution: 'The **Geometric** distribution (discrete) and the **Exponential** distribution (continuous).',
          },
          {
            id: 5,
            text: 'If $X \\sim \\mathcal{N}(100, 15^2)$, what percentage of values lie within $[70, 130]$ using the empirical rule?',
            difficulty: 'Easy',
            hint: '$70$ and $130$ are $\\mu \\pm 2\\sigma$.',
            solution: 'Within $\\pm 2\\sigma$, approximately $95.45\\%$ ($\approx 95\\%$) of the distribution lies in $[70, 130]$.',
          },
          {
            id: 6,
            text: 'If $X \\sim \\text{Exp}(\\lambda = 0.5\\text{ min}^{-1})$, find $P(X > 4 \\mid X > 2)$ and $E[X^2]$.',
            difficulty: 'Medium',
            hint: 'Use the memoryless property for the conditional probability, and $E[X^2] = \\text{Var}(X) + (E[X])^2$.',
            solution: 'By memorylessness, $P(X > 4 \\mid X > 2) = P(X > 2) = e^{-0.5(2)} = e^{-1} \\approx 0.3679$. Since $E[X] = 1/0.5 = 2$ and $\\text{Var}(X) = 1/0.25 = 4$, $E[X^2] = 4 + 2^2 = 8$.',
          },
          {
            id: 7,
            text: 'Using Linearity of Expectation, solve the **Coupon Collector\'s Problem**: if there are $n$ distinct coupon types and each draw gives a uniformly random type, find the expected number of draws to collect all $n$ types.',
            difficulty: 'Medium',
            hint: 'Let $T_i$ be the Geometric waiting time to obtain the $i$-th new coupon after already owning $i-1$ types.',
            solution: 'After collecting $i - 1$ distinct coupons, the probability of getting a new one is $p_i = \\frac{n - i + 1}{n}$, so $E[T_i] = \\frac{n}{n - i + 1}$. By linearity, $E[T] = \\sum_{i=1}^n \\frac{n}{n - i + 1} = n \\sum_{k=1}^n \\frac{1}{k} = n H_n \\approx n \\ln n$.',
          },
          {
            id: 8,
            text: 'A fair die is rolled $180$ times. Use the Central Limit Theorem (Normal approximation) to estimate the probability that the number of `6`s rolled is between $25$ and $35$ inclusive (with or without continuity correction).',
            difficulty: 'Medium',
            hint: '$X \\sim B(180, 1/6)$ has $\\mu = 30$, $\\sigma = \\sqrt{180(1/6)(5/6)} = 5$.',
            solution: '$\\mu = 30$, $\\sigma = \\sqrt{25} = 5$. Without continuity correction: $P(25 \\le X \\le 35) \\approx P(-1 \\le Z \\le 1) \\approx 0.6827$. With continuity correction: $P(-1.1 \\le Z \\le 1.1) \\approx 0.7287$.',
          },
          {
            id: 9,
            text: 'Suppose $X$ has mean $\\mu = 50$ and standard deviation $\\sigma = 5$, with unknown distribution shape. Using **Chebyshev\'s Inequality**, give a lower bound on $P(35 < X < 65)$.',
            difficulty: 'Medium',
            hint: 'Interval $(35, 65)$ corresponds to $|X - 50| < 3\\sigma$.',
            solution: '$k = 15 / 5 = 3$. $P(|X - 50| \\ge 15) \\le 1 / 3^2 = 1/9$, so $P(35 < X < 65) \\ge 1 - 1/9 = 8/9 \\approx 88.9\\%$.',
          },
          {
            id: 10,
            text: 'Find the MGF $M_X(t)$ of $X \\sim \\text{Poisson}(\\lambda)$ and use it to prove that the sum of two independent Poisson RVs $X \\sim \\text{Pois}(\\lambda_1)$ and $Y \\sim \\text{Pois}(\\lambda_2)$ follows $\\text{Pois}(\\lambda_1 + \\lambda_2)$.',
            difficulty: 'Medium',
            hint: 'Compute $E[e^{tX}] = \\sum_{k=0}^\\infty e^{tk} e^{-\\lambda} \\lambda^k / k!$ and recognize the Taylor series of $e^{\\lambda e^t}$.',
            solution: '$M_X(t) = e^{-\\lambda} \\sum_{k=0}^\\infty \\frac{(\\lambda e^t)^k}{k!} = \\exp(\\lambda(e^t - 1))$. For independent $X, Y$: $M_{X+Y}(t) = M_X(t)M_Y(t) = \\exp((\\lambda_1 + \\lambda_2)(e^t - 1))$, which is uniquely the MGF of $\\text{Pois}(\\lambda_1 + \\lambda_2)$.',
          },
          {
            id: 11,
            text: 'Joint PDF of $(X, Y)$ is $f(x, y) = 8xy$ on $0 \\le x \\le y \\le 1$ (and $0$ otherwise). Find the marginal PDFs $f_X(x), f_Y(y)$, determine if $X$ and $Y$ are independent, and compute $\\text{Cov}(X, Y)$.',
            difficulty: 'Exam-Level',
            hint: 'Integrate $y$ from $x$ to $1$ for $f_X(x)$, and $x$ from $0$ to $y$ for $f_Y(y)$.',
            solution: '$f_X(x) = \\int_x^1 8xy\\,dy = 4x(1 - x^2)$ for $x \\in [0,1]$. $f_Y(y) = \\int_0^y 8xy\\,dx = 4y^3$ for $y \\in [0,1]$. Not independent because support $x \\le y$ is not a rectangle (and $f_X f_Y \\neq f$). Moments: $E[X] = \\int_0^1 4x^2(1-x^2)\\,dx = 4(1/3 - 1/5) = 8/15$. $E[Y] = \\int_0^1 4y^4\\,dy = 4/5$. $E[XY] = \\int_0^1 \\int_x^1 8x^2 y^2\\,dy\\,dx = \\frac{8}{3} \\int_0^1 x^2(1 - x^3)\\,dx = \\frac{8}{3}(1/3 - 1/6) = 4/9$. $\\text{Cov}(X,Y) = \\frac{4}{9} - \\frac{8}{15}\\cdot\\frac{4}{5} = \\frac{4}{9} - \\frac{32}{75} = \\frac{4}{225}$.',
          },
          {
            id: 12,
            text: 'Let $X_1, X_2 \\stackrel{\\text{iid}}{\\sim} \\text{Exp}(\\lambda)$. Find the distribution of $Y = \\min(X_1, X_2)$ and $Z = X_1 + X_2$.',
            difficulty: 'Exam-Level',
            hint: '$P(\\min(X_1, X_2) > t) = P(X_1 > t) P(X_2 > t)$; use MGF or convolution for $Z$.',
            solution: 'For $t \\ge 0$: $P(Y > t) = e^{-\\lambda t} \\cdot e^{-\\lambda t} = e^{-2\\lambda t}$, so $Y \\sim \\text{Exp}(2\\lambda)$. For $Z = X_1 + X_2$: convolution gives $f_Z(z) = \\int_0^z \\lambda e^{-\\lambda x} \\lambda e^{-\\lambda(z-x)}\\,dx = \\lambda^2 z e^{-\\lambda z}$ ($z \\ge 0$), which is $\\text{Gamma}(2, \\lambda)$ (Erlang-2).',
          },
          {
            id: 13,
            text: 'Prove **Markov\'s Inequality** for non-negative RV $X \\ge 0$: $P(X \\ge a) \\le \\frac{E[X]}{a}$ ($a > 0$), and derive **Chebyshev\'s Inequality** from it.',
            difficulty: 'Exam-Level',
            hint: 'Notice $X \\ge a \\cdot \\mathbf{1}_{\\{X \\ge a\\}}$, take expectations; then apply Markov to $(X - \\mu)^2 \\ge k^2 \\sigma^2$.',
            solution: 'Since $X \\ge 0$, $X \\ge a \\mathbf{1}_{X \\ge a}$ everywhere. Taking expectations: $E[X] \\ge a E[\\mathbf{1}_{X \\ge a}] = a P(X \\ge a) \\implies P(X \\ge a) \\le E[X]/a$. Setting $Y = (X - \\mu)^2 \\ge 0$ and $a = k^2 \\sigma^2$: $P(|X - \\mu| \\ge k\\sigma) = P((X - \\mu)^2 \\ge k^2\\sigma^2) \\le \\frac{E[(X - \\mu)^2]}{k^2\\sigma^2} = \\frac{1}{k^2}$.',
          },
          {
            id: 14,
            text: 'If $X \\sim U(0, 1)$, find the PDF of $Y = -\\frac{1}{\\lambda} \\ln(1 - X)$ ($\lambda > 0$). What well-known simulation technique is this?',
            difficulty: 'Exam-Level',
            hint: 'Compute the CDF $F_Y(y) = P(Y \\le y)$ for $y \\ge 0$ and differentiate.',
            solution: '$P(Y \\le y) = P(-\\frac{1}{\\lambda}\\ln(1-X) \\le y) = P(1 - X \\ge e^{-\\lambda y}) = P(X \\le 1 - e^{-\\lambda y}) = 1 - e^{-\\lambda y}$ for $y \\ge 0$. Differentiating gives $f_Y(y) = \\lambda e^{-\\lambda y}$, i.e., $Y \\sim \\text{Exp}(\\lambda)$. This is **Inverse Transform Sampling**.',
          },
          {
            id: 15,
            text: 'Prove the **Law of Total Variance**: $\\text{Var}(Y) = E[\\text{Var}(Y \\mid X)] + \\text{Var}(E[Y \\mid X])$.',
            difficulty: 'Exam-Level',
            hint: 'Expand $\\text{Var}(Y \\mid X) = E[Y^2 \\mid X] - (E[Y \\mid X])^2$ and take $E[\\cdot]$, using $E[E[Y^2 \\mid X]] = E[Y^2]$.',
            solution: '$E[\\text{Var}(Y \\mid X)] = E[E[Y^2 \\mid X]] - E[(E[Y \\mid X])^2] = E[Y^2] - E[(E[Y \\mid X])^2]$. Meanwhile, $\\text{Var}(E[Y \\mid X]) = E[(E[Y \\mid X])^2] - (E[E[Y \\mid X]])^2 = E[(E[Y \\mid X])^2] - (E[Y])^2$. Adding the two equations cancels $E[(E[Y \\mid X])^2]$, yielding $E[Y^2] - (E[Y])^2 = \\text{Var}(Y)$.',
          },
        ],
      },
      {
        id: 'cse-mal208-t3',
        title: 'Hypothesis Testing',
        order: 3,
        estimatedTime: 65,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Hypothesis Testing and The Null Hypothesis, Clearly Explained!!!',
            embedUrl: 'https://www.youtube.com/embed/0oc49DyA3hU?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=0oc49DyA3hU',
            duration: '14:41',
            instructor: 'StatQuest with Josh Starmer',
          },
          {
            platform: 'YouTube',
            title: 'Hypothesis Testing Problems - Z Test & T Statistics - One & Two Tailed Tests   2',
            embedUrl: 'https://www.youtube.com/embed/zJ8e_wAWUzE?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=zJ8e_wAWUzE',
            duration: '13:34',
            instructor: 'The Organic Chemistry Tutor',
          },
        ],
        quickFormulas: `- One-sample $Z$-test ($\\sigma$ known): $Z = \\frac{\\bar{X} - \\mu_0}{\\sigma / \\sqrt{n}}$
- One-sample $t$-test ($\\sigma$ unknown, $df = n - 1$): $t = \\frac{\\bar{X} - \\mu_0}{s / \\sqrt{n}}$
- $(1-\\alpha)$ Confidence Interval for $\\mu$ ($\\sigma$ known): $\\bar{X} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}$
- Type I Error ($\\alpha$): $P(\\text{Reject } H_0 \\mid H_0 \\text{ true})$; Type II Error ($\\beta$): $P(\\text{Fail to reject } H_0 \\mid H_1 \\text{ true})$
- Statistical Power $= 1 - \\beta$
- Chi-Square Goodness-of-Fit: $\\chi^2 = \\sum \\frac{(O_i - E_i)^2}{E_i}$`,
        lectureNotes: `## Statistical Inference, Confidence Intervals, and Hypothesis Testing

Statistical inference draws conclusions about an unknown population parameter $\\theta$ from a random sample $X_1, \\dots, X_n$.

### Point Estimation & Confidence Intervals
An estimator $\\hat{\\theta}$ is **unbiased** if $E[\\hat{\\theta}] = \\theta$. Note why sample variance divides by $n - 1$ (Bessel's correction): $E\\left[\\frac{1}{n-1}\\sum (X_i - \\bar{X})^2\\right] = \\sigma^2$. A $(1-\\alpha)100\\%$ **confidence interval** for mean $\\mu$ when $\\sigma$ is known is:
$$\\bar{X} \\pm z_{\\alpha/2} \\frac{\\sigma}{\\sqrt{n}}$$
When $\\sigma$ is unknown and the population is normal (or $n$ moderate), we replace $\\sigma$ with sample standard deviation $s$ and $z_{\\alpha/2}$ with the Student's $t_{\\alpha/2,\\, n-1}$ critical value.

### Hypothesis Testing Framework
We formulate a **null hypothesis $H_0$** (status quo / baseline) and an **alternative hypothesis $H_1$** (two-sided $\\mu \\neq \\mu_0$, or one-sided $\\mu > \\mu_0$ / $\\mu < \\mu_0$):
- **Type I Error ($\\alpha$, significance level)**: Rejecting $H_0$ when $H_0$ is actually true (false positive).
- **Type II Error ($\\beta$)**: Failing to reject $H_0$ when $H_1$ is actually true (false negative). **Power** $= 1 - \\beta$.
- **$p$-value**: The probability, assuming $H_0$ is true, of observing a test statistic at least as extreme as the observed data. We reject $H_0$ iff $p\\text{-value} \\le \\alpha$.

### Parametric & Non-Parametric Tests
- **$Z$-test / $t$-test**: Comparing sample mean against $\\mu_0$, or two sample means $\\bar{X}_1 - \\bar{X}_2$ (independent or paired $t$-test).
- **Chi-Square ($\\chi^2$) Test**: Tests goodness-of-fit or independence in contingency tables using $\\chi^2 = \\sum \\frac{(O_i - E_i)^2}{E_i}$ with degrees of freedom $(r-1)(c-1)$ for $r \\times c$ tables.

\`\`\`python
import math

def one_sample_z_test(sample_mean, mu0, sigma, n):
    se = sigma / math.sqrt(n)
    z = (sample_mean - mu0) / se
    # Two-sided p-value using complementary error function
    p_val = math.erfc(abs(z) / math.sqrt(2.0))
    return z, p_val

z, p = one_sample_z_test(sample_mean=104.0, mu0=100.0, sigma=12.0, n=36)
print(f"Z = {z:.2f}, p-value = {p:.4f}")
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Define Type I error, Type II error, and statistical Power in terms of $H_0$ and $H_1$.',
            difficulty: 'Easy',
            hint: 'Relate false positives and false negatives to rejecting or retaining $H_0$.',
            solution: 'Type I error ($\\alpha$): rejecting $H_0$ when $H_0$ is true. Type II error ($\\beta$): failing to reject $H_0$ when $H_1$ is true. Power ($1 - \\beta$): probability of correctly rejecting $H_0$ when $H_1$ is true.',
          },
          {
            id: 2,
            text: 'A sample of $n = 64$ latency measurements has mean $\\bar{x} = 42\\text{ ms}$ with known population $\\sigma = 8\\text{ ms}$. Construct the $95\\%$ confidence interval for $\\mu$ ($z_{0.025} = 1.96$).',
            difficulty: 'Easy',
            hint: 'Compute standard error $\\sigma / \\sqrt{n}$ first.',
            solution: '$\\text{SE} = 8 / \\sqrt{64} = 1$. CI $= 42 \\pm 1.96(1) = [40.04,\\, 43.96]\\text{ ms}$.',
          },
          {
            id: 3,
            text: 'If a two-sided hypothesis test yields a $p$-value of $0.032$, what is the decision at $\\alpha = 0.05$ vs. $\\alpha = 0.01$?',
            difficulty: 'Easy',
            hint: 'Reject $H_0$ iff $p\\text{-value} \\le \\alpha$.',
            solution: 'At $\\alpha = 0.05$: $0.032 \\le 0.05 \\implies$ Reject $H_0$. At $\\alpha = 0.01$: $0.032 > 0.01 \\implies$ Fail to reject $H_0$.',
          },
          {
            id: 4,
            text: 'Why is the sample variance defined with denominator $n - 1$ rather than $n$?',
            difficulty: 'Easy',
            hint: 'Consider unbiased estimation of $\\sigma^2$.',
            solution: 'Because $\\bar{X}$ is estimated from the same $n$ samples, $\\sum (X_i - \\bar{X})^2$ has $n - 1$ degrees of freedom and expected value $(n-1)\\sigma^2$. Dividing by $n - 1$ makes $s^2$ an unbiased estimator of $\\sigma^2$.',
          },
          {
            id: 5,
            text: 'How many degrees of freedom does a $\\chi^2$ test of independence have for a $3 \\times 4$ contingency table?',
            difficulty: 'Easy',
            hint: 'Use $(r - 1)(c - 1)$.',
            solution: '$(3 - 1)(4 - 1) = 2 \\times 3 = 6$ degrees of freedom.',
          },
          {
            id: 6,
            text: 'Test $H_0: \\mu = 50$ vs $H_1: \\mu \\neq 50$ given $n = 25$, $\\bar{x} = 53$, and sample standard deviation $s = 10$ at $\\alpha = 0.05$ ($t_{0.025, 24} = 2.064$).',
            difficulty: 'Medium',
            hint: 'Use a one-sample $t$-test since $\\sigma$ is unknown.',
            solution: '$t = \\frac{53 - 50}{10 / \\sqrt{25}} = \\frac{3}{2} = 1.5$. Since $|t| = 1.5 < 2.064$, we fail to reject $H_0$ at $\\alpha = 0.05$.',
          },
          {
            id: 7,
            text: 'How large a sample size $n$ is required to estimate a population mean within a margin of error $E = 2$ at $99\\%$ confidence ($z_{0.005} = 2.576$), given $\\sigma = 10$?',
            difficulty: 'Medium',
            hint: 'Solve $z_{\\alpha/2} \\frac{\\sigma}{\\sqrt{n}} \\le E$.',
            solution: '$n \\ge \\left(\\frac{2.576 \\times 10}{2}\\right)^2 = (12.88)^2 = 165.89 \\implies n = 166$.',
          },
          {
            id: 8,
            text: 'A die is rolled $120$ times with observed counts $[15, 22, 18, 25, 19, 21]$ for faces $1..6$. Compute the $\\chi^2$ goodness-of-fit statistic against a fair die ($\\chi^2_{0.05, 5} = 11.07$).',
            difficulty: 'Medium',
            hint: 'Expected count for each face is $120 / 6 = 20$.',
            solution: '$\\chi^2 = \\frac{(15-20)^2 + (22-20)^2 + (18-20)^2 + (25-20)^2 + (19-20)^2 + (21-20)^2}{20} = \\frac{25 + 4 + 4 + 25 + 1 + 1}{20} = \\frac{60}{20} = 3.0$. Since $3.0 < 11.07$, fail to reject fairness.',
          },
          {
            id: 9,
            text: 'Compare a **paired $t$-test** with an **independent two-sample $t$-test** when evaluating algorithm runtime before and after a compiler optimization on the same $20$ benchmark programs.',
            difficulty: 'Medium',
            hint: 'Benchmarks vary wildly in baseline runtime; pairing eliminates inter-benchmark variance.',
            solution: 'A paired $t$-test computes differences $d_i = X_{i,\\text{before}} - X_{i,\\text{after}}$ on each benchmark, eliminating benchmark-to-benchmark variability and testing $H_0: \\mu_d = 0$ with $df = 19$. An independent two-sample test would inflate variance with baseline program differences and lose statistical power.',
          },
          {
            id: 10,
            text: 'A coin is tossed $100$ times and lands heads $62$ times. Perform a two-sided $Z$-test for $H_0: p = 0.5$ at $\\alpha = 0.05$ ($z_{0.025} = 1.96$).',
            difficulty: 'Medium',
            hint: 'Under $H_0$, $\\text{SE} = \\sqrt{p_0(1-p_0)/n}$.',
            solution: '$\\hat{p} = 0.62$. $\\text{SE} = \\sqrt{0.5(0.5)/100} = 0.05$. $Z = \\frac{0.62 - 0.50}{0.05} = 2.40$. Since $|2.40| > 1.96$, reject $H_0$; the coin appears biased ($p \\approx 0.0164$).',
          },
          {
            id: 11,
            text: 'For testing $H_0: \\mu = 100$ vs $H_1: \\mu > 100$ with $\\sigma = 15$, $n = 36$, and $\\alpha = 0.05$ ($z_{0.05} = 1.645$), compute the **Type II error $\\beta$** and **Power** when the true mean is actually $\\mu = 106$.',
            difficulty: 'Exam-Level',
            hint: 'Find the rejection threshold $\\bar{x}_c = 100 + 1.645(15/6)$, then compute $P(\\bar{X} < \\bar{x}_c \\mid \\mu = 106)$.',
            solution: '$\\text{SE} = 15 / 6 = 2.5$. Critical sample mean $\\bar{x}_c = 100 + 1.645(2.5) = 104.1125$. Under $\\mu = 106$: $\\beta = P(\\bar{X} < 104.1125 \\mid \\mu = 106) = P\\left(Z < \\frac{104.1125 - 106}{2.5}\\right) = P(Z < -0.755) \\approx 0.225$. Power $= 1 - \\beta \\approx 0.775$ ($77.5\\%$).',
          },
          {
            id: 12,
            text: 'Derive the **Maximum Likelihood Estimator (MLE)** for the parameter $\\lambda$ of an $\\text{Exp}(\\lambda)$ distribution given i.i.d. observations $x_1, \\dots, x_n$, and check if it is unbiased.',
            difficulty: 'Exam-Level',
            hint: 'Write log-likelihood $\\ell(\\lambda) = n \\ln \\lambda - \\lambda \\sum x_i$ and set $\\ell\'(\\lambda) = 0$.',
            solution: 'Likelihood $L(\\lambda) = \\prod_{i=1}^n \\lambda e^{-\\lambda x_i} = \\lambda^n e^{-\\lambda \\sum x_i}$. Log-likelihood $\\ell(\\lambda) = n \\ln \\lambda - \\lambda \\sum x_i$. Setting $\\frac{d\\ell}{d\\lambda} = \\frac{n}{\\lambda} - \\sum x_i = 0$ yields $\\hat{\\lambda}_{\\text{MLE}} = \\frac{n}{\\sum x_i} = \\frac{1}{\\bar{X}}$. Since $1/x$ is strictly convex, by Jensen\'s inequality $E[1/\\bar{X}] > 1/E[\\bar{X}] = \\lambda$ (actually $\\frac{n}{n-1}\\lambda$), so MLE is slightly biased upward for finite $n$ (asymptotically unbiased).',
          },
          {
            id: 13,
            text: 'Prove using the Neyman-Pearson style likelihood ratio or direct calculation why a $95\\%$ confidence interval for $\\mu$ and a two-sided $\\alpha = 0.05$ $Z$-test are exact duals.',
            difficulty: 'Exam-Level',
            hint: 'Rearrange $|\\bar{x} - \\mu_0| / \\text{SE} \\le z_{\\alpha/2}$.',
            solution: 'We fail to reject $H_0: \\mu = \\mu_0$ at level $\\alpha$ iff $\\left|\\frac{\\bar{x} - \\mu_0}{\\sigma/\\sqrt{n}}\\right| \\le z_{\\alpha/2}$, which algebraically rearranges to $\\bar{x} - z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}} \\le \\mu_0 \\le \\bar{x} + z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}$. Thus the $(1-\\alpha)$ CI consists precisely of all null values $\\mu_0$ not rejected at significance level $\\alpha$.',
          },
          {
            id: 14,
            text: 'Suppose an A/B test runs $20$ independent feature metrics simultaneously at $\\alpha = 0.05$ when NO feature actually has an effect. What is the probability of at least one false positive, and how does the **Bonferroni correction** control the Family-Wise Error Rate (FWER)?',
            difficulty: 'Exam-Level',
            hint: 'Compute $1 - (1 - 0.05)^{20}$; Bonferroni sets per-test $\\alpha\' = \\alpha / m$.',
            solution: '$P(\\ge 1 \\text{ false positive}) = 1 - (1 - 0.05)^{20} = 1 - 0.95^{20} \\approx 64.15\\%$. Using the Bonferroni correction, each individual test uses threshold $\\alpha\' = 0.05 / 20 = 0.0025$; by Boole\'s inequality, $\\text{FWER} \\le 20 \\times 0.0025 = 0.05$.',
          },
          {
            id: 15,
            text: 'A two-sample $t$-test compares independent groups: $n_1 = 10, \\bar{x}_1 = 82, s_1 = 6$ and $n_2 = 12, \\bar{x}_2 = 76, s_2 = 8$ assuming equal population variances. Compute the pooled variance $s_p^2$ and the $t$-statistic.',
            difficulty: 'Exam-Level',
            hint: '$s_p^2 = \\frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1 + n_2 - 2}$.',
            solution: '$s_p^2 = \\frac{9(36) + 11(64)}{10 + 12 - 2} = \\frac{324 + 704}{20} = \\frac{1028}{20} = 51.4$, so $s_p \\approx 7.169$. Standard error $= s_p \\sqrt{\\frac{1}{10} + \\frac{1}{12}} = 7.169 \\sqrt{0.1833} \\approx 3.070$. $t = \\frac{82 - 76}{3.070} \\approx 1.955$ ($df = 20$).',
          },
        ],
      },
      {
        id: 'cse-mal208-t4',
        title: 'Regression Analysis',
        order: 4,
        estimatedTime: 60,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Linear Regression, Clearly Explained!!!',
            embedUrl: 'https://www.youtube.com/embed/7ArmBVF2dCs?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=7ArmBVF2dCs',
            duration: '27:27',
            instructor: 'StatQuest with Josh Starmer',
          },
          {
            platform: 'YouTube',
            title: 'Correlation Coefficient',
            embedUrl: 'https://www.youtube.com/embed/11c9cs6WpJU?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=11c9cs6WpJU',
            duration: '12:57',
            instructor: 'The Organic Chemistry Tutor',
          },
        ],
        quickFormulas: `- Simple Linear Regression: $\\hat{y} = \\hat{\\beta}_0 + \\hat{\\beta}_1 x$
- OLS Slope & Intercept: $\\hat{\\beta}_1 = \\frac{S_{xy}}{S_{xx}} = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum (x_i - \\bar{x})^2}$, $\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1 \\bar{x}$
- Pearson Correlation: $r = \\frac{S_{xy}}{\\sqrt{S_{xx} S_{yy}}} \\in [-1, 1]$
- Coefficient of Determination: $R^2 = 1 - \\frac{\\text{SSR}}{\\text{SST}} = r^2$ (for simple linear regression)
- Multiple Regression Normal Equations: $\\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}^T \\mathbf{X})^{-1} \\mathbf{X}^T \\mathbf{y}$`,
        lectureNotes: `## Correlation, Ordinary Least Squares, and Multiple Regression

Regression analysis models the quantitative relationship between a response variable $Y$ and one or more predictor variables $X_1, \\dots, X_p$.

### Pearson Correlation vs. Regression
The **Pearson correlation coefficient** $r$ measures the strength and direction of *linear* association between $X$ and $Y$:
$$r = \\frac{\\sum_{i=1}^n (x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum_{i=1}^n (x_i - \\bar{x})^2 \\sum_{i=1}^n (y_i - \\bar{y})^2}} \\in [-1, 1]$$
Remember: $r = 0$ means zero *linear* correlation, not independence (e.g., $Y = X^2$ symmetrically around $0$ has $r = 0$).

### Ordinary Least Squares (OLS)
In simple linear regression $Y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i$ (where $\\varepsilon_i \\stackrel{\\text{iid}}{\\sim} \\mathcal{N}(0, \\sigma^2)$), OLS minimizes the **Residual Sum of Squares** $\\text{SSE} = \\sum_{i=1}^n (y_i - \\beta_0 - \\beta_1 x_i)^2$. Setting partial derivatives to zero yields:
$$\\hat{\\beta}_1 = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum (x_i - \\bar{x})^2} = r \\frac{s_y}{s_x}, \\qquad \\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1 \\bar{x}$$
Note that the fitted line always passes through the centroid $(\\bar{x}, \\bar{y})$.

### ANOVA Decomposition and $R^2$
Total variation decomposes orthogonally as $\\text{SST} = \\text{SSR}_{\\text{reg}} + \\text{SSE}$:
$$\\sum (y_i - \\bar{y})^2 = \\sum (\\hat{y}_i - \\bar{y})^2 + \\sum (y_i - \\hat{y}_i)^2$$
The **coefficient of determination** $R^2 = 1 - \\frac{\\text{SSE}}{\\text{SST}}$ gives the fraction of variance in $Y$ explained by the model. In multiple regression $\\mathbf{y} = \\mathbf{X}\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}$, the OLS normal equations give $\\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}^T\\mathbf{X})^{-1}\\mathbf{X}^T\\mathbf{y}$, and **Adjusted $R^2$** penalizes extra irrelevant predictors.

\`\`\`python
# Simple Linear Regression (OLS) from scratch
def fit_ols(x, y):
    n = len(x)
    x_bar, y_bar = sum(x) / n, sum(y) / n
    s_xx = sum((xi - x_bar) ** 2 for xi in x)
    s_xy = sum((xi - x_bar) * (yi - y_bar) for xi, yi in zip(x, y))
    b1 = s_xy / s_xx
    b0 = y_bar - b1 * x_bar
    return b0, b1
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Given data points $(1, 2), (2, 3), (3, 5), (4, 6)$, compute the OLS regression line $\\hat{y} = \\hat{\\beta}_0 + \\hat{\\beta}_1 x$.',
            difficulty: 'Easy',
            hint: '$\\bar{x} = 2.5, \\bar{y} = 4.0$. Compute $S_{xx}$ and $S_{xy}$.',
            solution: '$\\bar{x}=2.5, \\bar{y}=4$. $S_{xx} = (-1.5)^2 + (-0.5)^2 + 0.5^2 + 1.5^2 = 5$. $S_{xy} = (-1.5)(-2) + (-0.5)(-1) + (0.5)(1) + (1.5)(2) = 7$. $\\hat{\\beta}_1 = 7/5 = 1.4$, $\\hat{\\beta}_0 = 4 - 1.4(2.5) = 0.5$. Line: $\\hat{y} = 0.5 + 1.4x$.',
          },
          {
            id: 2,
            text: 'What point in the $(x, y)$-plane is ALWAYS guaranteed to lie on the OLS simple linear regression line?',
            difficulty: 'Easy',
            hint: 'Check $\\hat{\\beta}_0 + \\hat{\\beta}_1 \\bar{x}$.',
            solution: 'The sample centroid $(\\bar{x}, \\bar{y})$, since $\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1 \\bar{x}$.',
          },
          {
            id: 3,
            text: 'If the correlation coefficient between $X$ and $Y$ is $r = -0.8$, what is the coefficient of determination $R^2$, and what percentage of variance in $Y$ is NOT explained by $X$?',
            difficulty: 'Easy',
            hint: 'For simple linear regression, $R^2 = r^2$.',
            solution: '$R^2 = (-0.8)^2 = 0.64$ ($64\\%$ explained). Unexplained variance $= 1 - 0.64 = 0.36$ ($36\\%$).',
          },
          {
            id: 4,
            text: 'List the four standard Gauss-Markov / classical linear regression assumptions on error terms $\\varepsilon_i$.',
            difficulty: 'Easy',
            hint: 'Linearity, zero mean, constant variance (homoscedasticity), uncorrelated/independent errors.',
            solution: '1. Zero mean: $E[\\varepsilon_i] = 0$. 2. Homoscedasticity: $\\text{Var}(\\varepsilon_i) = \\sigma^2$ constant. 3. Uncorrelated errors: $\\text{Cov}(\\varepsilon_i, \\varepsilon_j) = 0$ for $i \\neq j$. 4. (For inference) Normality: $\\varepsilon_i \\sim \\mathcal{N}(0, \\sigma^2)$.',
          },
          {
            id: 5,
            text: 'Why can adding a completely random noise variable to a multiple regression model NEVER decrease $R^2$?',
            difficulty: 'Easy',
            hint: 'Think of OLS minimizing SSE over a strictly larger subspace.',
            solution: 'Setting the new variable\'s coefficient to $0$ reproduces the old model, so OLS over the expanded feature set can only keep SSE equal or make it smaller, meaning $R^2 = 1 - \\text{SSE}/\\text{SST}$ never decreases. (This is why Adjusted $R^2$ is used.)',
          },
          {
            id: 6,
            text: 'If the regression of $Y$ on $X$ has slope $b_{yx} = 0.8$ and the regression of $X$ on $Y$ has slope $b_{xy} = 0.45$, find the correlation coefficient $r$ and determine the angle sign between the lines.',
            difficulty: 'Medium',
            hint: 'Recall $b_{yx} = r \\frac{s_y}{s_x}$ and $b_{xy} = r \\frac{s_x}{s_y}$, so $r^2 = b_{yx} \\cdot b_{xy}$.',
            solution: '$r^2 = 0.8 \\times 0.45 = 0.36 \\implies r = +0.6$ (positive since both regression slopes are positive).',
          },
          {
            id: 7,
            text: 'Construct an example of two random variables $(X, Y)$ where $Y$ is an exact deterministic function of $X$, yet Pearson correlation $r = 0$.',
            difficulty: 'Medium',
            hint: 'Use a symmetric non-linear relationship around zero.',
            solution: 'Let $X \\in \\{-2, -1, 0, 1, 2\\}$ uniformly and $Y = X^2$. By symmetry, $E[X] = 0$ and $E[XY] = E[X^3] = 0$, so $\\text{Cov}(X, Y) = 0 \\implies r = 0$ even though $Y = X^2$ deterministically.',
          },
          {
            id: 8,
            text: 'In a simple linear regression on $n = 22$ data points, $\\text{SST} = 400$ and $\\text{SSE} = 80$. Compute $R^2$, the unbiased error variance estimate $s_e^2$, and the $F$-statistic for testing $H_0: \\beta_1 = 0$.',
            difficulty: 'Medium',
            hint: 'In simple regression, $df_{\\text{reg}} = 1$ and $df_{\\text{err}} = n - 2 = 20$.',
            solution: '$\\text{SSR} = 400 - 80 = 320$. $R^2 = 320 / 400 = 0.80$. $s_e^2 = \\text{MSE} = \\frac{80}{22 - 2} = 4.0$ ($s_e = 2.0$). $F = \\frac{\\text{SSR}/1}{\\text{SSE}/20} = \\frac{320}{4} = 80.0$.',
          },
          {
            id: 9,
            text: 'How are **residual plots** ($e_i$ vs. $\\hat{y}_i$) used to diagnose non-linearity and heteroscedasticity?',
            difficulty: 'Medium',
            hint: 'What should a healthy residual plot look like vs. a U-shape or funnel shape?',
            solution: 'A well-specified linear homoscedastic model shows residuals randomly scattered in a horizontal band around $0$. A systematic curve (U-shape) indicates **non-linearity** (need polynomial/nonlinear terms); a funnel/cone widening as $\\hat{y}_i$ increases indicates **heteroscedasticity** (non-constant error variance).',
          },
          {
            id: 10,
            text: 'Prove that the sum of residuals $\\sum_{i=1}^n e_i$ in any OLS linear regression *with an intercept* is always exactly $0$, and that $\\sum_{i=1}^n x_i e_i = 0$.',
            difficulty: 'Medium',
            hint: 'Look directly at the two first-order normal equations $\\frac{\\partial \\text{SSE}}{\\partial \\beta_0} = 0$ and $\\frac{\\partial \\text{SSE}}{\\partial \\beta_1} = 0$.',
            solution: 'Setting $\\frac{\\partial}{\\partial \\beta_0} \\sum (y_i - \\beta_0 - \\beta_1 x_i)^2 = -2 \\sum e_i = 0$ yields $\\sum e_i = 0$. Setting $\\frac{\\partial}{\\partial \\beta_1} \\sum (y_i - \\beta_0 - \\beta_1 x_i)^2 = -2 \\sum x_i e_i = 0$ yields $\\sum x_i e_i = 0$ (orthogonality of residuals to predictors).',
          },
          {
            id: 11,
            text: 'Derive the multiple linear regression normal equations $\\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}^T\\mathbf{X})^{-1}\\mathbf{X}^T\\mathbf{y}$ using matrix calculus, and explain what happens when predictors are **multicollinear**.',
            difficulty: 'Exam-Level',
            hint: 'Minimize $S(\\boldsymbol{\\beta}) = (\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta})^T(\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta})$ with respect to $\\boldsymbol{\\beta}$.',
            solution: '$S(\\boldsymbol{\\beta}) = \\mathbf{y}^T\\mathbf{y} - 2\\boldsymbol{\\beta}^T\\mathbf{X}^T\\mathbf{y} + \\boldsymbol{\\beta}^T\\mathbf{X}^T\\mathbf{X}\\boldsymbol{\\beta}$. Taking the gradient $\\nabla_{\\boldsymbol{\\beta}} S = -2\\mathbf{X}^T\\mathbf{y} + 2\\mathbf{X}^T\\mathbf{X}\\boldsymbol{\\beta} = \\mathbf{0}$ gives $\\mathbf{X}^T\\mathbf{X}\\hat{\\boldsymbol{\\beta}} = \\mathbf{X}^T\\mathbf{y}$. If predictors are linearly dependent (perfect multicollinearity), $\\mathbf{X}^T\\mathbf{X}$ is singular (non-invertible); near-multicollinearity makes $(\\mathbf{X}^T\\mathbf{X})^{-1}$ have huge entries, inflating $\\text{Var}(\\hat{\\boldsymbol{\\beta}}) = \\sigma^2(\\mathbf{X}^T\\mathbf{X})^{-1}$.',
          },
          {
            id: 12,
            text: 'Prove the ANOVA identity $\\sum_{i=1}^n (y_i - \\bar{y})^2 = \\sum_{i=1}^n (\\hat{y}_i - \\bar{y})^2 + \\sum_{i=1}^n (y_i - \\hat{y}_i)^2$ for OLS simple linear regression.',
            difficulty: 'Exam-Level',
            hint: 'Write $y_i - \\bar{y} = (\\hat{y}_i - \\bar{y}) + (y_i - \\hat{y}_i)$, square, and show the cross-term vanishes using $\\sum e_i = 0$ and $\\sum x_i e_i = 0$.',
            solution: 'Squaring $y_i - \\bar{y} = (\\hat{y}_i - \\bar{y}) + e_i$ gives $\\text{SST} = \\text{SSR} + \\text{SSE} + 2\\sum (\\hat{y}_i - \\bar{y})e_i$. Since $\\hat{y}_i - \\bar{y} = \\hat{\\beta}_1 (x_i - \\bar{x})$, the cross-term is $2\\hat{\\beta}_1 (\\sum x_i e_i - \\bar{x}\\sum e_i) = 0$ by the normal equations. Hence $\\text{SST} = \\text{SSR} + \\text{SSE}$.',
          },
          {
            id: 13,
            text: 'State the **Gauss-Markov Theorem** and derive the exact variance of the OLS slope estimator $\\text{Var}(\\hat{\\beta}_1) = \\frac{\\sigma^2}{S_{xx}}$.',
            difficulty: 'Exam-Level',
            hint: 'Express $\\hat{\\beta}_1 = \\sum_{i=1}^n w_i Y_i$ with $w_i = \\frac{x_i - \\bar{x}}{S_{xx}}$ and use independence of $Y_i$.',
            solution: 'The Gauss-Markov Theorem states that under the zero-mean, homoscedastic, uncorrelated-error assumptions, the OLS estimator is the **BLUE** (Best Linear Unbiased Estimator — minimum variance among all linear unbiased estimators). Writing $\\hat{\\beta}_1 = \\sum \\frac{x_i - \\bar{x}}{S_{xx}} Y_i$ (since $\\sum (x_i - \\bar{x})\\bar{Y} = 0$), $\\text{Var}(\\hat{\\beta}_1) = \\sum \\left(\\frac{x_i - \\bar{x}}{S_{xx}}\\right)^2 \\text{Var}(Y_i) = \\frac{\\sigma^2 \\sum (x_i - \\bar{x})^2}{S_{xx}^2} = \\frac{\\sigma^2}{S_{xx}}$.',
          },
          {
            id: 14,
            text: 'Compare **Ridge Regression ($L_2$)** and **Lasso Regression ($L_1$)** in resolving multicollinearity and high-dimensional overfitting.',
            difficulty: 'Exam-Level',
            hint: 'Write the penalized objectives and look at closed-form invertibility vs. sparsity.',
            solution: 'Ridge minimizes $\\|\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta}\\|_2^2 + \\lambda \\|\\boldsymbol{\\beta}\\|_2^2$, yielding closed-form $\\hat{\\boldsymbol{\\beta}}_{\\text{ridge}} = (\\mathbf{X}^T\\mathbf{X} + \\lambda \\mathbf{I})^{-1}\\mathbf{X}^T\\mathbf{y}$ (always invertible for $\\lambda > 0$, shrinks correlated weights smoothly toward zero without exact zeros). Lasso minimizes $\\|\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta}\\|_2^2 + \\lambda \\|\\boldsymbol{\\beta}\\|_1$, whose diamond-shaped $L_1$ ball produces **sparse** models by driving irrelevant coefficients to exact zero (automatic feature selection).',
          },
          {
            id: 15,
            text: 'In simple linear regression, $n = 12$, $\\hat{\\beta}_1 = 2.4$, $S_{xx} = 25$, and $\\text{SSE} = 40$. Test $H_0: \\beta_1 = 0$ vs $H_1: \\beta_1 \\neq 0$ at $\\alpha = 0.05$ ($t_{0.025, 10} = 2.228$) and construct a $95\\%$ CI for $\\beta_1$.',
            difficulty: 'Exam-Level',
            hint: 'Compute $s_e = \\sqrt{\\text{SSE}/(n-2)}$, $\\text{SE}(\\hat{\\beta}_1) = s_e / \\sqrt{S_{xx}}$, and $t = \\hat{\\beta}_1 / \\text{SE}$.',
            solution: '$s_e^2 = 40 / (12 - 2) = 4 \\implies s_e = 2$. $\\text{SE}(\\hat{\\beta}_1) = 2 / \\sqrt{25} = 0.4$. $t = 2.4 / 0.4 = 6.0 > 2.228 \\implies$ Reject $H_0$ (strong linear relationship). $95\\%$ CI for $\\beta_1$: $2.4 \\pm 2.228(0.4) = 2.4 \\pm 0.8912 = [1.5088,\\, 3.2912]$.',
          },
        ],
      },
    ],
  },
];
