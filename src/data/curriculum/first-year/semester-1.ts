import type { Subject } from '@/data/schema';

export const semester1Subjects: Subject[] = [
  {
    id: 'mal101',
    code: 'MAL101',
    name: 'Mathematics-I',
    type: 'BS',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'common',
    semesterNumber: 1,
    topics: [
      {
        id: 'mal101-sequences-and-series',
        title: 'Sequences and Series',
        order: 1,
        estimatedTime: 75,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Taylor series | Essence of calculus',
            embedUrl: 'https://www.youtube-nocookie.com/embed/3d6DsjIBzJ4',
            fallbackUrl: 'https://www.youtube.com/watch?v=3d6DsjIBzJ4',
            duration: '22:19',
            instructor: '3Blue1Brown (Grant Sanderson)',
          },
          {
            platform: 'YouTube',
            title: 'Sequences and Series | Calculus',
            embedUrl: 'https://www.youtube-nocookie.com/embed/Kf-gxBgKIaI',
            fallbackUrl: 'https://www.youtube.com/watch?v=Kf-gxBgKIaI',
            duration: '12:45',
            instructor: 'Khan Academy',
          },
        ],
        lectureNotes: `## Introduction to Sequences and Infinite Series

A **real sequence** is a function $a: \\mathbb{N} \\to \\mathbb{R}$, denoted by $\\{a_n\\}_{n=1}^{\\infty}$ or $(a_n)$. The sequence $\\{a_n\\}$ **converges** to a finite limit $L \\in \\mathbb{R}$ if for every $\\varepsilon > 0$ there exists $N \\in \\mathbb{N}$ such that $|a_n - L| < \\varepsilon$ whenever $n \\ge N$:

$$\\lim_{n \\to \\infty} a_n = L$$

If no such finite $L$ exists, the sequence **diverges**. A fundamental theorem is the **Monotone Convergence Theorem**: every bounded, monotonic sequence converges.

### Infinite Series and Partial Sums

Given a sequence $\\{a_n\\}$, the **infinite series** $\\sum_{n=1}^{\\infty} a_n$ is studied through its sequence of **partial sums**:

$$S_N = \\sum_{n=1}^{N} a_n = a_1 + a_2 + \\dots + a_N$$

The series converges to sum $S$ if $\\lim_{N \\to \\infty} S_N = S$. A necessary (but **not** sufficient) condition for convergence is the **$n$-th Term Divergence Test**: if $\\sum a_n$ converges, then $\\lim_{n \\to \\infty} a_n = 0$. Equivalently, if $\\lim_{n \\to \\infty} a_n \\neq 0$, the series diverges.

### Standard Series Benchmarks

1. **Geometric Series:** $\\sum_{n=0}^{\\infty} ar^n$ ($a \\neq 0$) converges to $\\frac{a}{1-r}$ if $|r| < 1$, and diverges if $|r| \\ge 1$.
2. **$p$-Series:** $\\sum_{n=1}^{\\infty} \\frac{1}{n^p}$ converges if $p > 1$ and diverges if $p \\le 1$ (including the harmonic series $p = 1$).

### Convergence Tests for Positive-Term Series

- **Comparison & Limit Comparison Tests:** For $a_n, b_n > 0$, if $0 \\le a_n \\le b_n$ eventually and $\\sum b_n$ converges, then $\\sum a_n$ converges. Under the Limit Comparison Test, if $\\lim_{n\\to\\infty} \\frac{a_n}{b_n} = c$ with $0 < c < \\infty$, then $\\sum a_n$ and $\\sum b_n$ share the same convergence behavior.
- **D'Alembert's Ratio Test:** Let $L = \\lim_{n\\to\\infty} \\left|\\frac{a_{n+1}}{a_n}\\right|$. The series converges absolutely if $L < 1$, diverges if $L > 1$, and the test is inconclusive if $L = 1$.
- **Cauchy's Root Test:** Let $L = \\lim_{n\\to\\infty} |a_n|^{1/n}$. Converges absolutely for $L < 1$, diverges for $L > 1$, inconclusive for $L = 1$.
- **Integral Test:** If $f(x)$ is continuous, positive, and decreasing on $[1, \\infty)$ with $a_n = f(n)$, then $\\sum_{n=1}^{\\infty} a_n$ converges if and only if $\\int_1^{\\infty} f(x)\\,dx$ is finite.

### Alternating Series and Absolute Convergence

An alternating series $\\sum_{n=1}^{\\infty} (-1)^{n-1} b_n$ ($b_n > 0$) converges by **Leibniz's Test** if: (1) $b_{n+1} \\le b_n$ eventually, and (2) $\\lim_{n\\to\\infty} b_n = 0$. A series $\\sum a_n$ is **absolutely convergent** if $\\sum |a_n|$ converges, and **conditionally convergent** if $\\sum a_n$ converges while $\\sum |a_n|$ diverges.

### Power Series, Taylor and Maclaurin Expansions

A power series centered at $x_0$ has the form $\\sum_{n=0}^{\\infty} c_n (x - x_0)^n$ with **radius of convergence** $R = \\left(\\limsup_{n\\to\\infty} |c_n|^{1/n}\\right)^{-1}$. Inside $|x - x_0| < R$, infinitely differentiable functions admit a **Taylor Series**:

$$f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(x_0)}{n!}(x - x_0)^n$$

Setting $x_0 = 0$ yields the **Maclaurin series**. Important expansions include $e^x = \\sum_{n=0}^\\infty \\frac{x^n}{n!}$, $\\sin x = \\sum_{n=0}^\\infty (-1)^n \\frac{x^{2n+1}}{(2n+1)!}$, and $\\cos x = \\sum_{n=0}^\\infty (-1)^n \\frac{x^{2n}}{(2n)!}$.

### Worked Example

**Problem:** Test the convergence of $\\sum_{n=1}^{\\infty} \\frac{n^2}{2^n}$ and find the radius of convergence of $\\sum_{n=1}^{\\infty} \\frac{(x-2)^n}{n \\cdot 3^n}$.

**Solution:** For $\\sum \\frac{n^2}{2^n}$, apply the Ratio Test:

$$L = \\lim_{n\\to\\infty} \\frac{(n+1)^2 / 2^{n+1}}{n^2 / 2^n} = \\frac{1}{2} \\lim_{n\\to\\infty} \\left(1 + \\frac{1}{n}\\right)^2 = \\frac{1}{2} < 1$$

Hence $\\sum \\frac{n^2}{2^n}$ converges. For the power series, $|a_{n+1}/a_n| = \\frac{n}{n+1}\\cdot \\frac{|x-2|}{3} \\to \\frac{|x-2|}{3}$. Convergence requires $|x-2| < 3$, so $R = 3$. Testing endpoints: at $x = -1$ we get the alternating harmonic series $\\sum \\frac{(-1)^n}{n}$ (converges); at $x = 5$ we get $\\sum \\frac{1}{n}$ (diverges). Interval of convergence: $[-1, 5)$.

\`\`\`python
# Quick numerical check of partial sums for sum(1 / n^2) -> pi^2 / 6
import math
partial_sum = sum(1 / (n ** 2) for n in range(1, 10001))
print(f"Partial sum (N=10000): {partial_sum:.6f}, Exact pi^2/6: {math.pi**2 / 6:.6f}")
\`\`\``,
        quickFormulas: `### Key Formulas: Sequences & Series
- **Geometric Series:** $\\sum_{n=0}^{\\infty} ar^n = \\frac{a}{1-r}$ for $|r| < 1$
- **$p$-Series:** $\\sum_{n=1}^{\\infty} \\frac{1}{n^p}$ converges $\\iff p > 1$
- **Ratio Test:** $L = \\lim_{n\\to\\infty} \\left|\\frac{a_{n+1}}{a_n}\\right|$ ($L<1$ conv, $L>1$ div)
- **Root Test:** $L = \\lim_{n\\to\\infty} |a_n|^{1/n}$ ($L<1$ conv, $L>1$ div)
- **Raabe's Test (when Ratio = 1):** $\\lim_{n\\to\\infty} n\\left(\\frac{a_n}{a_{n+1}} - 1\\right) = k$ ($k>1$ conv, $k<1$ div)
- **Taylor Series:** $f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(x_0)}{n!}(x - x_0)^n$
- **Lagrange Remainder:** $R_n(x) = \\frac{f^{(n+1)}(c)}{(n+1)!}(x - x_0)^{n+1}$ for some $c$ between $x_0$ and $x$
- **Key Maclaurin Series:**
  - $e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\dots$
  - $\\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\dots$
  - $\\cos x = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\dots$
  - $\\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\dots$ ($-1 < x \\le 1$)`,
        questions: [
          {
            id: 1,
            text: 'Find the limit of the sequence $a_n = \\frac{3n^2 - 5n + 2}{6n^2 + n - 1}$ as $n \\to \\infty$.',
            difficulty: 'Easy',
            hint: 'Divide both numerator and denominator by the highest power $n^2$.',
            solution: 'Dividing numerator and denominator by $n^2$:\n$$\\lim_{n\\to\\infty} \\frac{3 - 5/n + 2/n^2}{6 + 1/n - 1/n^2} = \\frac{3 - 0 + 0}{6 + 0 - 0} = \\frac{1}{2}.$$',
            examTag: 'sessional-1',
          },
          {
            id: 2,
            text: 'Determine the sum of the infinite geometric series $\\sum_{n=0}^{\\infty} 5\\left(-\\frac{2}{3}\\right)^n$.',
            difficulty: 'Easy',
            hint: 'Use the geometric sum formula $\\frac{a}{1-r}$ with $a=5$ and $r=-2/3$.',
            solution: 'Here $a = 5$ and $r = -\\frac{2}{3}$. Since $|r| = \\frac{2}{3} < 1$, the series converges to:\n$$S = \\frac{5}{1 - (-2/3)} = \\frac{5}{5/3} = 3.$$',
            examTag: 'sessional-1',
          },
          {
            id: 3,
            text: 'Use the $n$-th term test to determine whether $\\sum_{n=1}^{\\infty} \\frac{n}{2n+1}$ converges or diverges.',
            difficulty: 'Easy',
            hint: 'Evaluate $\\lim_{n\\to\\infty} a_n$.',
            solution: '$$\\lim_{n\\to\\infty} \\frac{n}{2n+1} = \\frac{1}{2} \\neq 0.$$ Since the general term does not approach $0$, the series diverges by the $n$-th term test.',
            examTag: 'sessional-1',
          },
          {
            id: 4,
            text: 'Determine whether the $p$-series $\\sum_{n=1}^{\\infty} \\frac{1}{n\\sqrt{n}}$ converges or diverges.',
            difficulty: 'Easy',
            hint: 'Rewrite $n\\sqrt{n}$ as $n^p$.',
            solution: 'We can write $\\frac{1}{n\\sqrt{n}} = \\frac{1}{n^{3/2}}$. Since $p = \\frac{3}{2} > 1$, the $p$-series converges.',
            examTag: 'sessional-1',
          },
          {
            id: 5,
            text: 'Find the first four nonzero terms of the Maclaurin series for $f(x) = e^{2x}$.',
            difficulty: 'Easy',
            hint: 'Substitute $2x$ in place of $x$ in the expansion of $e^x$.',
            solution: 'Using $e^u = 1 + u + \\frac{u^2}{2!} + \\frac{u^3}{3!} + \\dots$ with $u = 2x$:\n$$e^{2x} = 1 + 2x + \\frac{(2x)^2}{2} + \\frac{(2x)^3}{6} + \\dots = 1 + 2x + 2x^2 + \\frac{4}{3}x^3 + \\dots$$',
            examTag: 'sessional-1',
          },
          {
            id: 6,
            text: 'Find the sum of the telescoping series $\\sum_{n=1}^{\\infty} \\frac{1}{n(n+1)}$.',
            difficulty: 'Easy',
            hint: 'Decompose into partial fractions: $\\frac{1}{n} - \\frac{1}{n+1}$.',
            solution: 'Partial sums:\n$$S_N = \\sum_{n=1}^N \\left(\\frac{1}{n} - \\frac{1}{n+1}\\right) = 1 - \\frac{1}{N+1}.$$ Taking $N \\to \\infty$ gives $S = \\lim_{N\\to\\infty} \\left(1 - \\frac{1}{N+1}\\right) = 1$.',
            examTag: 'sessional-1',
          },
          {
            id: 7,
            text: 'Test the convergence of the series $\\sum_{n=1}^{\\infty} \\frac{n!}{n^n}$ using D\'Alembert\'s Ratio Test.',
            difficulty: 'Medium',
            hint: 'Simplify $\\frac{a_{n+1}}{a_n}$ and recall $\\lim_{n\\to\\infty}(1+1/n)^n = e$.',
            solution: 'Let $a_n = \\frac{n!}{n^n}$. Then:\n$$\\frac{a_{n+1}}{a_n} = \\frac{(n+1)!}{(n+1)^{n+1}} \\cdot \\frac{n^n}{n!} = \\left(\\frac{n}{n+1}\\right)^n = \\frac{1}{(1 + 1/n)^n}.$$ As $n \\to \\infty$, the limit is $\\frac{1}{e} < 1$. Hence the series converges.',
            examTag: 'sessional-1',
          },
          {
            id: 8,
            text: 'Examine the convergence of $\\sum_{n=1}^{\\infty} \\frac{\\sqrt{n}}{n^2 + 3}$ using the Limit Comparison Test.',
            difficulty: 'Medium',
            hint: 'Compare with $b_n = \\frac{\\sqrt{n}}{n^2} = \\frac{1}{n^{3/2}}$.',
            solution: 'Choose $b_n = \\frac{1}{n^{3/2}}$. Then:\n$$\\lim_{n\\to\\infty} \\frac{a_n}{b_n} = \\lim_{n\\to\\infty} \\frac{n^2}{n^2 + 3} = 1 \\in (0, \\infty).$$ Since $\\sum b_n$ is a convergent $p$-series ($p = 3/2 > 1$), $\\sum a_n$ also converges.',
            examTag: 'sessional-1',
          },
          {
            id: 9,
            text: 'Classify the alternating series $\\sum_{n=2}^{\\infty} \\frac{(-1)^n}{n \\ln n}$ as absolutely convergent, conditionally convergent, or divergent.',
            difficulty: 'Medium',
            hint: 'Use Leibniz\'s test for the series itself, and the Integral Test for $\\sum |a_n|$.',
            solution: '1. For Leibniz\'s test: $b_n = \\frac{1}{n\\ln n} > 0$, strictly decreasing for $n \\ge 2$, and $\\lim_{n\\to\\infty} b_n = 0$. So the series converges.\n2. For absolute convergence: $\\int_2^\\infty \\frac{dx}{x\\ln x} = [\\ln(\\ln x)]_2^\\infty = \\infty$. Thus $\\sum |a_n|$ diverges.\nTherefore, the series is **conditionally convergent**.',
            examTag: 'sessional-1',
          },
          {
            id: 10,
            text: 'Use Cauchy\'s Root Test to determine the convergence of $\\sum_{n=1}^{\\infty} \\left(\\frac{2n+3}{3n+1}\\right)^n$.',
            difficulty: 'Medium',
            hint: 'Compute $\\lim_{n\\to\\infty} (a_n)^{1/n}$.',
            solution: '$$L = \\lim_{n\\to\\infty} \\left[\\left(\\frac{2n+3}{3n+1}\\right)^n\\right]^{1/n} = \\lim_{n\\to\\infty} \\frac{2n+3}{3n+1} = \\frac{2}{3} < 1.$$ By Cauchy\'s Root Test, the series converges.',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'Find the Taylor polynomial $P_3(x)$ of degree $3$ for $f(x) = \\ln x$ centered at $x_0 = 1$.',
            difficulty: 'Medium',
            hint: 'Compute $f(1), f\'(1), f\'\'(1), f\'\'\'(1)$.',
            solution: 'We have $f(1) = 0$, $f\'(x) = x^{-1} \\Rightarrow f\'(1) = 1$, $f\'\'(x) = -x^{-2} \\Rightarrow f\'\'(1) = -1$, $f\'\'\'(x) = 2x^{-3} \\Rightarrow f\'\'\'(1) = 2$. Thus:\n$$P_3(x) = (x-1) - \\frac{(x-1)^2}{2} + \\frac{2(x-1)^3}{6} = (x-1) - \\frac{(x-1)^2}{2} + \\frac{(x-1)^3}{3}.$$',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'Test the convergence of the sequence defined recursively by $a_1 = \\sqrt{2}$ and $a_{n+1} = \\sqrt{2 + a_n}$ for $n \\ge 1$, and find its limit.',
            difficulty: 'Exam-Level',
            hint: 'Show by induction that $a_n < 2$ and $a_{n+1} > a_n$, then apply the Monotone Convergence Theorem.',
            solution: '1. Boundedness: $a_1 = \\sqrt{2} < 2$. If $a_k < 2$, then $a_{k+1} = \\sqrt{2+a_k} < \\sqrt{4} = 2$.\n2. Monotonicity: $a_{n+1}^2 - a_n^2 = 2 + a_n - a_n^2 = (2 - a_n)(1 + a_n) > 0$, so $a_{n+1} > a_n$.\nBy MCT, $L = \\lim_{n\\to\\infty} a_n$ exists and $L = \\sqrt{2+L} \\Rightarrow L^2 - L - 2 = 0 \\Rightarrow L = 2$ (since $L > 0$).',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'Find the exact interval of convergence of the power series $\\sum_{n=1}^{\\infty} \\frac{(-1)^n (x - 1)^n}{\\sqrt{n}\\, 2^n}$.',
            difficulty: 'Exam-Level',
            hint: 'Find $R$ using the Ratio Test, then separately check $x = -1$ and $x = 3$.',
            solution: 'Ratio test on $|a_n|$: $\\lim_{n\\to\\infty} \\sqrt{\\frac{n}{n+1}} \\frac{|x-1|}{2} = \\frac{|x-1|}{2} < 1 \\Rightarrow R = 2$, open interval $(-1, 3)$.\n- At $x = 3$: $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{\\sqrt{n}}$ converges by Leibniz\'s test.\n- At $x = -1$: $\\sum_{n=1}^{\\infty} \\frac{(-1)^n (-2)^n}{\\sqrt{n}\\, 2^n} = \\sum_{n=1}^{\\infty} \\frac{1}{\\sqrt{n}}$, which diverges ($p = 1/2 < 1$).\nInterval of convergence: $(-1, 3]$.',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'Test the convergence of $\\sum_{n=1}^{\\infty} \\frac{1 \\cdot 3 \\cdot 5 \\cdots (2n-1)}{2 \\cdot 4 \\cdot 6 \\cdots (2n)} x^n$ for $x > 0$.',
            difficulty: 'Exam-Level',
            hint: 'Use the Ratio Test first; when $x = 1$, apply Raabe\'s Test.',
            solution: '$\\frac{a_{n+1}}{a_n} = \\frac{2n+1}{2n+2} x \\to x$ as $n \\to \\infty$. By Ratio Test, it converges for $0 < x < 1$ and diverges for $x > 1$.\nAt $x = 1$, apply Raabe\'s Test:\n$$\\lim_{n\\to\\infty} n\\left(\\frac{a_n}{a_{n+1}} - 1\\right) = \\lim_{n\\to\\infty} n\\left(\\frac{2n+2}{2n+1} - 1\\right) = \\lim_{n\\to\\infty} \\frac{n}{2n+1} = \\frac{1}{2} < 1.$$ Hence it diverges at $x = 1$.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'Using Maclaurin series, evaluate $\\lim_{x \\to 0} \\frac{e^x - 1 - x - \\frac{x^2}{2}}{x - \\sin x}$.',
            difficulty: 'Exam-Level',
            hint: 'Expand $e^x$ and $\\sin x$ up to $x^3$ terms.',
            solution: 'Numerator: $e^x - 1 - x - \\frac{x^2}{2} = \\frac{x^3}{6} + O(x^4)$.\nDenominator: $x - \\left(x - \\frac{x^3}{6} + O(x^5)\\right) = \\frac{x^3}{6} + O(x^5)$.\nTaking the ratio and letting $x \\to 0$ gives $\\frac{1/6}{1/6} = 1$.',
            examTag: 'sessional-1',
          },
          {
            id: 16,
            text: 'Determine the values of $p \\in \\mathbb{R}$ for which the series $\\sum_{n=2}^{\\infty} \\frac{1}{n (\\ln n)^p}$ converges.',
            difficulty: 'Exam-Level',
            hint: 'Apply Cauchy\'s Integral Test on $[2, \\infty)$ with substitution $u = \\ln x$.',
            solution: 'Let $f(x) = \\frac{1}{x(\\ln x)^p}$, which is positive, continuous, and decreasing on $[2,\\infty)$. Substituting $u = \\ln x$, $du = dx/x$:\n- For $p \\neq 1$: $\\int_2^b \\frac{dx}{x(\\ln x)^p} = \\left[\\frac{(\\ln x)^{1-p}}{1-p}\\right]_2^b$, which converges as $b \\to \\infty$ iff $1 - p < 0 \\iff p > 1$.\n- For $p = 1$: $\\int_2^b \\frac{dx}{x\\ln x} = [\\ln(\\ln x)]_2^b \\to \\infty$ (diverges).\nThus, the series converges iff $p > 1$.',
            examTag: 'end-sem',
          },
        ],
      },
      {
        id: 'mal101-limits-and-continuity',
        title: 'Limits and Continuity',
        order: 2,
        estimatedTime: 70,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Limits, L\'Hopital\'s rule, and epsilon delta definitions',
            embedUrl: 'https://www.youtube-nocookie.com/embed/kfF40MiS7zA',
            fallbackUrl: 'https://www.youtube.com/watch?v=kfF40MiS7zA',
            duration: '18:20',
            instructor: '3Blue1Brown (Grant Sanderson)',
          },
          {
            platform: 'YouTube',
            title: 'Calculus 1 Lecture 1.1: An Introduction to Limits',
            embedUrl: 'https://www.youtube-nocookie.com/embed/riXcZT2ICjA',
            fallbackUrl: 'https://www.youtube.com/watch?v=riXcZT2ICjA',
            duration: '53:12',
            instructor: 'Professor Leonard',
          },
        ],
        lectureNotes: `## Formal Definition of Limits

A function $f(x)$ defined on a punctured neighborhood of $c$ has **limit** $L$ as $x \\to c$, written $\\lim_{x \\to c} f(x) = L$, if for every $\\varepsilon > 0$, there exists $\\delta > 0$ such that:

$$0 < |x - c| < \\delta \\implies |f(x) - L| < \\varepsilon$$

The limit $\\lim_{x \\to c} f(x) = L$ exists if and only if both one-sided limits exist and are equal:

$$\\lim_{x \\to c^-} f(x) = \\lim_{x \\to c^+} f(x) = L$$

### Squeeze Theorem and Standard Limits

If $g(x) \\le f(x) \\le h(x)$ on a punctured neighborhood of $c$ and $\\lim_{x\\to c} g(x) = \\lim_{x\\to c} h(x) = L$, then $\\lim_{x\\to c} f(x) = L$. Key limits include:

$$\\lim_{x\\to 0} \\frac{\\sin x}{x} = 1, \\qquad \\lim_{x\\to 0} \\frac{e^x - 1}{x} = 1, \\qquad \\lim_{x\\to \\infty} \\left(1 + \\frac{1}{x}\\right)^x = e$$

### L'Hôpital's Rule and Indeterminate Forms

When $\\lim_{x\\to c} \\frac{f(x)}{g(x)}$ yields the indeterminate form $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$ and $f, g$ are differentiable near $c$ ($g'(x) \\neq 0$), if $\\lim_{x\\to c} \\frac{f'(x)}{g'(x)}$ exists (or is $\\pm\\infty$), then:

$$\\lim_{x\\to c} \\frac{f(x)}{g(x)} = \\lim_{x\\to c} \\frac{f'(x)}{g'(x)}$$

Forms such as $0 \\cdot \\infty$ and $\\infty - \\infty$ are converted to ratios algebraically, while exponential indeterminate forms $1^\\infty$, $0^0$, and $\\infty^0$ are evaluated via natural logarithms: set $y = f(x)^{g(x)}$, evaluate $L = \\lim [g(x)\\ln f(x)]$, and obtain $\\lim y = e^L$.

### Continuity and Types of Discontinuities

A function $f$ is **continuous at $x = c$** if:
1. $f(c)$ is defined,
2. $\\lim_{x \\to c} f(x)$ exists, and
3. $\\lim_{x \\to c} f(x) = f(c)$.

Discontinuities are classified as:
- **Removable:** $\\lim_{x\\to c} f(x)$ exists, but $\\neq f(c)$ or $f(c)$ is undefined.
- **Jump (First Kind):** One-sided limits exist and are finite, but $\\lim_{x\\to c^-} f(x) \\neq \\lim_{x\\to c^+} f(x)$.
- **Essential (Second Kind):** At least one one-sided limit does not exist or is infinite (e.g., $\\sin(1/x)$ at $0$).

### Core Theorems on Continuous Functions

- **Intermediate Value Theorem (IVT):** If $f$ is continuous on $[a, b]$ and $k$ lies between $f(a)$ and $f(b)$, there exists $c \\in [a, b]$ with $f(c) = k$.
- **Extreme Value Theorem:** If $f$ is continuous on a closed, bounded interval $[a, b]$, then $f$ attains both an absolute maximum and an absolute minimum on $[a, b]$.
- **Uniform Continuity:** $f$ is uniformly continuous on $I$ if $\\delta$ in the $\\varepsilon$-$\\delta$ definition depends only on $\\varepsilon$, not on $x$. Any continuous function on a compact interval $[a, b]$ is uniformly continuous.

### Multivariable Limits (Extension for Engineering)

For $f(x, y)$ as $(x, y) \\to (a, b)$, the limit must be identical along **every** path (straight lines $y = mx$, parabolas $y = kx^2$, polar coordinates $x = r\\cos\\theta, y = r\\sin\\theta$). If two paths give different limits, the multivariable limit does not exist.

### Worked Example

**Problem:** Evaluate $L = \\lim_{x \\to 0^+} (\\cos x)^{1/x^2}$ and check continuity of $g(x) = \\begin{cases} x^2 \\sin(1/x), & x \\neq 0 \\\\ 0, & x = 0 \\end{cases}$ at $x = 0$.

**Solution:** For $L$, the form is $1^\\infty$. Take logarithms:

$$\\ln L = \\lim_{x \\to 0^+} \\frac{\\ln(\\cos x)}{x^2} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0^+} \\frac{-\\tan x}{2x} = -\\frac{1}{2}$$

Thus $L = e^{-1/2} = \\frac{1}{\\sqrt{e}}$. For $g(x)$, since $-1 \\le \\sin(1/x) \\le 1$, we have $-x^2 \\le x^2\\sin(1/x) \\le x^2$. By the Squeeze Theorem, $\\lim_{x\\to 0} g(x) = 0 = g(0)$, so $g$ is continuous at $x = 0$.

\`\`\`python
import math
for x in [1e-1, 1e-2, 1e-3]:
    print(f"x={x}: (cos x)^(1/x^2) = {math.cos(x)**(1/x**2):.6f}, exact e^(-0.5) = {math.exp(-0.5):.6f}")
\`\`\``,
        quickFormulas: `### Key Formulas: Limits & Continuity
- **Epsilon-Delta:** $0 < |x - c| < \\delta \\implies |f(x) - L| < \\varepsilon$
- **Fundamental Limits:**
  - $\\lim_{x\\to 0} \\frac{\\sin x}{x} = 1$, $\\quad \\lim_{x\\to 0} \\frac{\\tan x}{x} = 1$, $\\quad \\lim_{x\\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}$
  - $\\lim_{x\\to 0} \\frac{a^x - 1}{x} = \\ln a$, $\\quad \\lim_{x\\to 0} \\frac{\\ln(1+x)}{x} = 1$
  - $\\lim_{x\\to 0} (1 + kx)^{1/x} = e^k$
- **Form $1^\\infty$ Shortcut:** If $f(x) \\to 1$ and $g(x) \\to \\infty$, then $\\lim f(x)^{g(x)} = \\exp\\left(\\lim g(x)(f(x)-1)\\right)$
- **Continuity at $c$:** $\\lim_{x\\to c^-} f(x) = \\lim_{x\\to c^+} f(x) = f(c)$`,
        questions: [
          {
            id: 1,
            text: 'Evaluate $\\lim_{x \\to 0} \\frac{\\sin(5x)}{\\sin(3x)}$.',
            difficulty: 'Easy',
            hint: 'Multiply and divide by $5x$ and $3x$ and use $\\lim_{u\\to 0} \\frac{\\sin u}{u} = 1$.',
            solution: '$$\\lim_{x\\to 0} \\frac{\\sin(5x)}{5x} \\cdot \\frac{3x}{\\sin(3x)} \\cdot \\frac{5}{3} = 1 \\cdot 1 \\cdot \\frac{5}{3} = \\frac{5}{3}.$$',
            examTag: 'sessional-1',
          },
          {
            id: 2,
            text: 'Evaluate $\\lim_{x \\to 2} \\frac{x^2 - 4}{x^2 - 5x + 6}$.',
            difficulty: 'Easy',
            hint: 'Factor both numerator and denominator to cancel $(x - 2)$.',
            solution: '$$\\lim_{x\\to 2} \\frac{(x-2)(x+2)}{(x-2)(x-3)} = \\lim_{x\\to 2} \\frac{x+2}{x-3} = \\frac{4}{-1} = -4.$$',
            examTag: 'sessional-1',
          },
          {
            id: 3,
            text: 'Find the value of $k$ so that $f(x) = \\begin{cases} \\frac{x^2 - 9}{x - 3}, & x \\neq 3 \\\\ k, & x = 3 \\end{cases}$ is continuous at $x = 3$.',
            difficulty: 'Easy',
            hint: 'Set $k = \\lim_{x \\to 3} f(x)$.',
            solution: '$$\\lim_{x\\to 3} \\frac{(x-3)(x+3)}{x-3} = 3 + 3 = 6.$$ For continuity at $x=3$, we need $k = f(3) = 6$.',
            examTag: 'sessional-1',
          },
          {
            id: 4,
            text: 'Evaluate $\\lim_{x \\to \\infty} \\left(1 + \\frac{3}{x}\\right)^{2x}$.',
            difficulty: 'Easy',
            hint: 'Use $\\lim_{x\\to\\infty} (1 + a/x)^{bx} = e^{ab}$.',
            solution: 'Let $u = x/3$, so as $x \\to \\infty$, $u \\to \\infty$ and $2x = 6u$:\n$$\\lim_{u\\to\\infty} \\left[\\left(1 + \\frac{1}{u}\\right)^u\\right]^6 = e^6.$$',
            examTag: 'sessional-1',
          },
          {
            id: 5,
            text: 'Classify the discontinuity of $f(x) = \\frac{|x|}{x}$ at $x = 0$.',
            difficulty: 'Easy',
            hint: 'Check the left-hand and right-hand limits at $0$.',
            solution: '$\\lim_{x\\to 0^-} \\frac{-x}{x} = -1$ and $\\lim_{x\\to 0^+} \\frac{x}{x} = 1$. Both one-sided limits exist and are finite but unequal, so $x=0$ is a **jump discontinuity**.',
            examTag: 'sessional-1',
          },
          {
            id: 6,
            text: 'Evaluate $\\lim_{x \\to 0} \\frac{\\sqrt{1+x} - 1}{x}$.',
            difficulty: 'Easy',
            hint: 'Rationalize the numerator by multiplying by $\\sqrt{1+x} + 1$.',
            solution: '$$\\lim_{x\\to 0} \\frac{(1+x)-1}{x(\\sqrt{1+x}+1)} = \\lim_{x\\to 0} \\frac{1}{\\sqrt{1+x}+1} = \\frac{1}{2}.$$',
            examTag: 'sessional-1',
          },
          {
            id: 7,
            text: 'Using an $\\varepsilon$-$\\delta$ proof, prove that $\\lim_{x \\to 3} (4x - 5) = 7$.',
            difficulty: 'Medium',
            hint: 'Express $|(4x - 5) - 7|$ in terms of $|x - 3|$.',
            solution: 'Given $\\varepsilon > 0$, we want $|(4x - 5) - 7| = |4x - 12| = 4|x - 3| < \\varepsilon$. Choose $\\delta = \\frac{\\varepsilon}{4} > 0$. Then $0 < |x - 3| < \\delta \\implies 4|x - 3| < 4(\\varepsilon/4) = \\varepsilon$, proving the limit is $7$.',
            examTag: 'sessional-1',
          },
          {
            id: 8,
            text: 'Evaluate $\\lim_{x \\to 0} \\frac{x - \\sin x}{x^3}$ using L\'Hôpital\'s rule.',
            difficulty: 'Medium',
            hint: 'Differentiate numerator and denominator three times until the $0/0$ form resolves.',
            solution: 'Applying L\'Hôpital\'s rule repeatedly for $0/0$:\n$$\\lim_{x\\to 0} \\frac{1 - \\cos x}{3x^2} = \\lim_{x\\to 0} \\frac{\\sin x}{6x} = \\frac{1}{6}.$$',
            examTag: 'sessional-1',
          },
          {
            id: 9,
            text: 'Evaluate $\\lim_{x \\to 0^+} x^x$.',
            difficulty: 'Medium',
            hint: 'Rewrite $x^x = e^{x \\ln x}$ and turn $0 \\cdot (-\\infty)$ into $\\infty/\\infty$.',
            solution: 'Let $L = \\lim_{x\\to 0^+} x\\ln x = \\lim_{x\\to 0^+} \\frac{\\ln x}{1/x}$. Applying L\'Hôpital\'s rule:\n$$L = \\lim_{x\\to 0^+} \\frac{1/x}{-1/x^2} = \\lim_{x\\to 0^+} (-x) = 0.$$ Thus $\\lim_{x\\to 0^+} x^x = e^0 = 1$.',
            examTag: 'sessional-1',
          },
          {
            id: 10,
            text: 'Show using the Intermediate Value Theorem that $x^5 - 3x - 1 = 0$ has at least one real root in $[1, 2]$.',
            difficulty: 'Medium',
            hint: 'Evaluate the continuous polynomial at $x=1$ and $x=2$.',
            solution: 'Let $f(x) = x^5 - 3x - 1$, which is continuous everywhere on $[1, 2]$. $f(1) = 1 - 3 - 1 = -3 < 0$ and $f(2) = 32 - 6 - 1 = 25 > 0$. Since $0$ lies between $f(1)$ and $f(2)$, by the IVT there exists $c \\in (1, 2)$ such that $f(c) = 0$.',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'Determine $a$ and $b$ such that $\\lim_{x \\to 0} \\frac{x(1 + a\\cos x) - b\\sin x}{x^3} = 1$.',
            difficulty: 'Exam-Level',
            hint: 'Use Taylor expansions of $\\cos x$ and $\\sin x$ around $x = 0$ up to $x^3$.',
            solution: 'Expanding numerator:\n$$x\\left(1 + a - \\frac{a x^2}{2} + O(x^4)\\right) - b\\left(x - \\frac{x^3}{6} + O(x^5)\\right) = (1 + a - b)x + \\left(\\frac{b}{6} - \\frac{a}{2}\\right)x^3 + O(x^5).$$ For the limit to be finite ($1$), the coefficient of $x$ must vanish: $1 + a - b = 0$, and the coefficient of $x^3$ must equal $1$: $\\frac{b}{6} - \\frac{a}{2} = 1$. Substituting $b = 1 + a$ gives $\\frac{1+a}{6} - \\frac{a}{2} = 1 \\implies 1 - 2a = 6 \\implies a = -\\frac{5}{2},\\; b = -\\frac{3}{2}$.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'Evaluate $\\lim_{x \\to 0} \\left(\\frac{\\tan x}{x}\\right)^{1/x^2}$.',
            difficulty: 'Exam-Level',
            hint: 'This is a $1^\\infty$ form; expand $\\frac{\\tan x}{x} = 1 + \\frac{x^2}{3} + O(x^4)$.',
            solution: 'Using the $1^\\infty$ formula $\\exp\\left(\\lim_{x\\to 0} \\frac{1}{x^2}\\left(\\frac{\\tan x}{x} - 1\\right)\\right)$:\nSince $\\tan x = x + \\frac{x^3}{3} + O(x^5)$, $\\frac{\\tan x - x}{x^3} \\to \\frac{1}{3}$. Hence the limit is $e^{1/3}$.',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'Show that the two-variable limit $\\lim_{(x,y)\\to(0,0)} \\frac{x^2 y}{x^4 + y^2}$ does not exist.',
            difficulty: 'Exam-Level',
            hint: 'Test the line $y = mx$ and the parabolic path $y = x^2$.',
            solution: 'Along $y = mx$: $\\lim_{x\\to 0} \\frac{mx^3}{x^4 + m^2 x^2} = \\lim_{x\\to 0} \\frac{mx}{x^2 + m^2} = 0$.\nAlong $y = x^2$: $\\lim_{x\\to 0} \\frac{x^4}{x^4 + x^4} = \\frac{1}{2} \\neq 0$.\nSince different paths yield different values, the limit does not exist.',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'Verify whether $f(x) = \\frac{1}{x}$ is uniformly continuous on $(0, 1)$.',
            difficulty: 'Exam-Level',
            hint: 'Take $x_n = \\frac{1}{n}$ and $y_n = \\frac{1}{n+1}$; check $|x_n - y_n| \\to 0$ vs $|f(x_n) - f(y_n)|$.',
            solution: 'Consider $x_n = \\frac{1}{n}$ and $y_n = \\frac{1}{n+1}$ in $(0,1)$. Then $|x_n - y_n| = \\frac{1}{n(n+1)} \\to 0$ as $n\\to\\infty$. However, $|f(x_n) - f(y_n)| = |n - (n+1)| = 1$ for all $n$. Choosing $\\varepsilon = 1/2$, no single $\\delta > 0$ can keep $|f(x)-f(y)| < 1/2$ across $(0,1)$. Hence $1/x$ is **not** uniformly continuous on $(0,1)$.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'Evaluate $\\lim_{x \\to 0} \\left(\\frac{1}{x} - \\frac{1}{\\sin x}\\right)$.',
            difficulty: 'Medium',
            hint: 'Combine into a single fraction $\\frac{\\sin x - x}{x \\sin x}$ and apply L\'Hôpital\'s rule.',
            solution: '$$\\lim_{x\\to 0} \\frac{\\sin x - x}{x\\sin x} \\stackrel{\\text{L\'H}}{=} \\lim_{x\\to 0} \\frac{\\cos x - 1}{\\sin x + x\\cos x} \\stackrel{\\text{L\'H}}{=} \\lim_{x\\to 0} \\frac{-\\sin x}{2\\cos x - x\\sin x} = \\frac{0}{2} = 0.$$',
            examTag: 'sessional-1',
          },
        ],
      },
      {
        id: 'mal101-differentiation-and-applications',
        title: 'Differentiation and Applications',
        order: 3,
        estimatedTime: 80,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'The paradox of the derivative | Essence of calculus',
            embedUrl: 'https://www.youtube-nocookie.com/embed/9vKqVkMQHKk',
            fallbackUrl: 'https://www.youtube.com/watch?v=9vKqVkMQHKk',
            duration: '18:34',
            instructor: '3Blue1Brown (Grant Sanderson)',
          },
          {
            platform: 'YouTube',
            title: 'Calculus 1 - Full College Course (Differentiation)',
            embedUrl: 'https://www.youtube-nocookie.com/embed/HfACrKJ_Y2w',
            fallbackUrl: 'https://www.youtube.com/watch?v=HfACrKJ_Y2w',
            duration: '11:53:00',
            instructor: 'Professor Leonard / freeCodeCamp',
          },
        ],
        lectureNotes: `## Differentiability and Rules of Differentiation

A function $f$ is **differentiable** at $x = c$ if the difference quotient limit exists finitely:

$$f'(c) = \\lim_{h \\to 0} \\frac{f(c + h) - f(c)}{h}$$

Differentiability at $c$ implies continuity at $c$, though the converse fails (e.g., $f(x) = |x|$ at $x = 0$). Successive differentiation yields higher derivatives $f^{(n)}(x)$, and for a product $u(x)v(x)$ we use **Leibniz's Theorem**:

$$(uv)^{(n)} = \\sum_{k=0}^{n} \\binom{n}{k} u^{(n-k)} v^{(k)}$$

### Mean Value Theorems

1. **Rolle's Theorem:** If $f$ is continuous on $[a, b]$, differentiable on $(a, b)$, and $f(a) = f(b)$, there exists $c \\in (a, b)$ such that $f'(c) = 0$.
2. **Lagrange's Mean Value Theorem (LMVT):** Under continuity on $[a, b]$ and differentiability on $(a, b)$, there exists $c \\in (a, b)$ such that:

$$f'(c) = \\frac{f(b) - f(a)}{b - a}$$

3. **Cauchy's Mean Value Theorem:** If $f, g$ are continuous on $[a, b]$, differentiable on $(a, b)$, and $g'(x) \\neq 0$, then $\\exists\\, c \\in (a, b)$ with $\\frac{f'(c)}{g'(c)} = \\frac{f(b)-f(a)}{g(b)-g(a)}$.

### Optimization, Concavity, and Curve Sketching

- **First Derivative Test:** Critical points occur where $f'(c) = 0$ or $f'(c)$ fails to exist. Sign change $+ \\to -$ gives a local maximum; $- \\to +$ gives a local minimum.
- **Second Derivative Test:** If $f'(c) = 0$, $f''(c) < 0$ implies a local maximum, $f''(c) > 0$ implies a local minimum, and $f''(c) = 0$ is inconclusive.
- **Inflection Points:** Points where concavity changes ($f''(x)$ changes sign).

### Partial Derivatives and Multivariable Calculus

For $z = f(x, y)$, the **partial derivatives** $\\frac{\\partial f}{\\partial x}$ and $\\frac{\\partial f}{\\partial y}$ hold the other variable constant. By **Euler's Theorem for Homogeneous Functions**, if $f(tx, ty) = t^n f(x, y)$, then:

$$x\\frac{\\partial f}{\\partial x} + y\\frac{\\partial f}{\\partial y} = n f(x, y)$$

For a twice differentiable function $f(x, y)$, a critical point $(a, b)$ where $f_x = f_y = 0$ is classified using the **Hessian discriminant** $D = f_{xx} f_{yy} - (f_{xy})^2$:
- $D > 0, f_{xx} > 0$: Local minimum
- $D > 0, f_{xx} < 0$: Local maximum
- $D < 0$: Saddle point

### Curvature and Asymptotes

The **radius of curvature** $\\rho$ for a plane curve $y = f(x)$ measures the radius of the osculating circle:

$$\\rho = \\frac{\\left(1 + (y')^2\\right)^{3/2}}{|y''|}$$

### Worked Example

**Problem:** Find the $n$-th derivative of $y = x^2 e^{3x}$ using Leibniz's theorem, and classify the stationary points of $f(x, y) = x^3 + y^3 - 3xy$.

**Solution:** Let $u = e^{3x}$ and $v = x^2$. Then $u^{(k)} = 3^k e^{3x}$, $v' = 2x$, $v'' = 2$, and $v^{(k)} = 0$ for $k \\ge 3$:

$$y^{(n)} = 3^n e^{3x} x^2 + n \\cdot 3^{n-1} e^{3x} (2x) + \\frac{n(n-1)}{2} 3^{n-2} e^{3x}(2) = 3^{n-2} e^{3x}\\left(9x^2 + 6nx + n(n-1)\\right)$$

For $f(x,y) = x^3 + y^3 - 3xy$: $f_x = 3x^2 - 3y = 0 \\implies y = x^2$, and $f_y = 3y^2 - 3x = 0 \\implies x^4 - x = 0 \\implies x = 0, 1$. Critical points are $(0,0)$ and $(1,1)$. Here $f_{xx} = 6x$, $f_{yy} = 6y$, $f_{xy} = -3$.
- At $(0,0)$: $D = 0 - (-3)^2 = -9 < 0$ (saddle point).
- At $(1,1)$: $D = (6)(6) - 9 = 27 > 0$ and $f_{xx} = 6 > 0$ (local minimum, $f(1,1) = -1$).`,
        quickFormulas: `### Key Formulas: Differentiation & Applications
- **Leibniz's Rule:** $(uv)^{(n)} = \\sum_{k=0}^{n} \\binom{n}{k} u^{(n-k)} v^{(k)}$
- **Lagrange MVT:** $f'(c) = \\frac{f(b)-f(a)}{b-a}$
- **Radius of Curvature:** $\\rho = \\frac{(1 + (y')^2)^{3/2}}{|y''|}$ (Cartesian), $\\rho = \\frac{(x'^2+y'^2)^{3/2}}{|x'y'' - y'x''|}$ (Parametric)
- **Euler's Theorem (degree $n$):** $x f_x + y f_y = n f$
- **Total Differential:** $dz = \\frac{\\partial f}{\\partial x}dx + \\frac{\\partial f}{\\partial y}dy$
- **2D Extrema ($D = r t - s^2$):** $D > 0, r > 0 \\implies$ min; $D > 0, r < 0 \\implies$ max; $D < 0 \\implies$ saddle`,
        questions: [
          {
            id: 1,
            text: 'Find $\\frac{dy}{dx}$ for $y = \\ln(\\sec x + \\tan x)$.',
            difficulty: 'Easy',
            hint: 'Use the chain rule and factor $\\sec x$ from the numerator.',
            solution: '$$\\frac{dy}{dx} = \\frac{\\sec x \\tan x + \\sec^2 x}{\\sec x + \\tan x} = \\frac{\\sec x(\\tan x + \\sec x)}{\\sec x + \\tan x} = \\sec x.$$',
            examTag: 'sessional-2',
          },
          {
            id: 2,
            text: 'Find the slope of the tangent line to the implicit curve $x^2 + xy + y^2 = 7$ at $(1, 2)$.',
            difficulty: 'Easy',
            hint: 'Differentiate both sides with respect to $x$ treating $y$ as a function of $x$.',
            solution: '$2x + y + x\\frac{dy}{dx} + 2y\\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = -\\frac{2x+y}{x+2y}$. At $(1, 2)$, slope $= -\\frac{2+2}{1+4} = -\\frac{4}{5}$.',
            examTag: 'sessional-2',
          },
          {
            id: 3,
            text: 'Verify Rolle\'s theorem for $f(x) = x^2 - 4x + 3$ on $[1, 3]$.',
            difficulty: 'Easy',
            hint: 'Check $f(1) = f(3)$ and solve $f\'(c) = 0$.',
            solution: '$f$ is a polynomial, hence continuous on $[1,3]$ and differentiable on $(1,3)$. $f(1) = 0 = f(3)$. Solving $f\'(c) = 2c - 4 = 0$ gives $c = 2 \\in (1, 3)$.',
            examTag: 'sessional-2',
          },
          {
            id: 4,
            text: 'Find the $n$-th derivative of $y = \\sin(ax + b)$.',
            difficulty: 'Easy',
            hint: 'Each derivative multiplies by $a$ and shifts the phase by $\\pi/2$.',
            solution: '$y\' = a\\cos(ax+b) = a\\sin(ax+b+\\pi/2)$. By induction, $y^{(n)} = a^n \\sin\\left(ax + b + \\frac{n\\pi}{2}\\right)$.',
            examTag: 'sessional-2',
          },
          {
            id: 5,
            text: 'Use linear approximation to estimate $\\sqrt{25.2}$.',
            difficulty: 'Easy',
            hint: 'Apply $f(x + \\Delta x) \\approx f(x) + f\'(x)\\Delta x$ with $f(x) = \\sqrt{x}, x = 25, \\Delta x = 0.2$.',
            solution: '$f(25) = 5$, $f\'(25) = \\frac{1}{2\\sqrt{25}} = 0.1$. Thus $\\sqrt{25.2} \\approx 5 + 0.1(0.2) = 5.02$.',
            examTag: 'sessional-2',
          },
          {
            id: 6,
            text: 'Find the intervals where $f(x) = x^3 - 6x^2 + 9x + 1$ is increasing and decreasing.',
            difficulty: 'Easy',
            hint: 'Factor $f\'(x) = 3(x-1)(x-3)$.',
            solution: '$f\'(x) = 3x^2 - 12x + 9 = 3(x-1)(x-3)$. Thus $f\'(x) > 0$ on $(-\\infty, 1) \\cup (3, \\infty)$ (increasing) and $f\'(x) < 0$ on $(1, 3)$ (decreasing).',
            examTag: 'sessional-2',
          },
          {
            id: 7,
            text: 'Find the dimensions of a cylindrical can (closed at both ends) of fixed volume $V$ that minimize its total surface area.',
            difficulty: 'Medium',
            hint: 'Minimize $S = 2\\pi r^2 + \\frac{2V}{r}$ with respect to $r$.',
            solution: 'Since $V = \\pi r^2 h$, $h = \\frac{V}{\\pi r^2}$, so $S(r) = 2\\pi r^2 + \\frac{2V}{r}$. Setting $S\'(r) = 4\\pi r - \\frac{2V}{r^2} = 0$ gives $V = 2\\pi r^3$, hence $\\pi r^2 h = 2\\pi r^3 \\implies h = 2r$ (height equals diameter). Since $S\'\'(r) = 4\\pi + \\frac{4V}{r^3} > 0$, this is a minimum.',
            examTag: 'sessional-2',
          },
          {
            id: 8,
            text: 'Find the $n$-th derivative of $y = e^x \\ln x$ at $x = 1$ for $n = 3$ using Leibniz\'s theorem.',
            difficulty: 'Medium',
            hint: 'Take $u = e^x$ and $v = \\ln x$, and apply $(uv)^{(3)}$.',
            solution: 'For $u = e^x$, $u^{(k)}(1) = e$. For $v = \\ln x$: $v(1)=0, v\'(1)=1, v\'\'(1)=-1, v\'\'\'(1)=2$. By Leibniz\'s theorem:\n$$y\'\'\'(1) = 1(e)(0) + 3(e)(1) + 3(e)(-1) + 1(e)(2) = 2e.$$',
            examTag: 'sessional-2',
          },
          {
            id: 9,
            text: 'Using Euler\'s theorem, if $u = \\sin^{-1}\\left(\\frac{x^2 + y^2}{x + y}\\right)$, show that $x\\frac{\\partial u}{\\partial x} + y\\frac{\\partial u}{\\partial y} = \\tan u$.',
            difficulty: 'Medium',
            hint: 'Apply Euler\'s theorem to $z = \\sin u = \\frac{x^2 + y^2}{x + y}$, which is homogeneous of degree $1$.',
            solution: 'Here $z = \\sin u$ is homogeneous of degree $2 - 1 = 1$. By Euler\'s theorem, $x\\frac{\\partial z}{\\partial x} + y\\frac{\\partial z}{\\partial y} = 1 \\cdot z$. Since $\\frac{\\partial z}{\\partial x} = \\cos u \\frac{\\partial u}{\\partial x}$, we obtain $\\cos u\\left(x\\frac{\\partial u}{\\partial x} + y\\frac{\\partial u}{\\partial y}\\right) = \\sin u \\implies x u_x + y u_y = \\tan u$.',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'Find the radius of curvature of the parabola $y^2 = 4ax$ at the vertex $(0, 0)$.',
            difficulty: 'Medium',
            hint: 'Use parametric form $x = at^2, y = 2at$ or treat $x$ as a function of $y$.',
            solution: 'Writing $x = \\frac{y^2}{4a}$, we get $\\frac{dx}{dy} = \\frac{y}{2a} = 0$ at $y=0$, and $\\frac{d^2 x}{dy^2} = \\frac{1}{2a}$. Using $\\rho = \\frac{(1 + (dx/dy)^2)^{3/2}}{|d^2x/dy^2|}$, at $(0,0)$ we obtain $\\rho = 2a$.',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'Use Lagrange\'s Mean Value Theorem to prove that $\\frac{b - a}{1 + b^2} < \\tan^{-1} b - \\tan^{-1} a < \\frac{b - a}{1 + a^2}$ for $0 < a < b$.',
            difficulty: 'Exam-Level',
            hint: 'Apply LMVT to $f(x) = \\tan^{-1} x$ on $[a, b]$ and bound $f\'(c) = \\frac{1}{1+c^2}$.',
            solution: 'For $f(x) = \\tan^{-1} x$ on $[a, b]$, there exists $c \\in (a, b)$ such that $\\frac{\\tan^{-1} b - \\tan^{-1} a}{b - a} = \\frac{1}{1 + c^2}$. Since $0 < a < c < b$, we have $\\frac{1}{1 + b^2} < \\frac{1}{1 + c^2} < \\frac{1}{1 + a^2}$. Multiplying through by $b - a > 0$ gives the result.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'If $y = (\\sin^{-1} x)^2$, prove that $(1 - x^2)y_{n+2} - (2n+1)x y_{n+1} - n^2 y_n = 0$.',
            difficulty: 'Exam-Level',
            hint: 'Differentiate twice to get $(1-x^2)y_2 - x y_1 = 2$, then apply Leibniz\'s theorem $n$ times.',
            solution: '$y_1 = \\frac{2\\sin^{-1}x}{\\sqrt{1-x^2}} \\implies (1-x^2)y_1^2 = 4y$. Differentiating again and dividing by $2y_1$ gives $(1-x^2)y_2 - xy_1 = 2$. Differentiating $n$ times using Leibniz\'s rule:\n$$[(1-x^2)y_{n+2} - 2nx y_{n+1} - n(n-1)y_n] - [x y_{n+1} + n y_n] = 0$$\nSimplifying yields $(1-x^2)y_{n+2} - (2n+1)xy_{n+1} - n^2 y_n = 0$.',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'Find the maximum and minimum values of $f(x, y) = x^2 + y^2$ subject to the constraint $x^2 + 4y^2 = 4$ using Lagrange multipliers.',
            difficulty: 'Exam-Level',
            hint: 'Set $\\nabla f = \\lambda \\nabla g$ with $g(x,y) = x^2 + 4y^2 - 4 = 0$.',
            solution: '$2x = 2\\lambda x \\implies x(1 - \\lambda) = 0$ and $2y = 8\\lambda y \\implies y(1 - 4\\lambda) = 0$.\nCase 1: $x = 0 \\implies 4y^2 = 4 \\implies y = \\pm 1$, giving $f(0, \\pm 1) = 1$.\nCase 2: $\\lambda = 1 \\implies y = 0 \\implies x^2 = 4 \\implies x = \\pm 2$, giving $f(\\pm 2, 0) = 4$.\nThus minimum is $1$ and maximum is $4$.',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'Find all asymptotes of the curve $x^3 + y^3 = 3axy$.',
            difficulty: 'Exam-Level',
            hint: 'Substitute $y = mx + c$ into the equation and equate coefficients of $x^3$ and $x^2$ to zero.',
            solution: 'Highest-degree terms: $x^3 + y^3 = 0 \\implies 1 + m^3 = 0 \\implies m = -1$ (only real root). Coefficient of $x^2$ gives $3m^2 c - 3am = 0 \\implies 3(1)c + 3a = 0 \\implies c = -a$. Thus the sole asymptote is $x + y + a = 0$.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'Check if $f(x) = x^{4/3}$ is differentiable at $x = 0$ and whether $f\'(x)$ is differentiable at $x = 0$.',
            difficulty: 'Medium',
            hint: 'Compute the difference quotients of $f$ and $f\'$ at $0$.',
            solution: '$f\'(0) = \\lim_{h\\to 0} \\frac{h^{4/3}}{h} = \\lim_{h\\to 0} h^{1/3} = 0$, so $f$ is differentiable at $0$ with $f\'(x) = \\frac{4}{3}x^{1/3}$. Next, $f\'\'(0) = \\lim_{h\\to 0} \\frac{\\frac{4}{3}h^{1/3}}{h} = \\lim_{h\\to 0} \\frac{4}{3h^{2/3}} = \\infty$, so $f\'$ is **not** differentiable at $0$.',
            examTag: 'sessional-2',
          },
        ],
      },
      {
        id: 'mal101-integration-techniques',
        title: 'Integration Techniques',
        order: 4,
        estimatedTime: 85,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Integration and the fundamental theorem of calculus',
            embedUrl: 'https://www.youtube-nocookie.com/embed/rfG8ce4nNh0',
            fallbackUrl: 'https://www.youtube.com/watch?v=rfG8ce4nNh0',
            duration: '20:46',
            instructor: '3Blue1Brown (Grant Sanderson)',
          },
          {
            platform: 'YouTube',
            title: 'Calculus 2 - Integration Techniques Full Lecture',
            embedUrl: 'https://www.youtube-nocookie.com/embed/1-WOuQKJLJo',
            fallbackUrl: 'https://www.youtube.com/watch?v=1-WOuQKJLJo',
            duration: '1:48:30',
            instructor: 'Professor Leonard',
          },
        ],
        lectureNotes: `## Fundamental Theorem of Calculus and Core Methods

If $f$ is continuous on $[a, b]$ and $F'(x) = f(x)$, the **Fundamental Theorem of Calculus** states:

$$\\int_a^b f(x)\\,dx = F(b) - F(a), \\qquad \\frac{d}{dx}\\int_a^x f(t)\\,dt = f(x)$$

### Key Integration Techniques

1. **Substitution ($u$-sub):** $\\int f(g(x))g'(x)\\,dx = \\int f(u)\\,du$. For trigonometric substitutions: use $x = a\\sin\\theta$ for $\\sqrt{a^2-x^2}$, $x = a\\tan\\theta$ for $a^2+x^2$, and $x = a\\sec\\theta$ for $\\sqrt{x^2-a^2}$.
2. **Integration by Parts:** Derived from the product rule:

$$\\int u\\,dv = uv - \\int v\\,du$$

Choose $u$ using the **ILATE** heuristic (Inverse trig, Logarithmic, Algebraic, Trigonometric, Exponential).

3. **Partial Fractions:** Every proper rational function $P(x)/Q(x)$ decomposes into linear and irreducible quadratic factors.

### Reduction Formulae and Walli's Integral

For definite integrals of trigonometric powers, repeated integration by parts yields **Walli's Formula**:

$$\\int_0^{\\pi/2} \\sin^n x\\,dx = \\int_0^{\\pi/2} \\cos^n x\\,dx = \\begin{cases} \\frac{(n-1)(n-3)\\cdots 1}{n(n-2)\\cdots 2} \\cdot \\frac{\\pi}{2}, & n \\text{ even} \\\\ \\frac{(n-1)(n-3)\\cdots 2}{n(n-2)\\cdots 3}, & n \\text{ odd} \\end{cases}$$

### Improper Integrals, Beta and Gamma Functions

An integral is **improper** if a limit of integration is infinite or the integrand has a vertical asymptote. Two special functions simplify numerous engineering integrals:

$$\\Gamma(n) = \\int_0^{\\infty} x^{n-1} e^{-x}\\,dx \\quad (n > 0), \\qquad B(m, n) = \\int_0^1 x^{m-1}(1-x)^{n-1}\\,dx \\quad (m, n > 0)$$

Key identities: $\\Gamma(n+1) = n\\Gamma(n)$, $\\Gamma(1/2) = \\sqrt{\\pi}$, and the **Beta-Gamma relation**:

$$B(m, n) = \\frac{\\Gamma(m)\\Gamma(n)}{\\Gamma(m+n)} = 2\\int_0^{\\pi/2} \\sin^{2m-1}\\theta \\cos^{2n-1}\\theta\\,d\\theta$$

### Differentiation Under the Integral Sign (Leibniz's Rule)

If $I(\\alpha) = \\int_{u(\\alpha)}^{v(\\alpha)} f(x, \\alpha)\\,dx$, then:

$$\\frac{dI}{d\\alpha} = \\int_{u(\\alpha)}^{v(\\alpha)} \\frac{\\partial f}{\\partial \\alpha}\\,dx + f(v(\\alpha), \\alpha)v'(\\alpha) - f(u(\\alpha), \\alpha)u'(\\alpha)$$

### Multiple Integrals & Applications

Double integrals $\\iint_R f(x,y)\\,dx\\,dy$ compute planar areas, centroids, moments of inertia, and volumes under surfaces $z = f(x,y)$ via Fubini's theorem (iterated integration over Type I or Type II regions). Switching to polar coordinates ($x = r\\cos\\theta, y = r\\sin\\theta$) introduces the Jacobian determinant $r$, transforming the area element to $dx\\,dy = r\\,dr\\,d\\theta$. Similarly, triple integrals in cylindrical ($dV = r\\,dr\\,d\\theta\\,dz$) and spherical ($dV = \\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$) coordinates evaluate volumes and mass distributions of 3D solids. Improper integrals are tested for convergence using comparison and $p$-tests ($\\int_1^\\infty x^{-p}\\,dx$ converges iff $p > 1$, whereas $\\int_0^1 x^{-p}\\,dx$ converges iff $p < 1$).

### Worked Example

**Problem:** Evaluate $I = \\int_0^{\\infty} x^4 e^{-x^2}\\,dx$ using the Gamma function, and compute $\\int_0^1 \\frac{x^{\\alpha} - 1}{\\ln x}\\,dx$ ($\alpha > -1$).

**Solution:** For $I$, substitute $x^2 = t \\implies dx = \\frac{dt}{2\\sqrt{t}}$:

$$I = \\frac{1}{2}\\int_0^{\\infty} t^{3/2} e^{-t}\\,dt = \\frac{1}{2}\\Gamma\\left(\\frac{5}{2}\\right) = \\frac{1}{2}\\cdot\\frac{3}{2}\\cdot\\frac{1}{2}\\Gamma\\left(\\frac{1}{2}\\right) = \\frac{3\\sqrt{\\pi}}{8}$$

For $J(\\alpha) = \\int_0^1 \\frac{x^{\\alpha}-1}{\\ln x}\\,dx$, differentiate with respect to $\\alpha$:

$$J'(\\alpha) = \\int_0^1 x^{\\alpha}\\,dx = \\frac{1}{\\alpha+1} \\implies J(\\alpha) = \\ln(\\alpha+1) + C$$

Since $J(0) = 0$, $C = 0$, giving $J(\\alpha) = \\ln(\\alpha+1)$.`,
        quickFormulas: `### Key Formulas: Integration Techniques
- **Integration by Parts:** $\\int u\\,dv = uv - \\int v\\,du$; $\\int e^{ax}\\sin bx\\,dx = \\frac{e^{ax}(a\\sin bx - b\\cos bx)}{a^2+b^2}$
- **King's Property:** $\\int_a^b f(x)\\,dx = \\int_a^b f(a+b-x)\\,dx$
- **Gamma Function:** $\\Gamma(n) = \\int_0^\\infty x^{n-1}e^{-x}\\,dx$; $\\Gamma(n+1) = n!\\; (n\\in\\mathbb{N})$; $\\Gamma(1/2)=\\sqrt{\\pi}$
- **Beta Function:** $B(m,n) = \\frac{\\Gamma(m)\\Gamma(n)}{\\Gamma(m+n)} = 2\\int_0^{\\pi/2} \\sin^{2m-1}\\theta \\cos^{2n-1}\\theta\\,d\\theta$
- **Arc Length:** $L = \\int_a^b \\sqrt{1 + (y')^2}\\,dx$
- **Surface Area of Revolution (about $x$-axis):** $S = 2\\pi \\int_a^b y\\sqrt{1 + (y')^2}\\,dx$`,
        questions: [
          {
            id: 1,
            text: 'Evaluate $\\int x e^{2x}\\,dx$.',
            difficulty: 'Easy',
            hint: 'Use integration by parts with $u = x$ and $dv = e^{2x}dx$.',
            solution: 'Let $u = x, du = dx$, $dv = e^{2x}dx \\implies v = \\frac{1}{2}e^{2x}$. Then:\n$$\\int x e^{2x}dx = \\frac{x e^{2x}}{2} - \\int \\frac{1}{2}e^{2x}dx = \\frac{e^{2x}}{4}(2x - 1) + C.$$',
            examTag: 'sessional-2',
          },
          {
            id: 2,
            text: 'Evaluate $\\int \\frac{dx}{x^2 + 9}$.',
            difficulty: 'Easy',
            hint: 'Recall $\\int \\frac{dx}{x^2 + a^2} = \\frac{1}{a}\\tan^{-1}\\left(\\frac{x}{a}\\right) + C$.',
            solution: 'With $a = 3$, $\\int \\frac{dx}{x^2 + 3^2} = \\frac{1}{3}\\tan^{-1}\\left(\\frac{x}{3}\\right) + C$.',
            examTag: 'sessional-2',
          },
          {
            id: 3,
            text: 'Evaluate $\\int_0^{\\pi/2} \\sin^4 x\\,dx$ using Walli\'s formula.',
            difficulty: 'Easy',
            hint: 'Use $\\frac{(n-1)(n-3)\\cdots}{n(n-2)\\cdots} \\cdot \\frac{\\pi}{2}$ for even $n=4$.',
            solution: '$$\\int_0^{\\pi/2} \\sin^4 x\\,dx = \\frac{3 \\cdot 1}{4 \\cdot 2} \\cdot \\frac{\\pi}{2} = \\frac{3\\pi}{16}.$$',
            examTag: 'sessional-2',
          },
          {
            id: 4,
            text: 'Evaluate $\\Gamma(7/2)$.',
            difficulty: 'Easy',
            hint: 'Repeatedly apply $\\Gamma(n+1) = n\\Gamma(n)$ down to $\\Gamma(1/2) = \\sqrt{\\pi}$.',
            solution: '$$\\Gamma(7/2) = \\frac{5}{2} \\cdot \\frac{3}{2} \\cdot \\frac{1}{2} \\Gamma(1/2) = \\frac{15\\sqrt{\\pi}}{8}.$$',
            examTag: 'sessional-2',
          },
          {
            id: 5,
            text: 'Evaluate $\\int_1^\\infty \\frac{dx}{x^3}$.',
            difficulty: 'Easy',
            hint: 'Replace $\\infty$ by $b$ and take the limit as $b \\to \\infty$.',
            solution: '$$\\lim_{b\\to\\infty} \\left[-\\frac{1}{2x^2}\\right]_1^b = \\lim_{b\\to\\infty} \\left(\\frac{1}{2} - \\frac{1}{2b^2}\\right) = \\frac{1}{2}.$$',
            examTag: 'sessional-2',
          },
          {
            id: 6,
            text: 'Find $\\frac{d}{dx} \\int_0^{x^2} \\cos(t^2)\\,dt$.',
            difficulty: 'Medium',
            hint: 'Combine the Fundamental Theorem of Calculus with the chain rule.',
            solution: 'By FTC and chain rule: $\\frac{d}{dx}\\int_0^{x^2} \\cos(t^2)dt = \\cos((x^2)^2) \\cdot \\frac{d}{dx}(x^2) = 2x\\cos(x^4)$.',
            examTag: 'sessional-2',
          },
          {
            id: 7,
            text: 'Evaluate $\\int \\frac{x + 5}{x^2 - x - 2}\\,dx$ using partial fractions.',
            difficulty: 'Medium',
            hint: 'Factor the denominator as $(x-2)(x+1)$.',
            solution: 'Write $\\frac{x+5}{(x-2)(x+1)} = \\frac{A}{x-2} + \\frac{B}{x+1}$. Setting $x=2$ gives $A = 7/3$; setting $x=-1$ gives $B = -4/3$. Integrating yields:\n$$\\frac{7}{3}\\ln|x-2| - \\frac{4}{3}\\ln|x+1| + C.$$',
            examTag: 'sessional-2',
          },
          {
            id: 8,
            text: 'Evaluate $\\int_0^{\\pi/2} \\frac{\\sqrt{\\sin x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}}\\,dx$.',
            difficulty: 'Medium',
            hint: 'Apply King\'s property $\\int_0^a f(x)dx = \\int_0^a f(a-x)dx$ and add.',
            solution: 'Let $I = \\int_0^{\\pi/2} \\frac{\\sqrt{\\sin x}}{\\sqrt{\\sin x}+\\sqrt{\\cos x}}dx$. Replacing $x$ by $\\frac{\\pi}{2}-x$ gives $I = \\int_0^{\\pi/2} \\frac{\\sqrt{\\cos x}}{\\sqrt{\\cos x}+\\sqrt{\\sin x}}dx$. Adding both gives $2I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$.',
            examTag: 'sessional-2',
          },
          {
            id: 9,
            text: 'Evaluate $\\int_0^{\\pi/2} \\sin^5 x \\cos^3 x\\,dx$ using Beta and Gamma functions.',
            difficulty: 'Medium',
            hint: 'Match $2m-1 = 5$ and $2n-1 = 3$ in $\\frac{1}{2}B(m, n)$.',
            solution: 'Here $2m-1 = 5 \\implies m = 3$ and $2n-1 = 3 \\implies n = 2$. Thus:\n$$\\int_0^{\\pi/2} \\sin^5 x \\cos^3 x\\,dx = \\frac{1}{2} B(3, 2) = \\frac{\\Gamma(3)\\Gamma(2)}{2\\Gamma(5)} = \\frac{2! \\cdot 1!}{2 \\cdot 4!} = \\frac{1}{24}.$$',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'Find the arc length of the astroid $x^{2/3} + y^{2/3} = a^{2/3}$ in the first quadrant.',
            difficulty: 'Medium',
            hint: 'Use the parametrization $x = a\\cos^3 t, y = a\\sin^3 t$ for $t \\in [0, \\pi/2]$.',
            solution: '$x\'(t) = -3a\\cos^2 t\\sin t$, $y\'(t) = 3a\\sin^2 t\\cos t$. So $\\sqrt{x\'^2 + y\'^2} = 3a\\sin t\\cos t = \\frac{3a}{2}\\sin 2t$. Integrating from $0$ to $\\pi/2$:\n$$L = \\int_0^{\\pi/2} 3a\\sin t\\cos t\\,dt = \\frac{3a}{2}[\\sin^2 t]_0^{\\pi/2} = \\frac{3a}{2}.$$',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'Evaluate $\\int_0^{\\infty} \\frac{\\tan^{-1}(ax)}{x(1 + x^2)}\\,dx$ ($a \\ge 0$) by differentiating under the integral sign.',
            difficulty: 'Exam-Level',
            hint: 'Differentiate $I(a)$ with respect to $a$ and decompose into partial fractions in $x$.',
            solution: '$I\'(a) = \\int_0^{\\infty} \\frac{dx}{(1+x^2)(1+a^2x^2)}$. Using partial fractions in $x^2$:\n$$\\frac{1}{(1+x^2)(1+a^2x^2)} = \\frac{1}{1-a^2}\\left(\\frac{1}{1+x^2} - \\frac{a^2}{1+a^2x^2}\\right).$$ Integrating $x$ from $0$ to $\\infty$ gives $I\'(a) = \\frac{1}{1-a^2}\\left(\\frac{\\pi}{2} - a\\frac{\\pi}{2}\\right) = \\frac{\\pi}{2(1+a)}$. Integrating $a$ with $I(0)=0$ yields $I(a) = \\frac{\\pi}{2}\\ln(1+a)$.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'Change the order of integration and evaluate $\\int_0^1 \\int_x^1 \\frac{y}{x^2 + y^2}\\,dy\\,dx$.',
            difficulty: 'Exam-Level',
            hint: 'The region $0 \\le x \\le 1, x \\le y \\le 1$ is equivalent to $0 \\le y \\le 1, 0 \\le x \\le y$.',
            solution: 'Rewriting limits: $0 \\le y \\le 1$ and $0 \\le x \\le y$.\n$$\\int_0^1 \\int_0^y \\frac{y}{x^2+y^2}\\,dx\\,dy = \\int_0^1 \\left[\\tan^{-1}\\left(\\frac{x}{y}\\right)\\right]_0^y dy = \\int_0^1 \\frac{\\pi}{4}\\,dy = \\frac{\\pi}{4}.$$',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'Evaluate the improper integral $\\int_0^{\\infty} e^{-x^2}\\,dx$ using polar coordinates.',
            difficulty: 'Exam-Level',
            hint: 'Compute $I^2 = \\int_0^{\\infty}\\int_0^{\\infty} e^{-(x^2+y^2)}\\,dx\\,dy$ in polar coordinates.',
            solution: 'In the first quadrant ($0 \\le \\theta \\le \\pi/2, 0 \\le r < \\infty$):\n$$I^2 = \\int_0^{\\pi/2} \\int_0^\\infty e^{-r^2} r\\,dr\\,d\\theta = \\frac{\\pi}{2} \\left[-\\frac{1}{2}e^{-r^2}\\right]_0^\\infty = \\frac{\\pi}{4}.$$ Taking the positive root gives $I = \\frac{\\sqrt{\\pi}}{2}$.',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'Evaluate $\\int \\frac{dx}{\\sin x + \\cos x}$ using the tangent half-angle substitution.',
            difficulty: 'Medium',
            hint: 'Substitute $t = \\tan(x/2)$, where $\\sin x = \\frac{2t}{1+t^2}$, $\\cos x = \\frac{1-t^2}{1+t^2}$, $dx = \\frac{2dt}{1+t^2}$.',
            solution: 'Alternatively, write $\\sin x + \\cos x = \\sqrt{2}\\sin(x + \\pi/4)$. Then:\n$$\\int \\frac{dx}{\\sqrt{2}\\sin(x+\\pi/4)} = \\frac{1}{\\sqrt{2}} \\ln\\left|\\tan\\left(\\frac{x}{2} + \\frac{\\pi}{8}\\right)\\right| + C.$$',
            examTag: 'sessional-2',
          },
          {
            id: 15,
            text: 'Find the volume of the solid obtained by rotating the region bounded by $y = \\sqrt{x}$, $y = 0$, and $x = 4$ about the $x$-axis.',
            difficulty: 'Easy',
            hint: 'Use the disk method: $V = \\pi \\int_0^4 y^2\\,dx$.',
            solution: '$$V = \\pi \\int_0^4 (\\sqrt{x})^2\\,dx = \\pi \\int_0^4 x\\,dx = \\pi \\left[\\frac{x^2}{2}\\right]_0^4 = 8\\pi.$$',
            examTag: 'sessional-2',
          },
          {
            id: 16,
            text: 'Derive the reduction formula for $I_n = \\int \\sec^n x\\,dx$ ($n \\ge 2$) and use it to evaluate $\\int \\sec^3 x\\,dx$.',
            difficulty: 'Exam-Level',
            hint: 'Split $\\sec^n x = \\sec^{n-2}x \\cdot \\sec^2 x$ and integrate by parts.',
            solution: 'Let $u = \\sec^{n-2}x$ and $dv = \\sec^2 x\\,dx \\implies v = \\tan x$. Then:\n$$I_n = \\sec^{n-2}x\\tan x - (n-2)\\int \\sec^{n-2}x (\\sec^2 x - 1)\\,dx = \\sec^{n-2}x\\tan x - (n-2)I_n + (n-2)I_{n-2}.$$ Solving for $I_n$: $I_n = \\frac{\\sec^{n-2}x\\tan x}{n-1} + \\frac{n-2}{n-1}I_{n-2}$. For $n=3$: $I_3 = \\frac{1}{2}(\\sec x\\tan x + \\ln|\\sec x + \\tan x|) + C$.',
            examTag: 'end-sem',
          },
        ],
      },
      {
        id: 'mal101-differential-equations',
        title: 'Differential Equations',
        order: 5,
        estimatedTime: 85,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Differential equations, a tourist\'s guide',
            embedUrl: 'https://www.youtube-nocookie.com/embed/p_di4Zn4wz4',
            fallbackUrl: 'https://www.youtube.com/watch?v=p_di4Zn4wz4',
            duration: '27:30',
            instructor: '3Blue1Brown (Grant Sanderson)',
          },
          {
            platform: 'YouTube',
            title: 'Separable differential equations | Differential Equations',
            embedUrl: 'https://www.youtube-nocookie.com/embed/6o7b9yyhH7k',
            fallbackUrl: 'https://www.youtube.com/watch?v=6o7b9yyhH7k',
            duration: '7:36',
            instructor: 'Khan Academy',
          },
        ],
        lectureNotes: `## First-Order Ordinary Differential Equations

An **ordinary differential equation (ODE)** relates an unknown function $y(x)$ to its derivatives. The **order** is the highest derivative present, and the **degree** is the power of the highest derivative after clearing radicals/fractions.

### Solution Methods for First-Order ODEs

1. **Variable Separable:** Equations of the form $\\frac{dy}{dx} = f(x)g(y)$ solve directly via $\\int \\frac{dy}{g(y)} = \\int f(x)\\,dx$.
2. **Homogeneous Equations:** $\\frac{dy}{dx} = f(y/x)$ reduces to separable form using $y = vx$, where $\\frac{dy}{dx} = v + x\\frac{dv}{dx}$.
3. **Exact Differential Equations:** $M(x,y)\\,dx + N(x,y)\\,dy = 0$ is exact if $\\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x}$. Its general solution is $\\int_{\\text{y const}} M\\,dx + \\int (\\text{terms of } N \\text{ free of } x)\\,dy = C$. If not exact, multiply by an **Integrating Factor (IF)**.
4. **Linear First-Order ODE:** Standard form $\\frac{dy}{dx} + P(x)y = Q(x)$ has integrating factor $\\mu(x) = e^{\\int P(x)\\,dx}$ and solution:

$$y\\mu(x) = \\int Q(x)\\mu(x)\\,dx + C$$

5. **Bernoulli's Equation:** $\\frac{dy}{dx} + P(x)y = Q(x)y^n$ ($n \\neq 0, 1$) converts to linear form via $v = y^{1-n}$.

### Second-Order & Higher-Order Linear ODEs with Constant Coefficients

Consider $a y'' + b y' + c y = f(x)$, written in operator form $L(D)y = f(x)$ where $D = \\frac{d}{dx}$. The general solution is $y = y_c + y_p$.

- **Complementary Function ($y_c$):** Solve the auxiliary equation $am^2 + bm + c = 0$:
  - Distinct real roots $m_1, m_2$: $y_c = c_1 e^{m_1 x} + c_2 e^{m_2 x}$.
  - Repeated root $m$: $y_c = (c_1 + c_2 x)e^{mx}$.
  - Complex conjugate roots $\\alpha \\pm i\\beta$: $y_c = e^{\\alpha x}(c_1\\cos\\beta x + c_2\\sin\\beta x)$.
- **Particular Integral ($y_p$):** Found by inverse operator $y_p = \\frac{1}{L(D)}f(x)$, **Method of Undetermined Coefficients**, or **Variation of Parameters**:

$$y_p = -y_1\\int \\frac{y_2 f(x)}{W}\\,dx + y_2\\int \\frac{y_1 f(x)}{W}\\,dx, \\qquad W = y_1 y_2' - y_2 y_1'$$

### Cauchy-Euler Homogeneous Equations

Equations of the form $x^2 y'' + a x y' + b y = g(x)$ transform into constant-coefficient ODEs via $x = e^t$, giving $xD = \\mathcal{D}$ and $x^2 D^2 = \\mathcal{D}(\\mathcal{D} - 1)$ where $\\mathcal{D} = \\frac{d}{dt}$.

### Worked Example

**Problem:** Solve $y'' - 4y' + 4y = e^{2x} + x$.

**Solution:** Auxiliary equation: $m^2 - 4m + 4 = (m-2)^2 = 0 \\implies m = 2, 2$, so $y_c = (c_1 + c_2 x)e^{2x}$. For $y_p$:
- For $e^{2x}$: since $L(2) = 0$, apply the shift rule $\\frac{1}{(D-2)^2} e^{2x} = e^{2x} \\frac{1}{D^2}(1) = \\frac{x^2}{2}e^{2x}$.
- For $x$: $\\frac{1}{4(1 - D + D^2/4)} x = \\frac{1}{4}(1 + D + \\dots)x = \\frac{x + 1}{4}$.

General solution: $y(x) = (c_1 + c_2 x)e^{2x} + \\frac{x^2}{2}e^{2x} + \\frac{x+1}{4}$.`,
        quickFormulas: `### Key Formulas: Differential Equations
- **Linear 1st Order:** $y' + P(x)y = Q(x) \\implies \\text{IF} = e^{\\int P\\,dx}$, $y\\cdot\\text{IF} = \\int Q\\cdot\\text{IF}\\,dx + C$
- **Exactness Condition:** $\\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x}$
- **Wronskian:** $W(y_1, y_2) = y_1 y_2' - y_2 y_1'$
- **Operator Shift:** $\\frac{1}{f(D)}(e^{ax}V(x)) = e^{ax}\\frac{1}{f(D+a)}V(x)$
- **Cauchy-Euler Substitution:** $x = e^t$, $x\\frac{dy}{dx} = \\frac{dy}{dt}$, $x^2\\frac{d^2y}{dx^2} = \\frac{d^2y}{dt^2} - \\frac{dy}{dt}$`,
        questions: [
          {
            id: 1,
            text: 'Solve the separable ODE $\\frac{dy}{dx} = \\frac{x^2}{y^2}$ given $y(0) = 2$.',
            difficulty: 'Easy',
            hint: 'Separate variables to get $y^2\\,dy = x^2\\,dx$ and integrate.',
            solution: 'Integrating both sides gives $\\frac{y^3}{3} = \\frac{x^3}{3} + C \\implies y^3 = x^3 + C_1$. Using $y(0) = 2$ gives $C_1 = 8$, so $y = (x^3 + 8)^{1/3}$.',
            examTag: 'sessional-2',
          },
          {
            id: 2,
            text: 'Find the integrating factor of the linear ODE $\\frac{dy}{dx} + \\frac{2}{x}y = x^3$.',
            difficulty: 'Easy',
            hint: 'Compute $\\mu(x) = e^{\\int (2/x)\\,dx}$.',
            solution: '$\\mu(x) = \\exp\\left(\\int \\frac{2}{x}\\,dx\\right) = e^{2\\ln x} = x^2$ (for $x > 0$).',
            examTag: 'sessional-2',
          },
          {
            id: 3,
            text: 'Solve $y\'\' - 5y\' + 6y = 0$.',
            difficulty: 'Easy',
            hint: 'Factor the auxiliary equation $m^2 - 5m + 6 = 0$.',
            solution: '$(m-2)(m-3) = 0 \\implies m = 2, 3$. General solution: $y(x) = c_1 e^{2x} + c_2 e^{3x}$.',
            examTag: 'sessional-2',
          },
          {
            id: 4,
            text: 'Solve $y\'\' + 4y\' + 13y = 0$.',
            difficulty: 'Easy',
            hint: 'Find the complex roots of $m^2 + 4m + 13 = 0$.',
            solution: '$m = \\frac{-4 \\pm \\sqrt{16 - 52}}{2} = -2 \\pm 3i$. Thus $y(x) = e^{-2x}(c_1\\cos 3x + c_2\\sin 3x)$.',
            examTag: 'sessional-2',
          },
          {
            id: 5,
            text: 'Find the general solution of $x\\frac{dy}{dx} + y = x^2$.',
            difficulty: 'Easy',
            hint: 'Notice the left-hand side is $\\frac{d}{dx}(xy)$.',
            solution: 'Recognizing $\\frac{d}{dx}(xy) = x^2$, integrate directly: $xy = \\frac{x^3}{3} + C \\implies y = \\frac{x^2}{3} + \\frac{C}{x}$.',
            examTag: 'sessional-2',
          },
          {
            id: 6,
            text: 'Verify if $(2xy + 3)\\,dx + (x^2 + 4y)\\,dy = 0$ is exact, and solve it.',
            difficulty: 'Easy',
            hint: 'Check $\\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x}$.',
            solution: '$\\frac{\\partial M}{\\partial y} = 2x$ and $\\frac{\\partial N}{\\partial x} = 2x$, so the equation is exact. Integrating: $x^2 y + 3x + 2y^2 = C$.',
            examTag: 'sessional-2',
          },
          {
            id: 7,
            text: 'Solve the Bernoulli equation $\\frac{dy}{dx} + y = xy^3$.',
            difficulty: 'Medium',
            hint: 'Divide by $y^3$ and substitute $v = y^{-2}$.',
            solution: 'Dividing by $y^3$: $y^{-3}y\' + y^{-2} = x$. Let $v = y^{-2} \\implies v\' = -2y^{-3}y\'$. Thus $-\\frac{1}{2}v\' + v = x \\implies v\' - 2v = -2x$. IF $= e^{-2x}$, giving $v e^{-2x} = \\int -2x e^{-2x}dx = x e^{-2x} + \\frac{1}{2}e^{-2x} + C$. Hence $y^{-2} = x + \\frac{1}{2} + C e^{2x}$.',
            examTag: 'end-sem',
          },
          {
            id: 8,
            text: 'Solve the homogeneous ODE $(x^2 + y^2)\\,dx - 2xy\\,dy = 0$.',
            difficulty: 'Medium',
            hint: 'Substitute $y = vx$ and separate variables.',
            solution: '$\\frac{dy}{dx} = \\frac{x^2+y^2}{2xy} = \\frac{1+v^2}{2v}$. With $y=vx$, $v + x\\frac{dv}{dx} = \\frac{1+v^2}{2v} \\implies x\\frac{dv}{dx} = \\frac{1-v^2}{2v}$. Separating: $\\frac{2v}{1-v^2}dv = \\frac{dx}{x} \\implies -\\ln|1-v^2| = \\ln|x| + C_1 \\implies x(1 - y^2/x^2) = C \\implies x^2 - y^2 = Cx$.',
            examTag: 'end-sem',
          },
          {
            id: 9,
            text: 'Find the particular integral of $(D^2 + 4)y = \\sin 2x$.',
            difficulty: 'Medium',
            hint: 'Since $D^2 = -4$ causes resonance, use $\\frac{1}{D^2+a^2}\\sin ax = -\\frac{x}{2a}\\cos ax$.',
            solution: 'Because $D^2 = -2^2$ gives zero in the denominator, we differentiate the denominator wrt $D$ and multiply by $x$: $y_p = x \\frac{1}{2D}\\sin 2x = x\\left(-\\frac{\\cos 2x}{4}\\right) = -\\frac{x}{4}\\cos 2x$.',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'Find the orthogonal trajectories of the family of parabolas $y = kx^2$.',
            difficulty: 'Medium',
            hint: 'Eliminate $k$, replace $\\frac{dy}{dx}$ by $-\\frac{dx}{dy}$, and integrate.',
            solution: '$y\' = 2kx = \\frac{2y}{x}$. For orthogonal trajectories, $\\frac{dy}{dx} = -\\frac{x}{2y} \\implies 2y\\,dy + x\\,dx = 0 \\implies y^2 + \\frac{x^2}{2} = C$ (family of ellipses).',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'Solve $x^2 y\'\' - 3x y\' + 4y = x^2 \\ln x$.',
            difficulty: 'Exam-Level',
            hint: 'Use Cauchy-Euler substitution $x = e^t$, transforming $x^2D^2 \\to \\mathcal{D}(\\mathcal{D}-1)$.',
            solution: 'With $x = e^t$, the ODE becomes $(\\mathcal{D}^2 - 4\\mathcal{D} + 4)y = t e^{2t}$, i.e., $(\\mathcal{D}-2)^2 y = t e^{2t}$. Complementary function: $y_c = (c_1 + c_2 t)e^{2t}$. Particular integral: $y_p = e^{2t}\\frac{1}{\\mathcal{D}^2} t = \\frac{t^3}{6}e^{2t}$. Converting back ($t = \\ln x, e^{2t} = x^2$): $y = x^2\\left(c_1 + c_2\\ln x + \\frac{(\\ln x)^3}{6}\\right)$.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'Solve $y\'\' + y = \\sec x$ using the Method of Variation of Parameters.',
            difficulty: 'Exam-Level',
            hint: 'Here $y_1 = \\cos x$, $y_2 = \\sin x$, $W = 1$.',
            solution: 'Homogeneous solutions: $y_1 = \\cos x, y_2 = \\sin x$, Wronskian $W = \\cos^2 x + \\sin^2 x = 1$.\n$$u_1 = -\\int \\sin x \\sec x\\,dx = -\\int \\tan x\\,dx = \\ln|\\cos x|$$\n$$u_2 = \\int \\cos x \\sec x\\,dx = \\int 1\\,dx = x$$\nGeneral solution: $y = c_1\\cos x + c_2\\sin x + \\cos x \\ln|\\cos x| + x\\sin x$.',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'Solve the non-exact equation $(y^2 + x)\\,dx - 2xy\\,dy = 0$ by finding an integrating factor.',
            difficulty: 'Exam-Level',
            hint: 'Check $\\frac{N_x - M_y}{N}$ or $\\frac{M_y - N_x}{N}$ as a function of $x$ alone.',
            solution: 'Here $M = y^2+x \\implies M_y = 2y$ and $N = -2xy \\implies N_x = -2y$. Thus $\\frac{M_y - N_x}{N} = \\frac{4y}{-2xy} = -\\frac{2}{x}$, a function of $x$ only. IF $= e^{\\int (-2/x)dx} = x^{-2}$. Multiplying through gives $\\left(\\frac{y^2}{x^2} + \\frac{1}{x}\\right)dx - \\frac{2y}{x}dy = 0$, which is exact and integrates to $-\\frac{y^2}{x} + \\ln|x| = C$.',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'Solve the linear ODE $(D^2 - 4D + 4)y = e^{2x}\\sin 3x$.',
            difficulty: 'Exam-Level',
            hint: 'Use the exponential shift theorem $\\frac{1}{(D-2)^2}(e^{2x}\\sin 3x) = e^{2x}\\frac{1}{D^2}\\sin 3x$.',
            solution: '$y_c = (c_1 + c_2 x)e^{2x}$. For $y_p$: $\\frac{1}{(D-2)^2}(e^{2x}\\sin 3x) = e^{2x}\\frac{1}{D^2}\\sin 3x = -\\frac{1}{9}e^{2x}\\sin 3x$. General solution: $y = (c_1 + c_2 x)e^{2x} - \\frac{1}{9}e^{2x}\\sin 3x$.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'An RC circuit with $R = 10\\,\\Omega$, $C = 0.02\\text{ F}$, and battery $E = 20\\text{ V}$ satisfies $R\\frac{dq}{dt} + \\frac{q}{C} = E$ with $q(0) = 0$. Find $q(t)$.',
            difficulty: 'Medium',
            hint: 'Divide by $R = 10$ to get $\\frac{dq}{dt} + 5q = 2$.',
            solution: 'Linear ODE: $\\frac{dq}{dt} + 5q = 2$. IF $= e^{5t}$, so $q e^{5t} = \\frac{2}{5}e^{5t} + K$. Using $q(0)=0$ gives $K = -0.4$, hence $q(t) = 0.4(1 - e^{-5t})\\text{ C}$.',
            examTag: 'sessional-2',
          },
        ],
      },
    ],
  },
  {
    id: 'phl101',
    code: 'PHL101',
    name: 'Physics',
    type: 'BS',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'common',
    semesterNumber: 1,
    topics: [
      {
        id: 'phl101-mechanics-and-newtons-laws',
        title: "Mechanics and Newton's Laws",
        order: 1,
        estimatedTime: 75,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'MIT OCW',
            title: "MIT 8.01 Lecture 6: Newton's Laws",
            embedUrl: 'https://www.youtube-nocookie.com/embed/sJG-rXBbmCc',
            fallbackUrl: 'https://www.youtube.com/watch?v=sJG-rXBbmCc',
            duration: '50:14',
            instructor: 'Prof. Walter Lewin',
          },
          {
            platform: 'YouTube',
            title: 'Conservation of Angular Momentum & Classical Mechanics',
            embedUrl: 'https://www.youtube-nocookie.com/embed/0Eeuqh9QfNI',
            fallbackUrl: 'https://www.youtube.com/watch?v=0Eeuqh9QfNI',
            duration: '55:10',
            instructor: 'Richard Feynman (Messenger Lectures)',
          },
        ],
        lectureNotes: `## Newtonian Mechanics and Frames of Reference

Classical mechanics describes the motion of macroscopic bodies under forces. An **inertial frame of reference** is one in which a body with zero net external force remains at rest or moves with constant velocity (**Newton's First Law**). **Newton's Second Law** states that the net force equals the time rate of change of linear momentum $\\mathbf{p} = m\\mathbf{v}$:

$$\\mathbf{F}_{\\text{net}} = \\frac{d\\mathbf{p}}{dt} = m\\mathbf{a} + \\mathbf{v}\\frac{dm}{dt}$$

For systems of constant mass $m$, this simplifies to $\\mathbf{F}_{\\text{net}} = m\\mathbf{a}$. **Newton's Third Law** asserts that mutual interactions between two bodies are equal in magnitude and opposite in direction: $\\mathbf{F}_{12} = -\\mathbf{F}_{21}$.

### Non-Inertial Frames and Pseudo Forces

In an accelerating frame with acceleration $\\mathbf{a}_0$ or angular velocity $\\boldsymbol{\\omega}$, Newton's laws require **fictitious (pseudo) forces**:

$$\\mathbf{F}_{\\text{eff}} = \\mathbf{F}_{\\text{real}} - m\\mathbf{a}_0 - 2m(\\boldsymbol{\\omega} \\times \\mathbf{v}') - m\\boldsymbol{\\omega} \\times (\\boldsymbol{\\omega} \\times \\mathbf{r}')$$

Here $-2m(\\boldsymbol{\\omega} \\times \\mathbf{v}')$ is the **Coriolis force** (deflecting projectiles and cyclones on Earth) and $-m\\boldsymbol{\\omega} \\times (\\boldsymbol{\\omega} \\times \\mathbf{r}')$ is the **centrifugal force**.

### Work-Energy Theorem and Conservative Forces

The work done by a force $\\mathbf{F}$ along a path $C$ from $A$ to $B$ equals the change in kinetic energy:

$$W = \\int_A^B \\mathbf{F} \\cdot d\\mathbf{r} = \\Delta K = \\frac{1}{2}mv_B^2 - \\frac{1}{2}mv_A^2$$

A force $\\mathbf{F}$ is **conservative** if $\\nabla \\times \\mathbf{F} = \\mathbf{0}$ (equivalently $\\oint \\mathbf{F}\\cdot d\\mathbf{r} = 0$), allowing us to define a scalar potential energy $U(\\mathbf{r})$ such that $\\mathbf{F} = -\\nabla U$. When only conservative forces act, total mechanical energy $E = K + U$ is conserved.

### Linear Momentum, Variable Mass, and Rocket Propulsion

For an isolated system ($\\mathbf{F}_{\\text{ext}} = \\mathbf{0}$), total linear momentum $\\mathbf{P} = \\sum m_i \\mathbf{v}_i$ is conserved. For a rocket ejecting exhaust at relative speed $v_{\\text{rel}}$, the **Tsiolkovsky rocket equation** yields:

$$m\\frac{dv}{dt} = -v_{\\text{rel}}\\frac{dm}{dt} - mg \\implies \\Delta v = v_{\\text{rel}} \\ln\\left(\\frac{m_0}{m}\\right) - gt$$

### Rotational Dynamics and Central Forces

Angular momentum about an origin is $\\mathbf{L} = \\mathbf{r} \\times \\mathbf{p}$, and torque is $\\boldsymbol{\\tau} = \\mathbf{r} \\times \\mathbf{F} = \\frac{d\\mathbf{L}}{dt}$. For a rigid body rotating about a fixed symmetry axis with moment of inertia $I$, $L = I\\omega$ and $\\tau = I\\alpha$. Under a central force $\\mathbf{F}(r) = f(r)\\hat{\\mathbf{r}}$, $\\boldsymbol{\\tau} = \\mathbf{0}$, so $\\mathbf{L}$ is conserved and the motion lies in a fixed plane (Kepler's Second Law: areal velocity $\\frac{dA}{dt} = \\frac{L}{2m} = \\text{const}$).

### Worked Example

**Problem:** A particle of mass $m$ slides from rest down a frictionless hemisphere of radius $R$ from the top. At what angle $\\theta$ from the vertical does it lose contact?

**Solution:** By conservation of energy, at angle $\\theta$ below the top vertical, vertical drop is $R(1 - \\cos\\theta)$, so:

$$\\frac{1}{2}mv^2 = mgR(1 - \\cos\\theta) \\implies v^2 = 2gR(1 - \\cos\\theta)$$

Radial force balance gives $mg\\cos\\theta - N = \\frac{mv^2}{R}$. At loss of contact, normal reaction $N = 0$:

$$mg\\cos\\theta = 2mg(1 - \\cos\\theta) \\implies 3\\cos\\theta = 2 \\implies \\theta = \\cos^{-1}\\left(\\frac{2}{3}\\right) \\approx 48.2^\\circ$$

\`\`\`python
import math
theta_rad = math.acos(2 / 3)
print(f"Separation angle: {math.degrees(theta_rad):.2f} degrees")
\`\`\``,
        quickFormulas: `### Key Formulas: Mechanics & Newton's Laws
- **Newton's 2nd Law:** $\\mathbf{F} = \\frac{d\\mathbf{p}}{dt}$, $\\mathbf{J} = \\int \\mathbf{F}\\,dt = \\Delta\\mathbf{p}$
- **Coriolis & Centrifugal Force:** $\\mathbf{F}_{\\text{Cor}} = -2m(\\boldsymbol{\\omega}\\times\\mathbf{v}')$, $\\quad F_{\\text{cf}} = m\\omega^2 r_{\\perp}$
- **Conservative Force:** $\\mathbf{F} = -\\nabla U$, $\\quad \\nabla \\times \\mathbf{F} = \\mathbf{0}$
- **Rocket Equation (gravity-free):** $v = v_0 + v_{\\text{rel}}\\ln(m_0/m)$
- **Rotational Analogues:** $\\boldsymbol{\\tau} = \\mathbf{r}\\times\\mathbf{F} = I\\boldsymbol{\\alpha}$, $\\quad K_{\\text{rot}} = \\frac{1}{2}I\\omega^2$`,
        questions: [
          {
            id: 1,
            text: 'A $5\\text{ kg}$ block is pulled on a frictionless horizontal surface by a $20\\text{ N}$ force at $60^\\circ$ above the horizontal. Find its acceleration.',
            difficulty: 'Easy',
            hint: 'Only the horizontal component $F\\cos 60^\\circ$ accelerates the block horizontally.',
            solution: '$a = \\frac{F\\cos 60^\\circ}{m} = \\frac{20 \\times 0.5}{5} = 2\\text{ m/s}^2$.',
            examTag: 'sessional-1',
          },
          {
            id: 2,
            text: 'A ball of mass $0.2\\text{ kg}$ strikes a wall perpendicularly at $15\\text{ m/s}$ and rebounds at $10\\text{ m/s}$. Find the magnitude of impulse delivered by the wall.',
            difficulty: 'Easy',
            hint: 'Impulse equals change in momentum $\\Delta p = m(v_f - v_i)$, accounting for opposite directions.',
            solution: 'Taking rebound direction as positive: $J = 0.2(10 - (-15)) = 0.2 \\times 25 = 5\\text{ N}\\cdot\\text{s}$.',
            examTag: 'sessional-1',
          },
          {
            id: 3,
            text: 'Verify whether the force $\\mathbf{F} = (2xy)\\hat{i} + (x^2 + 3y^2)\\hat{j}$ is conservative.',
            difficulty: 'Easy',
            hint: 'Check if $\\frac{\\partial F_y}{\\partial x} - \\frac{\\partial F_x}{\\partial y} = 0$.',
            solution: '$\\frac{\\partial F_y}{\\partial x} = 2x$ and $\\frac{\\partial F_x}{\\partial y} = 2x$. Since $\\nabla \\times \\mathbf{F} = \\mathbf{0}$, the force is **conservative**.',
            examTag: 'sessional-1',
          },
          {
            id: 4,
            text: 'Find the minimum speed $v$ at the bottom of a vertical circular loop of radius $R = 2.5\\text{ m}$ so a particle completes the full circle ($g = 10\\text{ m/s}^2$).',
            difficulty: 'Easy',
            hint: 'At the top, minimum speed is $\\sqrt{gR}$; use energy conservation to get $\\sqrt{5gR}$ at the bottom.',
            solution: '$v_{\\min} = \\sqrt{5gR} = \\sqrt{5 \\times 10 \\times 2.5} = \\sqrt{125} = 5\\sqrt{5} \\approx 11.18\\text{ m/s}$.',
            examTag: 'sessional-1',
          },
          {
            id: 5,
            text: 'An elevator accelerates upward at $2\\text{ m/s}^2$. What is the apparent weight of a $60\\text{ kg}$ person standing inside ($g = 9.8\\text{ m/s}^2$)?',
            difficulty: 'Easy',
            hint: 'Use pseudo force $-ma_0$ downward: $N = m(g + a_0)$.',
            solution: '$N = 60(9.8 + 2) = 60 \\times 11.8 = 708\\text{ N}$.',
            examTag: 'sessional-1',
          },
          {
            id: 6,
            text: 'Find the work done by $\\mathbf{F} = 3x^2\\hat{i} + 2y\\hat{j}$ in moving a particle from $(0,0)$ to $(2,3)$.',
            difficulty: 'Easy',
            hint: 'Integrate $\\int (F_x\\,dx + F_y\\,dy)$ since each component depends only on its own coordinate.',
            solution: '$W = \\int_0^2 3x^2\\,dx + \\int_0^3 2y\\,dy = [x^3]_0^2 + [y^2]_0^3 = 8 + 9 = 17\\text{ J}$.',
            examTag: 'sessional-1',
          },
          {
            id: 7,
            text: 'Two masses $m_1 = 4\\text{ kg}$ and $m_2 = 6\\text{ kg}$ are connected by a light string over a frictionless pulley of mass $M = 4\\text{ kg}$ and radius $R$ (solid disk, $I = \\frac{1}{2}MR^2$). Find the acceleration of the masses ($g = 10\\text{ m/s}^2$).',
            difficulty: 'Medium',
            hint: 'Write equations for $m_1, m_2$, and torque $(T_2 - T_1)R = I(a/R)$ on the pulley.',
            solution: 'Equations: $T_1 - m_1 g = m_1 a$, $m_2 g - T_2 = m_2 a$, $(T_2 - T_1)R = \\frac{1}{2}MR^2 \\frac{a}{R} \\implies T_2 - T_1 = \\frac{M}{2}a$. Adding gives $(m_2 - m_1)g = (m_1 + m_2 + M/2)a$. Thus $a = \\frac{(6-4)\\times 10}{4 + 6 + 2} = \\frac{20}{12} = \\frac{5}{3}\\text{ m/s}^2$.',
            examTag: 'sessional-1',
          },
          {
            id: 8,
            text: 'A particle moves in a potential $U(x) = x^4 - 8x^2$ (SI units). Find its equilibrium positions and determine their stability.',
            difficulty: 'Medium',
            hint: 'Equilibrium occurs where $U\'(x) = 0$; stable if $U\'\'(x) > 0$, unstable if $U\'\'(x) < 0$.',
            solution: '$U\'(x) = 4x^3 - 16x = 4x(x^2 - 4) = 0 \\implies x = 0, \\pm 2\\text{ m}$. Second derivative: $U\'\'(x) = 12x^2 - 16$.\n- At $x = 0$: $U\'\'(0) = -16 < 0 \\implies$ **unstable equilibrium**.\n- At $x = \\pm 2$: $U\'\'(\\pm 2) = 32 > 0 \\implies$ **stable equilibrium**.',
            examTag: 'sessional-1',
          },
          {
            id: 9,
            text: 'A rocket of initial total mass $2000\\text{ kg}$ burns fuel at $20\\text{ kg/s}$ with exhaust speed $2500\\text{ m/s}$ relative to the rocket in gravity-free space. Find its speed after $50\\text{ s}$ starting from rest.',
            difficulty: 'Medium',
            hint: 'Apply $v = v_{\\text{rel}}\\ln(m_0 / m(t))$.',
            solution: 'Mass after $50\\text{ s}$: $m = 2000 - 20(50) = 1000\\text{ kg}$. Thus:\n$$v = 2500 \\ln\\left(\\frac{2000}{1000}\\right) = 2500 \\ln 2 \\approx 1732.9\\text{ m/s}.$$',
            examTag: 'sessional-1',
          },
          {
            id: 10,
            text: 'A solid sphere rolls without slipping down an inclined plane of angle $\\theta = 30^\\circ$. Find its linear acceleration ($g = 9.8\\text{ m/s}^2$, $I = \\frac{2}{5}mR^2$).',
            difficulty: 'Medium',
            hint: 'Use $a = \\frac{g\\sin\\theta}{1 + I/(mR^2)}$.',
            solution: 'With $\\frac{I}{mR^2} = \\frac{2}{5}$, $a = \\frac{g\\sin 30^\\circ}{1 + 2/5} = \\frac{9.8 \\times 0.5}{7/5} = \\frac{4.9 \\times 5}{7} = 3.5\\text{ m/s}^2$.',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'A particle of mass $m$ is thrown vertically upward at latitude $\\lambda = 60^\\circ\\text{ N}$ with initial velocity $v_0$ in Earth\'s rotating frame ($\\omega$). Derive the expression for its horizontal Coriolis deflection upon returning to the ground (neglecting air resistance and $\\omega^2$ terms).',
            difficulty: 'Exam-Level',
            hint: 'Integrate $\\mathbf{a}_{\\text{Cor}} = -2(\\boldsymbol{\\omega} \\times \\mathbf{v})$ twice over $t \\in [0, 2v_0/g]$ using $v_z(t) = v_0 - gt$.',
            solution: 'Take $+x$ East, $+y$ North, $+z$ Up. Then $\\boldsymbol{\\omega} = \\omega\\cos\\lambda\\,\\hat{j} + \\omega\\sin\\lambda\\,\\hat{k}$ and $\\mathbf{v} \\approx (v_0 - gt)\\hat{k}$. Coriolis acceleration is:\n$$\\mathbf{a}_{\\text{Cor}} = -2\\boldsymbol{\\omega}\\times\\mathbf{v} = -2\\omega\\cos\\lambda (v_0 - gt)\\hat{i}$$ (westward during ascent where $v_z > 0$, and eastward during descent where $v_z < 0$). Integrating twice from $t=0$ to $T = 2v_0/g$:\n$$x(t) = -2\\omega\\cos\\lambda\\left(\\frac{v_0 t^2}{2} - \\frac{gt^3}{6}\\right) \\implies x(T) = -2\\omega\\cos\\lambda\\left(\\frac{2v_0^3}{g^2} - \\frac{4v_0^3}{3g^2}\\right) = -\\frac{4\\omega v_0^3\\cos\\lambda}{3g^2}.$$ At $\\lambda = 60^\\circ$, $\\cos 60^\\circ = 0.5$, giving net **westward** deflection $\\frac{2\\omega v_0^3}{3g^2}$.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'A uniform chain of mass $M$ and length $L$ rests on a frictionless table with $1/4$ of its length hanging over the edge. Find the work required to pull the hanging part back onto the table.',
            difficulty: 'Exam-Level',
            hint: 'Find the change in gravitational potential energy of the hanging segment.',
            solution: 'Mass of hanging portion $= \\frac{M}{4}$. Its center of mass lies at depth $\\frac{L/4}{2} = \\frac{L}{8}$ below the table. Thus the work required to lift it to table level is:\n$$W = m_{\\text{hang}} g h_{\\text{cm}} = \\left(\\frac{M}{4}\\right) g \\left(\\frac{L}{8}\\right) = \\frac{MgL}{32}.$$',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'A planet moves around the Sun in an elliptical orbit with semi-major axis $a$ and eccentricity $e$. Find the ratio of its speeds at perihelion and aphelion.',
            difficulty: 'Exam-Level',
            hint: 'Use conservation of angular momentum $L = m r v$ at perihelion ($r_p = a(1-e)$) and aphelion ($r_a = a(1+e)$).',
            solution: 'At both apsides, velocity is perpendicular to $\\mathbf{r}$, so $L = m r_p v_p = m r_a v_a$. Therefore:\n$$\\frac{v_p}{v_a} = \\frac{r_a}{r_p} = \\frac{a(1+e)}{a(1-e)} = \\frac{1+e}{1-e}.$$',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'Find the potential energy function $U(x,y,z)$ for the central force $\\mathbf{F} = -\\frac{k}{r^3}\\mathbf{r}$ (with $U(\\infty) = 0$) and show that it satisfies $\\nabla \\times \\mathbf{F} = \\mathbf{0}$.',
            difficulty: 'Exam-Level',
            hint: 'Compute $U(r) = -\\int_\\infty^r F_r\\,dr$ where $\\mathbf{F} = -\\frac{k}{r^2}\\hat{r}$.',
            solution: 'Since $\\mathbf{r} = r\\hat{r}$, $\\mathbf{F} = -\\frac{k}{r^2}\\hat{r}$. Integrating:\n$$U(r) = -\\int_\\infty^r \\left(-\\frac{k}{r\'^2}\\right)dr\' = -\\frac{k}{r}.$$ To check curl, note $F_x = -kx(x^2+y^2+z^2)^{-3/2}$, so $\\frac{\\partial F_x}{\\partial y} = 3kxy(r^2)^{-5/2} = \\frac{\\partial F_y}{\\partial x}$. By symmetry all components of $\\nabla \\times \\mathbf{F}$ vanish.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'A bullet of mass $20\\text{ g}$ moving horizontally at $400\\text{ m/s}$ embeds into a $1.98\\text{ kg}$ wooden block suspended by a $2\\text{ m}$ string. Find the maximum height to which the block rises ($g = 10\\text{ m/s}^2$).',
            difficulty: 'Medium',
            hint: 'Use momentum conservation during the inelastic collision, then energy conservation during the swing.',
            solution: 'Collision: $m v_0 = (m + M)V \\implies 0.02(400) = 2.00 V \\implies V = 4\\text{ m/s}$. Swing: $\\frac{1}{2}V^2 = gh \\implies h = \\frac{16}{2 \\times 10} = 0.8\\text{ m}$.',
            examTag: 'sessional-1',
          },
        ],
      },
      {
        id: 'phl101-wave-motion-and-oscillations',
        title: 'Wave Motion and Oscillations',
        order: 2,
        estimatedTime: 75,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'MIT OCW',
            title: 'MIT 8.03 Physics III: Vibrations and Waves',
            embedUrl: 'https://www.youtube-nocookie.com/embed/gXef_b5UJMo',
            fallbackUrl: 'https://www.youtube.com/watch?v=gXef_b5UJMo',
            duration: '48:52',
            instructor: 'Prof. Walter Lewin (MIT OCW)',
          },
          {
            platform: 'YouTube',
            title: 'Simple Harmonic Motion & Waves Revision',
            embedUrl: 'https://www.youtube-nocookie.com/embed/Y-Q7sMwKEM0',
            fallbackUrl: 'https://www.youtube.com/watch?v=Y-Q7sMwKEM0',
            duration: '26:15',
            instructor: 'Ashish Arora (Physics Galaxy)',
          },
        ],
        lectureNotes: `## Simple Harmonic, Damped, and Forced Oscillations

**Simple Harmonic Motion (SHM)** arises whenever the restoring force is directly proportional to displacement from equilibrium ($F = -kx$):

$$\\frac{d^2x}{dt^2} + \\omega_0^2 x = 0, \\qquad \\omega_0 = \\sqrt{\\frac{k}{m}}$$

Its general solution is $x(t) = A\\cos(\\omega_0 t + \\phi)$, with total mechanical energy $E = \\frac{1}{2}kA^2 = \\frac{1}{2}m\\omega_0^2 A^2$.

### Damped Harmonic Oscillator

Adding a viscous drag force $F_d = -b\\dot{x}$ introduces damping coefficient $\\gamma = \\frac{b}{2m}$:

$$\\frac{d^2x}{dt^2} + 2\\gamma\\frac{dx}{dt} + \\omega_0^2 x = 0$$

Three regimes emerge depending on the discriminant $\\gamma^2 - \\omega_0^2$:
1. **Underdamped ($\\gamma < \\omega_0$):** Oscillatory decay $x(t) = A_0 e^{-\\gamma t}\\cos(\\omega_d t + \\phi)$, where $\\omega_d = \\sqrt{\\omega_0^2 - \\gamma^2}$. Energy decays as $E(t) = E_0 e^{-2\\gamma t}$. The **Quality Factor** is $Q = \\frac{\\omega_0}{2\\gamma} = \\frac{2\\pi E}{|\\Delta E_{\\text{cycle}}|}$.
2. **Critically Damped ($\\gamma = \\omega_0$):** Fastest return to equilibrium without oscillation: $x(t) = (c_1 + c_2 t)e^{-\\gamma t}$.
3. **Overdamped ($\\gamma > \\omega_0$):** Exponential decay without oscillation.

### Forced Oscillations and Resonance

Driving a damped oscillator with $F_0\\cos(\\omega t)$ gives steady-state amplitude and phase:

$$A(\\omega) = \\frac{F_0/m}{\\sqrt{(\\omega_0^2 - \\omega^2)^2 + (2\\gamma\\omega)^2}}, \\qquad \\tan\\delta = \\frac{2\\gamma\\omega}{\\omega_0^2 - \\omega^2}$$

Amplitude resonance occurs at $\\omega_r = \\sqrt{\\omega_0^2 - 2\\gamma^2}$, while velocity/power resonance peaks at $\\omega = \\omega_0$.

### Wave Equation, Energy, and Standing Waves

A 1D non-dispersive wave traveling at speed $v$ obeys the **classical wave equation**:

$$\\frac{\\partial^2 y}{\\partial x^2} = \\frac{1}{v^2}\\frac{\\partial^2 y}{\\partial t^2}$$

For a stretched string of tension $T$ and linear mass density $\\mu$, $v = \\sqrt{T/\\mu}$. A harmonic wave $y(x,t) = A\\sin(kx - \\omega t)$ has wave number $k = 2\\pi/\\lambda$, angular frequency $\\omega = 2\\pi f$, phase velocity $v_p = \\omega/k$, and group velocity $v_g = \\frac{d\\omega}{dk}$. Average power transmitted along the string is $P_{\\text{avg}} = \\frac{1}{2}\\mu\\omega^2 A^2 v$. Superposition of two opposite waves yields **standing waves** $y = 2A\\sin(kx)\\cos(\\omega t)$ with normal modes $f_n = \\frac{nv}{2L}$ on a string fixed at both ends, while closely spaced frequencies $f_1, f_2$ produce **beats** at beat frequency $f_b = |f_1 - f_2|$. Relative motion between a wave source and observer shifts perceived frequency via the **Doppler effect**: $f' = f\\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right)$.

### Worked Example

**Problem:** A $0.5\\text{ kg}$ damped oscillator with spring constant $k = 200\\text{ N/m}$ loses $2\\%$ of its mechanical energy per cycle. Find $\\omega_0$, the quality factor $Q$, and the damping constant $b$.

**Solution:** Natural angular frequency:

$$\\omega_0 = \\sqrt{\\frac{200}{0.5}} = 20\\text{ rad/s}$$

Using $Q = \\frac{2\\pi E}{|\\Delta E_{\\text{cycle}}|}$ with $|\\Delta E|/E = 0.02$:

$$Q = \\frac{2\\pi}{0.02} = 100\\pi \\approx 314.16$$

Since $Q = \\frac{\\omega_0}{2\\gamma} = \\frac{m\\omega_0}{b}$, we get $b = \\frac{0.5 \\times 20}{314.16} \\approx 0.0318\\text{ kg/s}$.`,
        quickFormulas: `### Key Formulas: Waves & Oscillations
- **SHM:** $\\ddot{x} + \\omega_0^2 x = 0$, $\\quad v = \\omega_0\\sqrt{A^2 - x^2}$, $\\quad E = \\frac{1}{2}m\\omega_0^2 A^2$
- **Damped:** $\\ddot{x} + 2\\gamma\\dot{x} + \\omega_0^2 x = 0$, $\\quad \\gamma = \\frac{b}{2m}$, $\\quad \\omega_d = \\sqrt{\\omega_0^2 - \\gamma^2}$, $\\quad Q = \\frac{\\omega_0}{2\\gamma}$
- **Forced Amplitude:** $A(\\omega) = \\frac{F_0/m}{\\sqrt{(\\omega_0^2-\\omega^2)^2 + 4\\gamma^2\\omega^2}}$
- **Wave Speed:** $v_{\\text{string}} = \\sqrt{\\frac{T}{\\mu}}$, $\\quad v_{\\text{sound}} = \\sqrt{\\frac{\\gamma RT}{M}}$
- **Phase & Group Velocity:** $v_p = \\frac{\\omega}{k}$, $\\quad v_g = \\frac{d\\omega}{dk}$
- **Doppler Effect:** $f' = f\\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right)$`,
        questions: [
          {
            id: 1,
            text: 'A particle executes SHM with amplitude $10\\text{ cm}$ and maximum speed $2\\text{ m/s}$. Find its angular frequency $\\omega_0$ and time period $T$.',
            difficulty: 'Easy',
            hint: 'Use $v_{\\max} = \\omega_0 A$.',
            solution: '$\\omega_0 = \\frac{v_{\\max}}{A} = \\frac{2}{0.10} = 20\\text{ rad/s}$. Time period $T = \\frac{2\\pi}{20} = \\frac{\\pi}{10} \\approx 0.314\\text{ s}$.',
            examTag: 'sessional-1',
          },
          {
            id: 2,
            text: 'A progressive wave is given by $y(x,t) = 0.04\\sin(2\\pi x - 40\\pi t)$ in SI units. Find its wavelength, frequency, and wave speed.',
            difficulty: 'Easy',
            hint: 'Compare with $A\\sin(kx - \\omega t)$.',
            solution: '$k = 2\\pi = \\frac{2\\pi}{\\lambda} \\implies \\lambda = 1\\text{ m}$. $\\omega = 40\\pi = 2\\pi f \\implies f = 20\\text{ Hz}$. Speed $v = f\\lambda = 20\\text{ m/s}$ (along $+x$).',
            examTag: 'sessional-1',
          },
          {
            id: 3,
            text: 'A steel wire of length $1.5\\text{ m}$ and mass $15\\text{ g}$ is under tension $100\\text{ N}$. Find the fundamental frequency of transverse vibration.',
            difficulty: 'Medium',
            hint: 'Compute $\\mu = m/L$ and $f_1 = \\frac{1}{2L}\\sqrt{T/\\mu}$.',
            solution: '$\\mu = \\frac{0.015}{1.5} = 0.01\\text{ kg/m}$. Wave speed $v = \\sqrt{\\frac{100}{0.01}} = 100\\text{ m/s}$. Fundamental frequency $f_1 = \\frac{100}{2 \\times 1.5} = 33.33\\text{ Hz}$.',
            examTag: 'sessional-1',
          },
          {
            id: 4,
            text: 'At what displacement $x$ from the mean position is the kinetic energy of a simple harmonic oscillator equal to $3$ times its potential energy?',
            difficulty: 'Easy',
            hint: 'Use $K = E - U = 3U \\implies E = 4U$.',
            solution: '$\\frac{1}{2}kA^2 = 4\\left(\\frac{1}{2}kx^2\\right) \\implies x^2 = \\frac{A^2}{4} \\implies x = \\pm \\frac{A}{2}$.',
            examTag: 'sessional-1',
          },
          {
            id: 5,
            text: 'A damped oscillator has natural frequency $\\omega_0 = 50\\text{ rad/s}$ and relaxation time $\\tau = \\frac{1}{2\\gamma} = 4\\text{ s}$. Find its quality factor $Q$.',
            difficulty: 'Easy',
            hint: 'Notice $Q = \\frac{\\omega_0}{2\\gamma} = \\omega_0 \\tau$.',
            solution: '$Q = \\omega_0 \\tau = 50 \\times 4 = 200$.',
            examTag: 'sessional-1',
          },
          {
            id: 6,
            text: 'Find the ratio of the fundamental frequencies of a closed organ pipe and an open organ pipe of the same length $L$.',
            difficulty: 'Easy',
            hint: 'Closed pipe: $f_{\\text{closed}} = \\frac{v}{4L}$; open pipe: $f_{\\text{open}} = \\frac{v}{2L}$.',
            solution: '$\\frac{f_{\\text{closed}}}{f_{\\text{open}}} = \\frac{v/(4L)}{v/(2L)} = \\frac{1}{2}$.',
            examTag: 'sessional-1',
          },
          {
            id: 7,
            text: 'Verify that $y(x,t) = f(x - vt) + g(x + vt)$ satisfies the 1D wave equation for any twice-differentiable functions $f$ and $g$.',
            difficulty: 'Medium',
            hint: 'Use the chain rule with $u = x - vt$ and $w = x + vt$.',
            solution: '$\\frac{\\partial^2 y}{\\partial x^2} = f\'\'(u) + g\'\'(w)$ and $\\frac{\\partial^2 y}{\\partial t^2} = (-v)^2 f\'\'(u) + v^2 g\'\'(w) = v^2(f\'\'(u) + g\'\'(w)) = v^2\\frac{\\partial^2 y}{\\partial x^2}$.',
            examTag: 'sessional-1',
          },
          {
            id: 8,
            text: 'A uniform cylindrical rod of mass $m$, length $L$, and cross-section $A$ floats vertically in a liquid of density $\\rho$. Show it executes SHM when pushed down slightly and find its time period.',
            difficulty: 'Medium',
            hint: 'Extra buoyant restoring force for downward displacement $y$ is $-\\rho A g y$.',
            solution: 'Restoring force: $m\\ddot{y} = -\\rho A g y \\implies \\ddot{y} + \\left(\\frac{\\rho A g}{m}\\right)y = 0$. This is SHM with $\\omega = \\sqrt{\\frac{\\rho A g}{m}}$ and $T = 2\\pi\\sqrt{\\frac{m}{\\rho A g}}$.',
            examTag: 'sessional-1',
          },
          {
            id: 9,
            text: 'For a dispersive medium with dispersion relation $\\omega(k) = \\sqrt{gk + \\frac{\\sigma}{\\rho}k^3}$ (deep-water capillary-gravity waves), find the phase velocity $v_p$ and group velocity $v_g$, and find $k$ at which $v_g = v_p$.',
            difficulty: 'Medium',
            hint: 'Compute $v_p = \\omega/k$ and $v_g = d\\omega/dk$ and equate them.',
            solution: '$v_p = \\sqrt{\\frac{g}{k} + \\frac{\\sigma}{\\rho}k}$, and $v_g = \\frac{g + 3(\\sigma/\\rho)k^2}{2\\sqrt{gk + (\\sigma/\\rho)k^3}}$. Setting $v_g = v_p$ gives $g + 3(\\sigma/\\rho)k^2 = 2(g + (\\sigma/\\rho)k^2) \\implies k = \\sqrt{\\frac{\\rho g}{\\sigma}}$.',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'Two perpendicular SHMs of equal frequency $\\omega$ given by $x = A\\cos(\\omega t)$ and $y = B\\cos(\\omega t + \\delta)$ are superposed. Show the locus for $\\delta = \\pi/2$ and $\\delta = \\pi/4$.',
            difficulty: 'Medium',
            hint: 'Eliminate $t$ using trigonometric identities.',
            solution: 'For $\\delta = \\pi/2$: $y = -B\\sin(\\omega t)$, so $\\frac{x^2}{A^2} + \\frac{y^2}{B^2} = 1$ (upright ellipse).\nFor $\\delta = \\pi/4$: $\\frac{y}{B} = \\frac{x}{A}\\cos(\\pi/4) - \\sqrt{1 - \\frac{x^2}{A^2}}\\sin(\\pi/4) \\implies \\frac{x^2}{A^2} + \\frac{y^2}{B^2} - \\frac{\\sqrt{2}xy}{AB} = \\frac{1}{2}$ (tilted ellipse).',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'For a lightly damped forced oscillator ($\\gamma \\ll \\omega_0$), derive the Full Width at Half Maximum (FWHM) $\\Delta\\omega$ of the power resonance curve and express $Q$ in terms of $\\omega_0/\\Delta\\omega$.',
            difficulty: 'Exam-Level',
            hint: 'Average power $P(\\omega) \\propto \\frac{\\gamma\\omega^2}{(\\omega_0^2 - \\omega^2)^2 + 4\\gamma^2\\omega^2}$; approximate $\\omega_0^2 - \\omega^2 \\approx 2\\omega_0(\\omega_0 - \\omega)$ near resonance.',
            solution: 'Near $\\omega \\approx \\omega_0$, $P(\\omega) \\approx \\frac{F_0^2}{4m} \\frac{\\gamma}{(\\omega - \\omega_0)^2 + \\gamma^2}$. Half maximum occurs when $(\\omega - \\omega_0)^2 = \\gamma^2 \\implies \\omega = \\omega_0 \\pm \\gamma$. Thus FWHM $\\Delta\\omega = 2\\gamma$, and $Q = \\frac{\\omega_0}{2\\gamma} = \\frac{\\omega_0}{\\Delta\\omega}$.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'Two identical pendulums of mass $m$ and length $l$ are coupled by a massless spring of stiffness $k$ attached at their bobs. Derive the two normal mode frequencies.',
            difficulty: 'Exam-Level',
            hint: 'Write coupled equations for $\\theta_1, \\theta_2$ and add/subtract them to find in-phase and out-of-phase modes.',
            solution: 'For small angles: $m l \\ddot{\\theta}_1 = -mg\\theta_1 - kl(\\theta_1 - \\theta_2)$ and $m l \\ddot{\\theta}_2 = -mg\\theta_2 + kl(\\theta_1 - \\theta_2)$. Adding ($q_1 = \\theta_1 + \\theta_2$): $\\ddot{q}_1 + \\frac{g}{l}q_1 = 0 \\implies \\omega_1 = \\sqrt{\\frac{g}{l}}$. Subtracting ($q_2 = \\theta_1 - \\theta_2$): $\\ddot{q}_2 + \\left(\\frac{g}{l} + \\frac{2k}{m}\\right)q_2 = 0 \\implies \\omega_2 = \\sqrt{\\frac{g}{l} + \\frac{2k}{m}}$.',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'A $1\\text{ kg}$ block attached to a spring ($k = 100\\text{ N/m}$) undergoes critical damping. If $x(0) = 0.1\\text{ m}$ and $\\dot{x}(0) = 0$, find $x(t)$ for $t > 0$ and the damping constant $b$.',
            difficulty: 'Exam-Level',
            hint: 'For critical damping, $\\gamma = \\omega_0 = \\sqrt{k/m}$ and $x(t) = (c_1 + c_2 t)e^{-\\gamma t}$.',
            solution: '$\\omega_0 = \\sqrt{100/1} = 10\\text{ rad/s} = \\gamma$, so $b = 2m\\gamma = 20\\text{ kg/s}$. Solution $x(t) = (c_1 + c_2 t)e^{-10t}$. $x(0) = 0.1 \\implies c_1 = 0.1$. $\\dot{x}(0) = c_2 - 10c_1 = 0 \\implies c_2 = 1$. Hence $x(t) = 0.1(1 + 10t)e^{-10t}\\text{ m}$.',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'A string of length $L = 1\\text{ m}$ fixed at both ends is plucked at its midpoint $x = L/2$ by a height $h$ and released from rest. Determine the Fourier coefficients $B_n$ of the resulting standing wave $y(x,t) = \\sum_{n=1}^{\\infty} B_n \\sin\\left(\\frac{n\\pi x}{L}\\right)\\cos(\\omega_n t)$.',
            difficulty: 'Exam-Level',
            hint: 'Initial shape is triangular ($2hx/L$ on $[0, L/2]$ and $2h(L-x)/L$ on $[L/2, L]$); compute $B_n = \\frac{2}{L}\\int_0^L y(x,0)\\sin(n\\pi x/L)\\,dx$.',
            solution: 'Integrating by parts over $[0, L/2]$ and $[L/2, L]$ using symmetry about $L/2$:\n$$B_n = \\frac{4}{L}\\int_0^{L/2} \\frac{2hx}{L}\\sin\\left(\\frac{n\\pi x}{L}\\right)dx = \\frac{8h}{n^2\\pi^2}\\sin\\left(\\frac{n\\pi}{2}\\right).$$ Only odd harmonics survive: $B_n = \\frac{8h (-1)^{(n-1)/2}}{n^2\\pi^2}$ for odd $n$, and $0$ for even $n$.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'A car horn emits sound at $500\\text{ Hz}$. If the car approaches a stationary observer at $34\\text{ m/s}$ while the speed of sound is $340\\text{ m/s}$, find the observed frequency.',
            difficulty: 'Easy',
            hint: 'Use $f\' = f \\frac{v}{v - v_s}$.',
            solution: '$f\' = 500 \\times \\frac{340}{340 - 34} = 500 \\times \\frac{340}{306} \\approx 555.6\\text{ Hz}$.',
            examTag: 'sessional-1',
          },
        ],
      },
      {
        id: 'phl101-optics-and-interference',
        title: 'Optics and Interference',
        order: 3,
        estimatedTime: 75,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'MIT OCW',
            title: 'Optics: Interference and Diffraction',
            embedUrl: 'https://www.youtube-nocookie.com/embed/IRBfpBPELmE',
            fallbackUrl: 'https://www.youtube.com/watch?v=IRBfpBPELmE',
            duration: '50:02',
            instructor: 'Prof. Walter Lewin (MIT OCW)',
          },
          {
            platform: 'YouTube',
            title: 'Wave interference & Young\'s Double Slit',
            embedUrl: 'https://www.youtube-nocookie.com/embed/Y55stSMpXiE',
            fallbackUrl: 'https://www.youtube.com/watch?v=Y55stSMpXiE',
            duration: '12:08',
            instructor: 'Khan Academy',
          },
        ],
        lectureNotes: `## Coherence and Two-Beam Interference

**Interference** occurs when two or more **coherent** light waves (having constant phase difference and identical frequency) superpose. If two waves of intensities $I_1$ and $I_2$ interfere with phase difference $\\phi = \\frac{2\\pi}{\\lambda}\\Delta$, the resultant intensity is:

$$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi$$

For equal intensities $I_0$, $I = 4I_0\\cos^2(\\phi/2)$. Constructive interference (maxima) occurs at path difference $\\Delta = n\\lambda$, while destructive interference (minima) occurs at $\\Delta = (n + \\frac{1}{2})\\lambda$.

### Young's Double-Slit Experiment (YDSE) and Thin Films

In YDSE with slit separation $d$ and screen distance $D \\gg d$, the fringe width is constant:

$$\\beta = \\frac{\\lambda D}{d}$$

For **thin-film interference** in reflected light (film thickness $t$, refractive index $\\mu$, angle of refraction $r$), Stokes' phase reversal of $\\pi$ (equivalent to $\\lambda/2$ path shift) at a denser boundary yields optical path difference $\\Delta_{\\text{eff}} = 2\\mu t\\cos r \\pm \\frac{\\lambda}{2}$. Thus:
- **Constructive (bright in reflection):** $2\\mu t\\cos r = (2n - 1)\\frac{\\lambda}{2}$
- **Destructive (dark in reflection):** $2\\mu t\\cos r = n\\lambda$

### Wedge Films and Newton's Rings

In an air wedge of angle $\\theta$, fringe width is $\\beta = \\frac{\\lambda}{2\\mu\\theta}$. In **Newton's rings** formed between a plano-convex lens of radius of curvature $R$ and a flat glass plate, reflected dark rings have radii:

$$r_n = \\sqrt{n\\lambda R}, \\qquad \\lambda = \\frac{D_{n+p}^2 - D_n^2}{4pR}$$

### Diffraction: Single Slit and Diffraction Grating

**Fraunhofer diffraction** through a single slit of width $a$ gives intensity:

$$I(\\theta) = I_0\\left(\\frac{\\sin\\alpha}{\\alpha}\\right)^2, \\qquad \\alpha = \\frac{\\pi a\\sin\\theta}{\\lambda}$$

Minima occur at $a\\sin\\theta = m\\lambda$ ($m = \\pm 1, \\pm 2, \\dots$). For a **plane diffraction grating** with $N$ slits and grating element $e = a + b$, principal maxima satisfy the grating equation $(a+b)\\sin\\theta = n\\lambda$, and **Rayleigh's criterion** gives resolving power $R_P = \\frac{\\lambda}{\\Delta\\lambda} = nN$.

### Polarization of Light

Transverse light waves can be polarized by reflection (**Brewster's Law:** $\\tan i_B = \\mu$), **Malus's Law** ($I = I_0\\cos^2\\theta$), and **double refraction** in uniaxial crystals (calcite, quartz), producing quarter-wave plates ($t = \\frac{\\lambda}{4|\\mu_o - \\mu_e|}$) and half-wave plates ($t = \\frac{\\lambda}{2|\\mu_o - \\mu_e|}$).

### Worked Example

**Problem:** In a Newton's rings experiment with monochromatic light of wavelength $\\lambda = 600\\text{ nm}$, the diameters of the $5$-th and $15$-th dark rings in air are $0.30\\text{ cm}$ and $0.60\\text{ cm}$ respectively. Find the radius of curvature $R$ of the lens.

**Solution:** Using $D_{n+p}^2 - D_n^2 = 4p\\lambda R$ with $n = 5$, $n+p = 15 \\implies p = 10$:

$$R = \\frac{(0.60\\times 10^{-2})^2 - (0.30\\times 10^{-2})^2}{4 \\times 10 \\times 600\\times 10^{-9}} = \\frac{(36 - 9)\\times 10^{-6}}{2.4\\times 10^{-5}} = \\frac{27\\times 10^{-6}}{24\\times 10^{-6}} = 1.125\\text{ m}$$`,
        quickFormulas: `### Key Formulas: Optics & Interference
- **Superposition Intensity:** $I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi$, $\\quad \\phi = \\frac{2\\pi}{\\lambda}\\Delta$
- **YDSE Fringe Width:** $\\beta = \\frac{\\lambda D}{d}$; **Mica Shift:** $\\Delta x = \\frac{D}{d}(\\mu - 1)t$
- **Thin Film (Reflection):** $2\\mu t\\cos r = n\\lambda$ (Dark), $(2n-1)\\frac{\\lambda}{2}$ (Bright)
- **Newton's Rings (Reflected):** $D_n^2 = 4n\\lambda R$ (Dark); $\\lambda = \\frac{D_{n+p}^2 - D_n^2}{4pR}$
- **Single-Slit Diffraction Minima:** $a\\sin\\theta = m\\lambda$ ($m \\neq 0$)
- **Grating:** $(a+b)\\sin\\theta = n\\lambda$, $\\quad \\text{Resolving Power } = nN$
- **Malus & Brewster:** $I = I_0\\cos^2\\theta$, $\\quad \\tan i_B = \\mu$`,
        questions: [
          {
            id: 1,
            text: 'In Young\'s double-slit experiment, two slits $0.5\\text{ mm}$ apart are illuminated by light of wavelength $600\\text{ nm}$. Find the fringe width on a screen $1.5\\text{ m}$ away.',
            difficulty: 'Easy',
            hint: 'Apply $\\beta = \\frac{\\lambda D}{d}$.',
            solution: '$\\beta = \\frac{600\\times 10^{-9} \\times 1.5}{0.5\\times 10^{-3}} = 1.8\\times 10^{-3}\\text{ m} = 1.8\\text{ mm}$.',
            examTag: 'sessional-2',
          },
          {
            id: 2,
            text: 'Two coherent waves of intensities $I$ and $4I$ interfere. Find the maximum and minimum resultant intensities.',
            difficulty: 'Easy',
            hint: 'Use $I_{\\max,\\min} = (\\sqrt{I_1} \\pm \\sqrt{I_2})^2$.',
            solution: '$I_{\\max} = (\\sqrt{I} + \\sqrt{4I})^2 = 9I$, and $I_{\\min} = (\\sqrt{4I} - \\sqrt{I})^2 = I$.',
            examTag: 'sessional-2',
          },
          {
            id: 3,
            text: 'Find the polarizing (Brewster) angle for light travelling from air into glass of refractive index $\\mu = 1.5$.',
            difficulty: 'Easy',
            hint: 'Use Brewster\'s law $\\tan i_B = \\mu$.',
            solution: '$i_B = \\tan^{-1}(1.5) \\approx 56.3^\\circ$.',
            examTag: 'sessional-2',
          },
          {
            id: 4,
            text: 'Unpolarized light of intensity $I_0$ passes through two polaroids whose transmission axes are inclined at $60^\\circ$ to each other. Find the emergent intensity.',
            difficulty: 'Easy',
            hint: 'The first polaroid reduces $I_0$ to $I_0/2$; then apply Malus\'s law.',
            solution: 'After first polaroid: $I_1 = I_0/2$. After second polaroid: $I_2 = I_1\\cos^2 60^\\circ = \\frac{I_0}{2}\\left(\\frac{1}{4}\\right) = \\frac{I_0}{8}$.',
            examTag: 'sessional-2',
          },
          {
            id: 5,
            text: 'Light of wavelength $500\\text{ nm}$ falls normally on a single slit of width $0.2\\text{ mm}$. Find the angular width of the central maximum.',
            difficulty: 'Easy',
            hint: 'First minima occur at $\\sin\\theta \\approx \\theta = \\pm \\lambda/a$; total angular width is $2\\lambda/a$.',
            solution: 'Angular width $= \\frac{2\\lambda}{a} = \\frac{2 \\times 500\\times 10^{-9}}{0.2\\times 10^{-3}} = 5\\times 10^{-3}\\text{ rad}$.',
            examTag: 'sessional-2',
          },
          {
            id: 6,
            text: 'Calculate the thickness of a quarter-wave plate for sodium light ($\\lambda = 589\\text{ nm}$) if $\\mu_e = 1.553$ and $\\mu_o = 1.544$.',
            difficulty: 'Easy',
            hint: 'Use $t = \\frac{\\lambda}{4(\\mu_e - \\mu_o)}$.',
            solution: '$t = \\frac{589\\times 10^{-9}}{4(1.553 - 1.544)} = \\frac{589\\times 10^{-9}}{0.036} \\approx 1.636\\times 10^{-5}\\text{ m} = 16.36\\,\\mu\\text{m}$.',
            examTag: 'sessional-2',
          },
          {
            id: 7,
            text: 'In YDSE ($\\lambda = 550\\text{ nm}$), a thin transparent sheet of refractive index $1.5$ is introduced in front of one slit, shifting the central bright fringe to the position previously occupied by the $6$-th bright fringe. Find the thickness of the sheet.',
            difficulty: 'Medium',
            hint: 'Equate the extra optical path $(\\mu - 1)t$ to $n\\lambda$.',
            solution: '$(\\mu - 1)t = 6\\lambda \\implies t = \\frac{6 \\times 550\\times 10^{-9}}{1.5 - 1} = 6.6\\times 10^{-6}\\text{ m} = 6.6\\,\\mu\\text{m}$.',
            examTag: 'sessional-2',
          },
          {
            id: 8,
            text: 'White light is incident normally on a soap film ($\\mu = 1.33$) of thickness $500\\text{ nm}$ in air. Which wavelengths in the visible spectrum ($400\\text{–}700\\text{ nm}$) are strongly reflected?',
            difficulty: 'Medium',
            hint: 'Use constructive interference in reflection at normal incidence ($r=0$): $2\\mu t = (2n-1)\\lambda/2$.',
            solution: '$\\lambda = \\frac{4\\mu t}{2n-1} = \\frac{4 \\times 1.33 \\times 500}{2n-1} = \\frac{2660}{2n-1}\\text{ nm}$.\nTesting integers $n$: $n=2 \\implies 886.7\\text{ nm}$ (IR); $n=3 \\implies 532\\text{ nm}$ (green, visible); $n=4 \\implies 380\\text{ nm}$ (UV). Thus **$\\lambda = 532\\text{ nm}$** is strongly reflected.',
            examTag: 'sessional-2',
          },
          {
            id: 9,
            text: 'A plane diffraction grating has $5000\\text{ lines/cm}$. Find the highest order spectrum observable for light of wavelength $600\\text{ nm}$ at normal incidence.',
            difficulty: 'Medium',
            hint: 'Require $\\sin\\theta = \\frac{n\\lambda}{a+b} \\le 1$.',
            solution: 'Grating element $e = a+b = \\frac{10^{-2}}{5000} = 2\\times 10^{-6}\\text{ m}$. Maximum order $n_{\\max} = \\lfloor e/\\lambda \\rfloor = \\lfloor \\frac{2\\times 10^{-6}}{6\\times 10^{-7}} \\rfloor = \\lfloor 3.33 \\rfloor = 3$.',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'In a Newton\'s rings apparatus, air between the lens and glass plate is replaced by a liquid of refractive index $\\mu = 1.44$. By what factor does the diameter of a given dark ring change?',
            difficulty: 'Medium',
            hint: 'Recall $D_n^2 = \\frac{4n\\lambda R}{\\mu}$.',
            solution: 'Since $D_{\\text{liquid}} = \\frac{D_{\\text{air}}}{\\sqrt{\\mu}}$, the diameter shrinks by a factor $\\frac{1}{\\sqrt{1.44}} = \\frac{1}{1.2} = \\frac{5}{6}$ (i.e., $D_{\\text{liq}} \\approx 0.833 D_{\\text{air}}$).',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'Can a grating of width $2\\text{ cm}$ with $6000\\text{ lines/cm}$ resolve the sodium D-doublet ($\\lambda_1 = 589.0\\text{ nm}$, $\\lambda_2 = 589.6\\text{ nm}$) in the first order? Justify quantitatively.',
            difficulty: 'Exam-Level',
            hint: 'Compare required resolving power $\\frac{\\lambda}{\\Delta\\lambda}$ with available resolving power $nN$.',
            solution: 'Average $\\lambda = 589.3\\text{ nm}$, $\\Delta\\lambda = 0.6\\text{ nm}$. Required resolving power: $\\frac{\\lambda}{\\Delta\\lambda} = \\frac{589.3}{0.6} \\approx 982.2$. Total rulings $N = 2 \\times 6000 = 12000$. In first order ($n=1$), $R_P = nN = 12000 > 982.2$. Therefore, **yes**, the doublet is easily resolved.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'Find the intensity ratio of the first secondary maximum to the central maximum in Fraunhofer single-slit diffraction.',
            difficulty: 'Exam-Level',
            hint: 'Maximize $\\left(\\frac{\\sin\\alpha}{\\alpha}\\right)^2$, which gives $\\tan\\alpha = \\alpha$, with first positive root $\\alpha \\approx \\frac{3\\pi}{2}$ (more accurately $4.4934\\text{ rad}$).',
            solution: 'Differentiating $\\frac{\\sin\\alpha}{\\alpha}$ gives $\\alpha\\cos\\alpha - \\sin\\alpha = 0 \\implies \\tan\\alpha = \\alpha$. The first non-zero root is near $\\alpha \\approx \\frac{3\\pi}{2} = 4.712$ (exact $4.493$). Using the standard approximation $\\alpha = 3\\pi/2$: $\\frac{I_1}{I_0} = \\frac{\\sin^2(3\\pi/2)}{(3\\pi/2)^2} = \\frac{4}{9\\pi^2} \\approx 0.045$ (exact $0.0472$, i.e. $\\approx 4.7\\%$).',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'In a Michelson interferometer using light of wavelength $589\\text{ nm}$, $100$ fringes cross the field of view when the movable mirror is displaced by distance $d$. Calculate $d$.',
            difficulty: 'Medium',
            hint: 'Each fringe shift corresponds to mirror motion $\\lambda/2$.',
            solution: '$d = N\\frac{\\lambda}{2} = 100 \\times \\frac{589\\times 10^{-9}}{2} = 2.945\\times 10^{-5}\\text{ m} = 29.45\\,\\mu\\text{m}$.',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'Two wavelengths $\\lambda_1 = 600\\text{ nm}$ and $\\lambda_2 = 450\\text{ nm}$ are used simultaneously in YDSE ($d = 1\\text{ mm}, D = 1\\text{ m}$). Find the minimum non-zero distance from the central maximum where bright fringes of both wavelengths coincide.',
            difficulty: 'Exam-Level',
            hint: 'Equate $n_1 \\lambda_1 = n_2 \\lambda_2$ for smallest positive integers $n_1, n_2$.',
            solution: '$\\frac{n_1}{n_2} = \\frac{\\lambda_2}{\\lambda_1} = \\frac{450}{600} = \\frac{3}{4}$. Smallest integers: $n_1 = 3, n_2 = 4$. Position $y = \\frac{3 \\lambda_1 D}{d} = \\frac{3 \\times 600\\times 10^{-9} \\times 1}{10^{-3}} = 1.8\\text{ mm}$.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'Explain why an air wedge illuminated with monochromatic light produces straight, equally spaced fringes, and find the wedge angle $\\theta$ if $\\beta = 0.5\\text{ mm}$ for $\\lambda = 600\\text{ nm}$ in air.',
            difficulty: 'Exam-Level',
            hint: 'Lines of constant thickness $t = x\\theta$ are straight and parallel to the edge of contact; use $\\beta = \\frac{\\lambda}{2\\mu\\theta}$.',
            solution: 'Because thickness $t$ depends only on distance $x$ from the contact line ($t = x\\theta$), loci of constant optical path $2\\mu t$ are straight lines parallel to the edge. With $\\mu = 1$:\n$$\\theta = \\frac{\\lambda}{2\\beta} = \\frac{600\\times 10^{-9}}{2 \\times 0.5\\times 10^{-3}} = 6\\times 10^{-4}\\text{ rad}.$$',
            examTag: 'end-sem',
          },
        ],
      },
      {
        id: 'phl101-thermodynamics-basics',
        title: 'Thermodynamics Basics',
        order: 4,
        estimatedTime: 75,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Thermodynamics: Crash Course Physics #23',
            embedUrl: 'https://www.youtube-nocookie.com/embed/TnMF03Oi9dE',
            fallbackUrl: 'https://www.youtube.com/watch?v=TnMF03Oi9dE',
            duration: '9:58',
            instructor: 'Dr. Shini Somara (CrashCourse)',
          },
          {
            platform: 'YouTube',
            title: 'First Law of Thermodynamics & Internal Energy',
            embedUrl: 'https://www.youtube-nocookie.com/embed/7w6NeXAp2Lc',
            fallbackUrl: 'https://www.youtube.com/watch?v=7w6NeXAp2Lc',
            duration: '14:21',
            instructor: 'Khan Academy',
          },
        ],
        lectureNotes: `## Laws of Thermodynamics and State Functions

Thermodynamics studies macroscopic energy transformations using state variables ($P, V, T, U, S$). The **Zeroth Law** establishes thermal equilibrium and temperature. The **First Law of Thermodynamics** expresses conservation of energy for a closed system:

$$\\delta Q = dU + \\delta W$$

where $dU$ is an exact differential (state function), while heat $\\delta Q$ and boundary work $\\delta W = P\\,dV$ (quasi-static) are path-dependent. For $n$ moles of an ideal gas ($PV = nRT$), $dU = n C_V dT$ and **Mayer's relation** holds: $C_P - C_V = R$, with adiabatic index $\\gamma = C_P / C_V$.

### Thermodynamic Processes for an Ideal Gas

1. **Isochoric ($V = \\text{const}$):** $W = 0$, $Q = nC_V\\Delta T$.
2. **Isobaric ($P = \\text{const}$):** $W = P\\Delta V = nR\\Delta T$, $Q = nC_P\\Delta T$.
3. **Isothermal ($T = \\text{const}$):** $\\Delta U = 0$, $Q = W = nRT\\ln\\left(\\frac{V_2}{V_1}\\right)$.
4. **Adiabatic ($\\delta Q = 0$):** $PV^{\\gamma} = \\text{const}$, $TV^{\\gamma-1} = \\text{const}$, and:

$$W = \\frac{P_1 V_1 - P_2 V_2}{\\gamma - 1} = \\frac{nR(T_1 - T_2)}{\\gamma - 1}$$

### Second Law, Carnot Engine, and Entropy

The **Second Law** (Kelvin-Planck & Clausius statements) forbids $100\\%$ conversion of heat into work in a cyclic process and prohibits spontaneous heat flow from cold to hot without external work. **Carnot's Theorem** states that no heat engine operating between reservoirs at $T_H$ and $T_C$ can exceed the reversible Carnot efficiency:

$$\\eta_{\\text{Carnot}} = 1 - \\frac{T_C}{T_H}$$

**Clausius's Inequality** states $\\oint \\frac{\\delta Q}{T} \\le 0$ (equality for reversible cycles), defining the state function **entropy** $S$:

$$\\Delta S = \\int_A^B \\frac{\\delta Q_{\\text{rev}}}{T} \\ge \\int_A^B \\frac{\\delta Q}{T}$$

For an isolated system, $\\Delta S_{\\text{univ}} \\ge 0$. For an ideal gas changing between $(T_1, V_1)$ and $(T_2, V_2)$:

$$\\Delta S = nC_V\\ln\\left(\\frac{T_2}{T_1}\\right) + nR\\ln\\left(\\frac{V_2}{V_1}\\right)$$

### Maxwell's Relations and Thermodynamic Potentials

Using Helmholtz free energy $F = U - TS$, Enthalpy $H = U + PV$, and Gibbs free energy $G = H - TS$, four **Maxwell relations** connect partial derivatives, e.g.:

$$\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial P}{\\partial T}\\right)_V, \\qquad \\left(\\frac{\\partial S}{\\partial P}\\right)_T = -\\left(\\frac{\\partial V}{\\partial T}\\right)_P$$

### Worked Example

**Problem:** $2\\text{ mol}$ of a monoatomic ideal gas ($C_V = \\frac{3}{2}R, \\gamma = \\frac{5}{3}$) initially at $300\\text{ K}$ and $1\\text{ atm}$ is compressed adiabatically to $1/8$ of its original volume. Find the final temperature, pressure, and work done on the gas ($R = 8.314\\text{ J/mol}\\cdot\\text{K}$).

**Solution:** Using $T_1 V_1^{\\gamma-1} = T_2 V_2^{\\gamma-1}$ with $V_1/V_2 = 8$ and $\\gamma - 1 = 2/3$:

$$T_2 = 300 \\times 8^{2/3} = 300 \\times 4 = 1200\\text{ K}$$

Final pressure: $P_2 = P_1(V_1/V_2)^{5/3} = 1\\text{ atm} \\times 8^{5/3} = 32\\text{ atm}$. Work done *by* gas:

$$W = \\frac{nR(T_1 - T_2)}{\\gamma - 1} = \\frac{2 \\times 8.314 \\times (300 - 1200)}{2/3} = -22447.8\\text{ J}$$

So $22.45\\text{ kJ}$ of work is done **on** the gas.`,
        quickFormulas: `### Key Formulas: Thermodynamics Basics
- **1st Law:** $\\delta Q = dU + \\delta W$, $\\quad dU = nC_V dT$, $\\quad C_P - C_V = R$
- **Isothermal Work:** $W = nRT\\ln(V_2/V_1)$
- **Adiabatic:** $PV^\\gamma = \\text{const}$, $\\quad W = \\frac{nR(T_1 - T_2)}{\\gamma - 1}$
- **Carnot Engine & Refrigerator:** $\\eta = 1 - \\frac{T_C}{T_H}$, $\\quad \\text{COP}_{\\text{ref}} = \\frac{T_C}{T_H - T_C}$
- **Entropy (Ideal Gas):** $\\Delta S = nC_V\\ln(T_2/T_1) + nR\\ln(V_2/V_1)$
- **Clausius-Clapeyron:** $\\frac{dP}{dT} = \\frac{L}{T(v_2 - v_1)}$`,
        questions: [
          {
            id: 1,
            text: 'A gas absorbs $500\\text{ J}$ of heat while expanding isobarically at $2\\times 10^5\\text{ Pa}$ from $1\\text{ L}$ to $2.5\\text{ L}$. Find the change in internal energy $\\Delta U$.',
            difficulty: 'Medium',
            hint: 'Compute $W = P\\Delta V$ (converting L to $\\text{m}^3$) and apply $\\Delta U = Q - W$.',
            solution: '$W = (2\\times 10^5)(1.5\\times 10^{-3}) = 300\\text{ J}$. Thus $\\Delta U = 500 - 300 = 200\\text{ J}$.',
            examTag: 'sessional-2',
          },
          {
            id: 2,
            text: 'A Carnot engine operates between $527^\\circ\\text{C}$ and $127^\\circ\\text{C}$. Find its maximum theoretical efficiency.',
            difficulty: 'Easy',
            hint: 'Convert both temperatures to Kelvin first.',
            solution: '$T_H = 527 + 273 = 800\\text{ K}$, $T_C = 127 + 273 = 400\\text{ K}$. $\\eta = 1 - \\frac{400}{800} = 0.50 = 50\\%$.',
            examTag: 'sessional-2',
          },
          {
            id: 3,
            text: 'Find the work done when $1\\text{ mol}$ of an ideal gas expands isothermally at $300\\text{ K}$ from $2\\text{ L}$ to $6\\text{ L}$ ($R = 8.314\\text{ J/mol}\\cdot\\text{K}$).',
            difficulty: 'Easy',
            hint: 'Use $W = nRT\\ln(V_2/V_1)$.',
            solution: '$W = 1 \\times 8.314 \\times 300 \\ln 3 \\approx 2494.2 \\times 1.0986 \\approx 2740.2\\text{ J}$.',
            examTag: 'sessional-2',
          },
          {
            id: 4,
            text: 'Calculate the entropy change when $100\\text{ g}$ of ice at $0^\\circ\\text{C}$ melts reversibly into water at $0^\\circ\\text{C}$ (latent heat $L_f = 334\\text{ J/g}$).',
            difficulty: 'Easy',
            hint: 'Since $T = 273\\text{ K}$ is constant, $\\Delta S = \\frac{mL_f}{T}$.',
            solution: '$\\Delta S = \\frac{100 \\times 334}{273} \\approx 122.34\\text{ J/K}$.',
            examTag: 'sessional-2',
          },
          {
            id: 5,
            text: 'For a diatomic gas with $\\gamma = 1.4$ at $300\\text{ K}$, what is the molar heat capacity $C_V$ and $C_P$ in terms of $R$?',
            difficulty: 'Easy',
            hint: 'Use $C_V = \\frac{R}{\\gamma - 1}$ and $C_P = C_V + R$.',
            solution: '$C_V = \\frac{R}{1.4 - 1} = 2.5R$, and $C_P = 3.5R$.',
            examTag: 'sessional-2',
          },
          {
            id: 6,
            text: 'Find the Coefficient of Performance (COP) of a Carnot refrigerator keeping a cold room at $-3^\\circ\\text{C}$ when ambient air is at $27^\\circ\\text{C}$.',
            difficulty: 'Easy',
            hint: 'Use $\\text{COP} = \\frac{T_C}{T_H - T_C}$ in Kelvin.',
            solution: '$T_C = 270\\text{ K}$, $T_H = 300\\text{ K}$. $\\text{COP} = \\frac{270}{300 - 270} = 9$.',
            examTag: 'sessional-2',
          },
          {
            id: 7,
            text: 'Two moles of an ideal gas expand freely into a vacuum (Joule free expansion) from volume $V$ to $3V$ inside an insulated rigid container. Find $Q$, $W$, $\\Delta U$, $\\Delta T$, and $\\Delta S_{\\text{gas}}$.',
            difficulty: 'Medium',
            hint: 'Free expansion has $Q = 0, W = 0$; entropy is computed along a reversible isothermal path between the same states.',
            solution: 'Because the walls are adiabatic and expansion is against zero pressure, $Q = 0$ and $W = 0 \\implies \\Delta U = 0 \\implies \\Delta T = 0$. Since $S$ is a state function, $\\Delta S = nR\\ln(3V/V) = 2R\\ln 3 \\approx 18.27\\text{ J/K}$.',
            examTag: 'sessional-2',
          },
          {
            id: 8,
            text: 'Compare the work done by an ideal gas when expanding from $(P_0, V_0)$ to $2V_0$ isothermally versus adiabatically ($\\gamma = 1.4$). Which produces more work and why?',
            difficulty: 'Medium',
            hint: 'Compare $W_{\\text{iso}} = P_0 V_0 \\ln 2$ and $W_{\\text{ad}} = \\frac{P_0 V_0}{\\gamma-1}(1 - 2^{1-\\gamma})$.',
            solution: '$W_{\\text{iso}} = P_0 V_0 \\ln 2 \\approx 0.693 P_0 V_0$.\n$W_{\\text{ad}} = \\frac{P_0 V_0}{0.4}(1 - 2^{-0.4}) \\approx 2.5(1 - 0.7579)P_0 V_0 \\approx 0.605 P_0 V_0$.\nIsothermal expansion performs **more work** because heat enters to keep $T$ (and thus $P$) higher than along the steeper adiabatic curve.',
            examTag: 'sessional-2',
          },
          {
            id: 9,
            text: '$1\\text{ kg}$ of water at $20^\\circ\\text{C}$ ($c = 4184\\text{ J/kg}\\cdot\\text{K}$) is mixed with $1\\text{ kg}$ of water at $80^\\circ\\text{C}$ in an insulated calorimeter. Find the final temperature and total entropy change of the universe.',
            difficulty: 'Medium',
            hint: 'Final $T_f = 50^\\circ\\text{C} = 323\\text{ K}$; compute $\\Delta S = mc\\ln(T_f/T_1) + mc\\ln(T_f/T_2)$.',
            solution: '$T_1 = 293\\text{ K}, T_2 = 353\\text{ K}, T_f = 323\\text{ K}$.\n$$\\Delta S = 4184\\left[\\ln\\left(\\frac{323}{293}\\right) + \\ln\\left(\\frac{323}{353}\\right)\\right] = 4184\\ln\\left(\\frac{323^2}{293\\times 353}\\right) = 4184\\ln(1.0087) \\approx +36.2\\text{ J/K} > 0.$$',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'Derive the thermal efficiency of an Otto cycle ($\\eta = 1 - \\frac{1}{r^{\\gamma-1}}$) where $r = V_1/V_2$ is the compression ratio.',
            difficulty: 'Medium',
            hint: 'Heat is added at constant volume ($2\\to 3$) and rejected at constant volume ($4\\to 1$), connected by two adiabats.',
            solution: '$Q_{\\text{in}} = nC_V(T_3 - T_2)$ and $Q_{\\text{out}} = nC_V(T_4 - T_1)$. Adiabatic relations give $T_2/T_1 = r^{\\gamma-1} = T_3/T_4$, so $T_3 - T_2 = r^{\\gamma-1}(T_4 - T_1)$. Thus:\n$$\\eta = 1 - \\frac{Q_{\\text{out}}}{Q_{\\text{in}}} = 1 - \\frac{T_4 - T_1}{T_3 - T_2} = 1 - \\frac{1}{r^{\\gamma-1}}.$$',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'Starting from $dU = T\\,dS - P\\,dV$ and $dF = -S\\,dT - P\\,dV$, derive the Maxwell relation $\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial P}{\\partial T}\\right)_V$ and use it to prove that $U$ of an ideal gas depends only on $T$.',
            difficulty: 'Exam-Level',
            hint: 'Use mixed partial equality $\\frac{\\partial^2 F}{\\partial V\\partial T} = \\frac{\\partial^2 F}{\\partial T\\partial V}$, then compute $\\left(\\frac{\\partial U}{\\partial V}\\right)_T$.',
            solution: 'From $dF = -S\\,dT - P\\,dV$, equality of mixed partials yields $\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial P}{\\partial T}\\right)_V$. Now:\n$$\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{\\partial S}{\\partial V}\\right)_T - P = T\\left(\\frac{\\partial P}{\\partial T}\\right)_V - P.$$ For an ideal gas $P = \\frac{nRT}{V}$, so $\\left(\\frac{\\partial P}{\\partial T}\\right)_V = \\frac{nR}{V} = \\frac{P}{T}$. Hence $\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{P}{T}\\right) - P = 0$, proving $U = U(T)$ only.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'An engine absorbs $1200\\text{ J}$ from a reservoir at $600\\text{ K}$ and rejects $700\\text{ J}$ to a sink at $300\\text{ K}$ per cycle. Determine whether this engine is reversible, irreversible, or impossible.',
            difficulty: 'Exam-Level',
            hint: 'Check Clausius\'s inequality $\\oint \\frac{\\delta Q}{T} = \\frac{Q_H}{T_H} - \\frac{Q_C}{T_C} \\le 0$.',
            solution: '$\\oint \\frac{\\delta Q}{T} = \\frac{1200}{600} - \\frac{700}{300} = 2 - 2.333 = -0.333\\text{ J/K} < 0$. Because the cyclic integral is strictly negative (and $\\eta = 41.7\\% < \\eta_{\\text{Carnot}} = 50\\%$), the engine is **possible and irreversible**.',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'Using the Clausius-Clapeyron equation, estimate the change in boiling point of water near $100^\\circ\\text{C}$ ($373\\text{ K}$) when pressure rises by $27\\text{ mmHg}$ above $760\\text{ mmHg}$ ($L_v = 2.26\\times 10^6\\text{ J/kg}$, $v_{\\text{steam}} = 1.673\\text{ m}^3/\\text{kg}$, $v_{\\text{water}} \\approx 0.001\\text{ m}^3/\\text{kg}$).',
            difficulty: 'Exam-Level',
            hint: 'Compute $\\Delta P = \\frac{27}{760} \\times 1.013\\times 10^5\\text{ Pa}$ and $\\Delta T \\approx \\frac{T(v_2 - v_1)\\Delta P}{L_v}$.',
            solution: '$\\Delta P = \\frac{27}{760} \\times 101325 \\approx 3600\\text{ Pa}$. Then:\n$$\\Delta T = \\frac{373 \\times (1.673 - 0.001) \\times 3600}{2.26\\times 10^6} \\approx \\frac{2.245\\times 10^6}{2.26\\times 10^6} \\approx +0.99\\text{ K} \\approx +1^\\circ\\text{C}.$$',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'Find the expression for $\\left(\\frac{\\partial U}{\\partial V}\\right)_T$ for a van der Waals gas $\\left(P + \\frac{a}{v^2}\\right)(v - b) = RT$ (for $1$ mole).',
            difficulty: 'Exam-Level',
            hint: 'Use $\\left(\\frac{\\partial U}{\\partial v}\\right)_T = T\\left(\\frac{\\partial P}{\\partial T}\\right)_v - P$.',
            solution: '$P = \\frac{RT}{v-b} - \\frac{a}{v^2}$, so $\\left(\\frac{\\partial P}{\\partial T}\\right)_v = \\frac{R}{v-b}$. Substituting into the energy equation:\n$$\\left(\\frac{\\partial U}{\\partial v}\\right)_T = T\\left(\\frac{R}{v-b}\\right) - \\left(\\frac{RT}{v-b} - \\frac{a}{v^2}\\right) = \\frac{a}{v^2}.$$',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'A cyclic process forms a triangle on a $P$-$V$ diagram with vertices $(2\\text{ atm}, 1\\text{ L})$, $(2\\text{ atm}, 4\\text{ L})$, and $(6\\text{ atm}, 1\\text{ L})$, traversed clockwise. Find the net work done per cycle ($1\\text{ atm}\\cdot\\text{L} = 101.3\\text{ J}$).',
            difficulty: 'Easy',
            hint: 'For a clockwise loop on a $P$-$V$ diagram, net work equals $+\\text{Area}$ enclosed.',
            solution: 'Area $= \\frac{1}{2} \\times \\text{base} \\times \\text{height} = \\frac{1}{2}(4 - 1)(6 - 2) = 6\\text{ atm}\\cdot\\text{L}$. Work $W = 6 \\times 101.3 = 607.8\\text{ J}$.',
            examTag: 'sessional-2',
          },
        ],
      },
    ],
  },
  {
    id: 'aml151',
    code: 'AML151',
    name: 'Engineering Mechanics',
    type: 'ES',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'common',
    semesterNumber: 1,
    topics: [
      {
        id: 'aml151-force-systems-and-equilibrium',
        title: 'Force Systems and Equilibrium',
        order: 1,
        estimatedTime: 80,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'NPTEL',
            title: 'Engineering Mechanics: Force Systems & Equilibrium',
            embedUrl: 'https://www.youtube-nocookie.com/embed/A-3W1EbQ13k',
            fallbackUrl: 'https://www.youtube.com/watch?v=A-3W1EbQ13k',
            duration: '52:10',
            instructor: 'Prof. K. Ramesh (IIT Madras / NPTEL)',
          },
          {
            platform: 'YouTube',
            title: 'Statics: Lesson 1 - Intro, Newton\'s Laws, Scalars, and Vectors',
            embedUrl: 'https://www.youtube-nocookie.com/embed/5aHaf0KlT9s',
            fallbackUrl: 'https://www.youtube.com/watch?v=5aHaf0KlT9s',
            duration: '15:42',
            instructor: 'Prof. Jeff Hanson',
          },
        ],
        lectureNotes: `## Force Systems, Moments, and Couples

In rigid-body statics, a **force** is a sliding vector characterized by magnitude, direction, and line of action (**Principle of Transmissibility**). A system of coplanar forces can be concurrent, parallel, or general non-concurrent. The **resultant** $\\mathbf{R}$ of forces $\\mathbf{F}_i$ is $\\mathbf{R} = \\sum \\mathbf{F}_i$, with Cartesian magnitude $R = \\sqrt{(\\sum F_x)^2 + (\\sum F_y)^2}$.

### Moment of a Force and Varignon's Theorem

The **moment** of a force $\\mathbf{F}$ about a point $O$ is the cross product of position vector $\\mathbf{r}$ (from $O$ to any point on the line of action) and $\\mathbf{F}$:

$$\\mathbf{M}_O = \\mathbf{r} \\times \\mathbf{F}, \\qquad |M_O| = F d_{\\perp}$$

**Varignon's Theorem** states that the moment of the resultant force about any point equals the algebraic (vector) sum of the moments of the individual forces about that same point:

$$\\mathbf{r} \\times \\mathbf{R} = \\sum_{i=1}^n (\\mathbf{r}_i \\times \\mathbf{F}_i)$$

A **couple** consists of two equal, opposite, non-collinear forces separated by distance $d$. Its moment $M = F d$ is a **free vector** (independent of reference point). Any force system reduces to an equivalent force-couple system $(\\mathbf{R}, \\mathbf{M}_O)$ at a chosen base point $O$.

### Free-Body Diagrams and Conditions of Equilibrium

A **Free-Body Diagram (FBD)** isolates a body from its surroundings and replaces all supports with reaction forces/moments:
- **Roller / Rocker / Smooth Surface:** $1$ unknown normal reaction perpendicular to surface.
- **Pin / Hinge (2D):** $2$ unknown force components ($R_x, R_y$).
- **Fixed / Cantilever Support (2D):** $3$ unknowns ($R_x, R_y, M_O$).

For static equilibrium of a 2D rigid body, three independent scalar equations must hold:

$$\\sum F_x = 0, \\qquad \\sum F_y = 0, \\qquad \\sum M_O = 0$$

For three concurrent coplanar forces in equilibrium, **Lami's Theorem** states:

$$\\frac{F_1}{\\sin\\alpha} = \\frac{F_2}{\\sin\\beta} = \\frac{F_3}{\\sin\\gamma}$$

### Analysis of Plane Trusses

A simple truss is composed of two-force members joined by frictionless pins. For a statically determinate planar truss with $m$ members, $j$ joints, and $3$ support reactions, $m + 3 = 2j$. Two standard solution methods are:
1. **Method of Joints:** Apply $\\sum F_x = 0, \\sum F_y = 0$ at each pin sequentially (ideal when finding all member forces).
2. **Method of Sections:** Cut through at most $3$ members and take moments strategically to isolate individual member forces directly.

### Worked Example

**Problem:** A uniform $10\\text{ m}$ beam of weight $400\\text{ N}$ is hinged at $A$ ($x=0$) and supported by a roller at $B$ ($x=8\\text{ m}$). A point load of $600\\text{ N}$ acts downward at $x = 10\\text{ m}$ (overhang). Find the support reactions at $A$ and $B$.

**Solution:** Self-weight $400\\text{ N}$ acts at the midpoint $x = 5\\text{ m}$. Taking moments about hinge $A$ (CCW positive):

$$\\sum M_A = R_B(8) - 400(5) - 600(10) = 0 \\implies 8 R_B = 8000 \\implies R_B = 1000\\text{ N}\\;(\\uparrow)$$

From $\\sum F_y = 0$: $A_y + R_B - 400 - 600 = 0 \\implies A_y = 0\\text{ N}$, and $\\sum F_x = 0 \\implies A_x = 0\\text{ N}$.`,
        quickFormulas: `### Key Formulas: Force Systems & Equilibrium
- **Resultant:** $R_x = \\sum F_x$, $\\quad R_y = \\sum F_y$, $\\quad R = \\sqrt{R_x^2 + R_y^2}$, $\\quad \\theta = \\tan^{-1}(R_y/R_x)$
- **Moment:** $\\mathbf{M}_O = \\mathbf{r} \\times \\mathbf{F}$, $\\quad M_z = x F_y - y F_x$
- **Lami's Theorem:** $\\frac{P}{\\sin\\alpha} = \\frac{Q}{\\sin\\beta} = \\frac{S}{\\sin\\gamma}$
- **2D Equilibrium:** $\\sum F_x = 0,\\; \\sum F_y = 0,\\; \\sum M_z = 0$
- **3D Equilibrium:** $\\sum \\mathbf{F} = \\mathbf{0},\\; \\sum \\mathbf{M}_O = \\mathbf{0}$ ($6$ scalar equations)
- **Truss Determinacy:** $m + r = 2j$ (2D), $m + r = 3j$ (3D)`,
        questions: [
          {
            id: 1,
            text: 'Two forces of $30\\text{ N}$ and $40\\text{ N}$ act concurrently at a point with an angle of $90^\\circ$ between them. Find the magnitude and angle of their resultant with respect to the $30\\text{ N}$ force.',
            difficulty: 'Easy',
            hint: 'Use $R = \\sqrt{F_1^2 + F_2^2}$ and $\\tan\\theta = F_2/F_1$.',
            solution: '$R = \\sqrt{30^2 + 40^2} = 50\\text{ N}$, at $\\theta = \\tan^{-1}(40/30) \\approx 53.13^\\circ$.',
            examTag: 'sessional-1',
          },
          {
            id: 2,
            text: 'Find the moment of force $\\mathbf{F} = (4\\hat{i} + 3\\hat{j})\\text{ N}$ passing through point $P(2, 5)$ about the origin $O(0,0)$.',
            difficulty: 'Easy',
            hint: 'Use $\\mathbf{M}_O = \\mathbf{r} \\times \\mathbf{F} = (x F_y - y F_x)\\hat{k}$.',
            solution: '$M_O = (2(3) - 5(4))\\hat{k} = (6 - 20)\\hat{k} = -14\\hat{k}\\text{ N}\\cdot\\text{m}$ ($14\\text{ N}\\cdot\\text{m}$ clockwise).',
            examTag: 'sessional-1',
          },
          {
            id: 3,
            text: 'A $100\\text{ N}$ traffic light is suspended symmetrically by two cables each making $30^\\circ$ above the horizontal. Find the tension in each cable.',
            difficulty: 'Easy',
            hint: 'Apply $\\sum F_y = 2T\\sin 30^\\circ - 100 = 0$.',
            solution: '$2T(0.5) = 100 \\implies T = 100\\text{ N}$.',
            examTag: 'sessional-1',
          },
          {
            id: 4,
            text: 'A cantilever beam of length $4\\text{ m}$ carries a uniformly distributed load (UDL) of $5\\text{ kN/m}$ over its entire length. Find the support reaction and bending moment at the fixed wall.',
            difficulty: 'Easy',
            hint: 'Replace UDL with an equivalent point load $wL$ acting at the centroid $L/2$.',
            solution: 'Total load $W = 5 \\times 4 = 20\\text{ kN}$ acting at $2\\text{ m}$ from the wall. Vertical reaction $R_y = 20\\text{ kN}\\;(\\uparrow)$ and wall moment $M = 20 \\times 2 = 40\\text{ kN}\\cdot\\text{m}$ (CCW if beam extends rightward).',
            examTag: 'sessional-1',
          },
          {
            id: 5,
            text: 'State Lami\'s theorem and use it to find the tension in two strings inclined at $30^\\circ$ and $60^\\circ$ to the vertical supporting a $200\\text{ N}$ weight.',
            difficulty: 'Easy',
            hint: 'Angles opposite to $T_1$, $T_2$, and $W$ are $120^\\circ$, $150^\\circ$, and $90^\\circ$.',
            solution: 'Lami\'s theorem: $\\frac{T_1}{\\sin 120^\\circ} = \\frac{T_2}{\\sin 150^\\circ} = \\frac{200}{\\sin 90^\\circ}$. Thus $T_1 = 200\\sin 120^\\circ = 100\\sqrt{3} \\approx 173.2\\text{ N}$ and $T_2 = 200\\sin 150^\\circ = 100\\text{ N}$.',
            examTag: 'sessional-1',
          },
          {
            id: 6,
            text: 'At an unloaded pin joint where three truss members meet and two are collinear, what is the force in the third non-collinear member?',
            difficulty: 'Easy',
            hint: 'Resolve forces perpendicular to the two collinear members.',
            solution: 'Taking $\\sum F_{\\perp} = 0$ perpendicular to the collinear pair gives $F_3\\sin\\theta = 0$. Since $\\theta \\neq 0, \\pi$, $F_3 = 0$.',
            examTag: 'sessional-1',
          },
          {
            id: 7,
            text: 'A simply supported beam $AB$ of span $6\\text{ m}$ carries a triangular load increasing linearly from $0$ at $A$ to $12\\text{ kN/m}$ at $B$. Determine the reactions $R_A$ and $R_B$.',
            difficulty: 'Medium',
            hint: 'Total load $= \\frac{1}{2}w L$ acting at distance $\\frac{2}{3}L$ from $A$.',
            solution: 'Total load $W = \\frac{1}{2}(12)(6) = 36\\text{ kN}$ acting at $x = \\frac{2}{3}(6) = 4\\text{ m}$ from $A$. Taking $\\sum M_A = 0$: $6 R_B = 36 \\times 4 \\implies R_B = 24\\text{ kN}$. Then $R_A = 36 - 24 = 12\\text{ kN}$.',
            examTag: 'sessional-1',
          },
          {
            id: 8,
            text: 'Two smooth cylinders of radius $r$ and weight $W$ each are stacked inside a vertical channel of width $3r$ (touching opposite walls and the floor). Find the contact force between the two cylinders and the wall reactions.',
            difficulty: 'Medium',
            hint: 'Line joining centers makes angle $\\theta$ where $\\cos\\theta = \\frac{3r - 2r}{2r} = \\frac{1}{2} \\implies \\theta = 60^\\circ$.',
            solution: 'Horizontal distance between centers is $3r - 2r = r$, center-to-center distance is $2r$, so angle with horizontal is $\\cos\\theta = \\frac{r}{2r} = 0.5 \\implies \\theta = 60^\\circ$.\nUpper cylinder equilibrium: $N_c \\sin 60^\\circ = W \\implies N_c = \\frac{2W}{\\sqrt{3}}$. Right wall reaction $R_{\\text{wall}} = N_c \\cos 60^\\circ = \\frac{W}{\\sqrt{3}}$. By global equilibrium, left wall reaction $= \\frac{W}{\\sqrt{3}}$ and floor reaction $= 2W$.',
            examTag: 'sessional-1',
          },
          {
            id: 9,
            text: 'Three forces $20\\text{ N}, 30\\text{ N}, 40\\text{ N}$ act along the sides $AB, BC, CA$ of an equilateral triangle $ABC$ of side $2\\text{ m}$ taken in order. Reduce the system to an equivalent force-couple system at $A$.',
            difficulty: 'Medium',
            hint: 'Choose $AB$ along $+x$; compute $\\sum F_x, \\sum F_y$, and take moments about $A$ (altitude $h = \\sqrt{3}\\text{ m}$).',
            solution: 'Place $A(0,0), B(2,0), C(1,\\sqrt{3})$.\n$F_x = 20 - 30\\cos 60^\\circ - 40\\cos 60^\\circ = 20 - 15 - 20 = -15\\text{ N}$.\n$F_y = 0 + 30\\sin 60^\\circ - 40\\sin 60^\\circ = -5\\sqrt{3} \\approx -8.66\\text{ N}$.\nResultant $R = \\sqrt{(-15)^2 + (-5\\sqrt{3})^2} = \\sqrt{300} = 10\\sqrt{3} \\approx 17.32\\text{ N}$.\nForces $20\\text{ N}$ and $40\\text{ N}$ pass through $A$, so $M_A = 30 \\times h = 30\\sqrt{3} \\approx 51.96\\text{ N}\\cdot\\text{m}$ (CCW).',
            examTag: 'sessional-1',
          },
          {
            id: 10,
            text: 'A 3D force $\\mathbf{F} = (10\\hat{i} - 20\\hat{j} + 30\\hat{k})\\text{ N}$ acts at $P(1, 2, -1)\\text{ m}$. Find the moment of $\\mathbf{F}$ about point $A(0, 1, 2)\\text{ m}$ and the component of this moment along the $x$-axis.',
            difficulty: 'Medium',
            hint: 'Compute $\\mathbf{r}_{AP} = \\mathbf{r}_P - \\mathbf{r}_A$ and take $\\mathbf{r}_{AP} \\times \\mathbf{F}$.',
            solution: '$\\mathbf{r}_{AP} = (1-0)\\hat{i} + (2-1)\\hat{j} + (-1-2)\\hat{k} = \\hat{i} + \\hat{j} - 3\\hat{k}$.\n$$\\mathbf{M}_A = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 1 & 1 & -3 \\\\ 10 & -20 & 30 \\end{vmatrix} = (30 - 60)\\hat{i} - (30 + 30)\\hat{j} + (-20 - 10)\\hat{k} = -30\\hat{i} - 60\\hat{j} - 30\\hat{k}\\text{ N}\\cdot\\text{m}.$$ Component along $x$-axis is $-30\\text{ N}\\cdot\\text{m}$.',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'An equilateral triangular truss $ABC$ of side $4\\text{ m}$ is hinged at $A$ and supported by a roller at $B$ (horizontal base $AB$). A horizontal force of $10\\text{ kN}$ acts rightward at apex $C$. Find the forces in all three members and state whether each is in tension or compression.',
            difficulty: 'Exam-Level',
            hint: 'Find reactions at $A$ and $B$ first ($\\sum M_A = 0$), then solve joint $C$ or joints $A, B$.',
            solution: 'Height $h = 4\\sin 60^\\circ = 2\\sqrt{3}\\text{ m}$.\nGlobal equilibrium: $\\sum F_x = 0 \\implies A_x = -10\\text{ kN}$ (leftward). $\\sum M_A = 0 \\implies 4 R_B - 10(2\\sqrt{3}) = 0 \\implies R_B = 5\\sqrt{3}\\text{ kN}\\;(\\uparrow)$, and $A_y = -5\\sqrt{3}\\text{ kN}\\;(\\downarrow)$.\nJoint $B$: $\\sum F_y = 0 \\implies F_{BC}\\sin 60^\\circ + 5\\sqrt{3} = 0 \\implies F_{BC} = -10\\text{ kN}$ ($10\\text{ kN}$ Compression). $\\sum F_x = 0 \\implies -F_{AB} - F_{BC}\\cos 60^\\circ = 0 \\implies F_{AB} = +5\\text{ kN}$ ($5\\text{ kN}$ Tension).\nJoint $A$: $\\sum F_y = 0 \\implies F_{AC}\\sin 60^\\circ - 5\\sqrt{3} = 0 \\implies F_{AC} = +10\\text{ kN}$ ($10\\text{ kN}$ Tension).',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'A uniform rod of length $L$ and weight $W$ rests inside a smooth hemispherical bowl of radius $R$ ($2R > L$) such that part of the rod projects out. Find the angle $\\theta$ made by the rod with the horizontal in equilibrium.',
            difficulty: 'Exam-Level',
            hint: 'Take normal reaction $N_A$ radially toward center and $N_B$ perpendicular to the rod at the rim.',
            solution: 'Let $A$ be the lower end inside the smooth bowl and $B$ the point touching the horizontal rim. By the inscribed angle theorem, chord $AB$ has length $2R\\cos\\theta$, with radial normal reaction $N_A$ angled $2\\theta$ above the horizontal ($\\theta$ to the rod), normal reaction $N_B$ perpendicular to the rod, and vertical weight $W$ at distance $L/2$ from $A$.\nProjecting forces parallel to the rod gives $N_A\\cos\\theta - W\\sin\\theta = 0 \\implies N_A = W\\tan\\theta$.\nTaking moments about $A$ gives $N_B(2R\\cos\\theta) = W\\left(\\frac{L}{2}\\cos\\theta\\right) \\implies N_B = \\frac{WL}{4R}$.\nVertical equilibrium requires $N_A\\sin 2\\theta + N_B\\cos\\theta = W$. Substituting $N_A$ and $N_B$ yields:\n$$2\\sin^2\\theta + \\frac{L}{4R}\\cos\\theta = 1 \\implies \\cos 2\\theta = \\frac{L}{4R}\\cos\\theta \\implies 2\\cos^2\\theta - \\frac{L}{4R}\\cos\\theta - 1 = 0.$$',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'A uniform ladder of weight $W$ and length $L$ rests against a smooth vertical wall and a rough horizontal floor at angle $\\theta$ with the floor. Find the horizontal force required at the base to prevent slipping if the floor is smooth.',
            difficulty: 'Medium',
            hint: 'Take moments about the base $A$ to find wall reaction $N_B$, then use $\\sum F_x = 0$.',
            solution: 'With smooth floor and smooth wall, let horizontal holding force at $A$ be $P$. $\\sum M_A = 0 \\implies N_B (L\\sin\\theta) - W\\left(\\frac{L}{2}\\cos\\theta\\right) = 0 \\implies N_B = \\frac{W}{2}\\cot\\theta$. From $\\sum F_x = 0$, $P = N_B = \\frac{W}{2}\\cot\\theta$.',
            examTag: 'sessional-1',
          },
          {
            id: 14,
            text: 'A crane boom of mass $500\\text{ kg}$ and length $8\\text{ m}$ is hinged at $A$ and inclined at $30^\\circ$ above the horizontal. A horizontal cable attached at $6\\text{ m}$ from $A$ holds the boom, while a $1500\\text{ kg}$ load hangs from the tip. Find the cable tension and pin reaction at $A$ ($g = 9.8\\text{ m/s}^2$).',
            difficulty: 'Exam-Level',
            hint: 'Take moments about hinge $A$ to solve for horizontal cable tension $T$.',
            solution: 'Boom weight $W_b = 4900\\text{ N}$ at $4\\text{ m}$; tip load $W_L = 14700\\text{ N}$ at $8\\text{ m}$. Cable vertical arm $= 6\\sin 30^\\circ = 3\\text{ m}$.\n$\\sum M_A = 0 \\implies T(3) = 4900(4\\cos 30^\\circ) + 14700(8\\cos 30^\\circ) = (19600 + 117600)\\frac{\\sqrt{3}}{2} \\approx 118818.7\\text{ N}\\cdot\\text{m} \\implies T \\approx 39606.2\\text{ N} = 39.61\\text{ kN}$.\nPin reactions: $A_x = T = 39.61\\text{ kN}$, $A_y = 4900 + 14700 = 19.60\\text{ kN}$, total $R_A = \\sqrt{39.61^2 + 19.60^2} \\approx 44.19\\text{ kN}$.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'Find the force in member $BD$ of a Warren truss made of three equilateral triangles of side $2\\text{ m}$ ($A$ at $(0,0)$, $C$ at $(2,0)$, $E$ at $(4,0)$, top joints $B(1,\\sqrt{3})$ and $D(3,\\sqrt{3})$), pinned at $A$, roller at $E$, carrying a $20\\text{ kN}$ downward load at $C$.',
            difficulty: 'Exam-Level',
            hint: 'Cut a vertical section passing through $BD$, $BC$, and $AC$ (or $BD, CD, CE$) and take moments about $C$.',
            solution: 'By symmetry, $R_A = R_E = 10\\text{ kN}$. Cut through members $BD, BC, AC$ (left of $C$) and take moments about $C$ for the left free body (which includes upward reaction $R_A$ at $2\\text{ m}$ left of $C$). Since $F_{BC}$ and $F_{AC}$ pass through $C$, taking clockwise moments positive about $C$ gives $F_{BD}(\\sqrt{3}) + 10(2) = 0 \\implies F_{BD} = -\\frac{20}{\\sqrt{3}} \\approx -11.55\\text{ kN}$ ($11.55\\text{ kN}$ Compression).',
            examTag: 'end-sem',
          },
        ],
      },
      {
        id: 'aml151-friction-and-its-applications',
        title: 'Friction and its Applications',
        order: 2,
        estimatedTime: 75,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Statics: Lesson 62 - Friction is Fun, Box on an Incline',
            embedUrl: 'https://www.youtube-nocookie.com/embed/RBlxyyUw8Xc',
            fallbackUrl: 'https://www.youtube.com/watch?v=RBlxyyUw8Xc',
            duration: '14:28',
            instructor: 'Prof. Jeff Hanson',
          },
          {
            platform: 'YouTube',
            title: 'Static & Kinetic Friction, Tension, Normal Force, Inclined Plane',
            embedUrl: 'https://www.youtube-nocookie.com/embed/RIBeeW1DSZg',
            fallbackUrl: 'https://www.youtube.com/watch?v=RIBeeW1DSZg',
            duration: '26:12',
            instructor: 'The Organic Chemistry Tutor',
          },
        ],
        lectureNotes: `## Coulomb Laws of Dry Friction

Dry (Coulomb) friction opposes impending or relative tangential motion between contacting rough surfaces. If $N$ is the normal reaction:
- **Static Friction ($f_s$):** Adjusts to match applied tangential force up to a maximum **limiting friction** $f_{\\max} = \\mu_s N$, so $0 \\le f_s \\le \\mu_s N$.
- **Kinetic Friction ($f_k$):** Once sliding occurs, $f_k = \\mu_k N$ with $\\mu_k < \\mu_s$.

### Angle of Friction and Cone of Friction

The resultant contact force $\\mathbf{R}$ combines $N$ and $f$. At impending motion, $\\mathbf{R}$ makes the **angle of friction** $\\phi_s$ with the normal:

$$\\tan\\phi_s = \\frac{f_{\\max}}{N} = \\mu_s$$

Rotating $\\mathbf{R}$ around the normal defines the **cone of friction**; equilibrium is possible whenever the line of action of the resultant active force stays within this cone. On an inclined plane of tilt $\\alpha$, a block begins sliding downward solely under gravity when $\\alpha$ reaches the **angle of repose** $\\alpha_r = \\phi_s$.

### Engineering Applications of Friction

1. **Slipping vs. Tipping:** For a block of width $b$ and height $h$ pushed horizontally at height $y$, check both limiting friction ($P_{\\text{slip}} = \\mu_s W$) and overturning moment about the leading edge ($P_{\\text{tip}} = \\frac{Wb}{2y}$). Whichever requires the smaller $P$ occurs first.
2. **Ladder Friction:** Both floor and wall friction forces oppose the impending downward/outward slide of the ladder.
3. **Wedges:** Used to lift heavy loads $W$ with smaller horizontal effort $P$. Analyze separate FBDs for wedge and block, orienting friction along each contact plane opposite to relative impending motion.
4. **Square-Threaded Screws (Screw Jack):** With mean radius $r$, pitch $p$, lead angle $\\alpha = \\tan^{-1}(p / 2\\pi r)$, and friction angle $\\phi = \\tan^{-1}\\mu$, raising or lowering load $W$ requires torque:

$$T_{\\text{raise}} = W r \\tan(\\alpha + \\phi), \\qquad T_{\\text{lower}} = W r \\tan(\\phi - \\alpha)$$

The screw is **self-locking** if $\\phi \\ge \\alpha$ (load stays raised without holding torque).
5. **Flat Belt Friction (Capstan Equation):** For a belt wrapped around a rough drum through contact angle $\\beta$ (in radians), impending slip relates tight-side tension $T_2$ and slack-side tension $T_1$:

$$\\frac{T_2}{T_1} = e^{\\mu \\beta}$$

### Worked Example

**Problem:** A flat belt wraps $1.5$ turns around a fixed cylindrical drum ($\\mu = 0.25$). What slack-side tension $T_1$ is needed to hold a $5000\\text{ N}$ load on the tight side?

**Solution:** Angle of wrap $\\beta = 1.5 \\times 2\\pi = 3\\pi\\text{ rad}$. Applying $T_2 / T_1 = e^{\\mu\\beta}$:

$$T_1 = \\frac{5000}{e^{0.25 \\times 3\\pi}} = \\frac{5000}{e^{2.3562}} \\approx \\frac{5000}{10.551} \\approx 473.9\\text{ N}$$`,
        quickFormulas: `### Key Formulas: Friction & Applications
- **Limiting Friction:** $f_{\\max} = \\mu_s N$, $\\quad \\tan\\phi_s = \\mu_s$
- **Minimum Pull Force on Level Surface:** $P_{\\min} = W\\sin\\phi_s$ applied at angle $\\theta = \\phi_s$ above horizontal
- **Screw Jack:** $\\tan\\alpha = \\frac{p}{2\\pi r}$, $\\quad T_{\\text{raise}} = Wr\\tan(\\alpha+\\phi)$, $\\quad \\eta = \\frac{\\tan\\alpha}{\\tan(\\alpha+\\phi)}$
- **Belt Friction:** $\\frac{T_2}{T_1} = e^{\\mu\\beta}$ (flat belt), $\\quad \\frac{T_2}{T_1} = e^{\\mu\\beta / \\sin(\\alpha/2)}$ (V-belt of groove angle $\\alpha$)`,
        questions: [
          {
            id: 1,
            text: 'A $200\\text{ N}$ crate rests on a rough horizontal floor ($\\mu_s = 0.4, \\mu_k = 0.3$). If a horizontal force of $70\\text{ N}$ is applied, find the friction force acting on the crate.',
            difficulty: 'Easy',
            hint: 'First compare the applied force against $f_{\\max} = \\mu_s N$.',
            solution: '$f_{\\max} = 0.4 \\times 200 = 80\\text{ N}$. Since applied force $70\\text{ N} < 80\\text{ N}$, the crate does not move, so static friction equals $70\\text{ N}$.',
            examTag: 'sessional-1',
          },
          {
            id: 2,
            text: 'Find the angle of repose for a block on an incline if the coefficient of static friction is $\\mu_s = 1/\\sqrt{3}$.',
            difficulty: 'Easy',
            hint: 'At angle of repose, $\\tan\\alpha_r = \\mu_s$.',
            solution: '$\\alpha_r = \\tan^{-1}(1/\\sqrt{3}) = 30^\\circ$.',
            examTag: 'sessional-1',
          },
          {
            id: 3,
            text: 'A rope makes $2$ full turns around a rough bollard ($\\mu = 0.3$). Find the ratio of tight-side to slack-side tension at impending slip.',
            difficulty: 'Easy',
            hint: 'Use $T_2/T_1 = e^{\\mu\\beta}$ with $\\beta = 4\\pi\\text{ rad}$.',
            solution: '$\\beta = 2 \\times 2\\pi = 4\\pi\\text{ rad}$. $T_2/T_1 = e^{0.3 \\times 4\\pi} = e^{1.2\\pi} \\approx 43.38$.',
            examTag: 'sessional-1',
          },
          {
            id: 4,
            text: 'A $100\\text{ N}$ block rests on a $30^\\circ$ incline ($\\mu_s = 0.2$). Find the minimum force parallel to the incline required to prevent it from sliding down.',
            difficulty: 'Easy',
            hint: 'Friction acts UP the incline to help the holding force $P$.',
            solution: '$N = 100\\cos 30^\\circ = 86.6\\text{ N}$. $f_{\\max} = 0.2(86.6) = 17.32\\text{ N}$. $P = 100\\sin 30^\\circ - f_{\\max} = 50 - 17.32 = 32.68\\text{ N}$ up the incline.',
            examTag: 'sessional-1',
          },
          {
            id: 5,
            text: 'What is the maximum height $h$ at which a horizontal force $P$ can push a uniform cube of side $a$ ($\\mu_s = 0.4$) without tipping it before it slips?',
            difficulty: 'Easy',
            hint: 'Compare $P_{\\text{slip}} = \\mu_s W$ with $P_{\\text{tip}} = W(a/2)/h$.',
            solution: 'For slipping before tipping, $\\mu_s W < \\frac{Wa}{2h} \\implies h < \\frac{a}{2\\mu_s} = \\frac{a}{0.8} = 1.25a$. Since $h \\le a$ on a cube, it always slips before tipping!',
            examTag: 'sessional-1',
          },
          {
            id: 6,
            text: 'Find the minimum force $P$ (applied at an optimal angle $\\theta$) needed to start pulling a $500\\text{ N}$ block across a horizontal surface with $\\mu_s = 0.75$.',
            difficulty: 'Easy',
            hint: 'Optimal angle equals friction angle $\\phi_s = \\tan^{-1}\\mu_s$, giving $P_{\\min} = W\\sin\\phi_s$.',
            solution: '$\\tan\\phi_s = 3/4 \\implies \\sin\\phi_s = 3/5 = 0.6$. Thus $P_{\\min} = 500 \\times 0.6 = 300\\text{ N}$ at $\\theta = 36.87^\\circ$.',
            examTag: 'sessional-1',
          },
          {
            id: 7,
            text: 'A square-threaded screw jack has mean diameter $60\\text{ mm}$, pitch $10\\text{ mm}$, and $\\mu = 0.15$. Find the torque needed to raise a $20\\text{ kN}$ load and its mechanical efficiency.',
            difficulty: 'Medium',
            hint: 'Compute $\\alpha = \\tan^{-1}(p/(2\\pi r))$ and $\\phi = \\tan^{-1}\\mu$, then $T = Wr\\tan(\\alpha+\\phi)$.',
            solution: '$r = 30\\text{ mm} = 0.03\\text{ m}$. $\\tan\\alpha = \\frac{10}{2\\pi(30)} = 0.05305 \\implies \\alpha = 3.04^\\circ$. $\\phi = \\tan^{-1}(0.15) = 8.53^\\circ$.\n$T = 20000 \\times 0.03 \\times \\tan(11.57^\\circ) = 600 \\times 0.2047 = 122.8\\text{ N}\\cdot\\text{m}$.\nEfficiency $\\eta = \\frac{\\tan\\alpha}{\\tan(\\alpha+\\phi)} = \\frac{0.05305}{0.2047} \\approx 25.9\\%$.',
            examTag: 'sessional-1',
          },
          {
            id: 8,
            text: 'A uniform ladder of weight $300\\text{ N}$ and length $5\\text{ m}$ leans against a vertical wall with its foot $3\\text{ m}$ from the wall on a horizontal floor. If $\\mu = 0.25$ at both wall and floor, determine if the ladder is in equilibrium or will slip.',
            difficulty: 'Medium',
            hint: 'Find $N_A, N_B, f_A, f_B$ assuming limiting friction or solve equilibrium to compare required vs available friction.',
            solution: 'Height on wall $= \\sqrt{5^2 - 3^2} = 4\\text{ m}$. At limiting friction: $f_A = 0.25 N_A$ inward, $f_B = 0.25 N_B$ upward.\n$\\sum F_x = 0 \\implies f_A = N_B \\implies N_B = 0.25 N_A$.\n$\\sum F_y = 0 \\implies N_A + 0.25 N_B = 300 \\implies 1.0625 N_A = 300 \\implies N_A = 282.35\\text{ N},\\; N_B = 70.59\\text{ N},\\; f_B = 17.65\\text{ N}$.\nCompare moments about $A$: restoring moment from wall $= 70.59(4) + 17.65(3) = 335.3\\text{ N}\\cdot\\text{m}$; overturning moment from weight $= 300(1.5) = 450\\text{ N}\\cdot\\text{m}$. Since $450 > 335.3$, the ladder **will slip**.',
            examTag: 'sessional-1',
          },
          {
            id: 9,
            text: 'Block $A$ ($100\\text{ N}$) rests on top of block $B$ ($200\\text{ N}$) on a horizontal floor. Block $A$ is tied to a left wall by a horizontal cable. Find the rightward force $P$ on $B$ to start moving $B$ if $\\mu_{AB} = 0.25$ and $\\mu_{B,\\text{floor}} = 0.30$.',
            difficulty: 'Medium',
            hint: 'Draw separate FBDs of $A$ and $B$; both interfaces exert leftward friction on $B$.',
            solution: 'Normal between $A$ and $B$: $N_1 = 100\\text{ N} \\implies f_1 = 0.25(100) = 25\\text{ N}$. Normal between $B$ and floor: $N_2 = 100 + 200 = 300\\text{ N} \\implies f_2 = 0.30(300) = 90\\text{ N}$. For $B$ to slip right, $P = f_1 + f_2 = 25 + 90 = 115\\text{ N}$.',
            examTag: 'sessional-1',
          },
          {
            id: 10,
            text: 'A rectangular block of width $0.8\\text{ m}$, height $1.6\\text{ m}$, and weight $500\\text{ N}$ rests on an incline whose angle $\\theta$ is slowly increased. If $\\mu_s = 0.6$, does the block slip or tip first as $\\theta$ increases?',
            difficulty: 'Medium',
            hint: 'Slipping occurs at $\\tan\\theta = \\mu_s$; tipping occurs when weight line passes through the lower corner: $\\tan\\theta = \\frac{b}{h}$.',
            solution: 'Slipping angle: $\\theta_{\\text{slip}} = \\tan^{-1}(0.6) = 30.96^\\circ$. Tipping angle: $\\tan\\theta_{\\text{tip}} = \\frac{0.8}{1.6} = 0.5 \\implies \\theta_{\\text{tip}} = 26.57^\\circ$. Since $\\theta_{\\text{tip}} < \\theta_{\\text{slip}}$, the block **tips first** at $26.57^\\circ$.',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'A $10^\\circ$ wedge of negligible weight is driven horizontally by force $P$ under a vertical block of weight $2000\\text{ N}$ constrained by a vertical wall. If $\\mu = 0.2$ at all contact surfaces, find the minimum force $P$ to raise the block.',
            difficulty: 'Exam-Level',
            hint: 'Use friction angle $\\phi = \\tan^{-1}(0.2) = 11.31^\\circ$ and resultant contact forces tilted by $\\phi$ opposing motion.',
            solution: 'Let the $10^\\circ$ wedge (thin end facing right, rising leftward) be driven rightward by force $P$ under the $2000\\text{ N}$ block resting against a vertical wall on the right. Friction angle is $\\phi = \\tan^{-1}(0.2) = 11.31^\\circ$.\n- **Block FBD (impending upward motion):** The wall reaction $R_1$ acts leftward and tilts $\\phi = 11.31^\\circ$ below the horizontal. The wedge reaction $R_2$ acts normal to the $10^\\circ$ slope plus friction opposing downward-right relative slip of the block, tilting $\\alpha + \\phi = 21.31^\\circ$ to the right of $+y$:\n$$\\sum F_x = R_2\\sin 21.31^\\circ - R_1\\cos 11.31^\\circ = 0 \\implies R_1 = 0.3707\\,R_2$$\n$$\\sum F_y = R_2\\cos 21.31^\\circ - R_1\\sin 11.31^\\circ - 2000 = 0 \\implies R_2(0.9316 - 0.3707\\times 0.1961) = 2000 \\implies R_2 = 2328.6\\text{ N}$$\n- **Wedge FBD (impending rightward motion):** The floor reaction $R_3$ tilts $\\phi = 11.31^\\circ$ left of $+y$, while $-R_2$ pushes down-left at $21.31^\\circ$:\n$$\\sum F_y = R_3\\cos 11.31^\\circ - R_2\\cos 21.31^\\circ = 0 \\implies R_3 = 2328.6\\frac{0.9316}{0.9806} = 2212.3\\text{ N}$$\n$$\\sum F_x = P - R_2\\sin 21.31^\\circ - R_3\\sin 11.31^\\circ = 0 \\implies P = 2328.6(0.3634) + 2212.3(0.1961) \\approx 1280\\text{ N}.$$',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'A V-belt drive has groove angle $\\alpha = 40^\\circ$, coefficient of friction $\\mu = 0.25$, and angle of lap $\\beta = 160^\\circ$ on a pulley of radius $0.15\\text{ m}$ rotating at $600\\text{ rpm}$. If maximum permissible tension is $1500\\text{ N}$ (ignoring centrifugal tension), find the maximum power transmitted.',
            difficulty: 'Exam-Level',
            hint: 'Use $\\frac{T_2}{T_1} = e^{\\mu\\beta/\\sin(\\alpha/2)}$ and $P = (T_2 - T_1) v$.',
            solution: '$\\beta = 160^\\circ = \\frac{8\\pi}{9} = 2.7925\\text{ rad}$. $\\sin(\\alpha/2) = \\sin 20^\\circ = 0.3420$.\n$\\frac{T_2}{T_1} = \\exp\\left(\\frac{0.25 \\times 2.7925}{0.3420}\\right) = e^{2.0413} = 7.701$. With $T_2 = 1500\\text{ N}$, $T_1 = 194.78\\text{ N}$.\nBelt speed $v = \\frac{2\\pi N r}{60} = \\frac{2\\pi(600)(0.15)}{60} = 3\\pi = 9.425\\text{ m/s}$.\nPower $= (1500 - 194.78) \\times 9.425 \\approx 12301\\text{ W} = 12.30\\text{ kW}$.',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'A flexible cable passes over a rough fixed peg ($\\mu = 0.2$) with wrap angle $90^\\circ$ connecting a $400\\text{ N}$ block on a $30^\\circ$ rough incline ($\\mu_s = 0.3$) to a hanging weight $W$. Find the range of $W$ for which the system remains in equilibrium.',
            difficulty: 'Exam-Level',
            hint: 'Find tension $T$ on the block side for impending upward motion ($T_{\\max}$) and impending downward motion ($T_{\\min}$), then multiply/divide by $e^{\\mu\\pi/2}$ respectively.',
            solution: 'On the $30^\\circ$ incline: $N = 400\\cos 30^\\circ = 346.41\\text{ N}$, $f_{\\max} = 0.3(346.41) = 103.92\\text{ N}$, $W\\sin 30^\\circ = 200\\text{ N}$.\n- For impending upward motion of block: $T_u = 200 + 103.92 = 303.92\\text{ N}$, and $W_{\\max} = T_u e^{0.2(\\pi/2)} = 303.92 \\times 1.369 = 416.1\\text{ N}$.\n- For impending downward motion of block: $T_d = 200 - 103.92 = 96.08\\text{ N}$, and $W_{\\min} = T_d e^{-0.2(\\pi/2)} = 96.08 / 1.369 = 70.2\\text{ N}$.\nRange: $70.2\\text{ N} \\le W \\le 416.1\\text{ N}$.',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'A differential band brake has a drum radius $R = 250\\text{ mm}$, $\\mu = 0.3$, wrap angle $240^\\circ$, and tight/slack ends attached at $40\\text{ mm}$ and $120\\text{ mm}$ from the lever pivot respectively, with effort applied at $600\\text{ mm}$. Find the effort $P$ to apply a braking torque of $450\\text{ N}\\cdot\\text{m}$ when the tight side is closer to the pivot.',
            difficulty: 'Exam-Level',
            hint: 'Torque $M_B = (T_2 - T_1)R$ and $\\frac{T_2}{T_1} = e^{\\mu\\beta}$; then take moments on the brake lever.',
            solution: '$\\beta = 240^\\circ = \\frac{4\\pi}{3} = 4.1888\\text{ rad}$, so $\\frac{T_2}{T_1} = e^{0.3 \\times 4.1888} = e^{1.2566} = 3.514$.\n$T_2 - T_1 = \\frac{450}{0.25} = 1800\\text{ N} \\implies T_1(3.514 - 1) = 1800 \\implies T_1 = 716.0\\text{ N},\\; T_2 = 2516.0\\text{ N}$.\nTaking moments about the lever pivot:\n- In a differential band brake where tight tension $T_2$ assists effort ($P\\cdot 600 = T_1\\cdot 120 - T_2\\cdot 40$), we obtain $716.0(120) - 2516.0(40) = -14720 < 0$, so the brake is **self-locking** ($P = 0$) in that rotation sense.\n- For the opposite drum rotation (slack end at $40\\text{ mm}$ and tight end assisting at $120\\text{ mm}$), $P(600) = T_2(120) - T_1(40) = 273280\\text{ N}\\cdot\\text{mm} \\implies P = 455.5\\text{ N}$.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'A square-threaded screw has pitch $p = 8\\text{ mm}$ and mean diameter $d = 50\\text{ mm}$. What minimum coefficient of friction $\\mu$ is required so the screw is self-locking?',
            difficulty: 'Medium',
            hint: 'Self-locking requires $\\phi \\ge \\alpha \\implies \\mu \\ge \\tan\\alpha = \\frac{p}{\\pi d}$.',
            solution: '$\\mu_{\\min} = \\tan\\alpha = \\frac{p}{\\pi d} = \\frac{8}{\\pi \\times 50} \\approx 0.0509$.',
            examTag: 'sessional-1',
          },
        ],
      },
      {
        id: 'aml151-centroid-and-moment-of-inertia',
        title: 'Centroid and Moment of Inertia',
        order: 3,
        estimatedTime: 80,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Statics: Lesson 68 - Parallel Axis Theorem, Area Moment of Inertia',
            embedUrl: 'https://www.youtube-nocookie.com/embed/tUVYU4WnxQw',
            fallbackUrl: 'https://www.youtube.com/watch?v=tUVYU4WnxQw',
            duration: '12:51',
            instructor: 'Prof. Jeff Hanson',
          },
          {
            platform: 'YouTube',
            title: 'Statics: Lesson 69 - Moment of Inertia, Composite Shape Method',
            embedUrl: 'https://www.youtube-nocookie.com/embed/undlEC9OQUY',
            fallbackUrl: 'https://www.youtube.com/watch?v=undlEC9OQUY',
            duration: '14:06',
            instructor: 'Prof. Jeff Hanson',
          },
        ],
        lectureNotes: `## Centroids of Curves, Areas, and Composite Shapes

The **centroid** $(\\bar{x}, \\bar{y})$ represents the geometric center of a shape and coincides with the **center of gravity** for homogeneous bodies. For a planar region of area $A$:

$$\\bar{x} = \\frac{\\int x\\,dA}{\\int dA}, \\qquad \\bar{y} = \\frac{\\int y\\,dA}{\\int dA}$$

For a **composite area** decomposed into $n$ standard shapes (treating holes/cutouts as negative areas $A_i < 0$):

$$\\bar{x} = \\frac{\\sum A_i x_i}{\\sum A_i}, \\qquad \\bar{y} = \\frac{\\sum A_i y_i}{\\sum A_i}$$

### Pappus-Guldinus Theorems

1. **Surface Area of Revolution:** Generated by revolving a plane curve of length $L$ about a non-intersecting coplanar axis at centroidal distance $\\bar{r}$: $A_s = 2\\pi \\bar{r} L$.
2. **Volume of Revolution:** Generated by revolving a plane area $A$ about a non-intersecting coplanar axis at centroidal distance $\\bar{r}$: $V = 2\\pi \\bar{r} A$.

### Area Moment of Inertia (Second Moment of Area)

The rectangular moments of inertia $I_x, I_y$, polar moment $J_O$, and product of inertia $I_{xy}$ are defined as:

$$I_x = \\int y^2\\,dA, \\qquad I_y = \\int x^2\\,dA, \\qquad J_O = \\int r^2\\,dA = I_x + I_y, \\qquad I_{xy} = \\int xy\\,dA$$

The **radius of gyration** about an axis is $k_x = \\sqrt{I_x / A}$.

### Parallel Axis and Perpendicular Axis Theorems

- **Parallel Axis Theorem:** For any axis parallel to a centroidal axis at perpendicular distance $d$:

$$I = I_c + A d^2, \\qquad I_{xy} = I_{\\bar{x}\\bar{y}} + A \\bar{x}\\bar{y}$$

- **Perpendicular Axis Theorem (Lamina):** For three mutually perpendicular axes meeting at $O$ with $x, y$ in the lamina plane: $I_z = I_x + I_y$.

### Principal Moments of Inertia

Rotating axes by $\\theta$ changes moments of inertia; the **principal axes** occur where product of inertia vanishes ($I_{x'y'} = 0$):

$$\\tan(2\\theta_p) = \\frac{-2I_{xy}}{I_x - I_y}, \\qquad I_{\\max,\\min} = \\frac{I_x + I_y}{2} \\pm \\sqrt{\\left(\\frac{I_x - I_y}{2}\\right)^2 + I_{xy}^2}$$

### Worked Example

**Problem:** Find the centroidal moment of inertia $I_{\\bar{x}}$ of an inverted T-section with bottom flange $100\\text{ mm} \\times 20\\text{ mm}$ ($y \\in [0, 20]$) and vertical web $20\\text{ mm} \\times 100\\text{ mm}$ ($y \\in [20, 120]$, total height $120\\text{ mm}$).

**Solution:**
- Flange: $A_1 = 100 \\times 20 = 2000\\text{ mm}^2$, $y_1 = 10\\text{ mm}$.
- Web: $A_2 = 20 \\times 100 = 2000\\text{ mm}^2$, $y_2 = 20 + 50 = 70\\text{ mm}$.

Centroid $\\bar{y} = \\frac{2000(10) + 2000(70)}{4000} = 40\\text{ mm}$ from the base. Using $I_{\\bar{x}} = \\sum (I_{cx, i} + A_i d_i^2)$:

$$I_{\\bar{x}} = \\left(\\frac{100 \\cdot 20^3}{12} + 2000(40 - 10)^2\\right) + \\left(\\frac{20 \\cdot 100^3}{12} + 2000(70 - 40)^2\\right)$$

$$I_{\\bar{x}} = (6.67\\times 10^4 + 1.80\\times 10^6) + (1.667\\times 10^6 + 1.80\\times 10^6) = 5.333\\times 10^6\\text{ mm}^4$$`,
        quickFormulas: `### Key Formulas: Centroid & Moment of Inertia
- **Standard Centroids:** Triangle: $\\bar{y} = \\frac{h}{3}$ from base; Semicircle: $\\bar{y} = \\frac{4R}{3\\pi}$; Quarter circle: $\\bar{x}=\\bar{y}=\\frac{4R}{3\\pi}$
- **Standard Centroidal $I_{\\bar{x}}$:**
  - Rectangle ($b\\times h$): $I_{\\bar{x}} = \\frac{bh^3}{12}$, $\\quad I_{\\text{base}} = \\frac{bh^3}{3}$
  - Triangle ($b\\times h$): $I_{\\bar{x}} = \\frac{bh^3}{36}$, $\\quad I_{\\text{base}} = \\frac{bh^3}{12}$
  - Circle (radius $R$): $I_{\\bar{x}} = I_{\\bar{y}} = \\frac{\\pi R^4}{4}$, $\\quad J_O = \\frac{\\pi R^4}{2}$
- **Parallel Axis:** $I = I_c + Ad^2$
- **Pappus-Guldinus:** $A_s = 2\\pi \\bar{r} L$, $\\quad V = 2\\pi \\bar{r} A$`,
        questions: [
          {
            id: 1,
            text: 'Find the centroid of a semicircular lamina of radius $R = 6\\pi\\text{ cm}$ measured from its flat diameter.',
            difficulty: 'Easy',
            hint: 'Use $\\bar{y} = \\frac{4R}{3\\pi}$.',
            solution: '$\\bar{y} = \\frac{4(6\\pi)}{3\\pi} = 8\\text{ cm}$.',
            examTag: 'sessional-2',
          },
          {
            id: 2,
            text: 'Find the moment of inertia of a rectangle of width $b = 60\\text{ mm}$ and depth $h = 120\\text{ mm}$ about its base.',
            difficulty: 'Easy',
            hint: 'Use $I_{\\text{base}} = \\frac{bh^3}{3}$.',
            solution: '$I_{\\text{base}} = \\frac{60 \\times 120^3}{3} = 20 \\times 1.728\\times 10^6 = 3.456\\times 10^7\\text{ mm}^4$.',
            examTag: 'sessional-2',
          },
          {
            id: 3,
            text: 'Find the polar moment of inertia $J_O$ and radius of gyration $k_x$ of a solid circular section of diameter $d = 20\\text{ mm}$.',
            difficulty: 'Easy',
            hint: 'Use $J_O = \\frac{\\pi d^4}{32}$ and $k_x = \\sqrt{I_x / A} = d/4$.',
            solution: '$J_O = \\frac{\\pi (20)^4}{32} = 5000\\pi \\approx 15708\\text{ mm}^4$. $k_x = \\frac{d}{4} = 5\\text{ mm}$.',
            examTag: 'sessional-2',
          },
          {
            id: 4,
            text: 'Using Pappus-Guldinus theorem, find the volume of a right circular cone of base radius $r$ and height $h$.',
            difficulty: 'Easy',
            hint: 'Revolve a right triangle of area $\\frac{1}{2}rh$ and centroid $\\bar{x} = r/3$ about the height axis.',
            solution: '$V = 2\\pi \\bar{x} A = 2\\pi \\left(\\frac{r}{3}\\right)\\left(\\frac{1}{2}rh\\right) = \\frac{1}{3}\\pi r^2 h$.',
            examTag: 'sessional-2',
          },
          {
            id: 5,
            text: 'Find the product of inertia $I_{xy}$ of a rectangle of width $b$ and height $h$ with bottom-left corner at the origin $(0,0)$.',
            difficulty: 'Easy',
            hint: 'By symmetry $I_{\\bar{x}\\bar{y}} = 0$; apply the parallel axis theorem $I_{xy} = I_{\\bar{x}\\bar{y}} + A\\bar{x}\\bar{y}$.',
            solution: '$I_{xy} = 0 + (bh)\\left(\\frac{b}{2}\\right)\\left(\\frac{h}{2}\\right) = \\frac{b^2 h^2}{4}$.',
            examTag: 'sessional-2',
          },
          {
            id: 6,
            text: 'Find the moment of inertia of a hollow circular shaft of outer diameter $D = 100\\text{ mm}$ and inner diameter $d = 60\\text{ mm}$ about its centroidal axis.',
            difficulty: 'Easy',
            hint: 'Subtract the inner circle\'s $I$ from the outer circle\'s $I$: $\\frac{\\pi}{64}(D^4 - d^4)$.',
            solution: '$I_x = \\frac{\\pi}{64}(100^4 - 60^4) = \\frac{\\pi}{64}(10^8 - 1.296\\times 10^7) \\approx 4.273\\times 10^6\\text{ mm}^4$.',
            examTag: 'sessional-2',
          },
          {
            id: 7,
            text: 'Locate the centroid of the area bounded by the parabola $y = x^2$ and the line $y = 4$.',
            difficulty: 'Medium',
            hint: 'By symmetry $\\bar{x} = 0$; integrate horizontal strips of width $2x = 2\\sqrt{y}$ from $y=0$ to $y=4$.',
            solution: '$A = \\int_0^4 2\\sqrt{y}\\,dy = 2\\left[\\frac{2}{3}y^{3/2}\\right]_0^4 = \\frac{32}{3}$.\n$\\int y\\,dA = \\int_0^4 2y^{3/2}\\,dy = 2\\left[\\frac{2}{5}y^{5/2}\\right]_0^4 = \\frac{128}{5}$.\n$\\bar{y} = \\frac{128/5}{32/3} = \\frac{12}{5} = 2.4$. Centroid: $(0, 2.4)$.',
            examTag: 'sessional-2',
          },
          {
            id: 8,
            text: 'A square of side $100\\text{ mm}$ has a circular hole of diameter $40\\text{ mm}$ cut out with its center $20\\text{ mm}$ right of the square\'s center (on the horizontal centerline). Find the centroid of the remaining lamina relative to the square\'s center.',
            difficulty: 'Medium',
            hint: 'Subtract the hole area ($A_2 = -\\pi(20)^2$) at $x_2 = +20\\text{ mm}$.',
            solution: '$A_1 = 10000\\text{ mm}^2, x_1 = 0$. $A_2 = -400\\pi = -1256.64\\text{ mm}^2, x_2 = 20$.\n$\\bar{x} = \\frac{0 - 1256.64(20)}{10000 - 1256.64} = \\frac{-25132.7}{8743.36} \\approx -2.87\\text{ mm}$ (left of center), $\\bar{y} = 0$.',
            examTag: 'sessional-2',
          },
          {
            id: 9,
            text: 'Find the centroidal moments of inertia $I_{\\bar{x}}$ and $I_{\\bar{y}}$ of an unequal L-section (angle) of vertical leg $120\\text{ mm} \\times 20\\text{ mm}$ and bottom horizontal leg $80\\text{ mm} \\times 20\\text{ mm}$ (total height $120$, width $80$, thickness $20$).',
            difficulty: 'Medium',
            hint: 'Split into a $20\\times 120$ vertical rectangle and a $60\\times 20$ remaining horizontal rectangle.',
            solution: 'Part 1 ($20\\times 120$): $A_1 = 2400$, $(x_1, y_1) = (10, 60)$.\nPart 2 ($60\\times 20$ from $x=20..80, y=0..20$): $A_2 = 1200$, $(x_2, y_2) = (50, 10)$.\nTotal $A = 3600\\text{ mm}^2$. $\\bar{x} = \\frac{2400(10)+1200(50)}{3600} = 23.33\\text{ mm}$; $\\bar{y} = \\frac{2400(60)+1200(10)}{3600} = 43.33\\text{ mm}$.\n$I_{\\bar{x}} = \\left(\\frac{20(120)^3}{12} + 2400(16.67)^2\\right) + \\left(\\frac{60(20)^3}{12} + 1200(33.33)^2\\right) = 2.88\\times 10^6 + 0.667\\times 10^6 + 0.04\\times 10^6 + 1.333\\times 10^6 = 4.92\\times 10^6\\text{ mm}^4$.\n$I_{\\bar{y}} = \\left(\\frac{120(20)^3}{12} + 2400(13.33)^2\\right) + \\left(\\frac{20(60)^3}{12} + 1200(26.67)^2\\right) = 0.08\\times 10^6 + 0.427\\times 10^6 + 0.36\\times 10^6 + 0.853\\times 10^6 = 1.72\\times 10^6\\text{ mm}^4$.',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'Find the mass moment of inertia of a uniform thin circular ring of mass $M$ and radius $R$ about a diameter, and about a tangent in its plane.',
            difficulty: 'Medium',
            hint: 'Start from $I_z = MR^2$, use perpendicular axis theorem ($I_x + I_y = I_z$), then parallel axis theorem.',
            solution: 'About central perpendicular axis $z$: $I_z = MR^2$. By symmetry $I_x = I_y \\implies I_{\\text{diam}} = \\frac{1}{2}MR^2$. About a tangent in the plane ($d = R$): $I_{\\text{tan}} = \\frac{1}{2}MR^2 + MR^2 = \\frac{3}{2}MR^2$.',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'Using direct integration, derive the moment of inertia $I_x$ of a right triangle of base $b$ and height $h$ about its base, and deduce its centroidal $I_{\\bar{x}}$.',
            difficulty: 'Exam-Level',
            hint: 'Take a horizontal strip at height $y$ of width $w(y) = b(1 - y/h)$ and integrate $y^2 w(y)\\,dy$ from $0$ to $h$.',
            solution: '$$I_{\\text{base}} = \\int_0^h y^2 \\cdot b\\left(1 - \\frac{y}{h}\\right)dy = b\\left[\\frac{y^3}{3} - \\frac{y^4}{4h}\\right]_0^h = \\frac{bh^3}{12}.$$ Using parallel axis theorem with $\\bar{y} = h/3$ and $A = bh/2$:\n$$I_{\\bar{x}} = I_{\\text{base}} - A\\bar{y}^2 = \\frac{bh^3}{12} - \\frac{bh}{2}\\left(\\frac{h^2}{9}\\right) = \\frac{bh^3}{36}.$$',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'For the L-section in Question 9, compute the centroidal product of inertia $I_{\\bar{x}\\bar{y}}$ and the orientation $\\theta_p$ of the principal axes.',
            difficulty: 'Exam-Level',
            hint: 'Use $I_{\\bar{x}\\bar{y}} = \\sum A_i (x_i - \\bar{x})(y_i - \\bar{y})$ and $\\tan(2\\theta_p) = \\frac{-2I_{\\bar{x}\\bar{y}}}{I_{\\bar{x}} - I_{\\bar{y}}}$.',
            solution: 'For Part 1: $dx_1 = 10 - 23.33 = -13.33$, $dy_1 = 60 - 43.33 = +16.67$.\nFor Part 2: $dx_2 = 50 - 23.33 = +26.67$, $dy_2 = 10 - 43.33 = -33.33$.\n$I_{\\bar{x}\\bar{y}} = 2400(-13.33)(16.67) + 1200(26.67)(-33.33) = -0.5333\\times 10^6 - 1.0667\\times 10^6 = -1.60\\times 10^6\\text{ mm}^4$.\n$\\tan(2\\theta_p) = \\frac{-2(-1.60\\times 10^6)}{4.92\\times 10^6 - 1.72\\times 10^6} = \\frac{3.20}{3.20} = 1 \\implies 2\\theta_p = 45^\\circ \\implies \\theta_p = 22.5^\\circ$.',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'Find the centroid of a uniform wire bent into a semicircular arc of radius $R$ (arc only, not a solid plate).',
            difficulty: 'Medium',
            hint: 'Integrate $y\\,ds = (R\\sin\\theta)(R\\,d\\theta)$ from $0$ to $\\pi$ and divide by total arc length $\\pi R$.',
            solution: '$\\bar{y} = \\frac{\\int_0^\\pi (R\\sin\\theta)R\\,d\\theta}{\\pi R} = \\frac{R[-\\cos\\theta]_0^\\pi}{\\pi} = \\frac{2R}{\\pi}$.',
            examTag: 'sessional-2',
          },
          {
            id: 14,
            text: 'Using Pappus-Guldinus theorems, find the surface area and volume of a torus formed by revolving a circle of radius $r$ about an axis in its plane at distance $R$ ($R > r$) from its center.',
            difficulty: 'Exam-Level',
            hint: 'Perimeter $L = 2\\pi r$, area $A = \\pi r^2$, centroidal radius $\\bar{r} = R$.',
            solution: 'Surface area: $A_s = 2\\pi R (2\\pi r) = 4\\pi^2 R r$. Volume: $V = 2\\pi R (\\pi r^2) = 2\\pi^2 R r^2$.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'Determine the centroidal moment of inertia $I_{\\bar{x}}$ of an I-section with top and bottom flanges $120\\text{ mm}\\times 20\\text{ mm}$ and web $20\\text{ mm}\\times 160\\text{ mm}$ (total height $200\\text{ mm}$).',
            difficulty: 'Exam-Level',
            hint: 'Treat as outer $120\\times 200$ rectangle minus two side cutouts of $50\\times 160$ each, all sharing the same horizontal centroidal axis.',
            solution: 'By symmetry about the mid-height axis, all shapes share the same centroidal axis:\n$$I_{\\bar{x}} = \\frac{120(200)^3}{12} - 2\\left(\\frac{50(160)^3}{12}\\right) = 8.00\\times 10^7 - 3.413\\times 10^7 = 4.587\\times 10^7\\text{ mm}^4.$$',
            examTag: 'end-sem',
          },
        ],
      },
      {
        id: 'aml151-virtual-work-and-energy-methods',
        title: 'Virtual Work and Energy Methods',
        order: 4,
        estimatedTime: 75,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'NPTEL',
            title: 'Engineering Mechanics: Virtual Work II',
            embedUrl: 'https://www.youtube-nocookie.com/embed/5seVJjwzx4g',
            fallbackUrl: 'https://www.youtube.com/watch?v=5seVJjwzx4g',
            duration: '48:15',
            instructor: 'Prof. K. Ramesh (IIT Madras / NPTEL)',
          },
          {
            platform: 'YouTube',
            title: 'Work, Energy, and Power - Physics & Mechanics',
            embedUrl: 'https://www.youtube-nocookie.com/embed/_MR1Dp8-F8w',
            fallbackUrl: 'https://www.youtube.com/watch?v=_MR1Dp8-F8w',
            duration: '34:50',
            instructor: 'The Organic Chemistry Tutor',
          },
        ],
        lectureNotes: `## Principle of Virtual Work

A **virtual displacement** $\\delta \\mathbf{r}$ is an infinitesimal, instantaneous, imaginary change in configuration compatible with all geometric constraints of the system. The **virtual work** performed by a force $\\mathbf{F}$ and a couple $\\mathbf{M}$ is:

$$\\delta U = \\mathbf{F}\\cdot\\delta\\mathbf{r} + \\mathbf{M}\\cdot\\delta\\boldsymbol{\\theta}$$

**Bernoulli's Principle of Virtual Work** states: *A system of interconnected rigid bodies with frictionless constraints is in static equilibrium if and only if the total virtual work done by all active forces and moments is zero for every independent virtual displacement:*

$$\\delta U = \\sum \\mathbf{F}_i\\cdot\\delta\\mathbf{r}_i + \\sum \\mathbf{M}_j\\cdot\\delta\\boldsymbol{\\theta}_j = 0$$

Notice that workless internal pin forces, inextensible link tensions, and smooth support normal reactions do **zero** net virtual work and drop out automatically—making virtual work ideal for multi-link mechanisms!

### Potential Energy and Stability of Equilibrium

When all active forces are conservative (gravity $V_g = mgy$, linear springs $V_e = \\frac{1}{2}k\\Delta x^2$), total virtual work equals $-\\delta V$, where $V(q)$ is the total potential energy in terms of generalized coordinate $q$:

$$\\delta U = -\\frac{dV}{dq}\\delta q = 0 \\implies \\frac{dV}{dq} = 0$$

Equilibrium stability is classified by the second derivative of $V(q)$:
- **Stable Equilibrium:** $\\frac{d^2 V}{dq^2} > 0$ (local minimum of $V$)
- **Unstable Equilibrium:** $\\frac{d^2 V}{dq^2} < 0$ (local maximum of $V$)
- **Neutral Equilibrium:** $\\frac{d^2 V}{dq^2} = 0$ (and higher derivatives vanish)

### Work-Energy Principle and D'Alembert's Principle

For a rigid body in general plane motion with center-of-mass speed $v_G$ and angular speed $\\omega$, kinetic energy is $T = \\frac{1}{2}m v_G^2 + \\frac{1}{2}I_G \\omega^2$, and the **Principle of Work and Energy** states $T_1 + U_{1\\to 2} = T_2$. **D'Alembert's Principle** converts dynamics into dynamic equilibrium by adding inertial forces $-m\\mathbf{a}_G$ and inertial couples $-I_G\\boldsymbol{\\alpha}$.

### Worked Example

**Problem:** Two uniform bars $AB$ and $BC$, each of length $L$ and weight $W$, are hinged at $B$. End $A$ is pinned to a fixed ceiling, while end $C$ slides along a vertical guide directly below $A$. A horizontal force $P$ pulls $B$ rightward, maintaining angle $\\theta$ between each bar and the vertical. Find $P$ by virtual work.

**Solution:** Coordinates measured downward and rightward from $A(0,0)$:
- Joint $B$: $x_B = L\\sin\\theta$
- Midpoint of $AB$: $y_1 = \\frac{L}{2}\\cos\\theta$
- Midpoint of $BC$: $y_2 = \\frac{3L}{2}\\cos\\theta$

Taking virtual variations wrt $\\theta$: $\\delta x_B = L\\cos\\theta\\,\\delta\\theta$, $\\delta y_1 = -\\frac{L}{2}\\sin\\theta\\,\\delta\\theta$, $\\delta y_2 = -\\frac{3L}{2}\\sin\\theta\\,\\delta\\theta$. Since weights act downward ($+y$):

$$\\delta U = P\\delta x_B + W\\delta y_1 + W\\delta y_2 = \\left(PL\\cos\\theta - 2WL\\sin\\theta\\right)\\delta\\theta = 0$$

Since $\\delta\\theta \\neq 0$, we obtain $P = 2W\\tan\\theta$.`,
        quickFormulas: `### Key Formulas: Virtual Work & Energy Methods
- **Virtual Work Equilibrium:** $\\delta U = \\sum F_x\\delta x + \\sum F_y\\delta y + \\sum M\\delta\\theta = 0$
- **Potential Energy Criterion:** $\\frac{dV}{dq} = 0$
- **Stability:** $\\frac{d^2V}{dq^2} > 0$ (stable), $\\quad \\frac{d^2V}{dq^2} < 0$ (unstable)
- **Gravitational & Spring Potential:** $V_g = mgy$, $\\quad V_e = \\frac{1}{2}kx^2$
- **Rigid Body Kinetic Energy:** $T = \\frac{1}{2}mv_G^2 + \\frac{1}{2}I_G\\omega^2$
- **Work-Energy:** $T_1 + V_1 + U_{1\\to 2}^{\\text{nc}} = T_2 + V_2$`,
        questions: [
          {
            id: 1,
            text: 'A uniform beam $AB$ of length $6\\text{ m}$ is hinged at $A$ and roller-supported at $B$. A downward point load of $12\\text{ kN}$ acts at $2\\text{ m}$ from $A$. Use virtual work to find the reaction $R_B$.',
            difficulty: 'Easy',
            hint: 'Give end $B$ a small upward virtual displacement $\\delta y_B$; the load at $2\\text{ m}$ rises by $\\frac{2}{6}\\delta y_B$.',
            solution: '$\\delta U = R_B\\delta y_B - 12\\left(\\frac{1}{3}\\delta y_B\\right) = 0 \\implies R_B = 4\\text{ kN}$.',
            examTag: 'sessional-2',
          },
          {
            id: 2,
            text: 'A particle moves in a conservative force field with potential energy $V(x) = 3x^2 - 12x + 5$. Find the equilibrium position and determine its stability.',
            difficulty: 'Easy',
            hint: 'Set $V\'(x) = 0$ and check the sign of $V\'\'(x)$.',
            solution: '$V\'(x) = 6x - 12 = 0 \\implies x = 2$. Since $V\'\'(2) = 6 > 0$, $x = 2$ is a **stable equilibrium**.',
            examTag: 'sessional-2',
          },
          {
            id: 3,
            text: 'A $10\\text{ kg}$ block slides down a $30^\\circ$ frictionless incline from rest over a distance of $4\\text{ m}$. Use the work-energy theorem to find its speed ($g = 9.8\\text{ m/s}^2$).',
            difficulty: 'Easy',
            hint: 'Equate $\\frac{1}{2}mv^2 = mgh$ with $h = 4\\sin 30^\\circ$.',
            solution: '$v = \\sqrt{2g(4\\sin 30^\\circ)} = \\sqrt{2 \\times 9.8 \\times 2} = \\sqrt{39.2} \\approx 6.26\\text{ m/s}$.',
            examTag: 'sessional-2',
          },
          {
            id: 4,
            text: 'A spring of stiffness $k = 400\\text{ N/m}$ is stretched from $0.1\\text{ m}$ to $0.3\\text{ m}$ beyond its natural length. Find the work done on the spring.',
            difficulty: 'Easy',
            hint: 'Compute $\\Delta V_e = \\frac{1}{2}k(x_2^2 - x_1^2)$.',
            solution: '$W = \\frac{1}{2}(400)(0.3^2 - 0.1^2) = 200(0.09 - 0.01) = 16\\text{ J}$.',
            examTag: 'sessional-2',
          },
          {
            id: 5,
            text: 'Why do internal forces at smooth pins and inextensible cables disappear from the virtual work equation $\\delta U = 0$?',
            difficulty: 'Easy',
            hint: 'Consider Newton\'s third law at a pin or equal-and-opposite tensions on an inextensible link.',
            solution: 'Action and reaction forces at a smooth pin are equal and opposite acting through the exact same virtual displacement $\\delta\\mathbf{r}$, so $\\mathbf{F}\\cdot\\delta\\mathbf{r} + (-\\mathbf{F})\\cdot\\delta\\mathbf{r} = 0$. Similarly, an inextensible link has $\\delta L = 0$, so internal tension performs zero net virtual work.',
            examTag: 'sessional-2',
          },
          {
            id: 6,
            text: 'A solid cylinder of mass $5\\text{ kg}$ and radius $0.2\\text{ m}$ rolls without slipping at $4\\text{ m/s}$. Find its total kinetic energy.',
            difficulty: 'Easy',
            hint: 'Use $T = \\frac{1}{2}mv^2 + \\frac{1}{2}I\\omega^2$ with $I = \\frac{1}{2}mR^2$ and $\\omega = v/R$, giving $\\frac{3}{4}mv^2$.',
            solution: '$T = \\frac{3}{4}mv^2 = \\frac{3}{4}(5)(4^2) = 60\\text{ J}$.',
            examTag: 'sessional-2',
          },
          {
            id: 7,
            text: 'A uniform ladder of weight $W$ and length $L$ rests against a smooth vertical wall and a smooth horizontal floor, held at angle $\\theta$ to the floor by a horizontal rope at its base. Use virtual work to find the tension $T$ in the rope.',
            difficulty: 'Medium',
            hint: 'Express base $x_A = L\\cos\\theta$ and center-of-gravity height $y_G = \\frac{L}{2}\\sin\\theta$.',
            solution: 'With origin at corner: $x_A = L\\cos\\theta \\implies \\delta x_A = -L\\sin\\theta\\,\\delta\\theta$, $y_G = \\frac{L}{2}\\sin\\theta \\implies \\delta y_G = \\frac{L}{2}\\cos\\theta\\,\\delta\\theta$. Tension $T$ pulls inward ($-x$), weight pulls down ($-y$):\n$$\\delta U = (-T)\\delta x_A + (-W)\\delta y_G = \\left(TL\\sin\\theta - \\frac{WL}{2}\\cos\\theta\\right)\\delta\\theta = 0 \\implies T = \\frac{W}{2}\\cot\\theta.$$',
            examTag: 'sessional-2',
          },
          {
            id: 8,
            text: 'A scissor jack consists of four equal bars of length $L$ forming a rhombus with horizontal screw connecting the side hinges. Using virtual work, find the compressive force $F$ in the screw required to support a vertical load $W$ at the top hinge when each bar makes angle $\\theta$ with the horizontal.',
            difficulty: 'Medium',
            hint: 'Horizontal screw length is $x = 2L\\cos\\theta$; top hinge height is $y = 2L\\sin\\theta$.',
            solution: 'Since $x = 2L\\cos\\theta$ decreases as the jack rises ($y = 2L\\sin\\theta$ increases), tension $T$ pulling inward does positive work when $x$ decreases: $\\delta U = -T\\delta x - W\\delta y = 0$. Here $\\delta x = -2L\\sin\\theta\\,\\delta\\theta$ and $\\delta y = 2L\\cos\\theta\\,\\delta\\theta$. Thus:\n$$T(2L\\sin\\theta) - W(2L\\cos\\theta) = 0 \\implies T = W\\cot\\theta.$$',
            examTag: 'sessional-2',
          },
          {
            id: 9,
            text: 'A uniform bar of mass $m$ and length $L$ is hinged at its bottom end $O$ and restrained at its top end by a horizontal spring of stiffness $k$ (unstretched when the bar is vertical, $\\theta = 0$). Find the critical mass $m_{\\text{cr}}$ above which the vertical position $\\theta = 0$ becomes unstable.',
            difficulty: 'Medium',
            hint: 'Write $V(\\theta) = \\frac{1}{2}k(L\\sin\\theta)^2 + mg\\frac{L}{2}\\cos\\theta$ and require $\\frac{d^2 V}{d\\theta^2}\\big|_{\\theta=0} > 0$ for stability.',
            solution: '$V(\\theta) = \\frac{1}{2}kL^2\\sin^2\\theta + \\frac{mgL}{2}\\cos\\theta$.\n$V\'(\\theta) = kL^2\\sin\\theta\\cos\\theta - \\frac{mgL}{2}\\sin\\theta$ (zero at $\\theta = 0$).\n$V\'\'(0) = kL^2 - \\frac{mgL}{2}$. Stability requires $kL^2 > \\frac{mgL}{2} \\implies m < \\frac{2kL}{g}$. Thus $m_{\\text{cr}} = \\frac{2kL}{g}$.',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'A slider-crank mechanism has crank $OA = r$ at angle $\\theta$ above the horizontal and connecting rod $AB = l$ attached to piston $B$ moving horizontally under force $P$ (pushing left). Find the torque $M$ required at crank $O$ for equilibrium when $\\theta = 60^\\circ$, $r = 0.2\\text{ m}$, $l = 0.6\\text{ m}$, $P = 1000\\text{ N}$.',
            difficulty: 'Medium',
            hint: 'Express piston position $x_B = r\\cos\\theta + \\sqrt{l^2 - r^2\\sin^2\\theta}$ and differentiate with respect to $\\theta$.',
            solution: 'By virtual work, $M\\delta\\theta + P\\delta x_B = 0$ (since leftward $P$ performs positive work when $x_B$ decreases, $M = P\\left|\\frac{dx_B}{d\\theta}\\right|$).\n$$\\frac{dx_B}{d\\theta} = -r\\sin\\theta - \\frac{r^2\\sin\\theta\\cos\\theta}{\\sqrt{l^2 - r^2\\sin^2\\theta}}.$$ At $\\theta=60^\\circ, r=0.2, l=0.6$: $r\\sin 60^\\circ = 0.1732$, $\\sqrt{0.36 - 0.03} = 0.5745$, $\\frac{dx_B}{d\\theta} = -0.1732 - \\frac{0.04(0.433)}{0.5745} = -0.2033\\text{ m/rad}$. Hence $M = 1000 \\times 0.2033 = 203.3\\text{ N}\\cdot\\text{m}$.',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'A link $AB$ of weight $W$ and length $L$ rests in a vertical plane with $A$ sliding smoothly along a vertical wall and $B$ sliding smoothly along a $30^\\circ$ incline rising to the right. Use virtual work to find the equilibrium angle $\\theta$ made by $AB$ with the horizontal.',
            difficulty: 'Exam-Level',
            hint: 'Place origin at corner $O$; $A$ is at $(0, y_A)$ and $B$ is at $(x_B, x_B\\tan 30^\\circ)$ with $x_B = L\\cos\\theta$, so express the midpoint height $y_G = y_B + \\frac{L}{2}\\sin\\theta$ in terms of $\\theta$.',
            solution: 'Take $+x$ right and $+y$ up from corner $O$. Since $B$ lies on the $30^\\circ$ incline, $y_B = x_B\\tan 30^\\circ = L\\cos\\theta\\tan 30^\\circ$, while $A$ lies at $(0, y_B + L\\sin\\theta)$. The center of gravity $G$ has elevation $y_G = y_B + \\frac{L}{2}\\sin\\theta = L\\cos\\theta\\tan 30^\\circ + \\frac{L}{2}\\sin\\theta$. Setting $\\delta V = W\\,\\delta y_G = 0$ gives $\\frac{dy_G}{d\\theta} = 0$:\n$$-L\\sin\\theta\\tan 30^\\circ + \\frac{L}{2}\\cos\\theta = 0 \\implies \\tan\\theta = \\frac{1}{2\\tan 30^\\circ} = \\frac{\\sqrt{3}}{2} \\implies \\theta = \\tan^{-1}\\left(\\frac{\\sqrt{3}}{2}\\right) \\approx 40.89^\\circ.$$',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'A uniform chain of total length $L$ and mass $M$ slides off a smooth horizontal table starting from rest with initial overhang $a$. Using energy conservation, find its speed when the entire chain leaves the table.',
            difficulty: 'Exam-Level',
            hint: 'Compute initial and final gravitational potential energy relative to the tabletop.',
            solution: 'Initial potential energy (overhang mass $\\frac{M a}{L}$ with CoM at $-a/2$): $V_1 = -\\left(\\frac{Ma}{L}\\right)g\\left(\\frac{a}{2}\\right) = -\\frac{Mga^2}{2L}$.\nFinal potential energy (entire chain hanging, CoM at $-L/2$): $V_2 = -Mg\\frac{L}{2}$.\nBy energy conservation: $\\frac{1}{2}Mv^2 = V_1 - V_2 = \\frac{Mg}{2L}(L^2 - a^2) \\implies v = \\sqrt{\\frac{g(L^2 - a^2)}{L}}$.',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'Two equal uniform rods $AB$ and $BC$ of weight $W$ and length $L$ are pinned at $B$ and lie in a horizontal plane? No, in a vertical plane: $A$ is pinned to a fixed support and a vertical force $P$ lifts $C$ while a clockwise couple $M$ acts on $AB$. Use virtual work to find the relation between $P$ and $M$ when $AB$ is at $\\theta_1$ and $BC$ is at $\\theta_2$ above the horizontal.',
            difficulty: 'Exam-Level',
            hint: 'Vary $\\theta_1$ and $\\theta_2$ independently since the system has $2$ degrees of freedom!',
            solution: 'Because $\\theta_1$ and $\\theta_2$ are independent generalized coordinates, $\\delta U = 0$ must hold for $\\delta\\theta_1 \\neq 0, \\delta\\theta_2 = 0$ and for $\\delta\\theta_2 \\neq 0, \\delta\\theta_1 = 0$ separately.\nHeights: $y_{G1} = \\frac{L}{2}\\sin\\theta_1$, $y_{G2} = L\\sin\\theta_1 + \\frac{L}{2}\\sin\\theta_2$, $y_C = L\\sin\\theta_1 + L\\sin\\theta_2$.\n1. For $\\delta\\theta_2$ alone: $(P L - \\frac{W L}{2})\\cos\\theta_2\\,\\delta\\theta_2 = 0 \\implies P = \\frac{W}{2}$ (assuming $\\theta_2 \\neq 90^\\circ$).\n2. For $\\delta\\theta_1$ alone (clockwise $M$ opposes increasing $\\theta_1$): $-M + (PL - \\frac{3WL}{2})\\cos\\theta_1 = 0$. Substituting $P = W/2$ gives $M = -WL\\cos\\theta_1$ (i.e., a CCW couple of $WL\\cos\\theta_1$ is needed).',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'A uniform rod of mass $m$ and length $L$ is released from rest in the horizontal position while pivoted smoothly at one end $O$. Find its angular speed $\\omega$ when it reaches the vertical position ($I_O = \\frac{1}{3}mL^2$).',
            difficulty: 'Medium',
            hint: 'The center of mass drops by $L/2$; equate $mg(L/2) = \\frac{1}{2}I_O\\omega^2$.',
            solution: '$mg\\frac{L}{2} = \\frac{1}{2}\\left(\\frac{1}{3}mL^2\\right)\\omega^2 \\implies \\omega = \\sqrt{\\frac{3g}{L}}$.',
            examTag: 'sessional-2',
          },
          {
            id: 15,
            text: 'A block of mass $4\\text{ kg}$ is released from rest against a spring ($k = 800\\text{ N/m}$) compressed by $0.25\\text{ m}$ on a horizontal floor with $\\mu_k = 0.2$. How far does the block travel after leaving the spring before coming to rest ($g = 10\\text{ m/s}^2$)?',
            difficulty: 'Exam-Level',
            hint: 'Include friction work over the entire travel distance $d$ (including the $0.25\\text{ m}$ spring decompression) using work-energy: $\\frac{1}{2}kx^2 = \\mu_k mg d_{\\text{total}}$.',
            solution: 'Initial spring energy $= \\frac{1}{2}(800)(0.25)^2 = 25\\text{ J}$. Friction force $f_k = 0.2(4)(10) = 8\\text{ N}$. Total distance moved from compressed state is $d_{\\text{total}} = \\frac{25}{8} = 3.125\\text{ m}$. Distance travelled *after* leaving the spring is $3.125 - 0.25 = 2.875\\text{ m}$.',
            examTag: 'end-sem',
          },
        ],
      },
    ],
  },
  {
    id: 'mel101',
    code: 'MEL101',
    name: 'Engineering Drawing',
    type: 'ES',
    ltp: [3, 0, 0],
    credits: 3,
    departmentId: 'common',
    semesterNumber: 1,
    topics: [
      {
        id: 'mel101-orthographic-projections',
        title: 'Orthographic Projections',
        order: 1,
        estimatedTime: 70,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Orthographic Projection - An Introduction',
            embedUrl: 'https://www.youtube-nocookie.com/embed/WG6H2pISUzQ',
            fallbackUrl: 'https://www.youtube.com/watch?v=WG6H2pISUzQ',
            duration: '14:40',
            instructor: 'Prof. Manas Patnaik',
          },
          {
            platform: 'YouTube',
            title: 'Orthographic Projection - Worked Example Problem',
            embedUrl: 'https://www.youtube-nocookie.com/embed/tXKJAY0riBM',
            fallbackUrl: 'https://www.youtube.com/watch?v=tXKJAY0riBM',
            duration: '18:22',
            instructor: 'Prof. Manas Patnaik',
          },
        ],
        lectureNotes: `## Principles of Orthographic Projection

**Orthographic projection** represents a 3D engineering object onto 2D principal planes using parallel projectors perpendicular to the planes of projection. The two principal reference planes intersect at $90^\\circ$ along the **reference line ($XY$)**:
- **Vertical Plane (VP):** Captures the **Front View (Elevation)**.
- **Horizontal Plane (HP):** Captures the **Top View (Plan)**, rotated $90^\\circ$ clockwise so it lies flat with VP.
- **Profile Plane (PP):** Captures the **Side View (End Elevation)**.

### First-Angle vs. Third-Angle Projection (BIS SP:46)

- **First-Angle Projection (Standard in India/ISO):** The object lies in the **first quadrant** (in front of VP, above HP), placed *between* the observer and the projection plane. Consequently:
  - Front View (FV) sits **above** the $XY$ line; Top View (TV) sits **below** $XY$.
  - Left-Hand Side View (LHSV) is drawn to the **right** of the Front View.
- **Third-Angle Projection (US/ANSI):** The projection plane sits *between* the observer and the object (third quadrant). TV is above $XY$, FV is below $XY$, and LHSV sits on the **left** of FV.

### Projections of Points, Straight Lines, and Planes

1. **Points:** Distance from VP equals the $y$-distance in TV; distance from HP equals the $z$-distance in FV.
2. **Inclined Lines:** When a line of true length $L$ is inclined at $\\theta$ to HP and $\\phi$ to VP, its apparent projections shorten to:

$$L_{\\text{TV}} = L\\cos\\theta, \\qquad L_{\\text{FV}} = L\\cos\\phi, \\qquad \\theta + \\phi \\le 90^\\circ$$

The apparent angles $\\alpha$ (in FV) and $\\beta$ (in TV) satisfy $\\alpha \\ge \\theta$ and $\\beta \\ge \\phi$, found via the **rotating line method** or **trapezoidal method**.
3. **Line Conventions:** Continuous thick lines ($0.5\\text{ mm}$) denote visible edges; dashed thin lines denote hidden edges; chain thin lines denote center/axis lines; thin continuous lines denote dimension and projection lines.

### Worked Example

**Problem:** A straight line $AB$ of true length $80\\text{ mm}$ has end $A$ $15\\text{ mm}$ above HP and $20\\text{ mm}$ in front of VP. The line is inclined at $30^\\circ$ to HP and $45^\\circ$ to VP. Find the lengths of its Front View and Top View, and the vertical height of end $B$ above HP.

**Solution:**
- Top View length (plan length): $L_{\\text{TV}} = L\\cos\\theta = 80\\cos 30^\\circ = 69.28\\text{ mm}$.
- Front View length (elevation length): $L_{\\text{FV}} = L\\cos\\phi = 80\\cos 45^\\circ = 56.57\\text{ mm}$.
- Height of $B$ above HP: $h_B = h_A + L\\sin\\theta = 15 + 80\\sin 30^\\circ = 15 + 40 = 55\\text{ mm}$.`,
        quickFormulas: `### Key Formulas: Orthographic Projections
- **First-Angle Layout:** FV above $XY$, TV below $XY$, LHSV on right of FV
- **Line Projections:** $L_{\\text{TV}} = L\\cos\\theta$, $\\quad L_{\\text{FV}} = L\\cos\\phi$
- **Locus Heights:** $\\Delta z = L\\sin\\theta$, $\\quad \\Delta y = L\\sin\\phi$
- **Max Inclination Sum:** $\\theta + \\phi \\le 90^\\circ$
- **Apparent Angles:** $L_{\\text{FV}}\\cos\\alpha = L_{\\text{TV}}\\cos\\beta = \\Delta x$ (shared horizontal span along $XY$)
- **Traces:** **HT** (Horizontal Trace) where FV meets $XY$ projected to TV; **VT** (Vertical Trace) where TV meets $XY$ projected to FV`,
        questions: [
          {
            id: 1,
            text: 'In first-angle orthographic projection, where are the Top View and Left-Hand Side View positioned relative to the Front View?',
            difficulty: 'Easy',
            hint: 'Recall the object is between observer and plane, and HP rotates $90^\\circ$ clockwise.',
            solution: 'The **Top View** is placed directly **below** the Front View (below $XY$), and the **Left-Hand Side View** is placed to the **right** of the Front View.',
            examTag: 'sessional-1',
          },
          {
            id: 2,
            text: 'A point $P$ is $25\\text{ mm}$ below HP and $35\\text{ mm}$ behind VP. Which quadrant does it lie in, and where do its projections $p\'$ and $p$ appear relative to $XY$?',
            difficulty: 'Easy',
            hint: 'Below HP and behind VP corresponds to the third quadrant.',
            solution: 'Point $P$ lies in the **Third Quadrant**. Its Front View $p\'$ lies $25\\text{ mm}$ **below** $XY$, and its Top View $p$ lies $35\\text{ mm}$ **above** $XY$.',
            examTag: 'sessional-1',
          },
          {
            id: 3,
            text: 'What type of line is used in engineering drawings to represent hidden edges, and what is used for axes of symmetry?',
            difficulty: 'Easy',
            hint: 'Refer to BIS SP:46 line conventions.',
            solution: '**Dashed thin lines** (short dashes) represent hidden edges, while **chain thin lines** (alternating long dashes and dots) represent centerlines and axes of symmetry.',
            examTag: 'sessional-1',
          },
          {
            id: 4,
            text: 'A line $PQ$ of length $60\\text{ mm}$ is parallel to VP and inclined at $40^\\circ$ to HP. What are the lengths of its Front View and Top View?',
            difficulty: 'Easy',
            hint: 'A line parallel to VP shows its true length in the Front View.',
            solution: 'Since $PQ \\parallel \\text{VP}$, Front View shows true length: $p\'q\' = 60\\text{ mm}$ at $40^\\circ$ to $XY$. Top View length is $pq = 60\\cos 40^\\circ \\approx 45.96\\text{ mm}$ parallel to $XY$.',
            examTag: 'sessional-1',
          },
          {
            id: 5,
            text: 'State the maximum possible value of $\\theta + \\phi$ for a line inclined at $\\theta$ to HP and $\\phi$ to VP, and describe the line when $\\theta + \\phi = 90^\\circ$.',
            difficulty: 'Easy',
            hint: 'Consider a line lying in a Profile Plane.',
            solution: 'The maximum value is $\\theta + \\phi = 90^\\circ$. In this case, the line lies in a **Profile Plane** (perpendicular to both HP and VP), so both Front and Top views lie on a single vertical projector perpendicular to $XY$.',
            examTag: 'sessional-1',
          },
          {
            id: 6,
            text: 'What is the difference between a Horizontal Trace (HT) and a Vertical Trace (VT) of a straight line?',
            difficulty: 'Easy',
            hint: 'Traces are intersection points of the line (extended if needed) with HP and VP.',
            solution: '**HT** is the point where the line (or its extension) intersects the Horizontal Plane (HP). **VT** is the point where it intersects the Vertical Plane (VP). A line parallel to a plane has no trace on that plane.',
            examTag: 'sessional-1',
          },
          {
            id: 7,
            text: 'A $75\\text{ mm}$ line $AB$ has $A$ in HP and $20\\text{ mm}$ in front of VP. Its Front View measures $60\\text{ mm}$ and Top View measures $55\\text{ mm}$. Find its true inclinations $\\theta$ (to HP) and $\\phi$ (to VP).',
            difficulty: 'Medium',
            hint: 'Use $L_{\\text{TV}} = L\\cos\\theta$ and $L_{\\text{FV}} = L\\cos\\phi$.',
            solution: '$\\cos\\theta = \\frac{L_{\\text{TV}}}{L} = \\frac{55}{75} = 0.7333 \\implies \\theta \\approx 42.83^\\circ$.\n$\\cos\\phi = \\frac{L_{\\text{FV}}}{L} = \\frac{60}{75} = 0.80 \\implies \\phi \\approx 36.87^\\circ$.',
            examTag: 'sessional-1',
          },
          {
            id: 8,
            text: 'A regular hexagonal lamina of side $30\\text{ mm}$ rests on HP on one of its sides such that the surface is inclined at $45^\\circ$ to HP and the resting side is perpendicular to VP. Find the shortened width of the hexagon in its Top View.',
            difficulty: 'Medium',
            hint: 'Width across flats of a regular hexagon of side $a$ is $\\sqrt{3}a$; tilting by $45^\\circ$ foreshortens this dimension by $\\cos 45^\\circ$.',
            solution: 'Distance across opposite parallel sides $= \\sqrt{3} \\times 30 = 51.96\\text{ mm}$. When inclined at $45^\\circ$ to HP, the Top View width perpendicular to the resting edge becomes $51.96\\cos 45^\\circ \\approx 36.74\\text{ mm}$, while the edge lengths parallel to the resting edge remain $30\\text{ mm}$.',
            examTag: 'sessional-1',
          },
          {
            id: 9,
            text: 'A square pyramid of base side $40\\text{ mm}$ and axis $60\\text{ mm}$ rests on its base on HP with all base edges equally inclined to VP. Find the distance between the farthest corners of the base in the Front View.',
            difficulty: 'Medium',
            hint: 'When base edges are at $45^\\circ$ to VP, the base diagonal of length $40\\sqrt{2}$ is parallel to VP.',
            solution: 'Because all four edges make $45^\\circ$ with VP, one diagonal of the square base is parallel to VP and shows its true length in FV: $d = 40\\sqrt{2} \\approx 56.57\\text{ mm}$.',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'Explain the standard procedure to locate the Horizontal Trace (HT) and Vertical Trace (VT) from the Front View $a\'b\'$ and Top View $ab$ of an oblique line.',
            difficulty: 'Medium',
            hint: 'Extend $a\'b\'$ to meet $XY$ at $h\'$ and drop a vertical projector to extended $ab$; do the symmetric step for $v$.',
            solution: '1. Extend Front View $a\'b\'$ to intersect $XY$ at $h\'$. Draw a vertical projector from $h\'$ to intersect the extended Top View $ab$ at **HT**.\n2. Extend Top View $ab$ to intersect $XY$ at $v$. Draw a vertical projector from $v$ to intersect the extended Front View $a\'b\'$ at **VT**.',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'A line $AB$ has its end $A$ $10\\text{ mm}$ above HP and $15\\text{ mm}$ in front of VP. End $B$ is $50\\text{ mm}$ above HP and $55\\text{ mm}$ in front of VP. If the distance between their end projectors is $50\\text{ mm}$, calculate the true length of $AB$ and its true inclinations $\\theta$ and $\\phi$.',
            difficulty: 'Exam-Level',
            hint: 'Compute $\\Delta x = 50$, $\\Delta z = 40$, $\\Delta y = 40$, then $L = \\sqrt{\\Delta x^2 + \\Delta y^2 + \\Delta z^2}$.',
            solution: '$\\Delta x = 50\\text{ mm}$, $\\Delta z = 50 - 10 = 40\\text{ mm}$, $\\Delta y = 55 - 15 = 40\\text{ mm}$.\nTrue length $L = \\sqrt{50^2 + 40^2 + 40^2} = \\sqrt{5700} \\approx 75.50\\text{ mm}$.\n$\\sin\\theta = \\frac{\\Delta z}{L} = \\frac{40}{75.50} \\implies \\theta \\approx 31.99^\\circ$.\n$\\sin\\phi = \\frac{\\Delta y}{L} = \\frac{40}{75.50} \\implies \\phi \\approx 31.99^\\circ$.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'A circular plate of diameter $60\\text{ mm}$ appears as an ellipse of major axis $60\\text{ mm}$ and minor axis $30\\text{ mm}$ in the Top View. Determine the inclination of the circular plate with HP.',
            difficulty: 'Exam-Level',
            hint: 'The minor axis of the projected ellipse equals $D\\cos\\theta$.',
            solution: 'Major axis $= D = 60\\text{ mm}$; minor axis $= D\\cos\\theta = 30\\text{ mm} \\implies \\cos\\theta = \\frac{30}{60} = 0.5 \\implies \\theta = 60^\\circ$ to HP.',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'A pentagonal prism of base side $30\\text{ mm}$ and axis $65\\text{ mm}$ rests on one of its rectangular faces on HP with its axis inclined at $30^\\circ$ to VP. Describe the three stages of drawing its orthographic projections.',
            difficulty: 'Exam-Level',
            hint: 'Stage 1: stand prism on HP with one rectangular face parallel to VP; Stage 2: tilt onto that face (or start with axis $\\perp$ VP and face on HP); Stage 3: rotate Top View to $30^\\circ$ with $XY$.',
            solution: '1. **Stage 1 (Initial position):** Place the prism with its axis perpendicular to VP and one rectangular face resting flat on HP (so FV shows the true $30\\text{ mm}$ pentagon resting on $XY$, and TV shows the true $65\\text{ mm}$ axis perpendicular to $XY$).\n2. **Stage 2 (Surface tilt):** Because a rectangular face already rests on HP in Stage 1, no intermediate HP-tilt rotation is required.\n3. **Stage 3 (VP inclination):** Copy and rotate the Stage 1 Top View so the axis makes $30^\\circ$ with $XY$, then project all ten corners upward to meet horizontal projectors from the Stage 1 Front View to construct the final Front View.',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'In a first-angle orthographic drawing, a cylindrical hole passes horizontally through a rectangular block from front to back. How is this hole represented in the Front, Top, and Side views?',
            difficulty: 'Medium',
            hint: 'Determine where the circular profile appears versus hidden dashed edges.',
            solution: 'In the **Front View** (looking along the hole axis), the hole appears as a **solid circle** (continuous thick line). In both the **Top View** and **Side View**, the hole boundaries are hidden inside the block and are shown by two parallel **dashed thin lines** plus a **chain centerline**.',
            examTag: 'sessional-1',
          },
          {
            id: 15,
            text: 'A straight line $AB$ is inclined at $30^\\circ$ to HP and $45^\\circ$ to VP. Compute the apparent angle $\\alpha$ that its Front View makes with the $XY$ line.',
            difficulty: 'Exam-Level',
            hint: 'Use $\\sin\\alpha = \\frac{\\Delta z}{L_{\\text{FV}}} = \\frac{\\sin\\theta}{\\cos\\phi}$.',
            solution: '$\\sin\\alpha = \\frac{L\\sin 30^\\circ}{L\\cos 45^\\circ} = \\frac{0.5}{1/\\sqrt{2}} = \\frac{\\sqrt{2}}{2} = \\sin 45^\\circ \\implies \\alpha = 45^\\circ$.',
            examTag: 'end-sem',
          },
        ],
      },
      {
        id: 'mel101-isometric-and-perspective-views',
        title: 'Isometric and Perspective Views',
        order: 2,
        estimatedTime: 65,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Isometric Projections | Engineering Graphics',
            embedUrl: 'https://www.youtube-nocookie.com/embed/lG5AYv1pvKM',
            fallbackUrl: 'https://www.youtube.com/watch?v=lG5AYv1pvKM',
            duration: '13:45',
            instructor: 'Khan Academy India',
          },
          {
            platform: 'YouTube',
            title: 'Architectural & Engineering Perspective Drawing Basics',
            embedUrl: 'https://www.youtube-nocookie.com/embed/q8R1618khj4',
            fallbackUrl: 'https://www.youtube.com/watch?v=q8R1618khj4',
            duration: '16:20',
            instructor: 'Architectural Graphics Tutorials',
          },
        ],
        lectureNotes: `## Axonometric and Isometric Projections

Unlike orthographic views that show only two dimensions per view, **pictorial drawings** (axonometric, oblique, and perspective) reveal 3D spatial form in a single image. In **isometric projection**, a cube is rotated so all three mutually perpendicular principal axes make equal angles ($35^\\circ 16'$) with the picture plane, projecting on paper at **$120^\\circ$ apart** (two axes at $30^\\circ$ to the horizontal and one vertical).

### Isometric Scale vs. True Scale

Because all three isometric axes are foreshortened equally, **isometric lengths** are shorter than **true lengths** by the isometric factor:

$$\\frac{\\text{Isometric Length}}{\\text{True Length}} = \\frac{\\cos 45^\\circ}{\\cos 30^\\circ} = \\sqrt{\\frac{2}{3}} \\approx 0.8165$$

- **Isometric Projection:** Drawn using the **isometric scale** ($0.8165 \\times \\text{true length}$).
- **Isometric View (Drawing):** Drawn directly using **true lengths** ($1:1$) along the $30^\\circ$ and $90^\\circ$ isometric axes (resulting in an image $\\approx 22.5\\%$ larger linearly, widely used for fast workshop visualization).

Non-isometric lines (inclined edges not parallel to the three principal axes) do **not** scale by $0.8165$; instead, locate their endpoints using isometric coordinates $(x, y, z)$ and join them. Circular features on isometric faces project as **ellipses**, routinely constructed via the **four-center approximation method** inside an isometric rhombus.

### Perspective Projection Fundamentals

**Perspective projection** mimics human vision using **converging visual rays** from the object to a single **Station Point (SP)** passing through a vertical **Picture Plane (PP)**. Key elements include:
- **Ground Plane (GP)** and **Ground Line (GL)**.
- **Horizon Plane (HP)** and **Horizon Line (HL)** at eye level.
- **Vanishing Points (VP):** Parallel horizontal edges converge toward vanishing points on HL (one-point, two-point, or three-point perspective depending on how many principal axes intersect PP).

### Worked Example

**Problem:** A sphere of true diameter $60\\text{ mm}$ rests centrally on top of a square prism of base side $60\\text{ mm}$ and height $40\\text{ mm}$. Determine the isometric dimensions for the prism and the apparent radius of the sphere in its isometric projection.

**Solution:**
- Prism isometric base side: $60 \\times 0.8165 = 48.99\\text{ mm}$.
- Prism isometric height: $40 \\times 0.8165 = 32.66\\text{ mm}$.
- **Crucial Sphere Rule:** A sphere's outer silhouette is *not* foreshortened; its isometric projection appears as a circle of **true diameter $60\\text{ mm}$** (radius $30\\text{ mm}$), while the vertical distance from the top face center of the prism to the sphere's center *is* foreshortened to **isometric radius** $30 \\times 0.8165 = 24.49\\text{ mm}$!`,
        quickFormulas: `### Key Formulas: Isometric & Perspective Views
- **Isometric Axes Separation:** $120^\\circ$ between axes ($30^\\circ$ left, $30^\\circ$ right, $90^\\circ$ vertical)
- **Isometric Scale Factor:** $\\frac{L_{\\text{iso}}}{L_{\\text{true}}} = \\sqrt{\\frac{2}{3}} = \\frac{\\sqrt{6}}{3} \\approx 0.8165$
- **Isometric View vs. Projection:** View uses $1.000\\times$ true length; Projection uses $0.8165\\times$ true length
- **Sphere in Isometric Projection:** Center height $= R_{\\text{iso}} = 0.8165 R$; circular outline uses **true radius $R$**
- **Isometric Ellipse Axes (circle diameter $D$):** Major axis $= D$ (true, or $1.225 D_{\\text{iso}}$), Minor axis $= D/\\sqrt{3} \\approx 0.577 D$`,
        questions: [
          {
            id: 1,
            text: 'What are the angles between the three isometric axes in an isometric drawing, and what angle do the two horizontal axes make with the baseline?',
            difficulty: 'Easy',
            hint: 'Recall the symmetric $360^\\circ / 3$ split.',
            solution: 'The three isometric axes are spaced **$120^\\circ$** apart. Two axes are inclined at **$30^\\circ$** above the horizontal baseline (left and right), and the third axis is **vertical ($90^\\circ$)**.',
            examTag: 'sessional-1',
          },
          {
            id: 2,
            text: 'Distinguish between an "isometric projection" and an "isometric view (drawing)".',
            difficulty: 'Easy',
            hint: 'Compare the scale factor applied along the isometric axes.',
            solution: 'An **isometric projection** uses the foreshortened **isometric scale** ($\\approx 0.8165\\times$ true length), whereas an **isometric view** lays out **true lengths ($1:1$)** directly along the isometric axes.',
            examTag: 'sessional-1',
          },
          {
            id: 3,
            text: 'Calculate the isometric length of a cube edge whose true length is $100\\text{ mm}$.',
            difficulty: 'Easy',
            hint: 'Multiply by $\\sqrt{2/3} \\approx 0.8165$.',
            solution: '$L_{\\text{iso}} = 100 \\times \\sqrt{\\frac{2}{3}} \\approx 81.65\\text{ mm}$.',
            examTag: 'sessional-1',
          },
          {
            id: 4,
            text: 'What shape does a circle lying on any principal orthographic face take in an isometric drawing, and what is the common manual construction method?',
            difficulty: 'Easy',
            hint: 'Think of the 4-center method inside a $60^\\circ$-$120^\\circ$ rhombus.',
            solution: 'A circle projects as an **ellipse**. It is commonly constructed manually using the **four-center approximation method** inscribed inside an isometric rhombus of side equal to the circle diameter.',
            examTag: 'sessional-1',
          },
          {
            id: 5,
            text: 'In perspective projection, where do all parallel horizontal lines receding from the picture plane appear to meet?',
            difficulty: 'Easy',
            hint: 'Consider the intersection of the line of sight parallel to those edges with the Picture Plane.',
            solution: 'They converge to a **Vanishing Point (VP)** located directly on the **Horizon Line (HL)**.',
            examTag: 'sessional-1',
          },
          {
            id: 6,
            text: 'Why are non-isometric lines NOT scaled directly by $0.8165$ in an isometric projection?',
            difficulty: 'Medium',
            hint: 'Only lines parallel to the three isometric axes share the same angle ($35^\\circ 16\'$) with the projection plane.',
            solution: 'Foreshortening depends on the line\'s angle with the projection plane. Non-isometric lines make different angles, so they are drawn by locating their endpoints along isometric coordinate axes using the isometric scale and joining them.',
            examTag: 'sessional-1',
          },
          {
            id: 7,
            text: 'Derive the isometric scale factor $\\sqrt{2/3}$ geometrically from a square of side $a$ projected at $45^\\circ$ and $30^\\circ$ on an isometric scale construction.',
            difficulty: 'Exam-Level',
            hint: 'Compare the hypotenuse segments along $45^\\circ$ (true length) and $30^\\circ$ (isometric length) sharing the same horizontal projection.',
            solution: 'In the standard isometric scale construction, a horizontal base segment of length $x$ corresponds to a true length $L_{\\text{true}} = x / \\cos 45^\\circ = x\\sqrt{2}$ along the $45^\\circ$ ray, and an isometric length $L_{\\text{iso}} = x / \\cos 30^\\circ = 2x/\\sqrt{3}$ along the $30^\\circ$ ray. Taking the ratio:\n$$\\frac{L_{\\text{iso}}}{L_{\\text{true}}} = \\frac{2x/\\sqrt{3}}{x\\sqrt{2}} = \\sqrt{\\frac{2}{3}} \\approx 0.8165.$$',
            examTag: 'sessional-1',
          },
          {
            id: 8,
            text: 'A right circular cone of base diameter $50\\text{ mm}$ and axis $70\\text{ mm}$ rests on its base on HP. Describe how to draw its isometric projection.',
            difficulty: 'Medium',
            hint: 'Use the Box/Offset method: enclose base in a $50\\times 50$ square on the horizontal isometric plane and locate the apex vertically above its center.',
            solution: '1. Convert dimensions to isometric scale: $D_{\\text{iso}} = 40.82\\text{ mm}$, $h_{\\text{iso}} = 57.15\\text{ mm}$.\n2. Draw an isometric rhombus of side $40.82\\text{ mm}$ in the horizontal plane ($30^\\circ$ axes) and construct the base ellipse via the four-center method.\n3. From the rhombus center $O$, draw a vertical axis upward of length $57.15\\text{ mm}$ to locate apex $V$.\n4. Draw two lines from $V$ tangent to the base ellipse and dash the hidden back half of the ellipse.',
            examTag: 'end-sem',
          },
          {
            id: 9,
            text: 'Compare one-point, two-point, and three-point perspective projections in terms of object orientation relative to the Picture Plane (PP).',
            difficulty: 'Medium',
            hint: 'Count how many sets of orthogonal object edges are inclined (not parallel) to PP.',
            solution: '- **One-point:** Two principal axes (e.g., vertical and width) are parallel to PP; only depth edges recede to $1$ VP.\n- **Two-point:** Vertical edges are parallel to PP while both horizontal axes are inclined to PP, creating $2$ VPs on HL.\n- **Three-point:** All three principal axes are inclined to PP (observer looks sharply up or down), creating $3$ VPs.',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'In an isometric view (true scale) of a circle of diameter $80\\text{ mm}$, compute the lengths of the major and minor axes of the projected ellipse.',
            difficulty: 'Exam-Level',
            hint: 'In an isometric view ($1:1$ scale along $30^\\circ$ axes), the true circle is magnified by $\\sqrt{3/2}$ in 3D space before projection, so major axis $= D_{\\text{view}}\\sqrt{3/2}$ and minor axis $= D_{\\text{view}}/\\sqrt{2}$.',
            solution: 'An isometric view scales an isometric projection up by $\\sqrt{3/2} \\approx 1.2247$. In isometric projection of a $D$-diameter circle, major axis $= D$ and minor axis $= D/\\sqrt{3}$. Scaling by $\\sqrt{3/2}$ for an isometric view gives:\n- Major axis $= 80\\sqrt{3/2} \\approx 97.98\\text{ mm}$.\n- Minor axis $= 80\\frac{1}{\\sqrt{3}}\\sqrt{\\frac{3}{2}} = \\frac{80}{\\sqrt{2}} \\approx 56.57\\text{ mm}$.',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'A sphere of diameter $50\\text{ mm}$ rests centrally on the top square face of a frustum of a square pyramid (bottom base $60\\text{ mm}$, top face $40\\text{ mm}$, height $50\\text{ mm}$). List the exact isometric lengths and the circle radius used to draw the isometric projection.',
            difficulty: 'Exam-Level',
            hint: 'Multiply frustum edges and sphere center offset ($25\\text{ mm}$) by $0.8165$, but draw the sphere silhouette with true radius $25\\text{ mm}$.',
            solution: '- Bottom base isometric side $= 60\\times 0.8165 = 48.99\\text{ mm}$.\n- Top face isometric side $= 40\\times 0.8165 = 32.66\\text{ mm}$ (constructed concentrically at vertical isometric height $50\\times 0.8165 = 40.82\\text{ mm}$).\n- Sphere center located at vertical height $R_{\\text{iso}} = 25\\times 0.8165 = 20.41\\text{ mm}$ above top face center.\n- Sphere outline drawn as a circle of **true radius $25\\text{ mm}$** ($50\\text{ mm}$ diameter).',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'Explain the "Box Method" vs. "Offset Method" for constructing isometric drawings of pyramids and irregular solids.',
            difficulty: 'Exam-Level',
            hint: 'How do you handle inclined faces and curved edges that do not align with isometric axes?',
            solution: 'In the **Box Method**, the solid is enclosed inside the smallest bounding rectangular prism; vertices on the outer box faces are transferred directly along isometric axes and joined. In the **Offset Method**, points inside the box (like a pyramid apex or points on an irregular curve) are located by orthogonal offsets $(x, y, z)$ measured parallel to the three isometric axes from a reference corner.',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'A pentagonal prism of base side $30\\text{ mm}$ and height $60\\text{ mm}$ rests on HP. Explain how to transfer the non-isometric base pentagon onto an isometric plane.',
            difficulty: 'Medium',
            hint: 'Enclose the true pentagon in a rectangle in the orthographic view, then locate each corner by isometric offsets along the bounding rectangle sides.',
            solution: 'Draw the true pentagon inside a tight bounding rectangle $PQRS$ in the Top View. Transfer rectangle $PQRS$ onto the horizontal isometric plane ($30^\\circ$ axes) using isometric lengths. Measure the corner offsets along the rectangle edges ($P1, Q2$, etc.) and plot them along the isometric box edges, then join the five vertices.',
            examTag: 'sessional-1',
          },
          {
            id: 14,
            text: 'In two-point perspective, an edge of a rectangular block touches the Picture Plane (PP) vertically. What is special about the height of this vertical edge in the perspective view?',
            difficulty: 'Medium',
            hint: 'Lines lying directly in the Picture Plane experience zero perspective scaling.',
            solution: 'Because that vertical edge lies directly on the Picture Plane (called the **Line of True Heights**), its height appears in **true length** in the perspective drawing; all other vertical edges behind PP appear shorter.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'Distinguish between Cavalier and Cabinet oblique projections in terms of the receding axis scale.',
            difficulty: 'Easy',
            hint: 'Both show the front face in true shape and size, differing in depth scale.',
            solution: 'In **Cavalier projection**, the receding axis (commonly at $45^\\circ$) is drawn at **full ($1:1$) scale**, whereas in **Cabinet projection**, the receding axis is drawn at **half ($1:2$) scale** to reduce visual distortion.',
            examTag: 'sessional-1',
          },
        ],
      },
      {
        id: 'mel101-sections-and-development-of-surfaces',
        title: 'Sections and Development of Surfaces',
        order: 3,
        estimatedTime: 75,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Section of Solids | Concept & Problem Series',
            embedUrl: 'https://www.youtube-nocookie.com/embed/tm3Ty2yimbc',
            fallbackUrl: 'https://www.youtube.com/watch?v=tm3Ty2yimbc',
            duration: '15:32',
            instructor: 'Prof. Manas Patnaik',
          },
          {
            platform: 'YouTube',
            title: 'Section of Solid - Cone Cut by Inclined Section Plane',
            embedUrl: 'https://www.youtube-nocookie.com/embed/zfC8LD8riiU',
            fallbackUrl: 'https://www.youtube.com/watch?v=zfC8LD8riiU',
            duration: '19:14',
            instructor: 'Prof. Manas Patnaik',
          },
        ],
        lectureNotes: `## Sections of Solids and True Shape of Section

To reveal hidden internal details or study cut cross-sections, a solid is sliced by an imaginary **Section Plane (Cutting Plane)**, represented by a chain thin line thick at the ends with viewing arrows. The cut surface is highlighted with **section hatching lines** drawn at $45^\\circ$ to the main outline or $XY$ line, spaced uniformly ($2\\text{–}3\\text{ mm}$).

### Obtaining the True Shape of a Section

1. If a section plane is parallel to HP or VP, the **Top View** or **Front View** directly shows the true shape.
2. If the section plane is **Auxiliary Inclined (AIP)** (perpendicular to VP, inclined at $\\theta$ to HP), draw an **Auxiliary Inclined Plane ($X_1Y_1$)** parallel to the section plane trace (VT) and project perpendicular distances from the Top View (distances from $XY$) to construct the **True Shape of Section**.

### Conic Sections from Cutting a Right Circular Cone

Depending on the section plane angle $\\theta$ relative to the half-apex angle $\\alpha$ of the cone:
- $\\theta = 0^\\circ$ (parallel to base): **Circle**
- $0^\\circ < \\theta < 90^\\circ - \\alpha$ (cuts all generators): **Ellipse**
- $\\theta = 90^\\circ - \\alpha$ (parallel to an end generator): **Parabola**
- $\\theta > 90^\\circ - \\alpha$ (cuts base & axis steeper than generator): **Hyperbola**
- Plane passes through apex: **Isosceles Triangle**

### Development of Lateral Surfaces

**Surface development** unfolds all outer faces of a 3D solid onto a flat 2D sheet—essential in sheet-metal fabrication, ducts, hoppers, and pressure vessels. Three classic methods exist:

1. **Parallel-Line Development (Prisms & Cylinders):** Stretch out the perimeter ($\\pi D$ for a cylinder, $n \\times a$ for an $n$-gon prism) as a straight line and draw vertical generators at true heights.
2. **Radial-Line Development (Pyramids & Cones):** Draw an arc of radius equal to the **true slant edge / true generator length $L$**. For a right circular cone of base radius $r$ and slant height $L$, the sector subtends central angle:

$$\\theta = \\frac{r}{L} \\times 360^\\circ$$

3. **Triangulation Method (Transition Pieces):** Subdivide warped or transition surfaces (e.g., square-to-round ducts) into small planar triangles using true edge lengths.

### Worked Example

**Problem:** A right circular cone of base diameter $60\\text{ mm}$ and axis height $40\\text{ mm}$ is developed laterally. Find the slant height $L$ and the sector angle $\\theta$ of the developed cone.

**Solution:** Base radius $r = 30\\text{ mm}$, height $h = 40\\text{ mm}$. Slant height:

$$L = \\sqrt{r^2 + h^2} = \\sqrt{30^2 + 40^2} = 50\\text{ mm}$$

Sector angle:

$$\\theta = \\frac{r}{L} \\times 360^\\circ = \\frac{30}{50} \\times 360^\\circ = 216^\\circ$$`,
        quickFormulas: `### Key Formulas: Sections & Development
- **Cylinder Stretch-Out Length:** $C = \\pi D$
- **Cone Slant Height & Sector Angle:** $L = \\sqrt{r^2 + h^2}$, $\\quad \\theta = \\frac{r}{L}\\times 360^\\circ$
- **Shortest String Path on Surface:** Straight line connecting start and end points on the **2D development**
- **Hatching Angle:** $45^\\circ$ continuous thin parallel lines
- **True Length of Slant Edge (Pyramid):** Rotate edge in TV parallel to $XY$, then measure length in FV`,
        questions: [
          {
            id: 1,
            text: 'A right circular cylinder of base diameter $50\\text{ mm}$ and height $80\\text{ mm}$ is developed laterally. What are the dimensions of the developed rectangle?',
            difficulty: 'Easy',
            hint: 'Width equals circumference $\\pi D$.',
            solution: 'A rectangle of width $\\pi D = 50\\pi \\approx 157.08\\text{ mm}$ and height $80\\text{ mm}$.',
            examTag: 'sessional-2',
          },
          {
            id: 2,
            text: 'Find the sector angle $\\theta$ for the lateral development of a cone of base radius $25\\text{ mm}$ and slant height $100\\text{ mm}$.',
            difficulty: 'Easy',
            hint: 'Use $\\theta = \\frac{r}{L}\\times 360^\\circ$.',
            solution: '$\\theta = \\frac{25}{100} \\times 360^\\circ = 90^\\circ$.',
            examTag: 'sessional-2',
          },
          {
            id: 3,
            text: 'What curve is formed on the lateral development of a cylinder cut by an inclined plane at $45^\\circ$ to its axis?',
            difficulty: 'Easy',
            hint: 'Height varies as $z = h_0 + r\\cos\\phi$.',
            solution: 'A **sine wave (sinusoidal curve)** of one full period across the circumference $\\pi D$.',
            examTag: 'sessional-2',
          },
          {
            id: 4,
            text: 'Which conic section is produced when a cutting plane cuts a right circular cone parallel to one of its extreme generators?',
            difficulty: 'Easy',
            hint: 'Recall the relationship between cutting angle $\\theta$ and generator angle.',
            solution: 'A **parabola**.',
            examTag: 'sessional-2',
          },
          {
            id: 5,
            text: 'Which development method is suitable for a transition piece connecting a circular pipe to a rectangular duct?',
            difficulty: 'Easy',
            hint: 'Neither parallel-line nor radial-line applies to non-prismatic, non-pyramidal adapters.',
            solution: 'The **Triangulation Method**.',
            examTag: 'sessional-2',
          },
          {
            id: 6,
            text: 'At what angle are section hatching lines normally drawn, and what standard line type represents the cutting plane?',
            difficulty: 'Easy',
            hint: 'Standard BIS SP:46 convention.',
            solution: 'Section hatching uses continuous thin parallel lines at **$45^\\circ$** to the outline/horizontal. The cutting plane is shown by a **chain thin line thick at the ends** with directional arrows.',
            examTag: 'sessional-2',
          },
          {
            id: 7,
            text: 'A square pyramid of base side $40\\text{ mm}$ and axis $60\\text{ mm}$ rests on HP with all base edges equally inclined to VP. Find the true length of each slant edge needed for radial-line development.',
            difficulty: 'Medium',
            hint: 'Half-diagonal of base $= \\frac{40\\sqrt{2}}{2} = 20\\sqrt{2}\\text{ mm}$; slant edge $= \\sqrt{(20\\sqrt{2})^2 + 60^2}$.',
            solution: 'Half-diagonal $R = 20\\sqrt{2} \\approx 28.28\\text{ mm}$. True slant edge $L = \\sqrt{800 + 3600} = \\sqrt{4400} \\approx 66.33\\text{ mm}$.',
            examTag: 'sessional-2',
          },
          {
            id: 8,
            text: 'A hexagonal prism of base side $30\\text{ mm}$ and height $70\\text{ mm}$ is cut by an AIP at $45^\\circ$ to HP bisecting the axis. Explain how to construct the true shape of the section.',
            difficulty: 'Medium',
            hint: 'Project perpendicular to the VT line onto an auxiliary plane $X_1Y_1 \\parallel \\text{VT}$ using widths from the Top View.',
            solution: '1. Draw FV and TV, locate the $45^\\circ$ section plane line (VT) passing through the midpoint of the axis in FV, intersecting the vertical edges.\n2. Draw an auxiliary reference line $X_1Y_1$ parallel to VT.\n3. Project perpendiculars from all intersection points on VT across $X_1Y_1$ and transfer the corresponding distances from $XY$ in the Top View to obtain an elongated hexagon (true shape).',
            examTag: 'sessional-2',
          },
          {
            id: 9,
            text: 'A square prism of base side $40\\text{ mm}$ and height $80\\text{ mm}$ rests on HP with faces equally inclined to VP. A string is wound tightly around all four lateral faces from one bottom corner $A$ back to the top corner directly above $A$. Find the minimum length of the string.',
            difficulty: 'Medium',
            hint: 'Unfold the 4 lateral faces into a $160\\text{ mm} \\times 80\\text{ mm}$ rectangle and take the diagonal.',
            solution: 'Total lateral perimeter $= 4 \\times 40 = 160\\text{ mm}$, height $= 80\\text{ mm}$. On the flat development, the shortest path is the straight diagonal:\n$$L_{\\text{min}} = \\sqrt{160^2 + 80^2} = \\sqrt{25600 + 6400} = \\sqrt{32000} \\approx 178.89\\text{ mm}.$$',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'A cone of base diameter $60\\text{ mm}$ and slant height $90\\text{ mm}$ has an ant walking on its curved surface from a base point $P$ completely around the cone back to $P$ along the shortest possible path. Find the length of this path.',
            difficulty: 'Medium',
            hint: 'Find the sector angle $\\theta = \\frac{30}{90}\\times 360^\\circ = 120^\\circ$, then find the straight chord connecting $P$ to $P$ on the development.',
            solution: 'Sector angle $\\theta = \\frac{30}{90}\\times 360^\\circ = 120^\\circ$. On the 2D sector of radius $L = 90\\text{ mm}$, the two images of $P$ are separated by $120^\\circ$. By the law of cosines (or chord formula $2L\\sin(\\theta/2)$):\n$$d = 2(90)\\sin 60^\\circ = 90\\sqrt{3} \\approx 155.88\\text{ mm}.$$',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'A cylinder of diameter $50\\text{ mm}$ and height $70\\text{ mm}$ rests on HP. A cutting plane perpendicular to VP and inclined at $30^\\circ$ to HP cuts the cylinder through the midpoint of its axis. Find the major and minor axes of the true shape of the section.',
            difficulty: 'Exam-Level',
            hint: 'Minor axis equals cylinder diameter $D$; major axis equals $D/\\cos\\theta$.',
            solution: 'The section is an ellipse with minor axis $= D = 50\\text{ mm}$ and major axis $= \\frac{D}{\\cos 30^\\circ} = \\frac{50}{\\sqrt{3}/2} \\approx 57.74\\text{ mm}$.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'A square pyramid of base side $40\\text{ mm}$ and axis $65\\text{ mm}$ rests on HP with a base edge parallel to VP. A vertical section plane $10\\text{ mm}$ in front of the axis cuts the pyramid. What is the true shape of the section and how is it drawn?',
            difficulty: 'Exam-Level',
            hint: 'A plane parallel to VP cutting a square pyramid in front of the axis misses the apex and cuts two slant edges plus two base edges, appearing in true shape in the Front View.',
            solution: 'In the Top View, the pyramid base runs from $y_{\\text{center}} - 20$ to $y_{\\text{center}} + 20$. The vertical section plane parallel to VP at $y = 10\\text{ mm}$ in front of the axis cuts the two front slant edges ($OA$ and $OB$) at their mid-heights ($z = 65/2 = 32.5\\text{ mm}$, separated horizontally by $20\\text{ mm}$) and cuts the two side base edges ($AD$ and $BC$) at $z = 0$ (separated by $40\\text{ mm}$). Thus the cut forms a **symmetrical trapezoid** (height $32.5\\text{ mm}$, bottom base $40\\text{ mm}$, top parallel edge $20\\text{ mm}$), seen directly in **true shape** with $45^\\circ$ hatching in the **Front View**.',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'Explain why a sphere cannot be developed accurately onto a flat sheet and state an approximate engineering method used for spheres.',
            difficulty: 'Medium',
            hint: 'A sphere is doubly curved (non-zero Gaussian curvature), unlike cones and cylinders.',
            solution: 'A sphere is a **non-developable (doubly curved)** surface because it curves in two orthogonal directions simultaneously and cannot be flattened without stretching or tearing. Practically, it is approximated using the **Zone Method** (frusta of cones) or the **Lune/Gore Method** (cylindrical strips).',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'A hollow frustum of a cone has bottom diameter $80\\text{ mm}$, top diameter $40\\text{ mm}$, and vertical height $50\\text{ mm}$. Find the inner radius $R_1$, outer radius $R_2$, and sector angle $\\theta$ of its sheet-metal blank.',
            difficulty: 'Exam-Level',
            hint: 'Extend the frustum to the full cone apex using similar triangles: $\\frac{H}{R_b} = \\frac{H - 50}{R_t}$.',
            solution: 'Full cone height $H$: $\\frac{H}{40} = \\frac{H - 50}{20} \\implies H = 100\\text{ mm}$.\nFull slant height $R_2 = \\sqrt{40^2 + 100^2} = \\sqrt{11600} \\approx 107.70\\text{ mm}$.\nRemoved top cone slant height $R_1 = \\frac{R_2}{2} \\approx 53.85\\text{ mm}$.\nSector angle $\\theta = \\frac{40}{107.70} \\times 360^\\circ \\approx 133.70^\\circ$.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'When developing a truncated prism cut by an oblique section plane, why must all cut-edge heights be projected from the **Front View** rather than the Top View?',
            difficulty: 'Exam-Level',
            hint: 'When the prism rests on HP, vertical edges show true heights in FV.',
            solution: 'When a right prism stands on HP, its vertical edges are parallel to VP, so their **true vertical heights** appear exclusively in the **Front View**. Projecting horizontal lines directly from the intersection points in FV onto the corresponding generator lines in the development guarantees exact true heights.',
            examTag: 'end-sem',
          },
        ],
      },
    ],
  },
  {
    id: 'hul101',
    code: 'HUL101',
    name: 'Communication Skills',
    type: 'HM',
    ltp: [2, 0, 2],
    credits: 3,
    departmentId: 'common',
    semesterNumber: 1,
    topics: [
      {
        id: 'hul101-technical-writing-fundamentals',
        title: 'Technical Writing Fundamentals',
        order: 1,
        estimatedTime: 55,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Linguistics, Style and Writing in the 21st Century',
            embedUrl: 'https://www.youtube-nocookie.com/embed/7rYAnYXIhL0',
            fallbackUrl: 'https://www.youtube.com/watch?v=7rYAnYXIhL0',
            duration: '52:40',
            instructor: 'Prof. Steven Pinker (The Royal Institution)',
          },
          {
            platform: 'YouTube',
            title: 'TED\'s Secret to Great Public Speaking & Clear Ideas',
            embedUrl: 'https://www.youtube-nocookie.com/embed/-FOCpMAww28',
            fallbackUrl: 'https://www.youtube.com/watch?v=-FOCpMAww28',
            duration: '7:55',
            instructor: 'Chris Anderson (TED)',
          },
        ],
        lectureNotes: `## Purpose and Principles of Technical Writing

**Technical writing** communicates complex engineering, scientific, and procedural information with precision, clarity, and zero ambiguity. Unlike literary prose, technical writing prioritizes efficiency and reader comprehension—guided by the **7 Cs of Communication**: Clarity, Conciseness, Concreteness, Correctness, Coherence, Completeness, and Courtesy.

### Overcoming the "Curse of Knowledge"

Cognitive scientist Steven Pinker emphasizes that the biggest barrier in technical prose is the **curse of knowledge**—assuming the reader already shares your mental model, jargon, and unstated steps. Effective technical writers:
- Define specialized acronyms on first use (e.g., *Finite Element Analysis (FEA)*).
- Prefer **active voice** (*"The controller samples the sensor at 1 kHz"*) over vague passive constructions unless the actor is irrelevant.
- Eliminate **zombie nouns (nominalizations)** (*"make a decision"* $\\to$ *"decide"*; *"perform an evaluation of"* $\\to$ *"evaluate"*).

### Structure of Engineering Documents

1. **Abstract / Executive Summary:** Self-contained 150–250 word overview stating problem, methodology, key quantitative results, and conclusion.
2. **IMRaD Format (Lab & Research Reports):** *Introduction, Methods, Results, and Discussion*. Keep raw measurements distinct from interpretation.
3. **Technical Proposals & SOPs:** State scope, deliverables, risk/safety warnings, numbered sequential procedures, and acceptance criteria.

### Precision in Graphics, Citations, and Typography

Every figure and table must be numbered, captioned, and explicitly referenced in the prose (e.g., *"As shown in Fig. 2..."*). Maintain consistent SI units, significant figures, and citation formatting (IEEE numeric \`[1]\` or APA).

### Worked Example: Editing Cluttered Prose

- **Weak:** *"An investigation was conducted by our team in order to achieve a reduction in the latency of the database query system due to the fact that users were experiencing delays."* (30 words, passive, wordy)
- **Improved:** *"Our team optimized the database indexing to cut query latency by $42\\%$, resolving user-facing timeouts."* (16 words, active, concrete, quantified)`,
        quickFormulas: `### Quick Checklist: Technical Writing
- **7 Cs:** Clear, Concise, Concrete, Correct, Coherent, Complete, Courteous
- **Report Spine (IMRaD):** Introduction $\\to$ Methods $\\to$ Results $\\to$ Discussion
- **Active vs. Passive:** Prefer *Subject + Strong Verb + Object*; use passive selectively in Materials/Methods when the procedure matters more than the operator
- **De-cluttering Rules:**
  - *in order to* $\\to$ *to*
  - *due to the fact that* $\\to$ *because*
  - *at this point in time* $\\to$ *now*`,
        questions: [
          {
            id: 1,
            text: 'What distinguishes technical writing from creative or literary writing in terms of primary goal and style?',
            difficulty: 'Easy',
            hint: 'Contrast ambiguity/figurative expression with precision/efficiency.',
            solution: 'Technical writing aims to convey exact, actionable, unambiguous information efficiently to a target audience, prioritizing clarity, objectivity, and structured formatting over figurative language or emotional ornament.',
            examTag: 'sessional-1',
          },
          {
            id: 2,
            text: 'List the 7 Cs of effective technical communication.',
            difficulty: 'Easy',
            hint: 'All seven attributes start with the letter C.',
            solution: 'Clarity, Conciseness, Concreteness, Correctness, Coherence, Completeness, and Courtesy.',
            examTag: 'sessional-1',
          },
          {
            id: 3,
            text: 'Rewrite in concise active voice: *"A measurement of the voltage was performed by the technician utilizing a digital multimeter."*',
            difficulty: 'Easy',
            hint: 'Make "the technician" the subject and replace "performed a measurement of" with "measured".',
            solution: '*"The technician measured the voltage with a digital multimeter."*',
            examTag: 'sessional-1',
          },
          {
            id: 4,
            text: 'What does the acronym IMRaD stand for in engineering and scientific reports?',
            difficulty: 'Easy',
            hint: 'Four standard sections of a technical research or lab report.',
            solution: '**Introduction, Methods, Results, and Discussion**.',
            examTag: 'sessional-1',
          },
          {
            id: 5,
            text: 'Replace the wordy phrase *"in the event that"* and *"for the purpose of"* with single-word equivalents.',
            difficulty: 'Easy',
            hint: 'Think of standard prepositions/conjunctions.',
            solution: '*"in the event that"* $\\to$ **if**; *"for the purpose of"* $\\to$ **for** (or **to**).',
            examTag: 'sessional-1',
          },
          {
            id: 6,
            text: 'Where should a table caption be placed compared to a figure caption in IEEE/standard engineering style?',
            difficulty: 'Easy',
            hint: 'One goes above, the other goes below.',
            solution: '**Table captions** are placed **above** the table, whereas **Figure captions** are placed **below** the figure.',
            examTag: 'sessional-1',
          },
          {
            id: 7,
            text: 'Explain Steven Pinker\'s concept of the "curse of knowledge" and give two practical techniques to overcome it in a user manual.',
            difficulty: 'Medium',
            hint: 'Consider how experts forget what beginners do not know.',
            solution: 'The curse of knowledge is the cognitive bias where an expert struggles to imagine not knowing what they already know, leading to skipped steps and unexplained jargon. Techniques: (1) define acronyms/terms on first use and add a glossary; (2) have a non-specialist test the manual step-by-step and flag confusing assumptions.',
            examTag: 'sessional-1',
          },
          {
            id: 8,
            text: 'Differentiate between a **Descriptive Abstract** and an **Informative Abstract** for an engineering project report.',
            difficulty: 'Medium',
            hint: 'Does the abstract summarize only the scope, or does it include key findings and metrics?',
            solution: 'A **descriptive abstract** outlines what the report covers (purpose and scope) without revealing results or conclusions (usually 50–100 words). An **informative abstract** summarizes the entire paper—purpose, methods, quantitative results, and main conclusions—serving as a standalone substitute (150–250 words).',
            examTag: 'sessional-1',
          },
          {
            id: 9,
            text: 'Identify and fix the nominalizations in: *"The implementation of the algorithm resulted in the achievement of an improvement in accuracy."*',
            difficulty: 'Medium',
            hint: 'Convert nouns ending in -tion/-ment back into strong verbs.',
            solution: 'Nominalizations: *implementation, achievement, improvement*. Revised: *"Implementing the algorithm improved accuracy."* (14 words $\\to$ 5 words).',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'Why is the "Results" section separated from the "Discussion" section in formal technical reports?',
            difficulty: 'Medium',
            hint: 'Distinguish objective data from interpretation.',
            solution: 'Separating them keeps **objective empirical observations** (tables, graphs, statistical outcomes) distinct from **subjective interpretation** (why trends occurred, sources of error, comparison with theory, and limitations), allowing readers to verify raw evidence independently.',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'Draft a 4-point Standard Operating Procedure (SOP) warning/step sequence for energizing a high-voltage DC power supply in a lab, demonstrating imperative mood and safety placement.',
            difficulty: 'Exam-Level',
            hint: 'Place safety warnings *before* the hazardous action step, and start steps with action verbs.',
            solution: '**WARNING:** Verify the output voltage knob is set to $0\\text{ V}$ before powering on to prevent equipment damage or electric shock.\n1. **Inspect** all banana-plug leads for frayed insulation.\n2. **Connect** the circuit load with the supply switch in the `OFF` position.\n3. **Switch** the main power `ON` and verify the green standby LED.\n4. **Rotate** the voltage control slowly clockwise until the desired voltage appears on the display.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'Compare IEEE and APA citation formats and explain why consistent citation is critical in engineering ethics.',
            difficulty: 'Exam-Level',
            hint: 'IEEE uses bracketed numbers `[1]` in order of appearance; APA uses `(Author, Year)`.',
            solution: 'IEEE uses sequential bracketed numerals (`[1]`) matching a numbered reference list—compact for dense technical text. APA uses author-date in-text citations (`(Smith, 2024)`) arranged alphabetically—useful when publication recency matters. Consistent citation prevents plagiarism, gives proper intellectual credit, and lets readers trace and verify data sources.',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'Explain **parallelism** in technical bulleted lists and correct this faulty list: *"The new sensor offers: (a) high accuracy, (b) it consumes low power, (c) calibrating easily."* ',
            difficulty: 'Medium',
            hint: 'Ensure every list item uses the same grammatical form (all noun phrases).',
            solution: 'Parallelism means giving items of equal logical rank identical grammatical structure so readers scan effortlessly. Corrected noun-phrase list: *"The new sensor offers: (a) high accuracy, (b) low power consumption, and (c) easy calibration."*',
            examTag: 'sessional-1',
          },
          {
            id: 14,
            text: 'When is passive voice actually *preferable* in technical writing? Give an example.',
            difficulty: 'Exam-Level',
            hint: 'Think of lab Materials & Methods or incident reports where the recipient/object of the action is the focus.',
            solution: 'Passive voice is preferred when the **process or object** matters more than who performed it, or when avoiding accusatory blame in objective reporting. Example: *"The steel specimens were annealed at $850^\\circ\\text{C}$ for $2\\text{ hours}$ and air-cooled to room temperature."*',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'Analyze the ambiguity in *"Only test the circuit when the capacitor is discharged with a resistor"* and rewrite it unambiguously.',
            difficulty: 'Exam-Level',
            hint: 'Misplaced "only" and unclear attachment of "with a resistor".',
            solution: 'Ambiguity: *"only"* modifies *"test"* instead of *"when"*, and *"with a resistor"* could modify testing or discharging. Unambiguous rewrite: *"First discharge the capacitor through a bleed resistor; test the circuit only after voltage drops below $5\\text{ V}$."*',
            examTag: 'end-sem',
          },
        ],
      },
      {
        id: 'hul101-presentation-skills',
        title: 'Presentation Skills',
        order: 2,
        estimatedTime: 50,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'How to speak so that people want to listen',
            embedUrl: 'https://www.youtube-nocookie.com/embed/eIho2S0ZahI',
            fallbackUrl: 'https://www.youtube.com/watch?v=eIho2S0ZahI',
            duration: '9:58',
            instructor: 'Julian Treasure (TED)',
          },
          {
            platform: 'YouTube',
            title: 'Your body language may shape who you are',
            embedUrl: 'https://www.youtube-nocookie.com/embed/Ks-_Mh1QhMc',
            fallbackUrl: 'https://www.youtube.com/watch?v=Ks-_Mh1QhMc',
            duration: '21:02',
            instructor: 'Amy Cuddy (TED)',
          },
        ],
        lectureNotes: `## Designing and Delivering High-Impact Technical Presentations

An engineering presentation is **not** a spoken version of a written report; it is a real-time, visual, persuasive narrative built around a single clear **throughline** (core takeaway). Audience attention peaks in the first 60 seconds and drops sharply during dense text slides.

### Structuring the Talk

- **Opening Hook (10%):** Begin with a relatable engineering problem, surprising statistic, or live demo rather than reading the title slide verbatim. State your central thesis early.
- **Body (75%):** Organize into 3 logical pillars (problem $\\to$ proposed design $\\to$ validation/results). Use explicit signposting transitions (*"Having seen the bottleneck, let's examine our thermal solution"*).
- **Conclusion & Q&A (15%):** Summarize key quantitative gains and close with a clear call to action or future roadmap.

### Visual Slide Design (Assertion-Evidence Model)

Replace bullet-heavy templates with the **Assertion-Evidence** approach:
- **Title as a full-sentence assertion:** Instead of *"Results"*, write *"Copper fins reduced peak MOSFET temperature by $18^\\circ\\text{C}$"*.
- **Minimal text:** Follow the $6 \\times 6$ guideline at most—prefer annotated diagrams, clean plots with legible axis labels ($\\ge 18\\text{ pt}$ font), and high-contrast colors.

### Vocal Delivery and Non-Verbal Presence

Julian Treasure's vocal toolbox highlights **Register, Timbre, Prosody, Pace, Pitch, and Volume**. Strategic **pauses** after major claims let listeners process numbers while curbing filler words (*"um", "like"*). Maintain steady eye contact across room quadrants, open posture, and purposeful gestures.

### Worked Example: Turning a Text Slide into Assertion-Evidence

- **Poor Slide:** Title: *Battery Cooling* + 6 long bullets explaining fan airflow, heat sink mass, and $12\\%$ weight penalty.
- **Assertion-Evidence Slide:** Headline: *"Active fin cooling cuts cell peak temp by $22\\%$ with only $40\\text{ g}$ added mass"*, paired with a thermal contour plot on the left and a 2-bar mass/temp chart on the right.`,
        quickFormulas: `### Quick Reference: Presentation Skills
- **Core Structure:** Hook (10%) $\\to$ 3-Point Body (75%) $\\to$ Synthesis & Call to Action (15%)
- **Vocal Toolbox (HAIL):** Honesty, Authenticity, Integrity, Love (Julian Treasure)
- **Slide Readability:** Minimum body font $24\\text{ pt}$; labels $\\ge 18\\text{ pt}$; max 1 main idea per slide
- **Q&A Framework (PREP):** Pause/Paraphrase question $\\to$ Respond concisely $\\to$ Evidence/Example $\\to$ Pivot/Check satisfaction`,
        questions: [
          {
            id: 1,
            text: 'What is the "throughline" of a presentation according to TED curation principles?',
            difficulty: 'Easy',
            hint: 'The single unifying theme connecting every slide.',
            solution: 'The **throughline** is the single core idea or central thread that connects every example, data point, and slide into one coherent takeaway for the audience.',
            examTag: 'sessional-1',
          },
          {
            id: 2,
            text: 'What is the Assertion-Evidence slide design model?',
            difficulty: 'Easy',
            hint: 'Compare a phrase title + bullet points vs. a full-sentence headline + visual proof.',
            solution: 'Instead of topic-phrase headings and bulleted text, each slide uses a **sentence-headline stating the main claim (assertion)** paired with **visual evidence** (graph, diagram, or photo) in the body.',
            examTag: 'sessional-1',
          },
          {
            id: 3,
            text: 'Name four vocal qualities you can vary to keep an audience engaged during a technical talk.',
            difficulty: 'Easy',
            hint: 'Recall Julian Treasure\'s vocal toolbox.',
            solution: '**Pace** (speed/pauses), **Pitch** (intonation/prosody), **Volume** (projection for emphasis), and **Timbre/Register** (warm, steady chest voice).',
            examTag: 'sessional-1',
          },
          {
            id: 4,
            text: 'Why are deliberate 1–2 second pauses superior to filler words like "um" or "uh"?',
            difficulty: 'Easy',
            hint: 'Think of cognitive load and perceived confidence.',
            solution: 'Silence signals confidence and gives the audience time to absorb technical data, whereas filler words distract listeners and undermine perceived authority.',
            examTag: 'sessional-1',
          },
          {
            id: 5,
            text: 'What should be the minimum font size for body text and graph labels on projected slides?',
            difficulty: 'Easy',
            hint: 'Ensure readability from the back row of a lecture hall.',
            solution: 'Body text should be at least **$24\\text{ pt}$** (titles $32\\text{–}40\\text{ pt}$) and chart axis labels at least **$18\\text{ pt}$**.',
            examTag: 'sessional-1',
          },
          {
            id: 6,
            text: 'What is a practical eye-contact strategy when presenting to a large room of 60+ people?',
            difficulty: 'Medium',
            hint: 'Divide the room into zones rather than staring at the screen or one person.',
            solution: 'Divide the room into $3\\text{–}4$ quadrants and hold natural eye contact with one person in a quadrant for $3\\text{–}5$ seconds (one thought) before shifting smoothly to another quadrant.',
            examTag: 'sessional-1',
          },
          {
            id: 7,
            text: 'Convert the generic slide title *"Experimental Setup"* into an effective Assertion-Evidence headline for a wind-tunnel drag test.',
            difficulty: 'Medium',
            hint: 'State *what* the setup accomplished or why its design matters.',
            solution: '*"Subsonic wind-tunnel rig measures airfoil drag within $\\pm 1.5\\%$ accuracy at $30\\text{ m/s}$"* — paired with a labeled schematic diagram.',
            examTag: 'sessional-1',
          },
          {
            id: 8,
            text: 'How should a presenter handle a difficult Q&A question whose exact answer they do not know?',
            difficulty: 'Medium',
            hint: 'Never bluff; acknowledge honestly and connect to what you do know.',
            solution: 'Thank the questioner, state honestly what you have not yet measured (*"We haven\'t tested at temperatures above $120^\\circ\\text{C}$ yet"*), share a reasoned engineering hypothesis or related data you *did* test, and offer to follow up afterward.',
            examTag: 'end-sem',
          },
          {
            id: 9,
            text: 'Explain the role of "signposting" in an oral technical presentation and provide two example phrases.',
            difficulty: 'Medium',
            hint: 'Verbal roadmaps tell listeners where they are in your talk.',
            solution: 'Signposting explicitly links sections so listeners do not lose the thread. Examples: *"Now that we\'ve quantified the latency bottleneck, let\'s look at our caching fix,"* and *"To summarize my three findings before taking questions..."*',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'List three common visual errors students make when pasting MATLAB/Python plots onto slides, and how to fix them.',
            difficulty: 'Medium',
            hint: 'Think of line thickness, legends, and font size.',
            solution: '1. Tiny axis fonts $\\to$ export at $18\\text{–}22\\text{ pt}$ with units.\n2. Thin hairline curves $\\to$ increase line width to $2\\text{–}3\\text{ pt}$ and use colorblind-safe contrast.\n3. Cluttered legends/gridlines $\\to$ label curves directly and remove redundant background clutter.',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'Design a 60-second opening hook for presenting a low-cost solar water purifier designed for rural clinics.',
            difficulty: 'Exam-Level',
            hint: 'Combine a vivid human/data hook, problem statement, and thesis.',
            solution: '*"Every day, rural clinics boil water over diesel generators just to sterilize instruments—costing ₹15,000 a month in fuel. What if rooftop sunlight could deliver medical-grade purified water at zero fuel cost? Today I\'ll show how our ₹4,000 parabolic UV-thermal purifier cuts pathogen load by $99.9\\%$ in 20 minutes."*',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'Why does Amy Cuddy emphasize open, expansive posture before high-stakes speaking, and how does posture affect both speaker and audience?',
            difficulty: 'Exam-Level',
            hint: 'Consider non-verbal presence, breathing, and audience perception of competence.',
            solution: 'Open, grounded posture expands the diaphragm for stronger vocal projection, reduces defensive fidgeting, and visually signals confidence and openness to the audience—creating a positive feedback loop of calm presence.',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'A presenter has 8 minutes for a project defense but prepared 24 text-dense slides. Diagnose the problem and propose a restructuring plan.',
            difficulty: 'Exam-Level',
            hint: 'Budget roughly 1–1.5 minutes per substantive slide.',
            solution: 'At 20 seconds per dense slide, the audience will experience cognitive overload and the speaker will rush. Restructure to **7–8 visual slides** (~1 min/slide), move raw data tables to backup Appendix slides for Q&A, and highlight only the top 3 results.',
            examTag: 'sessional-1',
          },
          {
            id: 14,
            text: 'How do you adapt a technical presentation about an embedded IoT system differently for (a) an IEEE technical panel vs. (b) angel investors?',
            difficulty: 'Exam-Level',
            hint: 'Contrast architecture/benchmarks with market problem/unit economics.',
            solution: '- **(a) Technical panel:** Emphasize microcontroller architecture, power budget ($\mu\\text{A}$ sleep current), latency benchmarks, error analysis, and protocol trade-offs.\n- **(b) Investors:** Lead with customer pain point, total addressable market, BOM unit cost vs. selling price, scalability, and competitive moat.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'What are the "Seven Deadly Sins of Speaking" highlighted by Julian Treasure?',
            difficulty: 'Easy',
            hint: 'Habits that make listeners tune out (gossip, judging, negativity, etc.).',
            solution: 'Gossip, judging, negativity, complaining, excuses, exaggeration (lying), and dogmatism (confusing opinions with facts).',
            examTag: 'sessional-1',
          },
        ],
      },
      {
        id: 'hul101-professional-communication',
        title: 'Professional Communication',
        order: 3,
        estimatedTime: 55,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: '10 ways to have a better conversation',
            embedUrl: 'https://www.youtube-nocookie.com/embed/R1vskiVDwl4',
            fallbackUrl: 'https://www.youtube.com/watch?v=R1vskiVDwl4',
            duration: '11:44',
            instructor: 'Celeste Headlee (TED)',
          },
          {
            platform: 'YouTube',
            title: 'How great leaders inspire action',
            embedUrl: 'https://www.youtube-nocookie.com/embed/qp0HIF3SfI4',
            fallbackUrl: 'https://www.youtube.com/watch?v=qp0HIF3SfI4',
            duration: '18:04',
            instructor: 'Simon Sinek (TED)',
          },
        ],
        lectureNotes: `## Workplace & Interpersonal Engineering Communication

Modern engineers spend over half their workday collaborating across teams, writing emails, participating in design reviews, and negotiating requirements. **Professional communication** aligns technical competence with emotional intelligence, clarity, and workplace etiquette.

### Professional Emails, Memos, and Meeting Minutes

1. **Email Structure:** Write a specific **Subject Line** with action and deadline (e.g., *"[Action Required] Review PCB Rev-2 Gerber Files by Fri 5 PM"*). Use **BLUF (Bottom Line Up Front)**—state your request or update in the very first sentence, use bulleted lists for multiple items, and specify clear next steps.
2. **Memos & Minutes of Meeting (MoM):** Record date, attendees, agenda, key decisions taken, and an **Action Item Table** (*Task, Owner, Due Date*).

### Active Listening and Constructive Conversations

Drawing on Celeste Headlee's principles:
- **Listen to understand, not to reply:** Avoid multitasking and premature interruptions.
- **Ask open-ended questions** (*"How did the thermal simulation behave under peak load?"* rather than *"Did it pass?"*).
- **Give constructive peer feedback (SBI Model):** State **Situation**, observable **Behavior**, and **Impact** without personal attacks.

### Group Discussions (GDs), Interviews, and Career Documents

- **Résumés:** Reverse-chronological, 1-page format for undergraduates; use **XYZ bullets** (*Accomplished [X] as measured by [Y], by doing [Z]*).
- **STAR Method in Interviews:** Frame behavioral answers around **Situation, Task, Action, Result**.
- **Group Discussions:** Contribute early with structured points, build respectfully on peers' ideas, synthesize differing viewpoints, and avoid dominating or interrupting.

### Worked Example: BLUF Email

- **Subject:** *Approval Needed: Lab Oscilloscope Calibration Budget (₹18,500) by Dec 4*
- **Body:** *"Dear Prof. Deshmukh, Please approve ₹18,500 from the ECE consumables grant to calibrate our two Tektronix oscilloscopes before the End-Sem lab exams on Dec 15. Attached is the vendor quote (10-day turnaround). Kindly reply 'Approved' by Dec 4 so we can schedule pickup. Regards, Aarav."*`,
        quickFormulas: `### Quick Frameworks: Professional Communication
- **BLUF:** Bottom Line Up Front (state the request/outcome in sentence 1)
- **SBI Feedback:** Situation + Behavior + Impact
- **STAR Interview:** Situation $\\to$ Task $\\to$ Action $\\to$ Result
- **XYZ Résumé Bullet:** *Accomplished [X] as measured by [Y], by doing [Z]*
- **Golden Circle (Sinek):** Why (purpose) $\\to$ How (process) $\\to$ What (product)`,
        questions: [
          {
            id: 1,
            text: 'What does BLUF stand for in professional email writing, and why is it effective?',
            difficulty: 'Easy',
            hint: 'Put the main point or request at the very start.',
            solution: '**Bottom Line Up Front**. It respects busy readers\' time by stating the main decision, update, or request in the first one or two sentences before supporting details.',
            examTag: 'sessional-2',
          },
          {
            id: 2,
            text: 'Explain the STAR method for answering behavioral interview questions.',
            difficulty: 'Easy',
            hint: 'Four letters describing a structured story.',
            solution: '**Situation** (context), **Task** (your responsibility), **Action** (specific steps *you* took), and **Result** (quantified outcome and lesson learned).',
            examTag: 'sessional-2',
          },
          {
            id: 3,
            text: 'What three essential columns must every Action Item table in Minutes of a Meeting (MoM) contain?',
            difficulty: 'Easy',
            hint: 'Who, what, and by when.',
            solution: '**Action/Task description**, **Owner (responsible person)**, and **Deadline/Due Date**.',
            examTag: 'sessional-2',
          },
          {
            id: 4,
            text: 'Rewrite this vague email subject line: *"Lab Doubt"* for a student emailing a professor about an upcoming microcontroller lab assignment.',
            difficulty: 'Easy',
            hint: 'Include course code, specific topic, and urgency/context.',
            solution: `*"[CSL101] Query on Timer Interrupt Register in Lab 4 (Due Nov 12)"*`,
            examTag: 'sessional-2',
          },
          {
            id: 5,
            text: 'Explain the difference between a closed-ended question and an open-ended question, giving one example of each in a design review.',
            difficulty: 'Medium',
            hint: 'Yes/no vs. exploratory explanation.',
            solution: 'A closed-ended question invites a yes/no or one-word answer (*"Did the code compile?"*). An open-ended question invites deeper insight (*"What trade-offs led you to choose SPI over I2C here?"*).',
            examTag: 'sessional-2',
          },
          {
            id: 6,
            text: 'What is the SBI model of giving constructive feedback?',
            difficulty: 'Easy',
            hint: 'Focus on observable facts rather than personality judgments.',
            solution: '**Situation** (when/where it happened), **Behavior** (specific observable actions/words), and **Impact** (effect on the team, project, or outcome).',
            examTag: 'sessional-2',
          },
          {
            id: 7,
            text: 'Convert this weak résumé bullet into a strong XYZ bullet: *"Worked on a website for college fest."*',
            difficulty: 'Medium',
            hint: 'Add scope, measurable impact, and technical stack.',
            solution: '*"Built the Aarohi fest registration portal serving 3,200+ attendees with zero downtime, cutting check-in wait time by $60\\%$ using Next.js and PostgreSQL."*',
            examTag: 'sessional-2',
          },
          {
            id: 8,
            text: 'Summarize four key rules from Celeste Headlee\'s talk on having better professional conversations.',
            difficulty: 'Medium',
            hint: 'Recall presence, open questions, listening, and avoiding equating experiences.',
            solution: '1. Don\'t multitask—be fully present.\n2. Ask open-ended questions (who, what, how, why).\n3. Don\'t equate your experience with theirs (*"it\'s not about you"*).\n4. Admit when you don\'t know and listen genuinely rather than waiting for your turn to speak.',
            examTag: 'end-sem',
          },
          {
            id: 9,
            text: 'In Simon Sinek\'s "Golden Circle" framework (*Why – How – What*), why do inspiring engineering leaders communicate from the inside out?',
            difficulty: 'Medium',
            hint: 'People buy *why* you do it before *what* you build.',
            solution: 'Starting with **Why** (the core purpose and problem impact) connects with human decision-making and motivates teams through shared purpose before explaining **How** (engineering methodology) and **What** (the final product).',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'A teammate repeatedly misses pull-request review deadlines, delaying integration. Draft a brief constructive message using the SBI model.',
            difficulty: 'Exam-Level',
            hint: 'Stay factual, respectful, and solution-oriented.',
            solution: '*"During this week\'s sprint (Situation), the auth PR sat unreviewed for 3 days past Tuesday\'s cutoff (Behavior), which blocked QA testing for the whole team (Impact). Could we set a daily 15-minute review window at 4 PM going forward?"*',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'Compare upward, downward, and lateral communication in an engineering organization and identify one common barrier in each.',
            difficulty: 'Exam-Level',
            hint: 'Think of hierarchy filtering, vagueness in delegation, and inter-departmental silos.',
            solution: '- **Upward** (engineer $\\to$ manager): status reports, escalations; barrier: fear of delivering bad news causes sugar-coating.\n- **Downward** (manager $\\to$ team): goals, specs, feedback; barrier: ambiguous instructions or lack of context.\n- **Lateral** (hardware $\\leftrightarrow$ software teams): interface coordination; barrier: jargon silos and misaligned schedules.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'Draft a formal BLUF email to an external vendor requesting a quotation and lead time for 10 units of an industrial pressure sensor for a student robotics project.',
            difficulty: 'Exam-Level',
            hint: 'Include Subject, BLUF request, exact part specs/quantity, delivery location, and deadline.',
            solution: '**Subject:** *RFQ: 10x MPX5700AP Pressure Sensors for VNIT Robotics Team (Response by Nov 20)*\n**Body:** *"Dear Sales Team, We request a formal quotation and delivery lead time for 10 units of the MPX5700AP pressure sensor (0–700 kPa) delivered to VNIT Nagpur (PIN 440010). Please include educational discount pricing, GST breakdown, and datasheet compliance certificates by Nov 20 so we can issue a PO this month. Best regards, Rohan Kulkarni, Team Lead, VNIT IvLabs."*',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'During a placement Group Discussion (GD), two members are arguing loudly and three quieter members haven\'t spoken. What constructive move demonstrates leadership?',
            difficulty: 'Medium',
            hint: 'De-escalate, summarize both sides neutrally, and invite quieter peers in.',
            solution: 'Politely bridge the conflict: *"Both cost and reliability are critical points; before we weigh them, let\'s hear perspectives from others who haven\'t shared yet—Ananya, what are your thoughts on maintenance costs?"* This shows emotional intelligence and facilitation.',
            examTag: 'sessional-2',
          },
          {
            id: 14,
            text: 'Outline a STAR-formatted response for the interview prompt: *"Tell me about a time a technical project failed and how you responded."*',
            difficulty: 'Exam-Level',
            hint: 'Focus on root-cause debugging, accountability, and measurable recovery.',
            solution: '- **S:** Our smart-grid prototype failed power-loss testing 48 hours before demo day.\n- **T:** As firmware lead, I had to isolate the reset bug and stabilize telemetry.\n- **A:** Used a logic analyzer to trace brownout voltage dips on the ESP32 rail, added a $470\\,\\mu\\text{F}$ decoupling capacitor, and enabled brownout interrupt logging.\n- **R:** Passed 50 consecutive surge cycles and won 2nd place at the regional hackathon.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'Explain why "Reply All" etiquette and tone awareness matter in asynchronous workplace tools like email and Slack.',
            difficulty: 'Easy',
            hint: 'Written text lacks vocal tone/facial cues and scales noise across inboxes.',
            solution: 'Text lacks vocal tone and body language, making curt replies seem hostile. Overusing *Reply All* floods irrelevant inboxes; reserve it strictly for updates everyone on the thread truly needs.',
            examTag: 'sessional-2',
          },
        ],
      },
    ],
  },
];
