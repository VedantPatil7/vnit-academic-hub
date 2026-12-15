import type { Subject } from '@/data/schema';

export const semester2Subjects: Subject[] = [
  {
    id: 'mal102',
    code: 'MAL102',
    name: 'Mathematics-II',
    type: 'BS',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'common',
    semesterNumber: 2,
    topics: [
      {
        id: 'mal102-linear-algebra-vector-spaces',
        title: 'Linear Algebra: Vector Spaces',
        order: 1,
        estimatedTime: 75,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Vectors | Chapter 1, Essence of linear algebra',
            embedUrl: 'https://www.youtube-nocookie.com/embed/fNk_zzaMoSs',
            fallbackUrl: 'https://www.youtube.com/watch?v=fNk_zzaMoSs',
            duration: '09:52',
            instructor: '3Blue1Brown (Grant Sanderson)',
          },
          {
            platform: 'YouTube',
            title: 'Vector spaces | Linear Algebra',
            embedUrl: 'https://www.youtube-nocookie.com/embed/lCB7_KFn6Eo',
            fallbackUrl: 'https://www.youtube.com/watch?v=lCB7_KFn6Eo',
            duration: '13:45',
            instructor: 'Khan Academy',
          },
        ],
        lectureNotes: `## Vector Spaces and Subspaces

A **vector space** $(V, +, \\cdot)$ over a field $\\mathbb{F}$ (typically $\\mathbb{R}$ or $\\mathbb{C}$) is a non-empty set $V$ equipped with vector addition $V \\times V \\to V$ and scalar multiplication $\\mathbb{F} \\times V \\to V$ satisfying eight axioms: associativity and commutativity of addition, existence of zero vector $\\mathbf{0}$, additive inverses $-\\mathbf{v}$, distributivity over vector and scalar sums, compatibility of scalar multiplication $a(b\\mathbf{v}) = (ab)\\mathbf{v}$, and identity $1\\mathbf{v} = \\mathbf{v}$.

A non-empty subset $W \\subseteq V$ is a **subspace** of $V$ if and only if it is closed under linear combinations: for all $\\mathbf{u}, \\mathbf{v} \\in W$ and $\\alpha, \\beta \\in \\mathbb{F}$,

$$\\alpha\\mathbf{u} + \\beta\\mathbf{v} \\in W$$

Common examples include $\\mathbb{R}^n$, spaces of $m \\times n$ matrices $M_{m \\times n}(\\mathbb{R})$, polynomial spaces $\\mathbb{P}_n(x)$ of degree $\\le n$, and solution sets of homogeneous linear systems $A\\mathbf{x} = \\mathbf{0}$ (the **null space** $\\mathcal{N}(A)$).

### Linear Independence, Span, Basis, and Dimension

Given vectors $\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k \\in V$, their **span** $\\text{span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ is the set of all linear combinations $\\sum_{i=1}^k c_i\\mathbf{v}_i$, which is always the smallest subspace containing those vectors. The set is **linearly independent** if the homogeneous equation

$$c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\dots + c_k\\mathbf{v}_k = \\mathbf{0}$$

has only the trivial solution $c_1 = c_2 = \\dots = c_k = 0$. Otherwise, the vectors are linearly dependent.

A set $\\mathcal{B} = \\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\}$ is a **basis** for $V$ if it is both linearly independent and spans $V$. Every vector $\\mathbf{v} \\in V$ has a *unique* representation as a linear combination of basis vectors. All bases of a finite-dimensional vector space $V$ contain the same number of vectors, called the **dimension** $\\dim(V)$.

### Four Fundamental Subspaces and Rank-Nullity Theorem

For any $m \\times n$ matrix $A$, row reduction to echelon form (Gaussian elimination) preserves the row space and null space. Let $r = \\text{rank}(A)$ be the number of pivot columns:

- **Column Space** $\\mathcal{C}(A) \\subseteq \\mathbb{R}^m$: spanned by the pivot columns of $A$; $\\dim(\\mathcal{C}(A)) = r$.
- **Row Space** $\\mathcal{C}(A^T) \\subseteq \\mathbb{R}^n$: spanned by the non-zero rows of the echelon form; $\\dim(\\mathcal{C}(A^T)) = r$.
- **Null Space** $\\mathcal{N}(A) \\subseteq \\mathbb{R}^n$: solutions to $A\\mathbf{x} = \\mathbf{0}$; $\\dim(\\mathcal{N}(A)) = n - r$ (the nullity).
- **Left Null Space** $\\mathcal{N}(A^T) \\subseteq \\mathbb{R}^m$: solutions to $A^T\\mathbf{y} = \\mathbf{0}$; $\\dim(\\mathcal{N}(A^T)) = m - r$.

**Rank-Nullity Theorem:** For any linear transformation $T: V \\to W$ (or $m \\times n$ matrix $A$),

$$\\text{rank}(T) + \\text{nullity}(T) = \\dim(V) = n$$

### Linear Transformations and Inner Product Spaces

A map $T: V \\to W$ is **linear** if $T(\\alpha\\mathbf{u} + \\beta\\mathbf{v}) = \\alpha T(\\mathbf{u}) + \\beta T(\\mathbf{v})$. Relative to ordered bases $\\mathcal{B}$ of $V$ and $\\mathcal{B}'$ of $W$, $T$ is uniquely represented by a matrix $[T]_{\\mathcal{B}'}^{\\mathcal{B}}$. An **inner product** $\\langle \\mathbf{u}, \\mathbf{v} \\rangle$ induces a norm $\\|\\mathbf{u}\\| = \\sqrt{\\langle \\mathbf{u}, \\mathbf{u} \\rangle}$ and orthogonality ($\langle \\mathbf{u}, \\mathbf{v} \\rangle = 0$). Using the **Gram-Schmidt process**, any linearly independent set $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ can be converted into an orthogonal basis via

$$\\mathbf{w}_i = \\mathbf{v}_i - \\sum_{j=1}^{i-1} \\frac{\\langle \\mathbf{v}_i, \\mathbf{w}_j \\rangle}{\\langle \\mathbf{w}_j, \\mathbf{w}_j \\rangle}\\mathbf{w}_j$$

#### Worked Example

Determine whether $W = \\{(x, y, z)^T \\in \\mathbb{R}^3 : 2x - y + 3z = 0\\}$ is a subspace, and find its basis and dimension.

*Solution:* Notice $W = \\mathcal{N}(A)$ where $A = \\begin{bmatrix} 2 & -1 & 3 \\end{bmatrix}$. Since $A\\mathbf{0} = 0$, $\\mathbf{0} \\in W$. If $\\mathbf{u}, \\mathbf{v} \\in W$, then $A(\\alpha\\mathbf{u} + \\beta\\mathbf{v}) = \\alpha A\\mathbf{u} + \\beta A\\mathbf{v} = 0$, so $W$ is a subspace. Setting $y = 2x + 3z$ with free variables $x = s, z = t$ gives $(s, 2s+3t, t)^T = s(1, 2, 0)^T + t(0, 3, 1)^T$. These two vectors are non-collinear (hence linearly independent) and span $W$, so $\\mathcal{B} = \\{(1,2,0)^T, (0,3,1)^T\\}$ is a basis and $\\dim(W) = 2$.`,
        quickFormulas: `- **Subspace Test:** $\\alpha\\mathbf{u} + \\beta\\mathbf{v} \\in W$ for all $\\mathbf{u},\\mathbf{v} \\in W$ and $\\alpha,\\beta \\in \\mathbb{F}$
- **Rank-Nullity Theorem:** $\\text{rank}(A) + \\text{nullity}(A) = n$ (columns of $A$)
- **Dimension of Sum:** $\\dim(U + W) = \\dim(U) + \\dim(W) - \\dim(U \\cap W)$
- **Cauchy-Schwarz Inequality:** $|\\langle \\mathbf{u}, \\mathbf{v} \\rangle| \\le \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|$
- **Projection onto $\\mathbf{u}$:** $\\text{proj}_{\\mathbf{u}}(\\mathbf{v}) = \\dfrac{\\langle \\mathbf{v}, \\mathbf{u} \\rangle}{\\langle \\mathbf{u}, \\mathbf{u} \\rangle}\\mathbf{u}$`,
        questions: [
          {
            id: 1,
            text: 'Check whether the set $W = \\{(x, y, z) \\in \\mathbb{R}^3 : x + y + z = 1\\}$ is a subspace of $\\mathbb{R}^3$.',
            difficulty: 'Easy',
            hint: 'Every subspace must contain the zero vector $\\mathbf{0}$.',
            solution: 'Substitute $(0, 0, 0)$ into the defining equation: $0 + 0 + 0 = 0 \\neq 1$. Because the zero vector is not in $W$, $W$ is NOT a subspace of $\\mathbb{R}^3$.',
            examTag: 'sessional-1',
          },
          {
            id: 2,
            text: 'Determine if the vectors $\\mathbf{v}_1 = (1, 2, 3)$, $\\mathbf{v}_2 = (2, 4, 6)$, and $\\mathbf{v}_3 = (0, 1, 1)$ are linearly independent in $\\mathbb{R}^3$.',
            difficulty: 'Easy',
            hint: 'Check if one vector is a scalar multiple of another.',
            solution: 'Notice that $\\mathbf{v}_2 = 2\\mathbf{v}_1$, so $2\\mathbf{v}_1 - \\mathbf{v}_2 + 0\\mathbf{v}_3 = \\mathbf{0}$ is a non-trivial linear combination equal to zero. Hence, the vectors are linearly dependent.',
            examTag: 'sessional-1',
          },
          {
            id: 3,
            text: 'Find the dimension of the vector space $\\mathbb{P}_4(x)$ of all real polynomials of degree at most $4$.',
            difficulty: 'Easy',
            hint: 'List the standard monomial basis.',
            solution: 'The standard basis for $\\mathbb{P}_4(x)$ is $\\{1, x, x^2, x^3, x^4\\}$, which has $5$ linearly independent elements spanning all polynomials of degree $\\le 4$. Thus, $\\dim(\\mathbb{P}_4(x)) = 5$.',
            examTag: 'sessional-1',
          },
          {
            id: 4,
            text: 'If $A$ is a $4 \\times 7$ matrix of rank $3$, find the dimension of its null space $\\mathcal{N}(A)$ and left null space $\\mathcal{N}(A^T)$.',
            difficulty: 'Easy',
            hint: 'Apply the Rank-Nullity Theorem to both $A$ and $A^T$.',
            solution: 'Here $m = 4$, $n = 7$, and $r = 3$. Therefore $\\dim(\\mathcal{N}(A)) = n - r = 7 - 3 = 4$, and $\\dim(\\mathcal{N}(A^T)) = m - r = 4 - 3 = 1$.',
            examTag: 'sessional-1',
          },
          {
            id: 5,
            text: 'Find the angle between $\\mathbf{u} = (1, -1, 2)$ and $\\mathbf{v} = (2, 4, 1)$ in $\\mathbb{R}^3$ under the standard dot product.',
            difficulty: 'Easy',
            hint: 'Compute $\\mathbf{u} \\cdot \\mathbf{v}$.',
            solution: '$\\mathbf{u} \\cdot \\mathbf{v} = 1(2) + (-1)(4) + 2(1) = 2 - 4 + 2 = 0$. Since the dot product is zero and neither vector is zero, the vectors are orthogonal, so the angle between them is $90^\\circ$ ($\\pi/2$ radians).',
            examTag: 'sessional-1',
          },
          {
            id: 6,
            text: 'Find the value(s) of $k$ for which the vectors $(1, k, 2)$, $(2, 1, -1)$, and $(3, 3, 1)$ are linearly dependent.',
            difficulty: 'Medium',
            hint: 'Set the determinant of the $3 \\times 3$ matrix formed by these vectors to zero.',
            solution: 'Form the matrix $A = \\begin{bmatrix} 1 & k & 2 \\\\ 2 & 1 & -1 \\\\ 3 & 3 & 1 \\end{bmatrix}$. Compute $\\det(A) = 1(1 + 3) - k(2 + 3) + 2(6 - 3) = 4 - 5k + 6 = 10 - 5k$. Setting $10 - 5k = 0$ gives $k = 2$.',
            examTag: 'sessional-1',
          },
          {
            id: 7,
            text: 'Find a basis and dimension for the subspace $W = \\{(a, b, c, d) \\in \\mathbb{R}^4 : a - 2b + c = 0 \\text{ and } b + c - d = 0\\}$.',
            difficulty: 'Medium',
            hint: 'Express two variables in terms of the two free variables.',
            solution: 'From the second equation, $d = b + c$. From the first equation, $a = 2b - c$. Choosing free parameters $b = s$ and $c = t$ gives $(2s - t, s, t, s + t) = s(2, 1, 0, 1) + t(-1, 0, 1, 1)$. The two vectors $(2,1,0,1)$ and $(-1,0,1,1)$ are linearly independent, forming a basis for $W$ with $\\dim(W) = 2$.',
            examTag: 'sessional-1',
          },
          {
            id: 8,
            text: 'Find the coordinates of the vector $\\mathbf{v} = (5, 3)$ relative to the ordered basis $\\mathcal{B} = \\{(1, 1), (2, -1)\\}$.',
            difficulty: 'Medium',
            hint: 'Solve $c_1(1, 1) + c_2(2, -1) = (5, 3)$.',
            solution: 'We need $c_1 + 2c_2 = 5$ and $c_1 - c_2 = 3$. Subtracting the second from the first gives $3c_2 = 2 \\implies c_2 = 2/3$. Then $c_1 = 3 + 2/3 = 11/3$. Thus $[\\mathbf{v}]_{\\mathcal{B}} = \\begin{bmatrix} 11/3 \\\\ 2/3 \\end{bmatrix}$.',
            examTag: 'sessional-1',
          },
          {
            id: 9,
            text: 'Let $T: \\mathbb{R}^3 \\to \\mathbb{R}^2$ be defined by $T(x, y, z) = (x + 2y - z, 3x - y + 4z)$. Find a basis for the kernel $\\ker(T)$ and verify the Rank-Nullity Theorem.',
            difficulty: 'Medium',
            hint: 'Solve $T(x, y, z) = (0, 0)$.',
            solution: 'The system is $x + 2y - z = 0$ and $3x - y + 4z = 0$. From the first, $x = z - 2y$. Substituting into the second: $3(z - 2y) - y + 4z = 7z - 7y = 0 \\implies y = z$. Then $x = z - 2z = -z$. So $\\ker(T) = \\text{span}\\{(-1, 1, 1)\\}$, giving $\\text{nullity}(T) = 1$. Since the rows $(1,2,-1)$ and $(3,-1,4)$ are independent, $\\text{rank}(T) = 2$. Indeed, $2 + 1 = 3 = \\dim(\\mathbb{R}^3)$.',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'Apply the Gram-Schmidt process to orthogonalize $\\mathbf{v}_1 = (1, 1, 0)$ and $\\mathbf{v}_2 = (1, 0, 1)$ in $\\mathbb{R}^3$.',
            difficulty: 'Medium',
            hint: 'Set $\\mathbf{w}_1 = \\mathbf{v}_1$ and subtract the projection onto $\\mathbf{w}_1$ from $\\mathbf{v}_2$.',
            solution: 'Let $\\mathbf{w}_1 = (1, 1, 0)$, so $\\|\\mathbf{w}_1\\|^2 = 2$. Then $\\mathbf{v}_2 \\cdot \\mathbf{w}_1 = 1(1) + 0(1) + 1(0) = 1$. Thus $\\mathbf{w}_2 = \\mathbf{v}_2 - \\frac{1}{2}\\mathbf{w}_1 = (1, 0, 1) - (1/2, 1/2, 0) = (1/2, -1/2, 1)$. Scaling or normalizing gives the orthonormal basis $\\{\\frac{1}{\\sqrt{2}}(1, 1, 0), \\frac{1}{\\sqrt{6}}(1, -1, 2)\\}$.',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'Find the matrix of the linear transformation $T: \\mathbb{P}_2(x) \\to \\mathbb{P}_2(x)$ defined by $T(p(x)) = p\'(x) + x p\'\'(x)$ with respect to the standard basis $\\{1, x, x^2\\}$.',
            difficulty: 'Medium',
            hint: 'Compute $T(1)$, $T(x)$, and $T(x^2)$ and write them as column coordinate vectors.',
            solution: '$T(1) = 0 + 0 = 0 = (0,0,0)^T$; $T(x) = 1 + x(0) = 1 = (1,0,0)^T$; $T(x^2) = 2x + x(2) = 4x = (0,4,0)^T$. Placing these as columns gives $[T] = \\begin{bmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 4 \\\\ 0 & 0 & 0 \\end{bmatrix}$.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'Let $U = \\text{span}\\{(1, 1, 0, 0), (0, 1, 1, 0)\\}$ and $W = \\text{span}\\{(1, 0, 0, 1), (0, 0, 1, 1)\\}$ in $\\mathbb{R}^4$. Find $\\dim(U + W)$ and $\\dim(U \\cap W)$.',
            difficulty: 'Exam-Level',
            hint: 'Row-reduce the matrix formed by all four generating vectors to find $\\dim(U + W)$.',
            solution: 'Place the four vectors as rows: $\\begin{bmatrix} 1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & 0 \\\\ 1 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 1 \\end{bmatrix} \\xrightarrow{R_3 \\leftarrow R_3 - R_1} \\begin{bmatrix} 1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & 0 \\\\ 0 & -1 & 0 & 1 \\\\ 0 & 0 & 1 & 1 \\end{bmatrix} \\xrightarrow{R_3 \\leftarrow R_3 + R_2} \\begin{bmatrix} 1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & 1 \\end{bmatrix}$. Eliminating $R_4 - R_3$ leaves $3$ non-zero rows, so $\\dim(U + W) = 3$. Since $\\dim(U) = 2$ and $\\dim(W) = 2$, by the dimension formula $\\dim(U \\cap W) = 2 + 2 - 3 = 1$.',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'For the matrix $A = \\begin{bmatrix} 1 & 2 & 1 & 0 \\\\ 2 & 4 & 3 & 1 \\\\ 3 & 6 & 4 & 1 \\end{bmatrix}$, find bases for the row space, column space, and null space.',
            difficulty: 'Exam-Level',
            hint: 'Perform row reduction to Reduced Row Echelon Form (RREF).',
            solution: '$R_2 \\leftarrow R_2 - 2R_1$, $R_3 \\leftarrow R_3 - 3R_1$ yields $\\begin{bmatrix} 1 & 2 & 1 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & 1 \\end{bmatrix}$. Further reduction gives RREF $\\begin{bmatrix} 1 & 2 & 0 & -1 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$. Pivots are in columns $1$ and $3$. Row space basis: $\\{(1, 2, 0, -1), (0, 0, 1, 1)\\}$. Column space basis (original columns 1 and 3 of $A$): $\\{(1, 2, 3)^T, (1, 3, 4)^T\\}$. For $\\mathcal{N}(A)$, $x_1 = -2x_2 + x_4$ and $x_3 = -x_4$ with free variables $x_2, x_4$, giving null space basis $\\{(-2, 1, 0, 0)^T, (1, 0, -1, 1)^T\\}$.',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'Prove that if $T: V \\to V$ is a linear operator on a finite-dimensional space $V$ satisfying $T^2 = T$ (a projection), then $V = \\ker(T) \\oplus \\text{range}(T)$.',
            difficulty: 'Exam-Level',
            hint: 'Write any $\\mathbf{v} \\in V$ as $\\mathbf{v} = (\\mathbf{v} - T(\\mathbf{v})) + T(\\mathbf{v})$ and check intersection.',
            solution: 'For any $\\mathbf{v} \\in V$, write $\\mathbf{v} = (\\mathbf{v} - T(\\mathbf{v})) + T(\\mathbf{v})$. Since $T(\\mathbf{v} - T(\\mathbf{v})) = T(\\mathbf{v}) - T^2(\\mathbf{v}) = T(\\mathbf{v}) - T(\\mathbf{v}) = \\mathbf{0}$, the first term lies in $\\ker(T)$ and the second lies in $\\text{range}(T)$, proving $V = \\ker(T) + \\text{range}(T)$. Now suppose $\\mathbf{w} \\in \\ker(T) \\cap \\text{range}(T)$. Then $T(\\mathbf{w}) = \\mathbf{0}$ and $\\mathbf{w} = T(\\mathbf{u})$ for some $\\mathbf{u} \\in V$. Applying $T$ gives $\\mathbf{0} = T(\\mathbf{w}) = T^2(\\mathbf{u}) = T(\\mathbf{u}) = \\mathbf{w}$. Thus $\\ker(T) \\cap \\text{range}(T) = \\{\\mathbf{0}\\}$, so the sum is direct: $V = \\ker(T) \\oplus \\text{range}(T)$.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'Find the QR factorization of $A = \\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$ using Gram-Schmidt orthonormalization on its columns.',
            difficulty: 'Exam-Level',
            hint: 'Use the orthonormal vectors $\\mathbf{q}_1, \\mathbf{q}_2$ from Gram-Schmidt and set $R = Q^T A$.',
            solution: 'Let $\\mathbf{a}_1 = (1, 0, 1)^T$ and $\\mathbf{a}_2 = (1, 1, 0)^T$. First, $\\|\\mathbf{a}_1\\| = \\sqrt{2}$, so $\\mathbf{q}_1 = \\frac{1}{\\sqrt{2}}(1, 0, 1)^T$. Next, $\\mathbf{a}_2 \\cdot \\mathbf{q}_1 = \\frac{1}{\\sqrt{2}}$, so $\\mathbf{w}_2 = \\mathbf{a}_2 - (\\mathbf{a}_2 \\cdot \\mathbf{q}_1)\\mathbf{q}_1 = (1,1,0)^T - (1/2, 0, 1/2)^T = (1/2, 1, -1/2)^T$. Its norm is $\\|\\mathbf{w}_2\\| = \\sqrt{1/4 + 1 + 1/4} = \\sqrt{3/2}$, so $\\mathbf{q}_2 = \\frac{1}{\\sqrt{6}}(1, 2, -1)^T$. Thus $Q = \\begin{bmatrix} 1/\\sqrt{2} & 1/\\sqrt{6} \\\\ 0 & 2/\\sqrt{6} \\\\ 1/\\sqrt{2} & -1/\\sqrt{6} \\end{bmatrix}$ and $R = Q^T A = \\begin{bmatrix} \\sqrt{2} & 1/\\sqrt{2} \\\\ 0 & \\sqrt{3/2} \\end{bmatrix}$.',
            examTag: 'end-sem',
          },
        ],
      },
      {
        id: 'mal102-eigenvalues-and-eigenvectors',
        title: 'Eigenvalues and Eigenvectors',
        order: 2,
        estimatedTime: 75,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Eigenvectors and eigenvalues | Chapter 14, Essence of linear algebra',
            embedUrl: 'https://www.youtube-nocookie.com/embed/PFDu9oVAE-g',
            fallbackUrl: 'https://www.youtube.com/watch?v=PFDu9oVAE-g',
            duration: '17:15',
            instructor: '3Blue1Brown (Grant Sanderson)',
          },
          {
            platform: 'YouTube',
            title: '21. Eigenvalues and Eigenvectors | MIT 18.06 Linear Algebra',
            embedUrl: 'https://www.youtube-nocookie.com/embed/cdZnhQjJu4I',
            fallbackUrl: 'https://www.youtube.com/watch?v=cdZnhQjJu4I',
            duration: '51:24',
            instructor: 'Prof. Gilbert Strang (MIT OCW)',
          },
        ],
        lectureNotes: `## Eigenvalues, Eigenvectors, and Characteristic Equations

Let $A \\in M_{n \\times n}(\\mathbb{C})$ be a square matrix. A scalar $\\lambda \\in \\mathbb{C}$ is an **eigenvalue** of $A$ if there exists a non-zero vector $\\mathbf{v} \\neq \\mathbf{0}$ (called an **eigenvector** corresponding to $\\lambda$) such that

$$A\\mathbf{v} = \\lambda\\mathbf{v}$$

Geometrically, an eigenvector is a direction that is only stretched or flipped (scaled by $\\lambda$) under the linear transformation $A$, never rotated off its span. Rewriting $A\\mathbf{v} = \\lambda\\mathbf{v}$ as $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$, a non-zero $\\mathbf{v}$ exists if and only if $A - \\lambda I$ is singular, yielding the **characteristic equation**:

$$p(\\lambda) = \\det(A - \\lambda I) = 0$$

For an $n \\times n$ matrix, $p(\\lambda)$ is a degree-$n$ polynomial with $n$ roots (counted with algebraic multiplicity). Two fundamental invariants follow directly from Vieta's formulas:

$$\\sum_{i=1}^n \\lambda_i = \\text{tr}(A), \\qquad \\prod_{i=1}^n \\lambda_i = \\det(A)$$

### Algebraic vs. Geometric Multiplicity and Diagonalization

For an eigenvalue $\\lambda_0$:
- **Algebraic multiplicity (AM)** is its multiplicity as a root of $\\det(A - \\lambda I) = 0$.
- **Geometric multiplicity (GM)** is $\\dim(\\mathcal{N}(A - \\lambda_0 I))$, the dimension of its eigenspace. Always $1 \\le \\text{GM} \\le \\text{AM}$.

A matrix $A$ is **diagonalizable** if there exists an invertible matrix $P$ and diagonal matrix $D$ such that $P^{-1}AP = D$ (equivalently $A = PDP^{-1}$). This holds if and only if $A$ has $n$ linearly independent eigenvectors (which form the columns of $P$), or equivalently, $\\text{GM}(\\lambda) = \\text{AM}(\\lambda)$ for every eigenvalue $\\lambda$. In particular, if $A$ has $n$ distinct eigenvalues, it is guaranteed to be diagonalizable. Diagonalization makes matrix powers effortless:

$$A^k = PD^k P^{-1}$$

### Cayley-Hamilton Theorem and Special Matrices

**Cayley-Hamilton Theorem:** Every square matrix $A$ satisfies its own characteristic polynomial $p(A) = 0$. If $p(\\lambda) = \\lambda^2 - c_1\\lambda + c_0$, then $A^2 - c_1 A + c_0 I = 0$, allowing higher powers $A^k$ and $A^{-1}$ (when $c_0 \\neq 0$) to be expressed as linear combinations of $I, A, \\dots, A^{n-1}$.

**Real Symmetric and Hermitian Matrices:**
- All eigenvalues of a real symmetric matrix ($A^T = A$) or Hermitian matrix ($A^* = A$) are **real**.
- Eigenvectors corresponding to distinct eigenvalues of a symmetric matrix are **orthogonal**.
- **Spectral Theorem:** Every real symmetric matrix is *orthogonally diagonalizable*: $A = Q D Q^T$ where $Q$ is orthogonal ($Q^{-1} = Q^T$).

#### Worked Example

Diagonalize $A = \\begin{bmatrix} 4 & 1 \\\\ 2 & 3 \\end{bmatrix}$ and compute $A^5$.

*Solution:* $\\det(A - \\lambda I) = (4 - \\lambda)(3 - \\lambda) - 2 = \\lambda^2 - 7\\lambda + 10 = (\\lambda - 5)(\\lambda - 2) = 0$, so $\\lambda_1 = 5, \\lambda_2 = 2$. For $\\lambda_1 = 5$: $(A - 5I)\\mathbf{v} = \\begin{bmatrix} -1 & 1 \\\\ 2 & -2 \\end{bmatrix}\\mathbf{v} = \\mathbf{0} \\implies \\mathbf{v}_1 = (1, 1)^T$. For $\\lambda_2 = 2$: $(A - 2I)\\mathbf{v} = \\begin{bmatrix} 2 & 1 \\\\ 2 & 1 \\end{bmatrix}\\mathbf{v} = \\mathbf{0} \\implies \\mathbf{v}_2 = (1, -2)^T$. With $P = \\begin{bmatrix} 1 & 1 \\\\ 1 & -2 \\end{bmatrix}$, $P^{-1} = -\\frac{1}{3}\\begin{bmatrix} -2 & -1 \\\\ -1 & 1 \\end{bmatrix} = \\frac{1}{3}\\begin{bmatrix} 2 & 1 \\\\ 1 & -1 \\end{bmatrix}$, and $D = \\text{diag}(5, 2)$. Then $A^5 = P \\text{diag}(5^5, 2^5) P^{-1}$.`,
        quickFormulas: `- **Characteristic Equation:** $\\det(A - \\lambda I) = 0$
- **Trace & Determinant:** $\\text{tr}(A) = \\sum \\lambda_i$, $\\det(A) = \\prod \\lambda_i$
- **Diagonalization:** $A = PDP^{-1} \\implies A^k = PD^k P^{-1}$
- **Eigenvalues of $f(A)$:** If $A\\mathbf{v} = \\lambda\\mathbf{v}$, then $f(A)\\mathbf{v} = f(\\lambda)\\mathbf{v}$ and $A^{-1}\\mathbf{v} = \\lambda^{-1}\\mathbf{v}$
- **Orthogonal Matrix Eigenvalues:** $|\\lambda| = 1$`,
        questions: [
          {
            id: 1,
            text: 'Find the eigenvalues of the upper triangular matrix $A = \\begin{bmatrix} 3 & 5 & -2 \\\\ 0 & -1 & 4 \\\\ 0 & 0 & 7 \\end{bmatrix}$.',
            difficulty: 'Easy',
            hint: 'Compute $\\det(A - \\lambda I)$ for a triangular matrix.',
            solution: 'Because $A - \\lambda I$ is upper triangular, $\\det(A - \\lambda I) = (3 - \\lambda)(-1 - \\lambda)(7 - \\lambda) = 0$. Therefore, the eigenvalues are simply the diagonal entries: $\\lambda = 3, -1, 7$.',
            examTag: 'sessional-1',
          },
          {
            id: 2,
            text: 'If two eigenvalues of a $3 \\times 3$ matrix $A$ are $2$ and $-3$, and $\\text{tr}(A) = 5$, find the third eigenvalue and $\\det(A)$.',
            difficulty: 'Easy',
            hint: 'The sum of eigenvalues equals $\\text{tr}(A)$ and their product equals $\\det(A)$.',
            solution: 'Let the third eigenvalue be $\\lambda_3$. Since $\\lambda_1 + \\lambda_2 + \\lambda_3 = \\text{tr}(A)$, we have $2 - 3 + \\lambda_3 = 5 \\implies \\lambda_3 = 6$. Then $\\det(A) = 2 \\cdot (-3) \\cdot 6 = -36$.',
            examTag: 'sessional-1',
          },
          {
            id: 3,
            text: 'Find the eigenvalues and eigenvectors of $A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 2 \\end{bmatrix}$.',
            difficulty: 'Easy',
            hint: 'Solve $\\lambda^2 - \\text{tr}(A)\\lambda + \\det(A) = 0$.',
            solution: 'Here $\\text{tr}(A) = 3$ and $\\det(A) = 2 - 6 = -4$, so $\\lambda^2 - 3\\lambda - 4 = (\\lambda - 4)(\\lambda + 1) = 0$, giving $\\lambda_1 = 4, \\lambda_2 = -1$. For $\\lambda_1 = 4$, $(A - 4I)\\mathbf{v} = \\begin{bmatrix} -3 & 2 \\\\ 3 & -2 \\end{bmatrix}\\mathbf{v} = \\mathbf{0} \\implies \\mathbf{v}_1 = (2, 3)^T$. For $\\lambda_2 = -1$, $(A + I)\\mathbf{v} = \\begin{bmatrix} 2 & 2 \\\\ 3 & 3 \\end{bmatrix}\\mathbf{v} = \\mathbf{0} \\implies \\mathbf{v}_2 = (1, -1)^T$.',
            examTag: 'sessional-1',
          },
          {
            id: 4,
            text: 'If $\\lambda = 3$ is an eigenvalue of an invertible matrix $A$, what is the corresponding eigenvalue of $A^2 + 2A^{-1} - 5I$?',
            difficulty: 'Easy',
            hint: 'Apply $A^2 + 2A^{-1} - 5I$ directly to the eigenvector $\\mathbf{v}$.',
            solution: 'Since $A\\mathbf{v} = 3\\mathbf{v}$, we have $A^2\\mathbf{v} = 9\\mathbf{v}$ and $A^{-1}\\mathbf{v} = \\frac{1}{3}\\mathbf{v}$. Thus $(A^2 + 2A^{-1} - 5I)\\mathbf{v} = (9 + \\frac{2}{3} - 5)\\mathbf{v} = \\frac{14}{3}\\mathbf{v}$. The eigenvalue is $14/3$.',
            examTag: 'sessional-1',
          },
          {
            id: 5,
            text: 'Verify whether $\\mathbf{v} = (1, -2, 1)^T$ is an eigenvector of $A = \\begin{bmatrix} 2 & 1 & 0 \\\\ 1 & 2 & 1 \\\\ 0 & 1 & 2 \\end{bmatrix}$, and if so, find its eigenvalue.',
            difficulty: 'Easy',
            hint: 'Compute $A\\mathbf{v}$ and check if it is a scalar multiple of $\\mathbf{v}$.',
            solution: '$A\\mathbf{v} = \\begin{bmatrix} 2(1)+1(-2)+0 \\\\ 1(1)+2(-2)+1(1) \\\\ 0+1(-2)+2(1) \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ -2 \\\\ 0 \\end{bmatrix}$, which is NOT a scalar multiple of $(1, -2, 1)^T$. Hence $\\mathbf{v}$ is not an eigenvector of $A$.',
            examTag: 'sessional-1',
          },
          {
            id: 6,
            text: 'Find the eigenvalues of $A = \\begin{bmatrix} 2 & 2 & 1 \\\\ 1 & 3 & 1 \\\\ 1 & 2 & 2 \\end{bmatrix}$ and determine its algebraic and geometric multiplicities.',
            difficulty: 'Medium',
            hint: 'Notice all row sums equal $5$, so $\\lambda = 5$ is an eigenvalue.',
            solution: 'Since each row sums to $5$, $(1,1,1)^T$ is an eigenvector for $\\lambda = 5$. Also $\\text{tr}(A) = 7$ and $\\det(A) = 2(6-2) - 2(2-1) + 1(2-3) = 8 - 2 - 1 = 5$. Thus the other two eigenvalues satisfy $\\lambda_2 + \\lambda_3 = 2$ and $\\lambda_2\\lambda_3 = 1$, giving $\\lambda_2 = \\lambda_3 = 1$ (AM $= 2$). For $\\lambda = 1$: $A - I = \\begin{bmatrix} 1 & 2 & 1 \\\\ 1 & 2 & 1 \\\\ 1 & 2 & 1 \\end{bmatrix}$, which has rank $1$, so $\\text{GM}(1) = 3 - 1 = 2$ (basis: $(-2,1,0)^T, (-1,0,1)^T$). For $\\lambda = 5$, $\\text{AM} = \\text{GM} = 1$.',
            examTag: 'sessional-1',
          },
          {
            id: 7,
            text: 'Determine whether $A = \\begin{bmatrix} 3 & 1 \\\\ 0 & 3 \\end{bmatrix}$ is diagonalizable.',
            difficulty: 'Medium',
            hint: 'Compare the algebraic and geometric multiplicities of $\\lambda = 3$.',
            solution: 'The characteristic polynomial is $(3 - \\lambda)^2 = 0$, so $\\lambda = 3$ has $\\text{AM} = 2$. However, $A - 3I = \\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix}$ has rank $1$, so $\\text{GM} = 2 - 1 = 1 < \\text{AM}$. There is only one linearly independent eigenvector $(1, 0)^T$, so $A$ is NOT diagonalizable.',
            examTag: 'sessional-1',
          },
          {
            id: 8,
            text: 'Use the Cayley-Hamilton theorem to find $A^{-1}$ and $A^3$ for $A = \\begin{bmatrix} 1 & 4 \\\\ 2 & 3 \\end{bmatrix}$.',
            difficulty: 'Medium',
            hint: 'Compute the characteristic polynomial $p(\\lambda)$ and set $p(A) = 0$.',
            solution: '$p(\\lambda) = \\lambda^2 - 4\\lambda - 5 = 0$, so by Cayley-Hamilton, $A^2 - 4A - 5I = 0$. Multiplying by $A^{-1}$ gives $A - 4I - 5A^{-1} = 0 \\implies A^{-1} = \\frac{1}{5}(A - 4I) = \\frac{1}{5}\\begin{bmatrix} -3 & 4 \\\\ 2 & -1 \\end{bmatrix}$. For $A^3$: $A^2 = 4A + 5I$, so $A^3 = 4A^2 + 5A = 4(4A + 5I) + 5A = 21A + 20I = \\begin{bmatrix} 41 & 84 \\\\ 42 & 83 \\end{bmatrix}$.',
            examTag: 'sessional-1',
          },
          {
            id: 9,
            text: 'Find an orthogonal matrix $Q$ that diagonalizes the symmetric matrix $A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$.',
            difficulty: 'Medium',
            hint: 'Find normalized eigenvectors of $A$.',
            solution: '$\\det(A - \\lambda I) = (1 - \\lambda)^2 - 4 = 0 \\implies \\lambda_1 = 3, \\lambda_2 = -1$. For $\\lambda_1 = 3$, $(A - 3I)\\mathbf{v} = \\mathbf{0} \\implies \\mathbf{v}_1 = (1, 1)^T \\implies \\mathbf{q}_1 = \\frac{1}{\\sqrt{2}}(1, 1)^T$. For $\\lambda_2 = -1$, $(A + I)\\mathbf{v} = \\mathbf{0} \\implies \\mathbf{v}_2 = (1, -1)^T \\implies \\mathbf{q}_2 = \\frac{1}{\\sqrt{2}}(1, -1)^T$. Then $Q = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\end{bmatrix}$ satisfies $Q^T A Q = \\text{diag}(3, -1)$.',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'Find the eigenvalues of the skew-symmetric matrix $A = \\begin{bmatrix} 0 & -2 \\\\ 2 & 0 \\end{bmatrix}$ over $\\mathbb{C}$ and explain why it has no real eigenvalues.',
            difficulty: 'Medium',
            hint: 'Solve $\\lambda^2 + 4 = 0$.',
            solution: '$\\det(A - \\lambda I) = \\lambda^2 + 4 = 0 \\implies \\lambda = \\pm 2i$. Because $A$ represents a $90^\\circ$ rotation (scaled by $2$) in $\\mathbb{R}^2$, no non-zero real vector retains its direction under $A$, so all eigenvalues are purely imaginary.',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'Solve the linear system of ODEs $x\' = x + 2y$, $y\' = 3x + 2y$ with $x(0) = 5, y(0) = 0$ using diagonalization.',
            difficulty: 'Medium',
            hint: 'Write $\\mathbf{x}(t) = c_1 e^{\\lambda_1 t}\\mathbf{v}_1 + c_2 e^{\\lambda_2 t}\\mathbf{v}_2$ using eigenvalues and eigenvectors from Question 3.',
            solution: 'From $A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 2 \\end{bmatrix}$, we have $\\lambda_1 = 4, \\mathbf{v}_1 = (2, 3)^T$ and $\\lambda_2 = -1, \\mathbf{v}_2 = (1, -1)^T$. Thus $\\mathbf{x}(t) = c_1 e^{4t}\\begin{bmatrix} 2 \\\\ 3 \\end{bmatrix} + c_2 e^{-t}\\begin{bmatrix} 1 \\\\ -1 \\end{bmatrix}$. At $t = 0$: $2c_1 + c_2 = 5$ and $3c_1 - c_2 = 0 \\implies 5c_1 = 5 \\implies c_1 = 1, c_2 = 3$. Hence $x(t) = 2e^{4t} + 3e^{-t}$ and $y(t) = 3e^{4t} - 3e^{-t}$.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'Use the Cayley-Hamilton theorem to express $B = A^5 - 4A^4 - 7A^3 + 11A^2 - A - 10I$ as a linear polynomial in $A$, given $A = \\begin{bmatrix} 1 & 4 \\\\ 2 & 3 \\end{bmatrix}$.',
            difficulty: 'Exam-Level',
            hint: 'Divide the polynomial $f(\\lambda)$ by the characteristic polynomial $p(\\lambda) = \\lambda^2 - 4\\lambda - 5$ and find the remainder.',
            solution: 'The characteristic polynomial is $p(\\lambda) = \\lambda^2 - 4\\lambda - 5$. Perform polynomial division on $f(\\lambda) = \\lambda^5 - 4\\lambda^4 - 7\\lambda^3 + 11\\lambda^2 - \\lambda - 10$: notice $\\lambda^3(\\lambda^2 - 4\\lambda - 5) = \\lambda^5 - 4\\lambda^4 - 5\\lambda^3$, leaving $-2\\lambda^3 + 11\\lambda^2 - \\lambda - 10$. Next, $-2\\lambda(\\lambda^2 - 4\\lambda - 5) = -2\\lambda^3 + 8\\lambda^2 + 10\\lambda$, leaving $3\\lambda^2 - 11\\lambda - 10$. Finally, $3(\\lambda^2 - 4\\lambda - 5) = 3\\lambda^2 - 12\\lambda - 15$, leaving remainder $R(\\lambda) = \\lambda + 5$. Since $p(A) = 0$, $B = R(A) = A + 5I = \\begin{bmatrix} 6 & 4 \\\\ 2 & 8 \\end{bmatrix}$.',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'Orthogonally diagonalize $A = \\begin{bmatrix} 2 & -1 & 1 \\\\ -1 & 2 & -1 \\\\ 1 & -1 & 2 \\end{bmatrix}$.',
            difficulty: 'Exam-Level',
            hint: 'Check $\\lambda = 1$ and $\\lambda = 4$, and apply Gram-Schmidt if an eigenspace is $2$-dimensional.',
            solution: '$\\det(A - \\lambda I) = 0$ gives $(1 - \\lambda)^2(4 - \\lambda) = 0$, so $\\lambda = 4$ (AM $= 1$) and $\\lambda = 1$ (AM $= 2$). For $\\lambda = 4$: $(A - 4I)\\mathbf{v} = \\mathbf{0} \\implies \\mathbf{v}_1 = (1, -1, 1)^T$, normalized $\\mathbf{q}_1 = \\frac{1}{\\sqrt{3}}(1, -1, 1)^T$. For $\\lambda = 1$: $x - y + z = 0$, spanned by $\\mathbf{u}_1 = (1, 1, 0)^T$ and $\\mathbf{u}_2 = (0, 1, 1)^T$. By Gram-Schmidt: $\\mathbf{q}_2 = \\frac{1}{\\sqrt{2}}(1, 1, 0)^T$, and $\\mathbf{w}_3 = (0, 1, 1)^T - \\frac{1}{2}(1, 1, 0)^T = (-1/2, 1/2, 1)^T \\implies \\mathbf{q}_3 = \\frac{1}{\\sqrt{6}}(-1, 1, 2)^T$. Then $Q = [\\mathbf{q}_1\\ \\mathbf{q}_2\\ \\mathbf{q}_3]$ satisfies $Q^T A Q = \\text{diag}(4, 1, 1)$.',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'Prove that if $A$ is a real symmetric matrix, eigenvectors corresponding to distinct eigenvalues $\\lambda_1 \\neq \\lambda_2$ are orthogonal.',
            difficulty: 'Exam-Level',
            hint: 'Compute $\\mathbf{v}_1^T A \\mathbf{v}_2$ in two ways using $A^T = A$.',
            solution: 'Let $A\\mathbf{v}_1 = \\lambda_1\\mathbf{v}_1$ and $A\\mathbf{v}_2 = \\lambda_2\\mathbf{v}_2$ with $\\lambda_1 \\neq \\lambda_2$. Taking the inner product: $\\lambda_2 (\\mathbf{v}_1^T \\mathbf{v}_2) = \\mathbf{v}_1^T (\\lambda_2\\mathbf{v}_2) = \\mathbf{v}_1^T A\\mathbf{v}_2 = (A^T\\mathbf{v}_1)^T \\mathbf{v}_2 = (A\\mathbf{v}_1)^T \\mathbf{v}_2 = \\lambda_1 (\\mathbf{v}_1^T \\mathbf{v}_2)$. Hence $(\\lambda_2 - \\lambda_1)(\\mathbf{v}_1^T \\mathbf{v}_2) = 0$. Since $\\lambda_1 \\neq \\lambda_2$, we conclude $\\mathbf{v}_1^T \\mathbf{v}_2 = 0$.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'Find the nature (positive definite, indefinite, etc.) of the quadratic form $Q(x, y, z) = 3x^2 + 5y^2 + 3z^2 - 2xy + 2xz - 2yz$ by reducing it to canonical form via orthogonal transformation.',
            difficulty: 'Exam-Level',
            hint: 'Write $Q(\\mathbf{x}) = \\mathbf{x}^T A \\mathbf{x}$ and compute the eigenvalues of $A$.',
            solution: 'The symmetric matrix of $Q$ is $A = \\begin{bmatrix} 3 & -1 & 1 \\\\ -1 & 5 & -1 \\\\ 1 & -1 & 3 \\end{bmatrix}$. Its characteristic polynomial is $\\det(A - \\lambda I) = (2 - \\lambda)(\\lambda^2 - 9\\lambda + 18) = -(\\lambda - 2)(\\lambda - 3)(\\lambda - 6) = 0$, giving eigenvalues $\\lambda = 2, 3, 6$. In the principal-axes coordinates $(u, v, w)$, the canonical form is $Q = 2u^2 + 3v^2 + 6w^2$. Since all eigenvalues are strictly positive, the quadratic form is **positive definite**.',
            examTag: 'end-sem',
          },
        ],
      },
      {
        id: 'mal102-complex-analysis-basics',
        title: 'Complex Analysis Basics',
        order: 3,
        estimatedTime: 75,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: "Euler's formula with introductory group theory",
            embedUrl: 'https://www.youtube-nocookie.com/embed/mvmuCPvRoWQ',
            fallbackUrl: 'https://www.youtube.com/watch?v=mvmuCPvRoWQ',
            duration: '31:57',
            instructor: '3Blue1Brown (Grant Sanderson)',
          },
          {
            platform: 'YouTube',
            title: 'Introduction to complex numbers | Imaginary and complex numbers',
            embedUrl: 'https://www.youtube-nocookie.com/embed/SP-YJe7Vldo',
            fallbackUrl: 'https://www.youtube.com/watch?v=SP-YJe7Vldo',
            duration: '05:10',
            instructor: 'Khan Academy',
          },
        ],
        lectureNotes: `## Analytic Functions and the Cauchy-Riemann Equations

A complex function $f(z) = u(x, y) + i v(x, y)$ of $z = x + iy$ is **differentiable** at $z_0$ if the limit

$$f'(z_0) = \\lim_{\\Delta z \\to 0} \\frac{f(z_0 + \\Delta z) - f(z_0)}{\\Delta z}$$

exists independently of the direction along which $\\Delta z \\to 0$. A function $f$ is **analytic** (holomorphic) at $z_0$ if it is differentiable in an entire open disk around $z_0$. Approaching along the real axis ($\\Delta z = \\Delta x$) and imaginary axis ($\\Delta z = i\\Delta y$) gives the **Cauchy-Riemann (CR) Equations**:

$$\\frac{\\partial u}{\\partial x} = \\frac{\\partial v}{\\partial y}, \\qquad \\frac{\\partial u}{\\partial y} = -\\frac{\\partial v}{\\partial x}$$

If $u$ and $v$ have continuous first partial derivatives on an open domain $D$ and satisfy the CR equations everywhere in $D$, then $f(z)$ is analytic in $D$, and $f'(z) = u_x + i v_x = v_y - i u_y$. Furthermore, both $u$ and $v$ satisfy Laplace's equation ($u_{xx} + u_{yy} = 0$), meaning they are **harmonic conjugates**.

### Complex Integration and Cauchy's Theorems

For a piecewise smooth contour $C$ parameterized by $z(t)$ ($a \\le t \\le b$), the complex line integral is $\\int_C f(z)\\,dz = \\int_a^b f(z(t))z'(t)\\,dt$.

- **Cauchy's Integral Theorem:** If $f(z)$ is analytic inside and on a simple closed contour $C$, then $\\oint_C f(z)\\,dz = 0$.
- **Cauchy's Integral Formula (CIF):** If $f(z)$ is analytic inside and on a positively oriented simple closed contour $C$ and $z_0$ lies inside $C$, then

$$f(z_0) = \\frac{1}{2\\pi i}\\oint_C \\frac{f(z)}{z - z_0}\\,dz, \\qquad f^{(n)}(z_0) = \\frac{n!}{2\\pi i}\\oint_C \\frac{f(z)}{(z - z_0)^{n+1}}\\,dz$$

### Taylor, Laurent Series, and Residue Theorem

An analytic function expands in a **Taylor series** about $z_0$ inside the largest disk free of singularities. Around an isolated singularity $z_0$, $f(z)$ admits a **Laurent series** in an annulus $r < |z - z_0| < R$:

$$f(z) = \\sum_{n=0}^{\\infty} a_n(z - z_0)^n + \\sum_{n=1}^{\\infty} \\frac{b_n}{(z - z_0)^n}$$

The coefficient $b_1$ is the **residue** $\\text{Res}(f, z_0)$. Singularities are classified by the principal part:
- **Removable singularity:** $b_n = 0$ for all $n \\ge 1$.
- **Pole of order $m$:** $b_m \\neq 0$ and $b_n = 0$ for $n > m$. For a pole of order $m$, $\\text{Res}(f, z_0) = \\frac{1}{(m-1)!}\\lim_{z \\to z_0} \\frac{d^{m-1}}{dz^{m-1}}\\left[(z - z_0)^m f(z)\\right]$.
- **Essential singularity:** infinitely many $b_n \\neq 0$.

**Cauchy's Residue Theorem:** If $f$ is analytic inside and on a positively oriented simple closed contour $C$ except at finitely many isolated singularities $z_1, \\dots, z_k$ inside $C$, then

$$\\oint_C f(z)\\,dz = 2\\pi i \\sum_{j=1}^k \\text{Res}(f, z_j)$$

#### Worked Example

Evaluate $\\oint_{|z|=2} \\frac{e^z}{z(z-1)^2}\\,dz$.

*Solution:* Singularities inside $|z| = 2$ are a simple pole at $z = 0$ and a double pole at $z = 1$.
- $\\text{Res}(f, 0) = \\lim_{z \\to 0} z \\frac{e^z}{z(z-1)^2} = \\frac{1}{1} = 1$.
- $\\text{Res}(f, 1) = \\lim_{z \\to 1} \\frac{d}{dz}\\left(\\frac{e^z}{z}\\right) = \\lim_{z \\to 1} \\frac{ze^z - e^z}{z^2} = 0$.
By the Residue Theorem, the integral equals $2\\pi i(1 + 0) = 2\\pi i$.`,
        quickFormulas: `- **Cauchy-Riemann Equations:** $u_x = v_y$, $u_y = -v_x$ (polar: $u_r = \\frac{1}{r}v_\\theta$, $v_r = -\\frac{1}{r}u_\\theta$)
- **Cauchy's Integral Formula:** $\\oint_C \\frac{f(z)}{(z - z_0)^{n+1}}\\,dz = \\frac{2\\pi i}{n!} f^{(n)}(z_0)$
- **Simple Pole Residue:** $\\text{Res}(f, z_0) = \\lim_{z \\to z_0} (z - z_0)f(z)$, or $\\frac{P(z_0)}{Q'(z_0)}$ for $f = P/Q$
- **Pole of Order $m$:** $\\text{Res}(f, z_0) = \\frac{1}{(m-1)!}\\lim_{z \\to z_0} \\frac{d^{m-1}}{dz^{m-1}}[(z - z_0)^m f(z)]$
- **Residue Theorem:** $\\oint_C f(z)\\,dz = 2\\pi i \\sum \\text{Res}(f, z_k)$`,
        questions: [
          {
            id: 1,
            text: 'Check whether $f(z) = |z|^2 = x^2 + y^2$ is analytic anywhere in $\\mathbb{C}$.',
            difficulty: 'Easy',
            hint: 'Check the Cauchy-Riemann equations for $u = x^2 + y^2$ and $v = 0$.',
            solution: 'Here $u_x = 2x, u_y = 2y, v_x = 0, v_y = 0$. The CR equations $2x = 0$ and $2y = 0$ hold ONLY at $z = 0$. Because $f$ is not differentiable on any open neighborhood of $0$, $f(z) = |z|^2$ is nowhere analytic.',
            examTag: 'sessional-2',
          },
          {
            id: 2,
            text: 'Express $e^{2 + i\\pi/3}$ in the rectangular form $a + ib$.',
            difficulty: 'Easy',
            hint: 'Use Euler\'s formula $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$.',
            solution: '$e^{2 + i\\pi/3} = e^2(\\cos(\\pi/3) + i\\sin(\\pi/3)) = e^2\\left(\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}\\right) = \\frac{e^2}{2} + i\\frac{\\sqrt{3}e^2}{2}$.',
            examTag: 'sessional-2',
          },
          {
            id: 3,
            text: 'Verify that $u(x, y) = x^2 - y^2$ is harmonic and find its harmonic conjugate $v(x, y)$.',
            difficulty: 'Easy',
            hint: 'Check $u_{xx} + u_{yy} = 0$, then integrate $v_y = u_x$ and $v_x = -u_y$.',
            solution: '$u_{xx} = 2$ and $u_{yy} = -2$, so $u_{xx} + u_{yy} = 0$ ($u$ is harmonic). From CR equations, $v_y = u_x = 2x \\implies v = 2xy + g(x)$. Differentiating gives $v_x = 2y + g\'(x) = -u_y = 2y$, so $g\'(x) = 0 \\implies g(x) = C$. Thus $v(x, y) = 2xy + C$.',
            examTag: 'sessional-2',
          },
          {
            id: 4,
            text: 'Evaluate $\\oint_C \\frac{\\cos z}{z - \\pi}\\,dz$ where $C$ is the circle $|z| = 4$ traversed counterclockwise.',
            difficulty: 'Easy',
            hint: '$z_0 = \\pi$ lies inside $|z| = 4$; use Cauchy\'s Integral Formula.',
            solution: 'Since $\\pi \\approx 3.1416 < 4$, the point $z_0 = \\pi$ lies inside $C$, and $f(z) = \\cos z$ is entire. By Cauchy\'s Integral Formula, $\\oint_C \\frac{\\cos z}{z - \\pi}\\,dz = 2\\pi i \\cos(\\pi) = -2\\pi i$.',
            examTag: 'sessional-2',
          },
          {
            id: 5,
            text: 'Find the singularities and their types for $f(z) = \\frac{z + 1}{z^2(z - 2)}$.',
            difficulty: 'Easy',
            hint: 'Look at the factors in the denominator and verify numerator non-vanishing.',
            solution: 'The denominator vanishes at $z = 0$ (multiplicity $2$) and $z = 2$ (multiplicity $1$), while the numerator is non-zero at both points. Therefore, $z = 0$ is a pole of order $2$ and $z = 2$ is a simple pole.',
            examTag: 'sessional-2',
          },
          {
            id: 6,
            text: 'Find an analytic function $f(z) = u + iv$ whose real part is $u(x, y) = e^x(x\\cos y - y\\sin y)$.',
            difficulty: 'Medium',
            hint: 'Use the Milne-Thomson method: express $f\'(z) = u_x(z, 0) - i u_y(z, 0)$ and integrate.',
            solution: 'Compute $u_x = e^x[(x+1)\\cos y - y\\sin y]$ and $u_y = e^x[-x\\sin y - \\sin y - y\\cos y]$. Setting $x = z, y = 0$ gives $u_x(z, 0) = e^z(z+1)$ and $u_y(z, 0) = 0$. Thus $f\'(z) = (z+1)e^z$. Integrating by parts yields $f(z) = ze^z + iC$ (with real constant $C$).',
            examTag: 'sessional-2',
          },
          {
            id: 7,
            text: 'Evaluate $\\oint_{|z|=2} \\frac{e^{2z}}{(z - 1)^3}\\,dz$ counterclockwise.',
            difficulty: 'Medium',
            hint: 'Apply Cauchy\'s Integral Formula for the second derivative ($n = 2$).',
            solution: 'Here $f(z) = e^{2z}$ is analytic inside $|z|=2$, and $z_0 = 1$ is inside the circle. By CIF for derivatives, $\\oint_C \\frac{e^{2z}}{(z - 1)^3}\\,dz = \\frac{2\\pi i}{2!} f\'\'(1)$. Since $f\'\'(z) = 4e^{2z}$, the integral equals $\\pi i (4e^2) = 4\\pi i e^2$.',
            examTag: 'sessional-2',
          },
          {
            id: 8,
            text: 'Find the Laurent series expansion of $f(z) = \\frac{1}{(z - 1)(z - 2)}$ valid in the annulus $1 < |z| < 2$.',
            difficulty: 'Medium',
            hint: 'Use partial fractions and expand $\\frac{1}{z-1}$ in powers of $1/z$ and $\\frac{1}{z-2}$ in powers of $z/2$.',
            solution: 'Partial fractions give $f(z) = \\frac{1}{z - 2} - \\frac{1}{z - 1}$. For $|z| > 1$: $\\frac{1}{z - 1} = \\frac{1}{z(1 - 1/z)} = \\sum_{n=0}^\\infty \\frac{1}{z^{n+1}}$. For $|z| < 2$: $\\frac{1}{z - 2} = -\\frac{1}{2(1 - z/2)} = -\\sum_{n=0}^\\infty \\frac{z^n}{2^{n+1}}$. Therefore, $f(z) = -\\sum_{n=0}^\\infty \\frac{z^n}{2^{n+1}} - \\sum_{n=0}^\\infty \\frac{1}{z^{n+1}}$ for $1 < |z| < 2$.',
            examTag: 'sessional-2',
          },
          {
            id: 9,
            text: 'Classify the singularity of $f(z) = \\frac{1 - \\cos z}{z^2}$ at $z = 0$ and find its residue there.',
            difficulty: 'Medium',
            hint: 'Expand $\\cos z$ in a Maclaurin series.',
            solution: 'Using $\\cos z = 1 - \\frac{z^2}{2!} + \\frac{z^4}{4!} - \\dots$, we get $f(z) = \\frac{1}{2!} - \\frac{z^2}{4!} + \\dots$. There are no negative powers of $z$, so $z = 0$ is a **removable singularity**, and $\\text{Res}(f, 0) = 0$.',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'Compute the residue of $f(z) = \\frac{z^2}{(z - 1)(z + 2)^2}$ at both of its poles.',
            difficulty: 'Medium',
            hint: 'Use the simple-pole formula at $z = 1$ and the order-2 pole derivative formula at $z = -2$.',
            solution: 'At $z = 1$ (simple pole): $\\text{Res}(f, 1) = \\frac{1^2}{(1 + 2)^2} = \\frac{1}{9}$. At $z = -2$ (pole of order 2): $\\text{Res}(f, -2) = \\lim_{z \\to -2} \\frac{d}{dz}\\left(\\frac{z^2}{z - 1}\\right) = \\lim_{z \\to -2} \\frac{2z(z - 1) - z^2}{(z - 1)^2} = \\lim_{z \\to -2} \\frac{z^2 - 2z}{(z - 1)^2} = \\frac{4 + 4}{9} = \\frac{8}{9}$.',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'Evaluate $\\oint_{|z|=3} \\tan z\\,dz$ counterclockwise using the Residue Theorem.',
            difficulty: 'Medium',
            hint: 'Locate all poles of $\\tan z = \\frac{\\sin z}{\\cos z}$ inside $|z| = 3$.',
            solution: 'The poles occur where $\\cos z = 0$, i.e., $z = \\pm\\frac{\\pi}{2}, \\pm\\frac{3\\pi}{2}, \\dots$. Since $\\pi/2 \\approx 1.57 < 3$ and $3\\pi/2 \\approx 4.71 > 3$, only $z = \\pm\\pi/2$ lie inside $|z| = 3$. At each simple pole, $\\text{Res}(\\tan z, \\pm\\pi/2) = \\frac{\\sin(\\pm\\pi/2)}{-\\sin(\\pm\\pi/2)} = -1$. By the Residue Theorem, $\\oint_{|z|=3} \\tan z\\,dz = 2\\pi i(-1 - 1) = -4\\pi i$.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'Determine the constants $a, b, c$ so that $f(z) = (x + ay) + i(bx + cy)$ is analytic everywhere, and find $f(z)$ in terms of $z$.',
            difficulty: 'Exam-Level',
            hint: 'Apply the Cauchy-Riemann equations.',
            solution: 'Here $u = x + ay$ and $v = bx + cy$. CR equations require $u_x = v_y \\implies 1 = c$, and $u_y = -v_x \\implies a = -b$. Thus $c = 1$ and $b = -a$ for any real $a$. Then $f(z) = (x + ay) + i(-ax + y) = (x + iy) - ia(x + iy) = (1 - ia)z$.',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'Evaluate the real trigonometric integral $I = \\int_0^{2\\pi} \\frac{d\\theta}{5 + 3\\cos\\theta}$ using contour integration.',
            difficulty: 'Exam-Level',
            hint: 'Substitute $z = e^{i\\theta}$, $\\cos\\theta = \\frac{z + z^{-1}}{2}$, $d\\theta = \\frac{dz}{iz}$ around $|z| = 1$.',
            solution: 'On $|z| = 1$, $I = \\oint_{|z|=1} \\frac{dz/(iz)}{5 + \\frac{3}{2}(z + z^{-1})} = \\frac{2}{i}\\oint_{|z|=1} \\frac{dz}{3z^2 + 10z + 3} = \\frac{2}{i}\\oint_{|z|=1} \\frac{dz}{(3z + 1)(z + 3)}$. Only the simple pole at $z = -1/3$ lies inside $|z| = 1$. Its residue is $\\frac{1}{3(-1/3 + 3)} = \\frac{1}{8}$. Therefore, $I = \\frac{2}{i} \\cdot 2\\pi i \\cdot \\frac{1}{8} = \\frac{\\pi}{2}$.',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'Evaluate the improper real integral $\\int_{-\\infty}^{\\infty} \\frac{dx}{(x^2 + 1)(x^2 + 4)}$ using the Residue Theorem.',
            difficulty: 'Exam-Level',
            hint: 'Integrate $f(z) = \\frac{1}{(z^2+1)(z^2+4)}$ over a large upper semicircle contour.',
            solution: 'The poles of $f(z)$ in the upper half-plane $\\text{Im}(z) > 0$ are simple poles at $z = i$ and $z = 2i$. At $z = i$: $\\text{Res}(f, i) = \\frac{1}{2i(i^2 + 4)} = \\frac{1}{6i}$. At $z = 2i$: $\\text{Res}(f, 2i) = \\frac{1}{(4i^2 + 1)(4i)} = -\\frac{1}{12i}$. As the semicircular arc radius $R \\to \\infty$, the arc integral vanishes because $|f(z)| = O(R^{-4})$. Hence $\\int_{-\\infty}^{\\infty} \\frac{dx}{(x^2+1)(x^2+4)} = 2\\pi i\\left(\\frac{1}{6i} - \\frac{1}{12i}\\right) = 2\\pi i \\left(\\frac{1}{12i}\\right) = \\frac{\\pi}{6}$.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'Find the Taylor/Laurent series of $f(z) = z^2 e^{1/z}$ around $z = 0$, identify the type of singularity at $z = 0$, and compute $\\oint_{|z|=1} z^2 e^{1/z}\\,dz$.',
            difficulty: 'Exam-Level',
            hint: 'Use $e^w = \\sum_{n=0}^\\infty \\frac{w^n}{n!}$ with $w = 1/z$ and read off the coefficient of $1/z$.',
            solution: '$z^2 e^{1/z} = z^2 \\sum_{n=0}^{\\infty} \\frac{1}{n! z^n} = z^2 + z + \\frac{1}{2!} + \\frac{1}{3! z} + \\frac{1}{4! z^2} + \\dots$. Since there are infinitely many negative powers of $z$, $z = 0$ is an **essential singularity**. The residue is the coefficient of $z^{-1}$, which is $\\frac{1}{3!} = \\frac{1}{6}$. By the Residue Theorem, $\\oint_{|z|=1} z^2 e^{1/z}\\,dz = 2\\pi i \\left(\\frac{1}{6}\\right) = \\frac{\\pi i}{3}$.',
            examTag: 'end-sem',
          },
        ],
      },
      {
        id: 'mal102-laplace-transforms',
        title: 'Laplace Transforms',
        order: 4,
        estimatedTime: 75,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'But what is a Laplace Transform?',
            embedUrl: 'https://www.youtube-nocookie.com/embed/j0wJBEZdwLs',
            fallbackUrl: 'https://www.youtube.com/watch?v=j0wJBEZdwLs',
            duration: '26:37',
            instructor: '3Blue1Brown (Grant Sanderson)',
          },
          {
            platform: 'YouTube',
            title: 'Laplace Transform 2 | Differential equations',
            embedUrl: 'https://www.youtube-nocookie.com/embed/33TYoybjqPg',
            fallbackUrl: 'https://www.youtube.com/watch?v=33TYoybjqPg',
            duration: '08:11',
            instructor: 'Khan Academy',
          },
        ],
        lectureNotes: `## Definition and Properties of the Laplace Transform

The **Laplace transform** converts a piecewise continuous function $f(t)$ of exponential order (defined for $t \\ge 0$) into a function $F(s)$ of the complex frequency variable $s$:

$$\\mathcal{L}\\{f(t)\\} = F(s) = \\int_0^{\\infty} e^{-st} f(t)\\,dt$$

The transform exists for $\\text{Re}(s) > a$ whenever $|f(t)| \\le M e^{at}$ for large $t$. Its primary power in engineering lies in converting linear constant-coefficient ordinary differential equations (ODEs) with initial conditions into purely algebraic equations in $s$.

### Standard Transform Pairs

| $f(t)$ | $F(s) = \\mathcal{L}\\{f(t)\\}$ | Domain |
|---|---|---|
| $1$ | $\\frac{1}{s}$ | $s > 0$ |
| $t^n$ ($n \\in \\mathbb{N}$) | $\\frac{n!}{s^{n+1}}$ | $s > 0$ |
| $e^{at}$ | $\\frac{1}{s - a}$ | $s > a$ |
| $\\sin(\\omega t)$ | $\\frac{\\omega}{s^2 + \\omega^2}$ | $s > 0$ |
| $\\cos(\\omega t)$ | $\\frac{s}{s^2 + \\omega^2}$ | $s > 0$ |
| $\\sinh(at)$ | $\\frac{a}{s^2 - a^2}$ | $s > |a|$ |
| $\\cosh(at)$ | $\\frac{s}{s^2 - a^2}$ | $s > |a|$ |
| $\\delta(t - t_0)$ (Dirac delta) | $e^{-s t_0}$ | $t_0 \\ge 0$ |

### Operational Theorems

1. **First Shifting Theorem (s-shift):** $\\mathcal{L}\\{e^{at} f(t)\\} = F(s - a)$.
2. **Second Shifting Theorem (t-shift):** With the Heaviside unit step function $u(t - a)$ (which is $0$ for $t < a$ and $1$ for $t \\ge a$):

$$\\mathcal{L}\\{f(t - a)u(t - a)\\} = e^{-as} F(s)$$

3. **Transforms of Derivatives:**

$$\\mathcal{L}\\{f'(t)\\} = sF(s) - f(0), \\qquad \\mathcal{L}\\{f''(t)\\} = s^2 F(s) - s f(0) - f'(0)$$

4. **Multiplication by $t^n$ and Division by $t$:**

$$\\mathcal{L}\\{t^n f(t)\\} = (-1)^n \\frac{d^n F(s)}{ds^n}, \\qquad \\mathcal{L}\\left\\{\\frac{f(t)}{t}\\right\\} = \\int_s^{\\infty} F(\\sigma)\\,d\\sigma$$

5. **Convolution Theorem:** Defining $(f * g)(t) = \\int_0^t f(\\tau)g(t - \\tau)\\,d\\tau$,

$$\\mathcal{L}\\{(f * g)(t)\\} = F(s)G(s) \\iff \\mathcal{L}^{-1}\\{F(s)G(s)\\} = (f * g)(t)$$

6. **Periodic Functions:** If $f(t + T) = f(t)$ for all $t \\ge 0$, then

$$\\mathcal{L}\\{f(t)\\} = \\frac{1}{1 - e^{-sT}}\\int_0^T e^{-st} f(t)\\,dt$$

#### Worked Example

Solve $y'' + 4y = \\sin(2t)$ with $y(0) = 0$ and $y'(0) = 1$.

*Solution:* Taking the Laplace transform of both sides:
$$(s^2 Y(s) - s(0) - 1) + 4Y(s) = \\frac{2}{s^2 + 4}$$
$$(s^2 + 4)Y(s) = 1 + \\frac{2}{s^2 + 4} \\implies Y(s) = \\frac{1}{s^2 + 4} + \\frac{2}{(s^2 + 4)^2}$$
Using $\\mathcal{L}^{-1}\\left\\{\\frac{1}{s^2 + 4}\\right\\} = \\frac{1}{2}\\sin(2t)$ and $\\mathcal{L}^{-1}\\left\\{\\frac{2a^3}{(s^2 + a^2)^2}\\right\\} = \\sin(at) - at\\cos(at)$ with $a = 2$ (so $\\frac{2}{(s^2+4)^2} = \\frac{1}{8}\\frac{16}{(s^2+4)^2}$):
$$y(t) = \\frac{1}{2}\\sin(2t) + \\frac{1}{8}(\\sin(2t) - 2t\\cos(2t)) = \\frac{5}{8}\\sin(2t) - \\frac{t}{4}\\cos(2t)$$.`,
        quickFormulas: `- **Definition:** $F(s) = \\int_0^{\\infty} e^{-st}f(t)\\,dt$
- **First Shift:** $\\mathcal{L}\\{e^{at}f(t)\\} = F(s - a)$
- **Second Shift:** $\\mathcal{L}\\{f(t - a)u(t - a)\\} = e^{-as}F(s)$
- **Derivative Rule:** $\\mathcal{L}\\{f^{(n)}(t)\\} = s^n F(s) - \\sum_{k=0}^{n-1} s^{n-1-k} f^{(k)}(0)$
- **Convolution:** $\\mathcal{L}^{-1}\\{F(s)G(s)\\} = \\int_0^t f(\\tau)g(t-\\tau)\\,d\\tau$
- **Initial / Final Value:** $f(0^+) = \\lim_{s\\to\\infty} sF(s)$, $\\lim_{t\\to\\infty} f(t) = \\lim_{s\\to 0^+} sF(s)$`,
        questions: [
          {
            id: 1,
            text: 'Find the Laplace transform of $f(t) = 3t^2 - 4e^{-2t} + 5\\cos(3t)$.',
            difficulty: 'Easy',
            hint: 'Use linearity and the standard transform table.',
            solution: '$\\mathcal{L}\\{3t^2 - 4e^{-2t} + 5\\cos(3t)\\} = 3\\frac{2!}{s^3} - \\frac{4}{s + 2} + \\frac{5s}{s^2 + 9} = \\frac{6}{s^3} - \\frac{4}{s + 2} + \\frac{5s}{s^2 + 9}$.',
            examTag: 'sessional-2',
          },
          {
            id: 2,
            text: 'Find $\\mathcal{L}\\{e^{-3t}\\sin(4t)\\}$.',
            difficulty: 'Easy',
            hint: 'Apply the first shifting theorem to $\\mathcal{L}\\{\\sin(4t)\\}$.',
            solution: 'Since $\\mathcal{L}\\{\\sin(4t)\\} = \\frac{4}{s^2 + 16}$, replacing $s$ by $s + 3$ gives $\\mathcal{L}\\{e^{-3t}\\sin(4t)\\} = \\frac{4}{(s + 3)^2 + 16} = \\frac{4}{s^2 + 6s + 25}$.',
            examTag: 'sessional-2',
          },
          {
            id: 3,
            text: 'Find the inverse Laplace transform of $F(s) = \\frac{2s + 5}{s^2 - 4}$.',
            difficulty: 'Easy',
            hint: 'Split into $\\frac{2s}{s^2 - 4}$ and $\\frac{5}{s^2 - 4}$, or use partial fractions.',
            solution: '$\\frac{2s + 5}{s^2 - 4} = 2\\frac{s}{s^2 - 2^2} + \\frac{5}{2}\\frac{2}{s^2 - 2^2}$, whose inverse transform is $2\\cosh(2t) + \\frac{5}{2}\\sinh(2t)$.',
            examTag: 'sessional-2',
          },
          {
            id: 4,
            text: 'Find $\\mathcal{L}^{-1}\\left\\{\\frac{s + 1}{s^2 + 2s + 10}\\right\\}$.',
            difficulty: 'Easy',
            hint: 'Complete the square in the denominator: $s^2 + 2s + 10 = (s + 1)^2 + 3^2$.',
            solution: 'Rewriting $F(s) = \\frac{s + 1}{(s + 1)^2 + 3^2}$ and applying the first shifting theorem with $a = -1$ gives $\\mathcal{L}^{-1}\\{F(s)\\} = e^{-t}\\cos(3t)$.',
            examTag: 'sessional-2',
          },
          {
            id: 5,
            text: 'Find $\\mathcal{L}\\{(t - 2)^3 u(t - 2)\\}$ where $u(t)$ is the unit step function.',
            difficulty: 'Easy',
            hint: 'Use the second shifting theorem with $f(t) = t^3$ and $a = 2$.',
            solution: 'Since $\\mathcal{L}\\{t^3\\} = \\frac{3!}{s^4} = \\frac{6}{s^4}$, the second shifting theorem gives $\\mathcal{L}\\{(t - 2)^3 u(t - 2)\\} = e^{-2s} \\frac{6}{s^4}$.',
            examTag: 'sessional-2',
          },
          {
            id: 6,
            text: 'Find the Laplace transform of $f(t) = t\\cos(at)$.',
            difficulty: 'Medium',
            hint: 'Use the rule $\\mathcal{L}\\{t f(t)\\} = -\\frac{d}{ds}F(s)$.',
            solution: '$\\mathcal{L}\\{t\\cos(at)\\} = -\\frac{d}{ds}\\left(\\frac{s}{s^2 + a^2}\\right) = -\\frac{(s^2 + a^2)(1) - s(2s)}{(s^2 + a^2)^2} = \\frac{s^2 - a^2}{(s^2 + a^2)^2}$.',
            examTag: 'sessional-2',
          },
          {
            id: 7,
            text: 'Evaluate $\\mathcal{L}\\left\\{\\frac{1 - e^{-t}}{t}\\right\\}$ and hence deduce $\\int_0^{\\infty} \\frac{1 - e^{-t}}{t}e^{-2t}\\,dt$.',
            difficulty: 'Medium',
            hint: 'Use $\\mathcal{L}\\{f(t)/t\\} = \\int_s^{\\infty} F(\\sigma)\\,d\\sigma$.',
            solution: 'Let $f(t) = 1 - e^{-t}$, so $F(\\sigma) = \\frac{1}{\\sigma} - \\frac{1}{\\sigma + 1}$. Integrating from $s$ to $\\infty$: $\\int_s^{\\infty}\\left(\\frac{1}{\\sigma} - \\frac{1}{\\sigma + 1}\\right)d\\sigma = \\left[\\ln\\frac{\\sigma}{\\sigma + 1}\\right]_s^{\\infty} = 0 - \\ln\\frac{s}{s+1} = \\ln\\left(\\frac{s + 1}{s}\\right)$ for $s > 0$. Evaluating at $s = 2$ yields $\\int_0^{\\infty} \\frac{1 - e^{-t}}{t}e^{-2t}\\,dt = \\ln\\left(\\frac{3}{2}\\right)$.',
            examTag: 'sessional-2',
          },
          {
            id: 8,
            text: 'Use the Convolution Theorem to find $\\mathcal{L}^{-1}\\left\\{\\frac{1}{s(s^2 + a^2)}\\right\\}$.',
            difficulty: 'Medium',
            hint: 'Take $F(s) = \\frac{1}{s}$ and $G(s) = \\frac{1}{s^2 + a^2}$.',
            solution: 'Here $f(t) = 1$ and $g(t) = \\frac{1}{a}\\sin(at)$. By the Convolution Theorem, $\\mathcal{L}^{-1}\\{F(s)G(s)\\} = \\int_0^t 1 \\cdot \\frac{1}{a}\\sin(a\\tau)\\,d\\tau = \\left[-\\frac{1}{a^2}\\cos(a\\tau)\\right]_0^t = \\frac{1 - \\cos(at)}{a^2}$.',
            examTag: 'sessional-2',
          },
          {
            id: 9,
            text: 'Solve the IVP $y\'\' - 3y\' + 2y = 4e^{3t}$ with $y(0) = 1$ and $y\'(0) = 0$ using Laplace transforms.',
            difficulty: 'Medium',
            hint: 'Apply $\\mathcal{L}$ to both sides and decompose $Y(s)$ using partial fractions.',
            solution: '$(s^2 Y - s) - 3(sY - 1) + 2Y = \\frac{4}{s - 3} \\implies (s - 1)(s - 2)Y(s) = s - 3 + \\frac{4}{s - 3} = \\frac{s^2 - 6s + 13}{s - 3}$. Thus $Y(s) = \\frac{s^2 - 6s + 13}{(s - 1)(s - 2)(s - 3)}$. Partial fractions $Y(s) = \\frac{A}{s-1} + \\frac{B}{s-2} + \\frac{C}{s-3}$ give $A = \\frac{8}{(-1)(-2)} = 4$, $B = \\frac{5}{(1)(-1)} = -5$, $C = \\frac{4}{(2)(1)} = 2$. Inverting gives $y(t) = 4e^t - 5e^{2t} + 2e^{3t}$.',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'Find $\\mathcal{L}^{-1}\\left\\{\\frac{e^{-2s}}{s^2 + 4s + 8}\\right\\}$.',
            difficulty: 'Medium',
            hint: 'First invert $G(s) = \\frac{1}{(s+2)^2 + 2^2}$, then apply the $t$-shift theorem.',
            solution: 'We have $G(s) = \\frac{1}{2}\\frac{2}{(s + 2)^2 + 2^2}$, so $g(t) = \\mathcal{L}^{-1}\\{G(s)\\} = \\frac{1}{2}e^{-2t}\\sin(2t)$. Multiplying by $e^{-2s}$ shifts $t$ to $t - 2$ with $u(t - 2)$: $\\frac{1}{2}e^{-2(t - 2)}\\sin(2(t - 2))\\,u(t - 2)$.',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'Find $\\mathcal{L}\\{\\int_0^t \\tau e^{-\\tau}\\sin(2\\tau)\\,d\\tau\\}$.',
            difficulty: 'Medium',
            hint: 'Use $\\mathcal{L}\\{\\int_0^t g(\\tau)\\,d\\tau\\} = \\frac{G(s)}{s}$ combined with differentiation in $s$ and $s$-shifting.',
            solution: 'First, $\\mathcal{L}\\{\\sin(2t)\\} = \\frac{2}{s^2 + 4}$. Then $\\mathcal{L}\\{t\\sin(2t)\\} = -\\frac{d}{ds}\\left(\\frac{2}{s^2 + 4}\\right) = \\frac{4s}{(s^2 + 4)^2}$. Shifting by $e^{-t}$ replaces $s$ with $s + 1$: $\\frac{4(s + 1)}{((s + 1)^2 + 4)^2}$. Finally, integrating from $0$ to $t$ divides by $s$, yielding $\\frac{4(s + 1)}{s(s^2 + 2s + 5)^2}$.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'Find the Laplace transform of the periodic square wave defined by $f(t) = 1$ for $0 \\le t < a$, $f(t) = -1$ for $a \\le t < 2a$, with period $T = 2a$.',
            difficulty: 'Exam-Level',
            hint: 'Use the periodic function formula $\\frac{1}{1 - e^{-sT}}\\int_0^T e^{-st}f(t)\\,dt$.',
            solution: '$\\int_0^{2a} e^{-st}f(t)\\,dt = \\int_0^a e^{-st}\\,dt - \\int_a^{2a} e^{-st}\\,dt = \\frac{1 - e^{-as}}{s} - \\frac{e^{-as} - e^{-2as}}{s} = \\frac{(1 - e^{-as})^2}{s}$. Dividing by $1 - e^{-2as} = (1 - e^{-as})(1 + e^{-as})$ gives $F(s) = \\frac{1 - e^{-as}}{s(1 + e^{-as})} = \\frac{1}{s}\\tanh\\left(\\frac{as}{2}\\right)$.',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'Solve the integro-differential equation $y\'(t) + 2y(t) + \\int_0^t y(\\tau)\\,d\\tau = \\sin t$, given $y(0) = 1$.',
            difficulty: 'Exam-Level',
            hint: 'Use $\\mathcal{L}\\{\\int_0^t y(\\tau)\\,d\\tau\\} = Y(s)/s$.',
            solution: 'Transforming gives $(sY - 1) + 2Y + \\frac{Y}{s} = \\frac{1}{s^2 + 1}$, so $\\frac{(s+1)^2}{s}Y(s) = 1 + \\frac{1}{s^2 + 1} = \\frac{s^2 + 2}{s^2 + 1}$. Thus $Y(s) = \\frac{s(s^2 + 2)}{(s + 1)^2(s^2 + 1)}$. Partial fractions $\\frac{A}{s+1} + \\frac{B}{(s+1)^2} + \\frac{Cs + D}{s^2 + 1}$: setting $s = -1$ gives $B = \\frac{-1(3)}{2} = -\\frac{3}{2}$. Setting $s = i$ gives $(Ci + D)(1+i)^2 = i(1) \\implies (Ci + D)(2i) = i \\implies 2iD - 2C = i \\implies C = 0, D = \\frac{1}{2}$. Comparing $s^3$ coefficients: $A + C = 1 \\implies A = 1$. Inverting gives $y(t) = e^{-t} - \\frac{3}{2}te^{-t} + \\frac{1}{2}\\sin t$.',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'Solve the system $x\' + y = \\sin t$, $y\' + x = \\cos t$ with $x(0) = 2, y(0) = 0$ using Laplace transforms.',
            difficulty: 'Exam-Level',
            hint: 'Transform both equations and solve the resulting $2 \\times 2$ algebraic system for $X(s)$ and $Y(s)$.',
            solution: 'Transforming gives $sX - 2 + Y = \\frac{1}{s^2 + 1}$ and $sY + X = \\frac{s}{s^2 + 1}$. From the second, $X = \\frac{s}{s^2 + 1} - sY$. Substituting into the first: $\\frac{s^2}{s^2 + 1} - s^2 Y - 2 + Y = \\frac{1}{s^2 + 1} \\implies (1 - s^2)Y = \\frac{1 - s^2}{s^2 + 1} + 2 \\implies Y(s) = \\frac{1}{s^2 + 1} - \\frac{2}{s^2 - 1}$. Then $X(s) = \\frac{s}{s^2 + 1} - \\frac{s}{s^2 + 1} + \\frac{2s}{s^2 - 1} = \\frac{2s}{s^2 - 1}$. Inverting yields $x(t) = 2\\cosh t$ and $y(t) = \\sin t - 2\\sinh t$.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'Solve the impulse response $y\'\' + 4y\' + 13y = 3\\delta(t - 2)$ with $y(0) = 0, y\'(0) = 0$.',
            difficulty: 'Exam-Level',
            hint: 'Use $\\mathcal{L}\\{\\delta(t - 2)\\} = e^{-2s}$.',
            solution: 'Taking the Laplace transform: $(s^2 + 4s + 13)Y(s) = 3e^{-2s}$, so $Y(s) = \\frac{3e^{-2s}}{(s + 2)^2 + 3^2} = e^{-2s} \\frac{3}{(s + 2)^2 + 3^2}$. Since $\\mathcal{L}^{-1}\\left\\{\\frac{3}{(s + 2)^2 + 3^2}\\right\\} = e^{-2t}\\sin(3t)$, the second shifting theorem gives $y(t) = e^{-2(t - 2)}\\sin(3(t - 2))\\,u(t - 2)$.',
            examTag: 'end-sem',
          },
        ],
      },
    ],
  },
  {
    id: 'chl101',
    code: 'CHL101',
    name: 'Chemistry',
    type: 'BS',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'common',
    semesterNumber: 2,
    topics: [
      {
        id: 'chl101-atomic-structure-and-chemical-bonding',
        title: 'Atomic Structure and Chemical Bonding',
        order: 1,
        estimatedTime: 65,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'General Chemistry 1 Review Study Guide (Atomic Structure & Bonding)',
            embedUrl: 'https://www.youtube-nocookie.com/embed/5yw1YH7YA7c',
            fallbackUrl: 'https://www.youtube.com/watch?v=5yw1YH7YA7c',
            duration: '01:02:14',
            instructor: 'The Organic Chemistry Tutor',
          },
          {
            platform: 'YouTube',
            title: 'Atomic Hook-Ups - Types of Chemical Bonds: Crash Course Chemistry #22',
            embedUrl: 'https://www.youtube-nocookie.com/embed/QXT4OVM4vXI',
            fallbackUrl: 'https://www.youtube.com/watch?v=QXT4OVM4vXI',
            duration: '09:46',
            instructor: 'CrashCourse (Hank Green)',
          },
        ],
        lectureNotes: `## Quantum Mechanical Model of the Atom

Modern atomic theory treats electrons as standing matter waves described by the time-independent **Schrödinger wave equation**:

$$\\hat{H}\\psi = E\\psi \\quad \\implies \\quad -\\frac{\\hbar^2}{2m}\\nabla^2\\psi + V(r)\\psi = E\\psi$$

Valid bound-state solutions $\\psi_{n,l,m_l}(r, \\theta, \\phi)$ are indexed by three spatial **quantum numbers** plus electron spin ($m_s$):
- **Principal ($n = 1, 2, 3, \\dots$):** determines shell energy ($E_n = -13.6\\frac{Z^2}{n^2}\\text{ eV}$ for hydrogen-like ions) and orbital size.
- **Azimuthal / Angular Momentum ($l = 0, 1, \\dots, n-1$):** specifies subshell shape ($s, p, d, f$) and orbital angular momentum $L = \\sqrt{l(l+1)}\\hbar$.
- **Magnetic ($m_l = -l, \\dots, +l$):** specifies spatial orientation of the orbital.
- **Spin ($m_s = \\pm 1/2$):** intrinsic electron angular momentum.

Electron configurations obey the **Aufbau principle** (fill lowest $n+l$ first), **Pauli exclusion principle** (no two electrons share all four quantum numbers), and **Hund's rule** (maximize parallel spins in degenerate orbitals).

### Hybridization, VSEPR, and Molecular Orbital Theory

While **VSEPR** predicts molecular geometry from electron-pair repulsions (e.g., $sp^3$ tetrahedral $109.5^\\circ$, $sp^2$ trigonal planar $120^\\circ$, $sp$ linear $180^\\circ$, $sp^3d$ trigonal bipyramidal, $sp^3d^2$ octahedral), **Molecular Orbital (MO) Theory** combines atomic orbitals linearly (LCAO) into delocalized bonding ($\\sigma, \\pi$) and antibonding ($\\sigma^*, \\pi^*$) orbitals.

For diatomic molecules up to $\\text{N}_2$ ($\\text{B}_2, \\text{C}_2, \\text{N}_2$), $s$-$p$ mixing places $\\pi_{2p}$ below $\\sigma_{2p}$:

$$\\sigma_{1s} < \\sigma^*_{1s} < \\sigma_{2s} < \\sigma^*_{2s} < (\\pi_{2p_x} = \\pi_{2p_y}) < \\sigma_{2p_z} < (\\pi^*_{2p_x} = \\pi^*_{2p_y}) < \\sigma^*_{2p_z}$$

For $\\text{O}_2, \\text{F}_2$, $\\sigma_{2p_z}$ lies lower than $\\pi_{2p}$. **Bond order** determines stability and bond strength:

$$\\text{Bond Order} = \\frac{N_b - N_a}{2}$$

where $N_b$ and $N_a$ are the numbers of electrons in bonding and antibonding MOs. Presence of unpaired electrons makes a species **paramagnetic** (e.g., $\\text{O}_2$ with two unpaired electrons in $\\pi^*_{2p}$).

### Crystal Field Theory (CFT) and Coordination Bonding

In transition-metal complexes, electrostatic interaction with ligands lifts the degeneracy of the five $d$-orbitals. In an **octahedral** field, $d_{z^2}$ and $d_{x^2-y^2}$ ($e_g$ set) point directly at ligands and rise by $+0.6\\Delta_o$, while $d_{xy}, d_{yz}, d_{xz}$ ($t_{2g}$ set) drop by $-0.4\\Delta_o$:

$$\\text{CFSE} = (-0.4\\,n_{t_{2g}} + 0.6\\,n_{e_g})\\Delta_o + n_p P$$

Strong-field ligands ($\\text{CN}^-, \\text{CO}$) cause large $\\Delta_o > P$ (low-spin complexes), whereas weak-field ligands ($\\text{I}^-, \\text{Br}^-, \\text{F}^-$) yield high-spin complexes.

#### Worked Example

Determine the bond order, magnetic nature, and stability order of $\\text{O}_2$, $\\text{O}_2^+$, and $\\text{O}_2^-$.

*Solution:* Neutral $\\text{O}_2$ ($16\\ e^-$) has valence MO configuration $(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\sigma_{2p_z})^2(\\pi_{2p})^4(\\pi^*_{2p})^2$. Thus $N_b = 10, N_a = 6$, giving $\\text{BO}(\\text{O}_2) = (10-6)/2 = 2$, paramagnetic ($2$ unpaired $e^-$). Removing one antibonding electron gives $\\text{O}_2^+$ ($\\text{BO} = 2.5$, stronger bond, paramagnetic). Adding one antibonding electron gives $\\text{O}_2^-$ ($\\text{BO} = 1.5$, weaker bond, paramagnetic). Stability order: $\\text{O}_2^+ > \\text{O}_2 > \\text{O}_2^-$.`,
        quickFormulas: `- **de Broglie Wavelength:** $\\lambda = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mK}}$
- **Heisenberg Uncertainty:** $\\Delta x \\cdot \\Delta p \\ge \\frac{\\hbar}{2}$
- **Bohr Energy Levels:** $E_n = -13.6\\frac{Z^2}{n^2}\\text{ eV}$
- **Bond Order:** $\\text{BO} = \\frac{N_b - N_a}{2}$
- **Octahedral CFSE:** $(-0.4\\,n_{t_{2g}} + 0.6\\,n_{e_g})\\Delta_o$, with $\\Delta_t \\approx \\frac{4}{9}\\Delta_o$`,
        questions: [
          {
            id: 1,
            text: 'Which set of quantum numbers $(n, l, m_l, m_s)$ is NOT permissible for an electron in an atom: (a) $(3, 2, -2, +1/2)$, (b) $(4, 3, 4, -1/2)$, (c) $(2, 0, 0, +1/2)$?',
            difficulty: 'Easy',
            hint: 'Recall the allowed ranges: $0 \\le l \\le n - 1$ and $-l \\le m_l \\le +l$.',
            solution: 'In set (b), $l = 3$ requires $-3 \\le m_l \\le +3$, so $m_l = 4$ is impossible. Sets (a) and (c) obey all quantum number rules. Thus (b) is not permissible.',
            examTag: 'sessional-1',
          },
          {
            id: 2,
            text: 'Write the ground-state electronic configuration of $\\text{Cr}$ ($Z = 24$) and $\\text{Cu}^{2+}$ ($Z = 29$).',
            difficulty: 'Easy',
            hint: 'Half-filled ($d^5$) and completely filled ($d^{10}$) subshells carry extra exchange stability; remove $4s$ electrons before $3d$ when forming cations.',
            solution: 'Chromium ($Z=24$) adopts $[\\text{Ar}]\\,3d^5 4s^1$ rather than $3d^4 4s^2$ due to half-filled stability. Copper ($Z=29$) is $[\\text{Ar}]\\,3d^{10} 4s^1$, so removing two electrons gives $\\text{Cu}^{2+}$: $[\\text{Ar}]\\,3d^9$.',
            examTag: 'sessional-1',
          },
          {
            id: 3,
            text: 'Predict the hybridization of the central atom and molecular geometry of $\\text{SF}_4$ and $\\text{XeF}_4$.',
            difficulty: 'Easy',
            hint: 'Count sigma bonds plus lone pairs (steric number) on the central atom.',
            solution: 'For $\\text{SF}_4$: S has $6$ valence $e^-$, forming $4$ bonds with F and leaving $1$ lone pair (steric number $5 \\implies sp^3d$). With one equatorial lone pair, the molecular geometry is **seesaw**. For $\\text{XeF}_4$: Xe has $8$ valence $e^-$, forming $4$ bonds and leaving $2$ lone pairs (steric number $6 \\implies sp^3d^2$). With trans lone pairs, the geometry is **square planar**.',
            examTag: 'sessional-1',
          },
          {
            id: 4,
            text: 'Calculate the bond order of $\\text{N}_2$ and $\\text{He}_2^+$ using Molecular Orbital Theory.',
            difficulty: 'Easy',
            hint: 'Use $\\text{BO} = (N_b - N_a)/2$.',
            solution: 'For $\\text{N}_2$ ($14\\ e^-$): $(\\sigma_{1s})^2(\\sigma^*_{1s})^2(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\pi_{2p})^4(\\sigma_{2p})^2$, so $N_b = 10, N_a = 4 \\implies \\text{BO} = (10 - 4)/2 = 3$. For $\\text{He}_2^+$ ($3\\ e^-$): $(\\sigma_{1s})^2(\\sigma^*_{1s})^1$, so $\\text{BO} = (2 - 1)/2 = 0.5$.',
            examTag: 'sessional-1',
          },
          {
            id: 5,
            text: 'Why does $\\text{H}_2\\text{O}$ have a higher boiling point ($100^\\circ\\text{C}$) than $\\text{H}_2\\text{S}$ ($-60^\\circ\\text{C}$) despite lower molar mass?',
            difficulty: 'Easy',
            hint: 'Compare electronegativity of O vs S and resulting intermolecular forces.',
            solution: 'Oxygen is small and highly electronegative ($3.44$), creating strong intermolecular **hydrogen bonding** between $\\text{H}_2\\text{O}$ molecules (each forming up to four H-bonds). Sulfur ($2.58$) is larger and less electronegative, so $\\text{H}_2\\text{S}$ experiences only weak dipole-dipole and dispersion forces.',
            examTag: 'sessional-1',
          },
          {
            id: 6,
            text: 'How many radial and angular nodes are present in a $4d_{xy}$ orbital?',
            difficulty: 'Medium',
            hint: 'Radial nodes $= n - l - 1$; angular nodes $= l$.',
            solution: 'For a $4d$ orbital, $n = 4$ and $l = 2$. Radial nodes $= n - l - 1 = 4 - 2 - 1 = 1$. Angular nodes $= l = 2$. Total nodes $= n - 1 = 3$.',
            examTag: 'sessional-1',
          },
          {
            id: 7,
            text: 'Explain why $\\text{B}_2$ is paramagnetic while $\\text{C}_2$ is diamagnetic according to MO theory.',
            difficulty: 'Medium',
            hint: 'Remember $s$-$p$ mixing places $\\pi_{2p_x}, \\pi_{2p_y}$ below $\\sigma_{2p_z}$ for B, C, and N.',
            solution: 'In $\\text{B}_2$ ($10\\ e^-$), the valence configuration is $(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\pi_{2p_x})^1(\\pi_{2p_y})^1$ by Hund\'s rule. Having two unpaired electrons makes $\\text{B}_2$ **paramagnetic** ($\\text{BO} = 1$). In $\\text{C}_2$ ($12\\ e^-$), both degenerate $\\pi_{2p}$ orbitals are filled: $(\\pi_{2p_x})^2(\\pi_{2p_y})^2$, leaving zero unpaired electrons (**diamagnetic**, $\\text{BO} = 2$).',
            examTag: 'sessional-1',
          },
          {
            id: 8,
            text: 'Calculate the de Broglie wavelength of an electron accelerated from rest through a potential difference of $100\\text{ V}$. ($h = 6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$, $m_e = 9.11 \\times 10^{-31}\\text{ kg}$, $e = 1.602 \\times 10^{-19}\\text{ C}$).',
            difficulty: 'Medium',
            hint: 'Kinetic energy $K = eV$ and $\\lambda = h/\\sqrt{2m_e eV}$.',
            solution: 'Using $\\lambda = \\frac{h}{\\sqrt{2m_e eV}}$: $2m_e eV = 2(9.11 \\times 10^{-31})(1.602 \\times 10^{-19})(100) = 2.919 \\times 10^{-47}\\text{ kg}^2\\text{m}^2/\\text{s}^2$. Taking the square root gives $p = 5.403 \\times 10^{-24}\\text{ kg}\\cdot\\text{m/s}$. Thus $\\lambda = \\frac{6.626 \\times 10^{-34}}{5.403 \\times 10^{-24}} \\approx 1.226 \\times 10^{-10}\\text{ m} = 1.23\\text{ \\AA}$.',
            examTag: 'sessional-1',
          },
          {
            id: 9,
            text: 'Compare the dipole moments of $\\text{NH}_3$ and $\\text{NF}_3$, explaining the large difference.',
            difficulty: 'Medium',
            hint: 'Look at the direction of the $\\text{N-X}$ bond dipoles relative to the nitrogen lone pair dipole.',
            solution: 'Both molecules are trigonal pyramidal ($sp^3$). In $\\text{NH}_3$, nitrogen is more electronegative than H, so the three $\\text{N-H}$ bond dipoles point toward N, *reinforcing* the upward lone-pair dipole ($\\mu = 1.47\\text{ D}$). In $\\text{NF}_3$, F is more electronegative than N, so the three $\\text{N-F}$ bond dipoles point away from N, *opposing* the lone-pair dipole ($\\mu = 0.23\\text{ D}$).',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'Calculate the Crystal Field Stabilization Energy (CFSE) in units of $\\Delta_o$ and spin-only magnetic moment ($\\mu_s$) for $[\\text{Fe}(\\text{CN})_6]^{4-}$ and $[\\text{Fe}(\\text{H}_2\\text{O})_6]^{2+}$.',
            difficulty: 'Medium',
            hint: '$\\text{Fe}^{2+}$ is $d^6$; $\\text{CN}^-$ is strong-field while $\\text{H}_2\\text{O}$ is weak-field for $\\text{Fe}^{2+}$.',
            solution: 'For $\\text{Fe}^{2+}$ ($d^6$): In $[\\text{Fe}(\\text{CN})_6]^{4-}$ (low spin): $t_{2g}^6 e_g^0$, so $\\text{CFSE} = -0.4(6)\\Delta_o + 2P = -2.4\\Delta_o + 2P$ (relative to $d^6$ free ion which already has $1$ pair, $2$ new pairs form) and $n = 0 \\implies \\mu_s = 0\\text{ BM}$. In $[\\text{Fe}(\\text{H}_2\\text{O})_6]^{2+}$ (high spin): $t_{2g}^4 e_g^2$, so $\\text{CFSE} = (-0.4(4) + 0.6(2))\\Delta_o = -0.4\\Delta_o$ and $n = 4 \\implies \\mu_s = \\sqrt{4(4+2)} = \\sqrt{24} \\approx 4.90\\text{ BM}$.',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'Why is $\\text{CO}$ a much stronger $\\pi$-acceptor ligand than $\\text{NH}_3$ in metal carbonyls?',
            difficulty: 'Medium',
            hint: 'Consider empty antibonding $\\pi^*$ orbitals on CO and synergic back-bonding.',
            solution: '$\\text{CO}$ donates a $\\sigma$ lone pair from carbon to an empty metal orbital while simultaneously accepting electron density from filled metal $d$ orbitals ($t_{2g}$) into its low-lying empty $\\pi^*_{2p}$ orbitals (**$\\pi$-backbonding**). This synergic interaction strengthens the $\\text{M-C}$ bond and increases $\\Delta_o$. $\\text{NH}_3$ lacks empty low-energy $\\pi^*$ orbitals and acts purely as a $\\sigma$-donor.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'Draw the MO energy-level diagram for $\\text{NO}$ and compare the $\\text{N-O}$ bond length in $\\text{NO}$, $\\text{NO}^+$, and $\\text{NO}^-$.',
            difficulty: 'Exam-Level',
            hint: 'Total valence electrons are $11$ in $\\text{NO}$, $10$ in $\\text{NO}^+$, and $12$ in $\\text{NO}^-$.',
            solution: 'For $\\text{NO}$ ($11$ valence $e^-$): $(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\pi_{2p})^4(\\sigma_{2p})^2(\\pi^*_{2p})^1$, giving $\\text{BO} = (8 - 3)/2 = 2.5$. In $\\text{NO}^+$ ($10$ valence $e^-$), the $\\pi^*$ electron is removed, so $\\text{BO} = 3.0$. In $\\text{NO}^-$ ($12$ valence $e^-$), an extra electron enters $\\pi^*$, so $\\text{BO} = 2.0$. Because bond length is inversely proportional to bond order, the bond length order is $\\text{NO}^+ < \\text{NO} < \\text{NO}^-$.',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'Using Fajans\' rules, arrange the following in increasing order of covalent character and melting point: $\\text{LiCl}, \\text{NaCl}, \\text{BeCl}_2, \\text{MgCl}_2$.',
            difficulty: 'Exam-Level',
            hint: 'Smaller cation size and higher cation charge increase polarizing power.',
            solution: 'Polarizing power scales with charge/radius ratio ($q/r$). Cation sizes: $\\text{Be}^{2+} < \\text{Li}^+ < \\text{Mg}^{2+} < \\text{Na}^+$, and divalent ions have $+2$ charge. Therefore, polarizing power (and covalent character) increases as $\\text{NaCl} < \\text{LiCl} < \\text{MgCl}_2 < \\text{BeCl}_2$ (note $\\text{BeCl}_2$ is predominantly covalent/polymeric). Melting points generally decrease with increasing covalent character among these halides: $\\text{BeCl}_2 (405^\\circ\\text{C}) < \\text{LiCl} (605^\\circ\\text{C}) < \\text{MgCl}_2 (714^\\circ\\text{C}) < \\text{NaCl} (801^\\circ\\text{C})$.',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'Find the minimum uncertainty in the velocity of an electron confined within a $1\\text{ \\AA}$ ($10^{-10}\\text{ m}$) atomic diameter.',
            difficulty: 'Exam-Level',
            hint: 'Use Heisenberg\'s principle $\\Delta x (m_e \\Delta v) \\ge \\frac{h}{4\\pi}$.',
            solution: '$\\Delta v_{\\min} = \\frac{h}{4\\pi m_e \\Delta x} = \\frac{6.626 \\times 10^{-34}}{4\\pi (9.11 \\times 10^{-31})(10^{-10})} = \\frac{6.626 \\times 10^{-34}}{1.145 \\times 10^{-39}} \\approx 5.79 \\times 10^5\\text{ m/s}$.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'Explain Band Theory of solids to distinguish between conductors, semiconductors, and insulators, and explain how $n$-type and $p$-type doping modify silicon.',
            difficulty: 'Exam-Level',
            hint: 'Discuss overlap of valence and conduction bands and the size of the forbidden energy gap $E_g$.',
            solution: 'In crystalline solids, $N$ atomic orbitals combine into closely spaced energy bands: the filled **valence band (VB)** and empty **conduction band (CB)** separated by band gap $E_g$. In **conductors (metals)**, VB and CB overlap (or VB is partially filled), giving $E_g = 0$ and free electron conduction. In **insulators**, $E_g > 3\\text{ eV}$ (e.g., diamond $5.5\\text{ eV}$), preventing thermal excitation. In **semiconductors** (Si: $E_g \\approx 1.1\\text{ eV}$), thermal energy excites some electrons into CB. Doping Si with Group 15 elements (P, As) introduces filled **donor levels** just below the CB ($n$-type, majority carriers = electrons); doping with Group 13 elements (B, Ga) creates empty **acceptor levels** just above the VB ($p$-type, majority carriers = holes).',
            examTag: 'end-sem',
          },
        ],
      },
      {
        id: 'chl101-chemical-thermodynamics',
        title: 'Chemical Thermodynamics',
        order: 2,
        estimatedTime: 70,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'The First and Zeroth Laws of Thermodynamics: Crash Course Engineering #9',
            embedUrl: 'https://www.youtube-nocookie.com/embed/fSEFfWf2au0',
            fallbackUrl: 'https://www.youtube.com/watch?v=fSEFfWf2au0',
            duration: '10:02',
            instructor: 'CrashCourse (Dr. Shini Somara)',
          },
          {
            platform: 'YouTube',
            title: 'Internal Energy, Heat, and Work - Thermodynamic Systems',
            embedUrl: 'https://www.youtube-nocookie.com/embed/E7s-hIoyNqY',
            fallbackUrl: 'https://www.youtube.com/watch?v=E7s-hIoyNqY',
            duration: '16:12',
            instructor: 'The Organic Chemistry Tutor',
          },
        ],
        lectureNotes: `## Laws of Thermodynamics and State Functions

Chemical thermodynamics governs energy transformations and equilibrium in chemical reactions. Using IUPAC sign convention (heat $q$ and work $w$ added *to* the system are positive), the **First Law of Thermodynamics** states:

$$\\Delta U = q + w, \\qquad dw = -P_{\\text{ext}}\\,dV$$

For a reversible isothermal expansion of $n$ moles of an ideal gas from $V_1$ to $V_2$, $\\Delta U = 0$ and

$$w_{\\text{rev}} = -nRT\\ln\\left(\\frac{V_2}{V_1}\\right) = -nRT\\ln\\left(\\frac{P_1}{P_2}\\right)$$

**Enthalpy** $H = U + PV$ measures heat transferred at constant pressure ($q_P = \\Delta H$). For chemical reactions involving gases, $\\Delta H = \\Delta U + \\Delta n_g RT$, where $\\Delta n_g$ is the change in moles of gaseous species. **Kirchhoff's Law** gives the temperature dependence of reaction enthalpy:

$$\\Delta H(T_2) = \\Delta H(T_1) + \\int_{T_1}^{T_2} \\Delta C_p\\,dT$$

### Entropy and the Second & Third Laws

**Entropy** $S$ is a state function defined via reversible heat transfer:

$$dS = \\frac{\\delta q_{\\text{rev}}}{T}, \\qquad \\Delta S_{\\text{univ}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} \\ge 0$$

The **Second Law** requires $\\Delta S_{\\text{univ}} > 0$ for any spontaneous (irreversible) process and $0$ at equilibrium. For an ideal gas undergoing $(P_1, V_1, T_1) \\to (P_2, V_2, T_2)$:

$$\\Delta S = n C_v \\ln\\left(\\frac{T_2}{T_1}\\right) + n R \\ln\\left(\\frac{V_2}{V_1}\\right) = n C_p \\ln\\left(\\frac{T_2}{T_1}\\right) - n R \\ln\\left(\\frac{P_2}{P_1}\\right)$$

The **Third Law** states that the entropy of a perfectly crystalline pure substance approaches $0$ as $T \\to 0\\text{ K}$.

### Gibbs Free Energy and Chemical Equilibrium

At constant $T$ and $P$, spontaneity is determined solely by the **Gibbs free energy** $G = H - TS$:

$$\\Delta G = \\Delta H - T\\Delta S \\le 0 \\quad (\\text{spontaneous when } \\Delta G < 0)$$

For a reaction with reaction quotient $Q$, $\\Delta G = \\Delta G^\\circ + RT\\ln Q$. At equilibrium ($\\Delta G = 0, Q = K$):

$$\\Delta G^\\circ = -RT\\ln K$$

The temperature dependence of the equilibrium constant is given by the **van 't Hoff equation**:

$$\\ln\\left(\\frac{K_2}{K_1}\\right) = -\\frac{\\Delta H^\\circ}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)$$

And for phase transitions (such as vaporization), the **Clausius-Clapeyron equation** gives $\\ln\\left(\\frac{P_2}{P_1}\\right) = -\\frac{\\Delta H_{\\text{vap}}}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)$.

#### Worked Example

Calculate $\\Delta G^\\circ$ and $K_p$ at $298\\text{ K}$ for a reaction with $\\Delta H^\\circ = -92.4\\text{ kJ/mol}$ and $\\Delta S^\\circ = -198.8\\text{ J/(mol}\\cdot\\text{K)}$.

*Solution:* $\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ = -92.4\\text{ kJ/mol} - (298\\text{ K})(-0.1988\\text{ kJ/(mol}\\cdot\\text{K)}) = -92.4 + 59.24 = -33.16\\text{ kJ/mol}$. Then $\\ln K_p = -\\frac{\\Delta G^\\circ}{RT} = \\frac{33160}{8.314 \\times 298} = 13.38$, so $K_p = e^{13.38} \\approx 6.5 \\times 10^5$.`,
        quickFormulas: `- **First Law:** $\\Delta U = q + w$, $w = -\\int P_{\\text{ext}}\\,dV$
- **Enthalpy Relation:** $\\Delta H = \\Delta U + \\Delta n_g RT$
- **Gibbs Free Energy:** $\\Delta G = \\Delta H - T\\Delta S$, $\\Delta G^\\circ = -RT\\ln K$
- **van 't Hoff Equation:** $\\ln\\frac{K_2}{K_1} = -\\frac{\\Delta H^\\circ}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)$
- **Gibbs-Helmholtz:** $\\left(\\frac{\\partial(\\Delta G/T)}{\\partial T}\\right)_P = -\\frac{\\Delta H}{T^2}$`,
        questions: [
          {
            id: 1,
            text: 'Calculate the work done when $2\\text{ mol}$ of an ideal gas expands isothermally and reversibly from $5\\text{ L}$ to $20\\text{ L}$ at $300\\text{ K}$. ($R = 8.314\\text{ J/mol}\\cdot\\text{K}$).',
            difficulty: 'Easy',
            hint: 'Use $w = -nRT\\ln(V_2/V_1)$ under IUPAC convention.',
            solution: '$w = -(2)(8.314)(300)\\ln(20/5) = -4988.4 \\ln(4) = -4988.4(1.3863) \\approx -6915\\text{ J} = -6.92\\text{ kJ}$ (work done *by* the gas).',
            examTag: 'sessional-1',
          },
          {
            id: 2,
            text: 'For the reaction $\\text{N}_2(g) + 3\\text{H}_2(g) \\to 2\\text{NH}_3(g)$, $\\Delta H = -92.4\\text{ kJ/mol}$ at $298\\text{ K}$. Find $\\Delta U$ at $298\\text{ K}$.',
            difficulty: 'Easy',
            hint: 'Compute $\\Delta n_g = n_{\\text{products, gas}} - n_{\\text{reactants, gas}}$ and apply $\\Delta H = \\Delta U + \\Delta n_g RT$.',
            solution: '$\\Delta n_g = 2 - (1 + 3) = -2$. Thus $\\Delta U = \\Delta H - \\Delta n_g RT = -92.4 - (-2)(8.314 \\times 10^{-3})(298) = -92.4 + 4.955 = -87.45\\text{ kJ/mol}$.',
            examTag: 'sessional-1',
          },
          {
            id: 3,
            text: 'Under what signs of $\\Delta H$ and $\\Delta S$ is a reaction spontaneous at (a) all temperatures, and (b) high temperatures only?',
            difficulty: 'Easy',
            hint: 'Examine $\\Delta G = \\Delta H - T\\Delta S < 0$.',
            solution: '(a) Spontaneous at all temperatures when $\\Delta H < 0$ (exothermic) and $\\Delta S > 0$ (entropy increase), making $\\Delta G < 0$ always. (b) Spontaneous only at high $T$ when $\\Delta H > 0$ and $\\Delta S > 0$, so $T\\Delta S > \\Delta H$ above $T = \\Delta H / \\Delta S$.',
            examTag: 'sessional-1',
          },
          {
            id: 4,
            text: 'Compute the entropy change when $1\\text{ mol}$ of water vaporizes reversibly at its normal boiling point $100^\\circ\\text{C}$, given $\\Delta H_{\\text{vap}} = 40.66\\text{ kJ/mol}$.',
            difficulty: 'Easy',
            hint: 'At the normal boiling point, vaporization occurs reversibly at constant $T$ and $P$, so $\\Delta S = \\Delta H_{\\text{vap}}/T_b$.',
            solution: '$T_b = 100 + 273.15 = 373.15\\text{ K}$. Therefore, $\\Delta S_{\\text{vap}} = \\frac{40660\\text{ J/mol}}{373.15\\text{ K}} \\approx 109.0\\text{ J/(mol}\\cdot\\text{K)}$.',
            examTag: 'sessional-1',
          },
          {
            id: 5,
            text: 'Calculate $\\Delta G^\\circ$ for a reaction whose equilibrium constant at $298\\text{ K}$ is $K = 10^{-5}$.',
            difficulty: 'Easy',
            hint: 'Use $\\Delta G^\\circ = -RT\\ln K = -2.303 RT \\log_{10} K$.',
            solution: '$\\Delta G^\\circ = -(8.314)(298)\\ln(10^{-5}) = -(2477.6)(-5 \\times 2.3026) = +28525\\text{ J/mol} \\approx +28.5\\text{ kJ/mol}$.',
            examTag: 'sessional-1',
          },
          {
            id: 6,
            text: 'Compare the work done when $1\\text{ mol}$ of an ideal gas expands at $300\\text{ K}$ from $10\\text{ atm}$ to $2\\text{ atm}$ (a) reversibly, and (b) irreversibly against a constant external pressure of $2\\text{ atm}$.',
            difficulty: 'Medium',
            hint: 'Compute $w_{\\text{rev}} = -nRT\\ln(P_1/P_2)$ and $w_{\\text{irr}} = -P_{\\text{ext}}(V_2 - V_1)$.',
            solution: '(a) Reversible: $w_{\\text{rev}} = -(1)(8.314)(300)\\ln(10/2) = -2494.2 \\ln(5) \\approx -4014\\text{ J}$. (b) Irreversible: $V_1 = nRT/P_1$, $V_2 = nRT/P_2$, so $w_{\\text{irr}} = -P_2\\left(\\frac{nRT}{P_2} - \\frac{nRT}{P_1}\\right) = -nRT\\left(1 - \\frac{P_2}{P_1}\\right) = -2494.2(1 - 0.2) = -1995\\text{ J}$. Reversible expansion always extracts more work.',
            examTag: 'sessional-1',
          },
          {
            id: 7,
            text: 'Find the enthalpy of formation of $\\text{CH}_4(g)$ given standard combustion enthalpies: $\\Delta H_c^\\circ(\\text{C}, s) = -393.5\\text{ kJ/mol}$, $\\Delta H_c^\\circ(\\text{H}_2, g) = -285.8\\text{ kJ/mol}$, and $\\Delta H_c^\\circ(\\text{CH}_4, g) = -890.3\\text{ kJ/mol}$.',
            difficulty: 'Medium',
            hint: 'Apply Hess\'s Law to $\\text{C}(s) + 2\\text{H}_2(g) \\to \\text{CH}_4(g)$.',
            solution: 'Using $\\Delta H_f^\\circ(\\text{CH}_4) = \\Delta H_c^\\circ(\\text{C}) + 2\\Delta H_c^\\circ(\\text{H}_2) - \\Delta H_c^\\circ(\\text{CH}_4) = -393.5 + 2(-285.8) - (-890.3) = -393.5 - 571.6 + 890.3 = -74.8\\text{ kJ/mol}$.',
            examTag: 'sessional-1',
          },
          {
            id: 8,
            text: 'One mole of a monatomic ideal gas ($C_v = \\frac{3}{2}R$) is heated from $300\\text{ K}$ to $600\\text{ K}$ while its volume doubles from $10\\text{ L}$ to $20\\text{ L}$. Calculate $\\Delta S$.',
            difficulty: 'Medium',
            hint: 'Use $\\Delta S = n C_v \\ln(T_2/T_1) + n R \\ln(V_2/V_1)$.',
            solution: '$\\Delta S = 1 \\cdot \\frac{3}{2}(8.314)\\ln\\left(\\frac{600}{300}\\right) + 1 \\cdot (8.314)\\ln\\left(\\frac{20}{10}\\right) = \\frac{5}{2}(8.314)\\ln 2 = 20.785(0.6931) \\approx 14.41\\text{ J/K}$.',
            examTag: 'sessional-1',
          },
          {
            id: 9,
            text: 'Calculate the temperature at which the reaction $\\text{CaCO}_3(s) \\rightleftharpoons \\text{CaO}(s) + \\text{CO}_2(g)$ becomes spontaneous at $1\\text{ atm}$, given $\\Delta H^\\circ = +178.3\\text{ kJ/mol}$ and $\\Delta S^\\circ = +160.5\\text{ J/(mol}\\cdot\\text{K)}$.',
            difficulty: 'Medium',
            hint: 'Set $\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ = 0$ assuming $\\Delta H^\\circ, \\Delta S^\\circ$ are approximately constant.',
            solution: '$T_{\\text{eq}} = \\frac{\\Delta H^\\circ}{\\Delta S^\\circ} = \\frac{178300\\text{ J/mol}}{160.5\\text{ J/(mol}\\cdot\\text{K)}} \\approx 1111\\text{ K}$ ($838^\\circ\\text{C}$). Above $1111\\text{ K}$, $\\Delta G^\\circ < 0$ and decomposition is spontaneous.',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'A liquid has normal boiling point $350\\text{ K}$ ($P_1 = 1\\text{ atm}$) and vapor pressure $0.40\\text{ atm}$ at $325\\text{ K}$. Estimate its enthalpy of vaporization $\\Delta H_{\\text{vap}}$.',
            difficulty: 'Medium',
            hint: 'Use the Clausius-Clapeyron equation.',
            solution: '$\\ln\\left(\\frac{1.00}{0.40}\\right) = -\\frac{\\Delta H_{\\text{vap}}}{8.314}\\left(\\frac{1}{350} - \\frac{1}{325}\\right) = \\frac{\\Delta H_{\\text{vap}}}{8.314}(2.198 \\times 10^{-4})$. Since $\\ln(2.5) = 0.9163$, $\\Delta H_{\\text{vap}} = \\frac{0.9163 \\times 8.314}{2.198 \\times 10^{-4}} \\approx 34.66\\text{ kJ/mol}$.',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'For an adiabatic reversible expansion of an ideal gas ($\gamma = 1.4$) from $10\\text{ L}, 300\\text{ K}$ to $20\\text{ L}$, find the final temperature $T_2$ and work done per mole.',
            difficulty: 'Medium',
            hint: 'Use $T_1 V_1^{\\gamma - 1} = T_2 V_2^{\\gamma - 1}$ and $w = \\Delta U = n C_v (T_2 - T_1)$.',
            solution: '$T_2 = 300\\left(\\frac{10}{20}\\right)^{0.4} = 300(0.5)^{0.4} \\approx 300(0.7579) = 227.4\\text{ K}$. With $C_v = \\frac{R}{\\gamma - 1} = \\frac{8.314}{0.4} = 20.785\\text{ J/mol}\\cdot\\text{K}$, $w = 1(20.785)(227.4 - 300) \\approx -1509\\text{ J/mol}$.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'At $298\\text{ K}$, $K_p = 1.5 \\times 10^4$ for a reaction with $\\Delta H^\\circ = -45.0\\text{ kJ/mol}$. Calculate $K_p$ at $400\\text{ K}$ using the van \'t Hoff equation.',
            difficulty: 'Exam-Level',
            hint: 'Apply $\\ln(K_2/K_1) = -\\frac{\\Delta H^\\circ}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)$.',
            solution: '$\\ln\\left(\\frac{K_2}{1.5 \\times 10^4}\\right) = -\\frac{-45000}{8.314}\\left(\\frac{1}{400} - \\frac{1}{298}\\right) = 5412.6(-8.557 \\times 10^{-4}) = -4.632$. Thus $K_2 = 1.5 \\times 10^4 e^{-4.632} \\approx 146$. As expected by Le Chatelier\'s principle, heating an exothermic reaction decreases $K_p$.',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'For an electrochemical cell at $298\\text{ K}$ with $n = 2$, $E^\\circ_{\\text{cell}} = 1.10\\text{ V}$ and $\\left(\\frac{\\partial E^\\circ}{\\partial T}\\right)_P = -4.0 \\times 10^{-4}\\text{ V/K}$. Calculate $\\Delta G^\\circ$, $\\Delta S^\\circ$, and $\\Delta H^\\circ$. ($F = 96485\\text{ C/mol}$).',
            difficulty: 'Exam-Level',
            hint: 'Use $\\Delta G^\\circ = -nFE^\\circ$, $\\Delta S^\\circ = nF(\\partial E^\\circ/\\partial T)_P$, and $\\Delta H^\\circ = \\Delta G^\\circ + T\\Delta S^\\circ$.',
            solution: '$\\Delta G^\\circ = -2(96485)(1.10) = -212.27\\text{ kJ/mol}$. Next, $\\Delta S^\\circ = 2(96485)(-4.0 \\times 10^{-4}) = -77.19\\text{ J/(mol}\\cdot\\text{K)}$. Finally, $\\Delta H^\\circ = -212.27 + 298(-0.07719) = -212.27 - 23.00 = -235.27\\text{ kJ/mol}$.',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'Starting from $dG = V\\,dP - S\\,dT$, derive the Gibbs-Helmholtz equation $\\left(\\frac{\\partial(G/T)}{\\partial T}\\right)_P = -\\frac{H}{T^2}$.',
            difficulty: 'Exam-Level',
            hint: 'Apply the quotient rule to differentiate $G/T$ with respect to $T$ at constant $P$, and substitute $(\\partial G/\\partial T)_P = -S$.',
            solution: 'From $dG = V\\,dP - S\\,dT$, at constant pressure $\\left(\\frac{\\partial G}{\\partial T}\\right)_P = -S$. Differentiating $G/T$: $\\left(\\frac{\\partial (G/T)}{\\partial T}\\right)_P = \\frac{1}{T}\\left(\\frac{\\partial G}{\\partial T}\\right)_P - \\frac{G}{T^2} = -\\frac{S}{T} - \\frac{G}{T^2} = -\\frac{G + TS}{T^2}$. Since $H = G + TS$, this simplifies directly to $-\\frac{H}{T^2}$.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'Two blocks of copper ($m = 500\\text{ g}$ each, $c_p = 0.385\\text{ J/g}\\cdot\\text{K}$) initially at $300\\text{ K}$ and $500\\text{ K}$ are placed in thermal contact inside an insulated container. Calculate the final temperature and total entropy change $\\Delta S_{\\text{total}}$.',
            difficulty: 'Exam-Level',
            hint: 'Find $T_f$ by energy conservation, then integrate $mc_p dT/T$ for each block.',
            solution: 'Since both blocks have identical mass and $c_p$, $T_f = \\frac{300 + 500}{2} = 400\\text{ K}$. Heat capacity $C = mc_p = 500(0.385) = 192.5\\text{ J/K}$. Then $\\Delta S_{\\text{total}} = C\\ln\\left(\\frac{400}{300}\\right) + C\\ln\\left(\\frac{400}{500}\\right) = 192.5\\ln\\left(\\frac{16}{15}\\right) = 192.5(0.06454) \\approx +12.42\\text{ J/K} > 0$, confirming irreversibility.',
            examTag: 'end-sem',
          },
        ],
      },
      {
        id: 'chl101-polymers-and-materials',
        title: 'Polymers and Materials',
        order: 3,
        estimatedTime: 60,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Polymers: Crash Course Chemistry #45',
            embedUrl: 'https://www.youtube-nocookie.com/embed/rHxxLYzJ8Sw',
            fallbackUrl: 'https://www.youtube.com/watch?v=rHxxLYzJ8Sw',
            duration: '10:15',
            instructor: 'CrashCourse (Hank Green)',
          },
          {
            platform: 'YouTube',
            title: 'Mod-01 Lec-01 Introduction to Polymers | NPTEL IIT Kharagpur',
            embedUrl: 'https://www.youtube-nocookie.com/embed/jSNlmOwpxYg',
            fallbackUrl: 'https://www.youtube.com/watch?v=jSNlmOwpxYg',
            duration: '57:50',
            instructor: 'Prof. Basudam Adhikari (NPTEL)',
          },
        ],
        lectureNotes: `## Classification and Polymerization Mechanisms

A **polymer** is a macromolecule built from repeating structural units (**monomers**) linked by covalent bonds. The **degree of polymerization ($DP$)** is the number of repeat units per chain.

### Polymerization Mechanisms
1. **Addition (Chain-Growth) Polymerization:** Unsaturated monomers ($\\text{CH}_2=\\text{CHX}$) open double bonds without eliminating small molecules via *initiation, propagation, and termination* (free-radical, cationic, anionic, or Ziegler-Natta coordination). Examples: Polyethylene (PE), Polypropylene (PP), PVC, Polystyrene (PS), PTFE (Teflon).
2. **Condensation (Step-Growth) Polymerization:** Bifunctional or polyfunctional monomers react with elimination of small molecules ($\\text{H}_2\\text{O}, \\text{HCl}, \\text{CH}_3\\text{OH}$). Examples: Nylon-6,6 (hexamethylene diamine + adipic acid), PET/Terylene (ethylene glycol + terephthalic acid), Bakelite (phenol + formaldehyde).

### Molecular Weight Averages and Polydispersity

Synthetic polymers contain a distribution of chain lengths, characterized by:
- **Number-average molecular weight:**

$$\\bar{M}_n = \\frac{\\sum N_i M_i}{\\sum N_i}$$

- **Weight-average molecular weight:**

$$\\bar{M}_w = \\frac{\\sum N_i M_i^2}{\\sum N_i M_i}$$

- **Polydispersity Index (PDI):** $\\text{PDI} = \\frac{\\bar{M}_w}{\\bar{M}_n} \\ge 1$ ($\\text{PDI} = 1$ for strictly monodisperse biopolymers).

### Thermal Transitions, Tactics, and Engineering Materials

- **Glass Transition Temperature ($T_g$):** Temperature where an amorphous polymer transitions from hard/brittle glassy state to soft rubbery state ($T_g < T_m$).
- **Thermoplastics** (linear/branched chains, soften reversibly on heating: PE, PVC, Nylon) vs. **Thermosets** (3D cross-linked networks, char irreversibly on heating: Bakelite, Epoxy, Vulcanized rubber).
- **Tacticity** (isotactic, syndiotactic, atactic) strongly affects crystallinity: isotactic PP is crystalline and strong, whereas atactic PP is amorphous and waxy.
- **Biodegradable & Conducting Polymers:** Polylactic acid (PLA) and PHBV degrade hydrolytically; conjugated polymers like **polyacetylene** and **polyaniline** conduct electricity when doped (oxidized/reduced) by creating polarons/bipolarons.

#### Worked Example

A polymer sample consists of $20\\%$ molecules with $M = 10{,}000\\text{ g/mol}$, $50\\%$ with $M = 30{,}000\\text{ g/mol}$, and $30\\%$ with $M = 60{,}000\\text{ g/mol}$ (by number fraction). Calculate $\\bar{M}_n$, $\\bar{M}_w$, and PDI.

*Solution:*
$$\\bar{M}_n = 0.2(10000) + 0.5(30000) + 0.3(60000) = 2000 + 15000 + 18000 = 35{,}000\\text{ g/mol}$$
$$\\sum x_i M_i^2 = 0.2(10^8) + 0.5(9 \\times 10^8) + 0.3(36 \\times 10^8) = 0.2 \\times 10^8 + 4.5 \\times 10^8 + 10.8 \\times 10^8 = 15.5 \\times 10^8$$
$$\\bar{M}_w = \\frac{15.5 \\times 10^8}{35{,}000} \\approx 44{,}286\\text{ g/mol}, \\qquad \\text{PDI} = \\frac{44{,}286}{35{,}000} \\approx 1.265$$`,
        quickFormulas: `- **Number-Average MW:** $\\bar{M}_n = \\frac{\\sum N_i M_i}{\\sum N_i}$
- **Weight-Average MW:** $\\bar{M}_w = \\frac{\\sum N_i M_i^2}{\\sum N_i M_i}$
- **Polydispersity Index:** $\\text{PDI} = \\frac{\\bar{M}_w}{\\bar{M}_n} \\ge 1$
- **Degree of Polymerization:** $DP = \\frac{\\bar{M}_n}{M_0}$ ($M_0 =$ repeat unit molar mass)
- **Carothers Equation (Step-Growth):** $\\bar{X}_n = \\frac{1}{1 - p}$ ($p =$ extent of reaction)`,
        questions: [
          {
            id: 1,
            text: 'Distinguish between addition (chain-growth) and condensation (step-growth) polymerization with one example each.',
            difficulty: 'Easy',
            hint: 'Compare monomer functional groups, byproduct elimination, and chain growth rate.',
            solution: 'Addition polymerization links unsaturated monomers (like $\\text{CH}_2=\\text{CH}_2 \\to$ Polyethylene) via double-bond opening with no byproduct; high-MW chains form rapidly early on. Condensation polymerization reacts bifunctional monomers (like adipic acid + hexamethylene diamine $\\to$ Nylon-6,6) eliminating small molecules ($\\text{H}_2\\text{O}$); MW builds gradually with conversion.',
            examTag: 'sessional-2',
          },
          {
            id: 2,
            text: 'Calculate the degree of polymerization ($DP$) of polyvinyl chloride (PVC, repeat unit $-\\text{CH}_2-\\text{CHCl}-$) having $\\bar{M}_n = 1.25 \\times 10^5\\text{ g/mol}$. ($C=12, H=1, Cl=35.5$).',
            difficulty: 'Easy',
            hint: 'Compute the repeat unit mass $M_0$ first.',
            solution: 'For $-\\text{CH}_2-\\text{CHCl}-$, $M_0 = 2(12) + 3(1) + 35.5 = 62.5\\text{ g/mol}$. Thus $DP = \\frac{125000}{62.5} = 2000$.',
            examTag: 'sessional-2',
          },
          {
            id: 3,
            text: 'Explain why Bakelite is a thermosetting polymer while PVC is a thermoplastic.',
            difficulty: 'Easy',
            hint: 'Compare linear polymer chains vs. 3D covalent cross-linked networks.',
            solution: 'PVC consists of linear chains held together by weak secondary (dipole/van der Waals) forces, so heating lets chains slide past one another (softens and remolds). Bakelite (phenol-formaldehyde resin) forms an extensive 3D covalent cross-linked network; heating cannot melt it without breaking covalent bonds (chars/decomposes).',
            examTag: 'sessional-2',
          },
          {
            id: 4,
            text: 'What is vulcanization of natural rubber, and how does it improve mechanical properties?',
            difficulty: 'Easy',
            hint: 'Natural rubber is cis-1,4-polyisoprene; sulfur forms bridges between chains.',
            solution: 'Vulcanization heats natural rubber with $3\\%\\text{–}5\\%$ sulfur, forming $-\\text{S}_x-$ disulfide cross-links between adjacent polyisoprene chains at double-bond sites. This eliminates tackiness, prevents permanent plastic flow under stress, increases tensile strength, and retains elasticity over a wider temperature range.',
            examTag: 'sessional-2',
          },
          {
            id: 5,
            text: 'Name the monomers used to synthesize (a) Nylon-6, (b) Nylon-6,6, and (c) Kevlar.',
            difficulty: 'Easy',
            hint: 'Recall caprolactam for Nylon-6 and aromatic diamine/diacid for Kevlar.',
            solution: '(a) Nylon-6: caprolactam (ring-opening polymerization). (b) Nylon-6,6: hexamethylene diamine ($\\text{H}_2\\text{N}-(CH_2)_6-\\text{NH}_2$) and adipic acid ($\\text{HOOC}-(CH_2)_4-\\text{COOH}$). (c) Kevlar: *p*-phenylene diamine and terephthaloyl chloride (or terephthalic acid).',
            examTag: 'sessional-2',
          },
          {
            id: 6,
            text: 'A polymer sample contains equal masses ($100\\text{ g}$ each) of chains with molar masses $20{,}000\\text{ g/mol}$ and $60{,}000\\text{ g/mol}$. Find $\\bar{M}_n$, $\\bar{M}_w$, and PDI.',
            difficulty: 'Medium',
            hint: 'Convert equal weights $W_i$ into mole counts $N_i = W_i / M_i$ first.',
            solution: 'Moles: $N_1 = \\frac{100}{20000} = 0.005\\text{ mol}$, $N_2 = \\frac{100}{60000} = 0.001667\\text{ mol}$. Total moles $= 0.006667$, total mass $= 200\\text{ g}$. Thus $\\bar{M}_n = \\frac{200}{0.006667} = 30{,}000\\text{ g/mol}$. Using weight fractions $w_1 = w_2 = 0.5$: $\\bar{M}_w = \\sum w_i M_i = 0.5(20000) + 0.5(60000) = 40{,}000\\text{ g/mol}$. Hence $\\text{PDI} = \\frac{40000}{30000} \\approx 1.33$.',
            examTag: 'sessional-2',
          },
          {
            id: 7,
            text: 'Define Glass Transition Temperature ($T_g$) and explain three structural factors that increase $T_g$.',
            difficulty: 'Medium',
            hint: 'Think about chain flexibility, bulky side groups, intermolecular forces, and cross-linking.',
            solution: '$T_g$ is the temperature below which amorphous segments freeze into a rigid glassy state and above which segmental chain rotation becomes possible (rubbery state). $T_g$ increases with: (1) bulky/rigid side groups or aromatic rings in the backbone (polystyrene $T_g \\approx 100^\\circ\\text{C}$ vs polyethylene $T_g \\approx -120^\\circ\\text{C}$), (2) strong intermolecular forces like H-bonding (Nylon-6,6) or dipole interactions (PVC), and (3) increased cross-linking density.',
            examTag: 'sessional-2',
          },
          {
            id: 8,
            text: 'Explain why Teflon (PTFE) has exceptional chemical inertness, thermal stability, and low friction.',
            difficulty: 'Medium',
            hint: 'Consider the $\\text{C-F}$ bond strength and symmetric fluorine sheath around the carbon backbone.',
            solution: 'In PTFE $(-\\text{CF}_2-\\text{CF}_2-)_n$, the $\\text{C-F}$ bond is extremely strong ($\\approx 485\\text{ kJ/mol}$), and the tightly packed fluorine atoms form a protective helical sheath shielding the carbon backbone from chemical attack. Furthermore, high symmetry yields minimal dipole interaction and low surface energy, giving PTFE its non-stick, low-friction behavior up to $\\approx 260^\\circ\\text{C}$.',
            examTag: 'sessional-2',
          },
          {
            id: 9,
            text: 'Describe isotactic, syndiotactic, and atactic polypropylene and relate tacticity to crystallinity.',
            difficulty: 'Medium',
            hint: 'Look at the spatial arrangement of $-\\text{CH}_3$ pendant groups along the zigzag carbon chain.',
            solution: 'In **isotactic** PP, all $-\\text{CH}_3$ groups lie on the same side of the planar backbone; in **syndiotactic** PP, they alternate regularly on opposite sides; in **atactic** PP, their orientation is random. Regularity in isotactic and syndiotactic chains permits tight crystalline packing (high $T_m$, high tensile strength), whereas atactic PP cannot pack regularly and remains soft and amorphous.',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'Using the Carothers equation, calculate the extent of reaction $p$ required to achieve a number-average degree of polymerization $\\bar{X}_n = 200$ in stoichiometric equimolar condensation polymerization.',
            difficulty: 'Medium',
            hint: 'Apply $\\bar{X}_n = \\frac{1}{1 - p}$.',
            solution: '$200 = \\frac{1}{1 - p} \\implies 1 - p = 0.005 \\implies p = 0.995$ ($99.5\\%$ conversion). This illustrates why step-growth polymerization demands extremely pure, equimolar monomers and very high conversion to attain engineering molar masses.',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'How are conducting polymers such as polyacetylene made electrically conductive? Explain the role of doping.',
            difficulty: 'Medium',
            hint: 'Conjugated alternating double bonds allow delocalized $\\pi$-electrons once charge carriers are injected via redox doping.',
            solution: 'Undoped *trans*-polyacetylene has a band gap ($\\approx 1.5\\text{ eV}$) and behaves as a semiconductor/insulator. **Oxidative ($p$-type) doping** with $\\text{I}_2$ removes $\\pi$-electrons (creating positively charged radical cations/**polarons** and **bipolarons**), while **reductive ($n$-type) doping** with $\\text{Na}$ injects electrons into the $\\pi^*$ band. These delocalized charge carriers move freely along conjugated chains, raising conductivity by over $10$ orders of magnitude into the metallic regime.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'Compare HDPE and LDPE in terms of synthesis conditions, chain branching, density, crystallinity, and applications.',
            difficulty: 'Exam-Level',
            hint: 'Contrast high-pressure free-radical polymerization with low-pressure Ziegler-Natta catalysis.',
            solution: '**LDPE** is made via high-pressure ($1000\\text{–}3000\\text{ atm}$), high-temperature free-radical polymerization, causing backbiting and extensive short/long branching; chains pack loosely (crystallinity $\\approx 50\\%$, density $0.91\\text{–}0.93\\text{ g/cm}^3$), yielding flexible films and squeeze bottles. **HDPE** is synthesized at low pressure ($1\\text{–}10\\text{ atm}$, $60\\text{–}80^\\circ\\text{C}$) using **Ziegler-Natta** ($\\text{TiCl}_4 + \\text{Al(C}_2\\text{H}_5)_3$) or Phillips catalysts, producing linear unbranched chains that pack tightly (crystallinity $> 80\\%$, density $0.94\\text{–}0.97\\text{ g/cm}^3$), yielding rigid pipes, crates, and milk jugs.',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'What are Liquid Crystal Polymers (LCPs) and biodegradable polymers? Give an example and engineering application for each.',
            difficulty: 'Exam-Level',
            hint: 'Think of rigid-rod aromatic polyamides (lyotropic/thermotropic) and hydrolysable polyesters like PLA/PHBV.',
            solution: '**LCPs** contain rigid rod-like mesogenic aromatic backbones that maintain long-range orientational order in solution (lyotropic, e.g., **Kevlar** spun from $\\text{H}_2\\text{SO}_4$ for ballistic armor/aerospace cables) or melt (thermotropic, e.g., **Vectra** for precision micro-electronics connectors). **Biodegradable polymers** contain hydrolytically/enzymatically cleavable ester or amide linkages, e.g., **Polylactic acid (PLA)** and **PHBV**, used in resorbable surgical sutures, controlled drug-delivery matrices, and compostable packaging.',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'Explain why Kevlar exhibits extraordinarily high tensile strength ($> 3.5\\text{ GPa}$) compared to aliphatic Nylon-6,6.',
            difficulty: 'Exam-Level',
            hint: 'Examine backbone rigidity, *para*-substitution geometry, and interchain hydrogen-bonding sheets.',
            solution: 'Kevlar is poly(*p*-phenylene terephthalamide). First, its aromatic rings and planar *trans*-amide bonds create stiff rod-like chains with almost no flexible $-\\text{CH}_2-$ hinges. Second, *para* linkages allow fully extended chains to pack parallel into dense sheets linked by a regular lattice of interchain $\\text{N-H}\\cdots\\text{O=C}$ hydrogen bonds and $\\pi$-$\text{stacking}$. Consequently, tensile loads directly stretch strong covalent backbones rather than uncoiling chains.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'What are polymer matrix composites (PMCs)? Explain the synergistic roles of the matrix and reinforcement using CFRP or GFRP.',
            difficulty: 'Exam-Level',
            hint: 'Contrast high-modulus brittle fibers with tough ductile polymer resins (epoxy/polyester).',
            solution: 'A **PMC** combines high-strength, high-stiffness fibers (reinforcement: glass fibers in **GFRP**, carbon fibers in **CFRP**) embedded in a continuous polymer matrix (usually thermoset epoxy or polyester). The **fibers** carry the primary tensile/flexural load, while the **matrix** binds fibers into shape, distributes stresses uniformly across fibers via interfacial shear, protects fibers from abrasion/moisture, and arrests crack propagation. This yields specific strength and stiffness far exceeding aluminum or steel for aerospace fuselages, wind turbine blades, and automotive components.',
            examTag: 'end-sem',
          },
        ],
      },
    ],
  },
  {
    id: 'csl101',
    code: 'CSL101',
    name: 'Computer Programming',
    type: 'ES',
    ltp: [3, 0, 2],
    credits: 4,
    departmentId: 'common',
    semesterNumber: 2,
    topics: [
      {
        id: 'csl101-introduction-to-c',
        title: 'Introduction to C: Variables, Operators, Control Flow',
        order: 1,
        estimatedTime: 75,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'C - CS50 Lecture 1 (Variables, Types, Conditionals, Loops)',
            embedUrl: 'https://www.youtube-nocookie.com/embed/3QL5buS0hs0',
            fallbackUrl: 'https://www.youtube.com/watch?v=3QL5buS0hs0',
            duration: '02:02:14',
            instructor: 'David J. Malan (Harvard CS50)',
          },
          {
            platform: 'YouTube',
            title: 'C Programming Tutorial for Beginners',
            embedUrl: 'https://www.youtube-nocookie.com/embed/KJgsSFOSQv0',
            fallbackUrl: 'https://www.youtube.com/watch?v=KJgsSFOSQv0',
            duration: '03:46:13',
            instructor: 'Mike Dane (freeCodeCamp)',
          },
        ],
        lectureNotes: `## Structure of a C Program, Data Types, and Variables

C is a statically typed, compiled procedural programming language designed by Dennis Ritchie. Every C program begins execution at \`main()\`, and uses preprocessor directives (such as \`#include <stdio.h>\`) to declare standard I/O functions like \`printf\` and \`scanf\`.

### Fundamental Data Types
- \`int\` (typically 4 bytes, range $-2^{31}$ to $2^{31}-1$), \`short\`, \`long\`, \`unsigned int\`
- \`char\` (1 byte, stores ASCII integer codes $-128$ to $127$ or $0$ to $255$)
- \`float\` (4 bytes, IEEE 754 single precision, $\\approx 6\\text{–}7$ decimal digits)
- \`double\` (8 bytes, IEEE 754 double precision, $\\approx 15$ decimal digits)

Integer division truncates toward zero: \`7 / 2\` evaluates to \`3\`, whereas \`7.0 / 2\` promotes \`2\` to \`double\` and evaluates to \`3.5\`. Explicit type casting \`(double)a / b\` prevents unintended truncation.

### Operators, Precedence, and Short-Circuit Evaluation

- **Arithmetic:** \`+\`, \`-\`, \`*\`, \`/\`, \`%\` (modulo requires integer operands).
- **Increment/Decrement:** Prefix \`++x\` increments *before* yielding the value; postfix \`x++\` yields the old value and *then* increments.
- **Bitwise Operators:** \`&\` (AND), \`|\` (OR), \`^\` (XOR), \`~\` (NOT), \`<<\` (left shift by $k$ multiplies by $2^k$), \`>>\` (right shift divides by $2^k$ for non-negative integers).
- **Logical Operators:** \`&&\`, \`||\`, \`!\`. Both \`&&\` and \`||\` perform **short-circuit evaluation**: in \`A && B\`, if \`A\` is \`0\` (false), \`B\` is never evaluated.
- **Ternary Operator:** \`cond ? expr1 : expr2\`.

### Control Flow: Conditionals and Loops

\`\`\`c
#include <stdio.h>

int main(void) {
    int n, rev = 0, orig;
    printf("Enter an integer: ");
    scanf("%d", &n);
    orig = n;

    while (n > 0) {
        rev = rev * 10 + (n % 10);
        n /= 10;
    }

    if (orig == rev) {
        printf("%d is a palindrome\\n", orig);
    } else {
        printf("%d is not a palindrome\\n", orig);
    }
    return 0;
}
\`\`\`

- **\`switch\` statement:** Branches on an integral expression (\`int\`, \`char\`). Missing \`break;\` causes **fall-through** into subsequent cases.
- **Loops:** \`for\` (best when iteration count is known), \`while\` (entry-controlled), and \`do-while\` (exit-controlled, executes body at least once). \`break\` exits the innermost enclosing loop/\`switch\`; \`continue\` skips to the next iteration.

#### Worked Example: Prime Check with Optimization

Testing divisors up to $\\lfloor \\sqrt{n} \\rfloor$ reduces time complexity from $O(n)$ to $O(\\sqrt{n})$:

\`\`\`c
int isPrime = (n > 1);
for (int i = 2; i * i <= n; i++) {
    if (n % i == 0) {
        isPrime = 0;
        break;
    }
}
\`\`\``,
        quickFormulas: `- **Format Specifiers:** \`%d\` (\`int\`), \`%u\` (\`unsigned\`), \`%ld\` (\`long\`), \`%f\` (\`float\`), \`%lf\` (\`double\` in \`scanf\`), \`%c\` (\`char\`)
- **Precedence (high $\\to$ low):** \`()\` > unary \`++ -- ! ~\` > \`* / %\` > \`+ -\` > \`<< >>\` > \`< <= > >=\` > \`== !=\` > \`&\` > \`^\` > \`|\` > \`&&\` > \`||\` > \`?:\` > \`=\`
- **Bitwise Parity Check:** \`(n & 1)\` is \`1\` if odd, \`0\` if even
- **Power of 2 Check ($n > 0$):** \`(n & (n - 1)) == 0\`
- **Loop Bounds:** \`for (init; cond; update)\` tests \`cond\` before each iteration; \`do { ... } while (cond);\` tests after`,
        questions: [
          {
            id: 1,
            text: 'What is the output of `printf("%d %d\\n", 7 / 2, 7 % -2);` in C99/C11?',
            difficulty: 'Easy',
            hint: 'In C99+, integer division truncates toward zero and `(a/b)*b + a%b == a`.',
            solution: '`7 / 2` truncates toward zero to `3`. Since `(7 / -2) * (-2) + (7 % -2) == 7` and `7 / -2 == -3`, `7 % -2` evaluates to `1` (the sign of `%` matches the dividend `7`). Output: `3 1`.',
            examTag: 'sessional-1',
          },
          {
            id: 2,
            text: 'Trace the values of `a`, `b`, and `c` after executing: `int a = 5, b = 3; int c = (++a) + (b++);`.',
            difficulty: 'Easy',
            hint: 'Prefix `++a` increments before reading; postfix `b++` reads before incrementing.',
            solution: '`++a` makes `a = 6` and yields `6`. `b++` yields `3` and then increments `b` to `4`. Thus `c = 6 + 3 = 9`, `a = 6`, `b = 4`.',
            examTag: 'sessional-1',
          },
          {
            id: 3,
            text: 'What does the expression `x = 0 && (y = 5);` leave in `x` and `y` if `y` was initially `10`?',
            difficulty: 'Easy',
            hint: 'Apply short-circuit evaluation for `&&`.',
            solution: 'Because the left operand of `&&` is `0` (false), C guarantees the right operand `(y = 5)` is NOT evaluated. Therefore `x` becomes `0` and `y` remains `10`.',
            examTag: 'sessional-1',
          },
          {
            id: 4,
            text: 'What is the key behavioral difference between a `while` loop and a `do-while` loop?',
            difficulty: 'Easy',
            hint: 'Consider when the loop condition is false initially.',
            solution: 'A `while` loop is entry-controlled: it checks the condition *before* running the body, so if the condition is initially false, the body executes $0$ times. A `do-while` loop is exit-controlled: it executes the body *once* before evaluating the condition.',
            examTag: 'sessional-1',
          },
          {
            id: 5,
            text: 'Convert the conditional expression `if (a > b) max = a; else max = b;` into a single statement using the ternary operator.',
            difficulty: 'Easy',
            hint: 'Use `condition ? expr1 : expr2`.',
            solution: '`max = (a > b) ? a : b;`',
            examTag: 'sessional-1',
          },
          {
            id: 6,
            text: 'Trace the output of the following switch snippet when `ch = \'B\'`:\n```c\nswitch (ch) {\n    case \'A\': printf("1");\n    case \'B\': printf("2");\n    case \'C\': printf("3"); break;\n    default: printf("4");\n}\n```',
            difficulty: 'Medium',
            hint: 'Notice there is no `break` after `case \'B\'`.',
            solution: 'Execution jumps to `case \'B\'` and prints `2`. Because there is no `break;`, control falls through into `case \'C\'`, printing `3`, and then exits at `break;`. Output: `23`.',
            examTag: 'sessional-1',
          },
          {
            id: 7,
            text: 'What is the output of `int x = 12, y = 10; printf("%d %d %d", x & y, x | y, x ^ y);`?',
            difficulty: 'Medium',
            hint: 'Write `12` ($1100_2$) and `10` ($1010_2$) in 4-bit binary.',
            solution: '$12 = 1100_2$ and $10 = 1010_2$. Bitwise AND: $1000_2 = 8$. Bitwise OR: $1110_2 = 14$. Bitwise XOR: $0110_2 = 6$. Output: `8 14 6`.',
            examTag: 'sessional-1',
          },
          {
            id: 8,
            text: 'Write a C code fragment to swap two integers `a` and `b` without using a temporary variable (using XOR).',
            difficulty: 'Medium',
            hint: 'Remember $x \\oplus x = 0$ and $x \\oplus 0 = x$.',
            solution: '```c\nif (&a != &b) { // guard against aliasing the same variable\n    a = a ^ b;\n    b = a ^ b; // (a^b)^b = a\n    a = a ^ b; // (a^b)^a = b\n}\n```',
            examTag: 'sessional-1',
          },
          {
            id: 9,
            text: 'Write a C program to check whether a positive 3-digit integer is an Armstrong number (sum of cubes of digits equals the number, e.g., $153 = 1^3 + 5^3 + 3^3$).',
            difficulty: 'Medium',
            hint: 'Extract digits with `n % 10` and `n /= 10` inside a `while` loop.',
            solution: '```c\n#include <stdio.h>\nint main(void) {\n    int n, temp, sum = 0;\n    scanf("%d", &n);\n    temp = n;\n    while (temp > 0) {\n        int d = temp % 10;\n        sum += d * d * d;\n        temp /= 10;\n    }\n    printf("%s\\n", (sum == n) ? "Armstrong" : "Not Armstrong");\n    return 0;\n}\n```',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'Predict the output:\n```c\nint i;\nfor (i = 0; i < 5; i++) {\n    if (i == 2) continue;\n    if (i == 4) break;\n    printf("%d ", i);\n}\n```',
            difficulty: 'Medium',
            hint: '`continue` jumps to `i++`; `break` terminates the loop.',
            solution: 'For `i=0`: prints `0 `. For `i=1`: prints `1 `. For `i=2`: `continue` skips `printf`. For `i=3`: prints `3 `. For `i=4`: `break` exits loop. Output: `0 1 3 `.',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'Why does `if (0.1 + 0.2 == 0.3)` often evaluate to false (`0`) in C, and how should floating-point equality be tested safely?',
            difficulty: 'Medium',
            hint: 'Consider binary representation of $0.1$ and $0.2$ in IEEE 754 floating point.',
            solution: 'Decimal fractions like `0.1` and `0.2` are non-terminating repeating fractions in binary, causing tiny IEEE 754 rounding errors (`0.1 + 0.2` $\\approx 0.30000000000000004$). Safe comparison checks `fabs(a - b) < 1e-9` using `<math.h>`.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'Write a C program to compute the GCD and LCM of two positive integers using Euclid\'s algorithm.',
            difficulty: 'Exam-Level',
            hint: 'Repeatedly replace `(a, b)` with `(b, a % b)` until `b == 0`.',
            solution: '```c\n#include <stdio.h>\nint main(void) {\n    int a, b, x, y;\n    scanf("%d %d", &a, &b);\n    x = a; y = b;\n    while (y != 0) {\n        int r = x % y;\n        x = y;\n        y = r;\n    }\n    int gcd = x;\n    long lcm = ((long)a / gcd) * b;\n    printf("GCD = %d, LCM = %ld\\n", gcd, lcm);\n    return 0;\n}\n```',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'Write a C program to print Pascal\'s triangle up to $N$ rows using nested `for` loops without calling factorials directly (use the recurrence $C(n, k) = C(n, k-1) \\cdot (n - k + 1) / k$).',
            difficulty: 'Exam-Level',
            hint: 'Start each row with `val = 1` and update `val = val * (i - j) / (j + 1)`.',
            solution: '```c\n#include <stdio.h>\nint main(void) {\n    int n;\n    scanf("%d", &n);\n    for (int i = 0; i < n; i++) {\n        for (int s = 0; s < n - i - 1; s++) printf(" ");\n        long val = 1;\n        for (int j = 0; j <= i; j++) {\n            printf("%ld ", val);\n            val = val * (i - j) / (j + 1);\n        }\n        printf("\\n");\n    }\n    return 0;\n}\n```',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'What is the subtle bug in `int x = 10; if (x = 0) printf("Zero"); else printf("Non-zero");` and what does it print?',
            difficulty: 'Exam-Level',
            hint: 'Distinguish assignment `=` from equality comparison `==`.',
            solution: '`x = 0` is an assignment, not comparison `x == 0`. It assigns `0` to `x` and evaluates to `0` (false). Therefore control enters the `else` branch and prints `Non-zero`, while `x` has silently been overwritten with `0`!',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'Count the number of set bits (1s) in an unsigned integer `n` using Brian Kernighan\'s bit-clearing trick and explain its time complexity.',
            difficulty: 'Exam-Level',
            hint: '`n & (n - 1)` clears the lowest set bit of `n`.',
            solution: '```c\nint countSetBits(unsigned int n) {\n    int count = 0;\n    while (n > 0) {\n        n &= (n - 1); // clears rightmost 1-bit\n        count++;\n    }\n    return count;\n}\n```\nBecause each iteration eliminates exactly one `1`-bit, the loop runs $k$ times where $k$ is the number of set bits ($O(k) \\le O(\\log n)$), faster than scanning all $32$ bits.',
            examTag: 'end-sem',
          },
        ],
      },
      {
        id: 'csl101-functions-and-recursion',
        title: 'Functions and Recursion',
        order: 2,
        estimatedTime: 75,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Recursion - CS50 Short',
            embedUrl: 'https://www.youtube-nocookie.com/embed/jUyQqLvg8Qw',
            fallbackUrl: 'https://www.youtube.com/watch?v=jUyQqLvg8Qw',
            duration: '15:10',
            instructor: 'Doug Lloyd (Harvard CS50)',
          },
          {
            platform: 'YouTube',
            title: 'What on Earth is Recursion? - Computerphile',
            embedUrl: 'https://www.youtube-nocookie.com/embed/Mv9NEXX1VHc',
            fallbackUrl: 'https://www.youtube.com/watch?v=Mv9NEXX1VHc',
            duration: '09:44',
            instructor: 'Prof. Thorsten Altenkirch (Computerphile)',
          },
        ],
        lectureNotes: `## Modular Programming with Functions

Functions decompose large problems into reusable, testable units. A function has a **prototype** (declaration telling the compiler its name, return type, and parameter types), a **definition** (body), and **call sites**:

\`\`\`c
int power(int base, int exp); // prototype

int main(void) {
    printf("%d\\n", power(2, 10)); // function call
    return 0;
}

int power(int base, int exp) { // definition
    int res = 1;
    while (exp-- > 0) res *= base;
    return res;
}
\`\`\`

### Call by Value vs. Call by Reference (Simulated via Pointers)

In C, all arguments are strictly passed **by value**: the function receives copies of argument values on its **call stack frame**, so modifying a parameter inside the function does NOT alter the caller's variable. To mutate a caller's variable, pass its memory address (\`&x\`) and receive it via a pointer (\`int *p\`).

### Storage Classes and Scope

- **\`auto\`** (default for local variables): allocated on the stack upon block entry, destroyed on exit, uninitialized (garbage) by default.
- **\`static\`** (local): retains its value across function calls; initialized once to \`0\`. (Global \`static\` restricts linkage to the current source file.)
- **\`extern\`**: declares a global variable defined in another translation unit.
- **\`register\`**: hints to the compiler to keep a heavily used variable in a CPU register (cannot take its address with \`&\`).

### Recursion and the Call Stack

A **recursive function** solves a problem by reducing it to smaller instances of itself until reaching a **base case** that terminates recursion. Every recursive call pushes a new **stack frame** (parameters, local variables, return address) onto the call stack; missing or unreachable base cases cause a **stack overflow**.

\`\`\`c
// Fast exponentiation in O(log n)
long fastPow(long a, int n) {
    if (n == 0) return 1;            // base case
    long half = fastPow(a, n / 2);
    if (n % 2 == 0) return half * half;
    return a * half * half;
}
\`\`\`

#### Recursion vs. Iteration
- Naive recursion (e.g., \`fib(n) = fib(n-1) + fib(n-2)\`) repeats subproblems exponentially ($O(2^n)$ calls), whereas iteration or memoization runs in $O(n)$ time and $O(1)$ stack space.
- Divide-and-conquer algorithms (Merge Sort, Binary Search, Tower of Hanoi) naturally express clean recursive structures.

#### Worked Example: Tower of Hanoi

Moving $n$ disks from \`src\` to \`dst\` using \`aux\` requires moving $n-1$ disks to \`aux\`, moving the largest disk to \`dst\`, then moving $n-1$ disks from \`aux\` to \`dst\`, taking $2^n - 1$ moves:

\`\`\`c
void hanoi(int n, char src, char aux, char dst) {
    if (n == 0) return;
    hanoi(n - 1, src, dst, aux);
    printf("Move disk %d: %c -> %c\\n", n, src, dst);
    hanoi(n - 1, aux, src, dst);
}
\`\`\``,
        quickFormulas: `- **Call by Value:** Caller variables remain unchanged; pass \`&var\` to mutate via pointers
- **Static Local Variable:** Initialized once to \`0\`, persists across function calls for program lifetime
- **Tower of Hanoi Moves:** $T(n) = 2T(n-1) + 1 = 2^n - 1$
- **Recursive Depth Limit:** Each call consumes stack space $O(\\text{depth})$; tail-recursive or iterative loops save stack frames
- **Ackermann / Fibonacci:** Naive \`fib(n)\` takes $\\Theta(\\phi^n)$ time; iterative takes $O(n)$`,
        questions: [
          {
            id: 1,
            text: 'What is the output of the following C program?\n```c\nvoid swap(int x, int y) { int t = x; x = y; y = t; }\nint main(void) {\n    int a = 3, b = 7;\n    swap(a, b);\n    printf("%d %d", a, b);\n    return 0;\n}\n```',
            difficulty: 'Easy',
            hint: 'C passes arguments by value.',
            solution: 'Because C uses call-by-value, `swap` only swaps local copies `x` and `y` on its stack frame. `a` and `b` in `main` remain untouched. Output: `3 7`.',
            examTag: 'sessional-1',
          },
          {
            id: 2,
            text: 'What does `counter()` print when called three times in a row?\n```c\nvoid counter(void) {\n    static int c = 1;\n    printf("%d ", c++);\n}\n```',
            difficulty: 'Easy',
            hint: 'A `static` local variable is initialized only once and preserves its value across calls.',
            solution: 'First call prints `1` (then `c` becomes `2`). Second call prints `2` (`c` becomes `3`). Third call prints `3`. Output: `1 2 3 `.',
            examTag: 'sessional-1',
          },
          {
            id: 3,
            text: 'Why is a function prototype needed if a function is defined *after* `main()`?',
            difficulty: 'Easy',
            hint: 'The compiler reads source files top-to-bottom.',
            solution: 'A prototype declares the function\'s return type and parameter types before its first call in `main()`, enabling the compiler to verify argument counts/types and generate correct call instructions.',
            examTag: 'sessional-1',
          },
          {
            id: 4,
            text: 'Write a recursive C function `int sumDigits(int n)` that returns the sum of digits of a non-negative integer `n`.',
            difficulty: 'Easy',
            hint: 'Base case: `n == 0` returns `0`; recursive step: `(n % 10) + sumDigits(n / 10)`.',
            solution: '```c\nint sumDigits(int n) {\n    if (n == 0) return 0;\n    return (n % 10) + sumDigits(n / 10);\n}\n```',
            examTag: 'sessional-1',
          },
          {
            id: 5,
            text: 'What happens if a recursive function omits its base case or never reaches it?',
            difficulty: 'Easy',
            hint: 'Think about memory allocated on every function call.',
            solution: 'Infinite recursion occurs: every call allocates a new frame on the call stack until the stack memory limit is exhausted, causing a **stack overflow** (segmentation fault / crash).',
            examTag: 'sessional-1',
          },
          {
            id: 6,
            text: 'Trace the output of `fun(3)`:\n```c\nvoid fun(int n) {\n    if (n == 0) return;\n    fun(n - 1);\n    printf("%d ", n);\n}\n```',
            difficulty: 'Medium',
            hint: 'Notice `printf` comes *after* the recursive call (post-order unwinding).',
            solution: '`fun(3)` calls `fun(2)` $\\to$ `fun(1)` $\\to$ `fun(0)` (returns). As the stack unwinds: `fun(1)` prints `1`, `fun(2)` prints `2`, `fun(3)` prints `3`. Output: `1 2 3 `.',
            examTag: 'sessional-1',
          },
          {
            id: 7,
            text: 'What does `mystery(4)` print?\n```c\nvoid mystery(int n) {\n    if (n <= 0) return;\n    printf("%d ", n);\n    mystery(n - 2);\n    printf("%d ", n);\n}\n```',
            difficulty: 'Medium',
            hint: 'Trace both before and after the recursive call.',
            solution: '`mystery(4)` prints `4`, calls `mystery(2)` which prints `2`, calls `mystery(0)` (returns), then `mystery(2)` resumes and prints `2`, then `mystery(4)` resumes and prints `4`. Output: `4 2 2 4 `.',
            examTag: 'sessional-1',
          },
          {
            id: 8,
            text: 'Write a recursive C function `int gcd(int a, int b)` implementing Euclid\'s algorithm.',
            difficulty: 'Medium',
            hint: 'When `b == 0`, return `a`; otherwise recurse on `(b, a % b)`.',
            solution: '```c\nint gcd(int a, int b) {\n    if (b == 0) return a;\n    return gcd(b, a % b);\n}\n```',
            examTag: 'sessional-1',
          },
          {
            id: 9,
            text: 'How many total function calls (including the initial call) does naive recursive `fib(5)` make, where `fib(0)=0, fib(1)=1` and `fib(n)=fib(n-1)+fib(n-2)`?',
            difficulty: 'Medium',
            hint: 'Build the recursion tree or use $C(n) = 1 + C(n-1) + C(n-2)$ with $C(0)=C(1)=1$.',
            solution: '$C(0)=1, C(1)=1$. Then $C(2)=1+1+1=3$, $C(3)=1+3+1=5$, $C(4)=1+5+3=9$, $C(5)=1+9+5=15$ calls.',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'Predict the output of the following scope-shadowing program:\n```c\nint x = 100;\nint main(void) {\n    int x = 20;\n    {\n        int x = 5;\n        printf("%d ", x);\n    }\n    printf("%d", x);\n    return 0;\n}\n```',
            difficulty: 'Medium',
            hint: 'Inner block declarations shadow outer variables of the same name.',
            solution: 'Inside the inner braces, `x` refers to `5`. After exiting the inner block, `x` refers to `main`\'s local `20`. Global `100` is shadowed throughout `main`. Output: `5 20`.',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'Write a recursive function `void printBinary(unsigned int n)` that prints the binary representation of a positive integer `n`.',
            difficulty: 'Medium',
            hint: 'Recurse on `n / 2` *before* printing `n % 2` so bits appear MSB-first.',
            solution: '```c\nvoid printBinary(unsigned int n) {\n    if (n > 1) printBinary(n / 2);\n    printf("%u", n % 2);\n}\n```',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'Trace the exact return value of `f(3, 4)`:\n```c\nint f(int a, int b) {\n    if (b == 0) return 0;\n    if (b % 2 == 0) return f(a + a, b / 2);\n    return f(a + a, b / 2) + a;\n}\n```',
            difficulty: 'Exam-Level',
            hint: 'Notice this implements Russian peasant multiplication $a \\times b$.',
            solution: '`f(3, 4)` ($b=4$ even) $\\to$ `f(6, 2)` ($b=2$ even) $\\to$ `f(12, 1)` ($b=1$ odd) $\\to$ `f(24, 0) + 12 = 0 + 12 = 12`. Return value is `12` ($3 \\times 4$).',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'Write a recursive binary search function `int binSearch(int arr[], int low, int high, int key)` returning the index of `key` or `-1` if absent.',
            difficulty: 'Exam-Level',
            hint: 'Compute `mid = low + (high - low) / 2` to avoid overflow.',
            solution: '```c\nint binSearch(int arr[], int low, int high, int key) {\n    if (low > high) return -1;\n    int mid = low + (high - low) / 2;\n    if (arr[mid] == key) return mid;\n    if (key < arr[mid]) return binSearch(arr, low, mid - 1, key);\n    return binSearch(arr, mid + 1, high, key);\n}\n```',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'Distinguish between **tail recursion** and **non-tail recursion**, and rewrite factorial using an accumulator in tail-recursive form.',
            difficulty: 'Exam-Level',
            hint: 'A function is tail-recursive when the recursive call is the very last operation performed before returning.',
            solution: 'In non-tail recursion (`return n * fact(n - 1);`), multiplication waits for the recursive return, requiring $O(n)$ stack frames. In **tail recursion**, no pending operation remains after the recursive call, allowing optimizing compilers (`gcc -O2`) to reuse the same stack frame ($O(1)$ space):\n```c\nlong factTail(int n, long acc) {\n    if (n <= 1) return acc;\n    return factTail(n - 1, n * acc);\n}\n```',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'What is the output of:\n```c\nint f(int n) {\n    static int d = 1;\n    printf("%d ", n);\n    if (n > 1) f(n - 1);\n    printf("%d ", d++);\n}\nint main(void) { f(3); return 0; }\n```',
            difficulty: 'Exam-Level',
            hint: 'Trace all pre-call prints first, then watch `static int d` increment during unwinding.',
            solution: 'Going down: `f(3)` prints `3`, `f(2)` prints `2`, `f(1)` prints `1`. Now `n > 1` is false in `f(1)`, so unwinding begins: `f(1)` prints `d++` (`1`, `d` becomes `2`); `f(2)` prints `d++` (`2`, `d` becomes `3`); `f(3)` prints `d++` (`3`, `d` becomes `4`). Output: `3 2 1 1 2 3 `.',
            examTag: 'end-sem',
          },
        ],
      },
      {
        id: 'csl101-arrays-and-strings',
        title: 'Arrays and Strings',
        order: 3,
        estimatedTime: 70,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Arrays - CS50 Short',
            embedUrl: 'https://www.youtube-nocookie.com/embed/K1yC1xshF40',
            fallbackUrl: 'https://www.youtube.com/watch?v=K1yC1xshF40',
            duration: '14:15',
            instructor: 'Doug Lloyd (Harvard CS50)',
          },
          {
            platform: 'YouTube',
            title: 'Definition of Array | C Programming',
            embedUrl: 'https://www.youtube-nocookie.com/embed/55l-aZ7_F24',
            fallbackUrl: 'https://www.youtube.com/watch?v=55l-aZ7_F24',
            duration: '08:06',
            instructor: 'Neso Academy',
          },
        ],
        lectureNotes: `## 1D and 2D Arrays in Contiguous Memory

An **array** stores a fixed-size sequence of homogeneous elements in **contiguous memory locations**. Indexing is $0$-based: an array \`int a[5];\` has valid indices \`0, 1, 2, 3, 4\`. Accessing \`a[5]\` causes **undefined behavior** (out-of-bounds memory access) because C performs no automatic bounds checking.

In **row-major order**, a 2D array \`int M[R][C];\` lays out row $0$, followed by row $1$, etc. The address of element \`M[i][j]\` is:

$$\\text{addr}(M[i][j]) = \\text{base} + (i \\cdot C + j) \\cdot \\text{sizeof}(\\text{type})$$

When passing a 1D array to a function, it **decays** to a pointer to its first element (\`int *\` or \`int arr[]\`), so you must pass its size separately. When passing a 2D array, all dimensions except the first must be specified (e.g., \`void printMat(int m[][10], int rows)\`) so the compiler knows the row stride \`C\`.

### Searching and Sorting Algorithms on Arrays
- **Linear Search:** $O(n)$ worst-case, works on unsorted arrays.
- **Binary Search:** $O(\\log n)$ worst-case, requires a sorted array.
- **Bubble / Insertion / Selection Sort:** $O(n^2)$ average/worst-case in-place sorting.

\`\`\`c
// Insertion Sort: O(n^2) worst-case, O(n) best-case on nearly sorted arrays
void insertionSort(int a[], int n) {
    for (int i = 1; i < n; i++) {
        int key = a[i], j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
    }
}
\`\`\`

### C Strings and \`<string.h>\`

A C **string** is a \`char\` array terminated by the null character \`'\\0'\` (ASCII value \`0\`). For example, \`char s[] = "VNIT";\` occupies **5 bytes**: \`{'V', 'N', 'I', 'T', '\\0'}\`.

- Never use \`gets()\` (deprecated/removed due to buffer overflow risk); prefer \`fgets(buf, sizeof(buf), stdin)\`.
- \`strlen(s)\` returns character count excluding \`'\\0'\`.
- \`strcpy(dst, src)\` copies string including \`'\\0'\` (use \`strncpy\` or bounds check).
- \`strcmp(s1, s2)\` compares lexicographically: returns \`0\` if equal, \`< 0\` if \`s1 < s2\`, \`> 0\` if \`s1 > s2\`. Never compare C strings with \`s1 == s2\` (that compares memory addresses!).
- \`strcat(dst, src)\` appends \`src\` to the end of \`dst\`.

#### Worked Example: Matrix Multiplication

Multiplying $A_{m \\times p}$ and $B_{p \\times n}$ into $C_{m \\times n}$ requires three nested loops ($O(mnp)$):

\`\`\`c
for (int i = 0; i < m; i++) {
    for (int j = 0; j < n; j++) {
        C[i][j] = 0;
        for (int k = 0; k < p; k++) {
            C[i][j] += A[i][k] * B[k][j];
        }
    }
}
\`\`\``,
        quickFormulas: `- **1D Address:** $\\text{addr}(a[i]) = \\text{base} + i \\times \\text{sizeof}(T)$
- **2D Row-Major Address:** $\\text{addr}(M[i][j]) = \\text{base} + (i \\cdot C + j) \\times \\text{sizeof}(T)$
- **String Length vs Array Size:** \`"hello"\` has \`strlen = 5\`, \`sizeof = 6\` (includes \`'\\0'\`)
- **String Comparison:** \`strcmp(a, b) == 0\` (never \`a == b\`)
- **Binary Search Complexity:** $\\le \\lfloor \\log_2 n \\rfloor + 1$ comparisons`,
        questions: [
          {
            id: 1,
            text: 'Given `char str[] = "Nagpur";`, what are the values of `strlen(str)` and `sizeof(str)`?',
            difficulty: 'Easy',
            hint: '`strlen` stops before `\'\\0\'`, whereas `sizeof` counts the entire byte array.',
            solution: '`"Nagpur"` has $6$ characters plus the null terminator `\'\\0\'`. Thus `strlen(str)` is `6` and `sizeof(str)` is `7`.',
            examTag: 'sessional-2',
          },
          {
            id: 2,
            text: 'In `int a[6] = {10, 20};`, what are the values of `a[2]` through `a[5]`?',
            difficulty: 'Easy',
            hint: 'Partial array initialization zero-initializes all remaining elements.',
            solution: 'When an array is partially initialized, unspecified elements are automatically set to `0`. So `a[2] = a[3] = a[4] = a[5] = 0`.',
            examTag: 'sessional-2',
          },
          {
            id: 3,
            text: 'Why is `if (s1 == s2)` incorrect for checking whether two C strings `char s1[20], s2[20];` have equal text?',
            difficulty: 'Easy',
            hint: 'Array names in expressions decay to pointers.',
            solution: '`s1 == s2` compares the starting memory addresses of the two distinct arrays, which is always false even if their contents are identical. Use `strcmp(s1, s2) == 0` instead.',
            examTag: 'sessional-2',
          },
          {
            id: 4,
            text: 'An array `double M[4][5];` starts at base address `1000`, and `sizeof(double) == 8`. Find the row-major address of `M[2][3]`.',
            difficulty: 'Easy',
            hint: 'Use $\\text{base} + (i \\cdot C + j) \\cdot \\text{sizeof}(\\text{double})$.',
            solution: '$\\text{addr}(M[2][3]) = 1000 + (2 \\times 5 + 3) \\times 8 = 1000 + 13 \\times 8 = 1104$.',
            examTag: 'sessional-2',
          },
          {
            id: 5,
            text: 'How many comparisons does Bubble Sort perform in the first pass over an array of $n$ elements?',
            difficulty: 'Easy',
            hint: 'Adjacent pairs `(0,1), (1,2), ..., (n-2, n-1)` are compared.',
            solution: 'In the first pass, adjacent pairs from index `0` to `n - 2` are compared, giving exactly $n - 1$ comparisons (placing the largest element at index `n - 1`).',
            examTag: 'sessional-2',
          },
          {
            id: 6,
            text: 'Write a C function `void reverseArray(int a[], int n)` that reverses an array in-place using $O(1)$ extra space.',
            difficulty: 'Medium',
            hint: 'Use two indices `i = 0` and `j = n - 1` moving inward while swapping.',
            solution: '```c\nvoid reverseArray(int a[], int n) {\n    for (int i = 0, j = n - 1; i < j; i++, j--) {\n        int tmp = a[i];\n        a[i] = a[j];\n        a[j] = tmp;\n    }\n}\n```',
            examTag: 'sessional-2',
          },
          {
            id: 7,
            text: 'Write your own implementation of `int myStrlen(const char s[])` and `void myStrcpy(char dst[], const char src[])` without `<string.h>`.',
            difficulty: 'Medium',
            hint: 'Loop until encountering `\'\\0\'`, and make sure `myStrcpy` copies the terminating `\'\\0\'`.',
            solution: '```c\nint myStrlen(const char s[]) {\n    int len = 0;\n    while (s[len] != \'\\0\') len++;\n    return len;\n}\n\nvoid myStrcpy(char dst[], const char src[]) {\n    int i = 0;\n    while ((dst[i] = src[i]) != \'\\0\') i++;\n}\n```',
            examTag: 'sessional-2',
          },
          {
            id: 8,
            text: 'Write a C function to check if a given string `s` is a palindrome (case-sensitive) without creating a copy.',
            difficulty: 'Medium',
            hint: 'Compare characters from both ends inward up to `strlen(s) / 2`.',
            solution: '```c\n#include <string.h>\nint isPalin(const char s[]) {\n    int l = 0, r = (int)strlen(s) - 1;\n    while (l < r) {\n        if (s[l] != s[r]) return 0;\n        l++; r--;\n    }\n    return 1;\n}\n```',
            examTag: 'sessional-2',
          },
          {
            id: 9,
            text: 'Predict the output of:\n```c\nvoid f(int a[]) {\n    printf("%zu ", sizeof(a));\n}\nint main(void) {\n    int arr[10];\n    printf("%zu ", sizeof(arr));\n    f(arr);\n    return 0;\n}\n```\nAssume `sizeof(int) = 4` and 64-bit pointers (`8` bytes).',
            difficulty: 'Medium',
            hint: 'Inside `main`, `arr` is an array; inside `f`, the parameter `a` has decayed to an `int *`.',
            solution: 'In `main`, `sizeof(arr)` is `10 * 4 = 40`. Inside `f`, `int a[]` is treated as `int *a`, so `sizeof(a)` is the size of a pointer, `8`. Output: `40 8 `.',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'Write a C code segment to transpose an $n \\times n$ square matrix in-place.',
            difficulty: 'Medium',
            hint: 'Swap `A[i][j]` and `A[j][i]` only for upper-triangle elements (`j > i`) to avoid swapping back.',
            solution: '```c\nfor (int i = 0; i < n; i++) {\n    for (int j = i + 1; j < n; j++) {\n        int tmp = A[i][j];\n        A[i][j] = A[j][i];\n        A[j][i] = tmp;\n    }\n}\n```',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'What is the output of:\n```c\nchar s[] = "hello\\0world";\nprintf("%s %zu %zu", s, strlen(s), sizeof(s));\n```',
            difficulty: 'Medium',
            hint: '`printf("%s")` and `strlen` stop at the first `\'\\0\'`, while `sizeof` counts all characters in the literal.',
            solution: '`%s` and `strlen` stop at the embedded `\'\\0\'`, printing `hello` and `5`. However, `"hello\\0world"` contains $5 + 1 + 5 + 1 = 12$ bytes in memory. Output: `hello 5 12`.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'Write a C function `void rotateLeft(int a[], int n, int k)` that cyclically rotates an array left by `k` positions in $O(n)$ time and $O(1)$ space.',
            difficulty: 'Exam-Level',
            hint: 'Use the three-reversal algorithm: reverse `[0..k-1]`, reverse `[k..n-1]`, reverse `[0..n-1]`.',
            solution: '```c\nvoid rev(int a[], int l, int r) {\n    while (l < r) { int t = a[l]; a[l++] = a[r]; a[r--] = t; }\n}\nvoid rotateLeft(int a[], int n, int k) {\n    if (n <= 0) return;\n    k %= n;\n    rev(a, 0, k - 1);\n    rev(a, k, n - 1);\n    rev(a, 0, n - 1);\n}\n```',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'Write a C program to remove all duplicate elements from a *sorted* integer array in-place and print the unique count and array.',
            difficulty: 'Exam-Level',
            hint: 'Maintain a slow write-index `w` that advances only when `a[i] != a[w]`.',
            solution: '```c\nint removeDups(int a[], int n) {\n    if (n == 0) return 0;\n    int w = 0;\n    for (int i = 1; i < n; i++) {\n        if (a[i] != a[w]) {\n            a[++w] = a[i];\n        }\n    }\n    return w + 1;\n}\n```',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'Write a C function to find the second largest distinct element in an unsorted integer array of size $n$ in a single pass ($O(n)$).',
            difficulty: 'Exam-Level',
            hint: 'Track `first` and `second` initialized to `INT_MIN` (`<limits.h>`), updating carefully when `a[i] > first` vs `a[i] > second && a[i] != first`.',
            solution: '```c\n#include <limits.h>\nint secondLargest(int a[], int n) {\n    int first = INT_MIN, second = INT_MIN;\n    for (int i = 0; i < n; i++) {\n        if (a[i] > first) {\n            second = first;\n            first = a[i];\n        } else if (a[i] > second && a[i] != first) {\n            second = a[i];\n        }\n    }\n    return second;\n}\n```',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'Explain why `char *s = "hello"; s[0] = \'H\';` causes a segmentation fault, whereas `char s[] = "hello"; s[0] = \'H\';` works cleanly.',
            difficulty: 'Exam-Level',
            hint: 'Compare read-only data segment (`.rodata`) vs. writable stack array initialization.',
            solution: '`char *s = "hello";` points `s` directly to a string literal stored in **read-only memory** (`.rodata`); attempting to modify `s[0]` triggers a memory protection fault (SIGSEGV). Conversely, `char s[] = "hello";` allocates a writable `char[6]` array on the stack and *copies* `"hello\\0"` into it, so mutating `s[0]` is completely valid.',
            examTag: 'end-sem',
          },
        ],
      },
      {
        id: 'csl101-pointers-and-memory-management',
        title: 'Pointers and Memory Management',
        order: 4,
        estimatedTime: 80,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'You Will Never Ask About Pointers Again After Watching This Video',
            embedUrl: 'https://www.youtube-nocookie.com/embed/2ybLD6_2gKM',
            fallbackUrl: 'https://www.youtube.com/watch?v=2ybLD6_2gKM',
            duration: '08:21',
            instructor: 'Low Level Learning',
          },
          {
            platform: 'YouTube',
            title: 'Declaring & Initializing Pointers in C',
            embedUrl: 'https://www.youtube-nocookie.com/embed/b3G9RjG4l2s',
            fallbackUrl: 'https://www.youtube.com/watch?v=b3G9RjG4l2s',
            duration: '06:51',
            instructor: 'Neso Academy',
          },
        ],
        lectureNotes: `## Pointers, Dereferencing, and Pointer Arithmetic

A **pointer** is a variable whose value is a memory address. The address-of operator \`&\` yields the address of an object, while the dereference (indirection) operator \`*\` accesses the value at that address:

\`\`\`c
int x = 42;
int *p = &x;   // p holds address of x
*p = 99;       // modifies x to 99
\`\`\`

### Pointer Arithmetic and Arrays
Adding an integer $k$ to a pointer \`T *p\` advances the address by $k \\times \\text{sizeof}(T)$ bytes—not $k$ bytes! Consequently, for an array \`a\`, \`a[i]\` is strictly defined in C as \`*(a + i)\`. Subtracting two pointers into the same array \`q - p\` returns the number of elements (of type \`ptrdiff_t\`) between them.

### Special Pointer Types
- **\`NULL\` pointer:** Guaranteed to point to nothing; always check for \`NULL\` before dereferencing.
- **\`void *\` (generic pointer):** Can hold the address of any data type, but cannot be dereferenced or used in pointer arithmetic without casting first.
- **Pointer to pointer (\`int **pp\`):** Holds the address of a pointer (used for dynamic 2D matrices or modifying a pointer inside a function).
- **Function pointer:** Stores the entry address of a function, e.g., \`int (*cmp)(int, int)\`, enabling callbacks like \`qsort\`.

### Dynamic Memory Allocation (\`<stdlib.h>\`)

Stack variables have fixed size and expire on function return. **Heap memory** is allocated at runtime and persists until explicitly freed:

- \`void *malloc(size_t bytes)\`: allocates uninitialized memory block (returns \`NULL\` on failure).
- \`void *calloc(size_t count, size_t size)\`: allocates memory for \`count\` elements and **zero-initializes** all bytes.
- \`void *realloc(void *ptr, size_t newBytes)\`: resizes a previously allocated block (always assign to a temporary pointer first to avoid losing \`ptr\` if \`realloc\` returns \`NULL\`).
- \`void free(void *ptr)\`: returns heap memory to the allocator.

### Common Memory Pitfalls
1. **Memory Leak:** Losing all pointers to heap memory without calling \`free()\`.
2. **Dangling Pointer:** A pointer referencing freed or out-of-scope stack memory. Set \`ptr = NULL;\` after \`free(ptr);\`.
3. **Double Free:** Calling \`free(ptr)\` twice on the same non-NULL address causes undefined behavior/heap corruption.

#### Worked Example: Dynamic Array and Safe Cleanup

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 5;
    int *arr = malloc((size_t)n * sizeof *arr);
    if (!arr) return 1;

    for (int i = 0; i < n; i++) arr[i] = (i + 1) * 10;

    int *tmp = realloc(arr, 10 * sizeof *arr);
    if (tmp) arr = tmp;

    free(arr);
    arr = NULL; // prevent dangling pointer
    return 0;
}
\`\`\``,
        quickFormulas: `- **Equivalence:** \`a[i] == *(a + i) == *(i + a) == i[a]\`
- **Pointer Arithmetic:** \`(char *)(p + k) - (char *)p == k * sizeof(*p)\`
- **Allocation Idiom:** \`T *p = malloc(n * sizeof *p);\`
- **Heap Functions:** \`malloc\` (garbage), \`calloc\` (zeroed), \`realloc\` (resize), \`free\` (release)
- **Safety Rule:** Always check \`if (p == NULL)\`, and set \`p = NULL;\` after \`free(p);\``,
        questions: [
          {
            id: 1,
            text: 'What is the output of:\n```c\nint a = 10, *p = &a;\n*p += 5;\nprintf("%d %d", a, *p);\n```',
            difficulty: 'Easy',
            hint: '`*p` is an alias for `a`.',
            solution: '`*p += 5` adds `5` to `a`, changing `a` to `15`. Both `a` and `*p` print `15`. Output: `15 15`.',
            examTag: 'sessional-2',
          },
          {
            id: 2,
            text: 'If `int arr[5] = {10, 20, 30, 40, 50};` starts at address `2000` (`sizeof(int) = 4`), what are the values of `arr + 3` and `*(arr + 3)`?',
            difficulty: 'Easy',
            hint: 'Pointer addition advances by `3 * sizeof(int)` bytes.',
            solution: '`arr + 3` is address `2000 + 3 * 4 = 2012`. Dereferencing it, `*(arr + 3)` equals `arr[3] = 40`.',
            examTag: 'sessional-2',
          },
          {
            id: 3,
            text: 'State two key differences between `malloc()` and `calloc()`.',
            difficulty: 'Easy',
            hint: 'Consider number of arguments and initial memory contents.',
            solution: '1) `malloc(size)` takes 1 argument (total bytes), whereas `calloc(n, elem_size)` takes 2 arguments (count and element size). 2) `malloc` leaves allocated memory uninitialized (garbage), whereas `calloc` zero-initializes every byte.',
            examTag: 'sessional-2',
          },
          {
            id: 4,
            text: 'Write a C function `void swapPtr(int *x, int *y)` to genuinely swap two integers in the caller.',
            difficulty: 'Easy',
            hint: 'Dereference `x` and `y` inside the function.',
            solution: '```c\nvoid swapPtr(int *x, int *y) {\n    int tmp = *x;\n    *x = *y;\n    *y = tmp;\n}\n// Called as: swapPtr(&a, &b);\n```',
            examTag: 'sessional-2',
          },
          {
            id: 5,
            text: 'What is a `void *` pointer, and why can\'t `*ptr` be evaluated directly on a `void *ptr`?',
            difficulty: 'Easy',
            hint: 'Dereferencing requires knowing how many bytes to read and how to interpret them.',
            solution: 'A `void *` is a generic pointer capable of holding the address of any data type. Because `void` has no size or type interpretation, the compiler cannot dereference or perform arithmetic on `void *` until it is cast to a concrete pointer type like `(int *)ptr`.',
            examTag: 'sessional-2',
          },
          {
            id: 6,
            text: 'Trace the output of:\n```c\nint a[] = {5, 10, 15, 20};\nint *p = a;\nprintf("%d ", *p++);\nprintf("%d ", *++p);\nprintf("%d", ++*p);\n```',
            difficulty: 'Medium',
            hint: 'Unary `*` and `++` have equal precedence and associate right-to-left.',
            solution: '1) `*p++`: increments `p` (to `&a[1]`), yields old `p` and dereferences it $\\to$ prints `5`. 2) `*++p`: increments `p` (to `&a[2]`) and dereferences it $\\to$ prints `15`. 3) `++*p`: dereferences `p` (`a[2]`) and increments that value (`15` $\\to$ `16`) $\\to$ prints `16`. Output: `5 15 16`.',
            examTag: 'sessional-2',
          },
          {
            id: 7,
            text: 'What is the bug in the following function?\n```c\nint *makeInt(void) {\n    int x = 42;\n    return &x;\n}\n```',
            difficulty: 'Medium',
            hint: 'Think about the lifetime of automatic local variable `x` after `makeInt` returns.',
            solution: '`x` is a local variable on `makeInt`\'s stack frame, which is reclaimed as soon as `makeInt` returns. Returning `&x` returns a **dangling pointer**; dereferencing it causes undefined behavior. Fix by allocating with `malloc` or declaring `x` `static`.',
            examTag: 'sessional-2',
          },
          {
            id: 8,
            text: 'Distinguish between `const int *p` and `int * const p`.',
            difficulty: 'Medium',
            hint: 'Read declarations right-to-left around the `*`.',
            solution: '`const int *p` is a mutable pointer to a constant `int` (you can reassign `p = &y`, but cannot write `*p = 5`). `int * const p` is a constant pointer to a mutable `int` (you can write `*p = 5`, but cannot reassign `p = &y`).',
            examTag: 'sessional-2',
          },
          {
            id: 9,
            text: 'Predict the output:\n```c\nint a[] = {1, 2, 3, 4, 5};\nint *p = a + 1;\nint *q = a + 4;\nprintf("%td %ld", q - p, (char *)q - (char *)p);\n```\nAssume `sizeof(int) = 4`.',
            difficulty: 'Medium',
            hint: 'Subtracting typed pointers gives element count; subtracting `char *` gives byte distance.',
            solution: '`q - p` counts elements of `int`: `4 - 1 = 3`. Casting to `char *` (size 1 byte) gives byte difference: `3 * 4 = 12`. Output: `3 12`.',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'Write C code to dynamically allocate a 2D `rows x cols` integer matrix using an array of pointers (`int **mat`), and properly free all memory.',
            difficulty: 'Medium',
            hint: 'Allocate `rows` pointers of `int *`, then allocate `cols` ints for each row; free in reverse order.',
            solution: '```c\nint **mat = malloc(rows * sizeof(int *));\nfor (int i = 0; i < rows; i++)\n    mat[i] = malloc(cols * sizeof(int));\n// ... use mat[i][j] ...\nfor (int i = 0; i < rows; i++) free(mat[i]);\nfree(mat);\n```',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'Why is `p = realloc(p, new_size);` dangerous compared to using a temporary pointer?',
            difficulty: 'Medium',
            hint: 'What does `realloc` return if heap allocation fails?',
            solution: 'If `realloc` fails to expand or allocate `new_size` bytes, it returns `NULL` while leaving the original block intact. Overwriting `p` directly with `NULL` loses the only reference to the original block, causing a memory leak.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'Trace the output of this 2D array pointer puzzle:\n```c\nint a[3][3] = {{1,2,3}, {4,5,6}, {7,8,9}};\nprintf("%d %d %d", *(*a + 4), *(*(a + 1) + 2), **(a + 2));\n```',
            difficulty: 'Exam-Level',
            hint: '`a` has type `int (*)[3]`, so `a + 1` skips 1 row of 3 ints; `*a` has type `int *`.',
            solution: '`*a` points to `a[0][0]`, so `*a + 4` points 4 ints ahead to `a[1][1] = 5`. `*(a + 1)` points to row 1 (`&a[1][0]`), so `+ 2` gives `a[1][2] = 6`. `**(a + 2)` is `a[2][0] = 7`. Output: `5 6 7`.',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'Explain the difference between `int (*p)[5]` and `int *p[5]` and state their sizes on a 64-bit system (`sizeof(int) = 4`, `sizeof(ptr) = 8`).',
            difficulty: 'Exam-Level',
            hint: 'Operator `[]` has higher precedence than `*`.',
            solution: '`int (*p)[5]` is a **single pointer** to an array of 5 `int`s (size = `8` bytes; `p + 1` advances by `20` bytes). `int *p[5]` is an **array of 5 `int *` pointers** (size = `5 * 8 = 40` bytes).',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'Write a C function `int apply(int a, int b, int (*op)(int, int))` using a function pointer callback, and demonstrate passing an `add` or `mul` function.',
            difficulty: 'Exam-Level',
            hint: 'Invoke `op(a, b)` inside `apply`.',
            solution: '```c\nint add(int x, int y) { return x + y; }\nint mul(int x, int y) { return x * y; }\nint apply(int a, int b, int (*op)(int, int)) {\n    return op(a, b);\n}\n// Usage: apply(4, 5, add) -> 9; apply(4, 5, mul) -> 20;\n```',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'Explain what happens step-by-step in:\n```c\nvoid allocArr(int **p, int n) {\n    *p = calloc((size_t)n, sizeof(int));\n}\n```\nand why `void allocArr(int *p, int n)` would fail to allocate memory for the caller.',
            difficulty: 'Exam-Level',
            hint: 'Recall pass-by-value applies to pointer parameters too.',
            solution: 'If `allocArr` takes `int *p`, `p` is a local copy of the caller\'s pointer variable; assigning `p = calloc(...)` modifies only the local copy, leaving the caller\'s pointer unchanged (memory leak). Passing `&ptr` into `int **p` allows `*p = calloc(...)` to directly update the caller\'s pointer variable.',
            examTag: 'end-sem',
          },
        ],
      },
      {
        id: 'csl101-structures-and-file-handling',
        title: 'Structures and File Handling',
        order: 5,
        estimatedTime: 70,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Structure Padding in C (Structures and Memory Layout)',
            embedUrl: 'https://www.youtube-nocookie.com/embed/aROgtACPjjg',
            fallbackUrl: 'https://www.youtube.com/watch?v=aROgtACPjjg',
            duration: '12:55',
            instructor: 'Neso Academy',
          },
          {
            platform: 'YouTube',
            title: 'File Handling in C - Part 1',
            embedUrl: 'https://www.youtube-nocookie.com/embed/ZIe_j8xAkU4',
            fallbackUrl: 'https://www.youtube.com/watch?v=ZIe_j8xAkU4',
            duration: '19:08',
            instructor: 'Jenny\'s Lectures CS IT',
          },
        ],
        lectureNotes: `## Structures, Typedef, Unions, and Enums

A **\`struct\`** groups heterogeneous variables under one composite data type. Combined with \`typedef\`, it creates clean custom types:

\`\`\`c
typedef struct {
    int rollNo;
    char name[40];
    float cgpa;
} Student;
\`\`\`

- **Member Access:** Use dot (\`s.cgpa\`) on a struct variable, and arrow (\`ptr->cgpa\`, shorthand for \`(*ptr).cgpa\`) on a struct pointer.
- **Structure Padding & Alignment:** Compilers align members to multiples of their natural alignment (e.g., 4-byte \`int\` on 4-byte boundary) and pad the struct's total size to a multiple of its largest alignment. Ordering members from largest to smallest alignment minimizes wasted padding bytes.
- **\`union\`:** Unlike a \`struct\` (which allocates memory for *every* member), a \`union\` shares the **same memory region** across all members; its size equals its largest member (plus alignment padding), storing one active member at a time.
- **\`enum\`:** Assigns readable integral constants (default \`0, 1, 2, ...\`) to symbolic names.

### Self-Referential Structures (Linked List Node)

A struct can contain a pointer to its own type (never an instance of itself by value, which would be infinite size):

\`\`\`c
typedef struct Node {
    int data;
    struct Node *next;
} Node;
\`\`\`

### File Handling in C (\`<stdio.h>\`)

Files are manipulated via a \`FILE *\` stream pointer opened with \`fopen(filename, mode)\` and closed with \`fclose(fp)\`. Always verify \`if (fp == NULL)\` after opening!

#### Common File Modes
- \`"r"\`: read existing text file (returns \`NULL\` if missing).
- \`"w"\`: write text file (creates if missing, **truncates** if existing).
- \`"a"\`: append to end of text file (creates if missing).
- \`"r+"\` / \`"w+"\` / \`"a+"\`: read + write modes.
- Append \`"b"\` (e.g., \`"rb"\`, \`"wb"\`) for **binary files** using \`fread\` and \`fwrite\`.

#### Text vs. Binary I/O and Random Access
- **Text I/O:** \`fprintf\`, \`fscanf\`, \`fgetc\`, \`fputc\`, \`fgets\`, \`fputs\`. Note: test end-of-file with \`while ((ch = fgetc(fp)) != EOF)\` (storing \`ch\` as \`int\`, NOT \`char\`, because \`EOF\` is \`-1\`) rather than \`while (!feof(fp))\`.
- **Binary I/O:** \`fread(&s, sizeof(Student), 1, fp)\` and \`fwrite(&s, sizeof(Student), 1, fp)\` transfer raw memory blocks directly.
- **Random Access:** \`fseek(fp, offset, origin)\` (where \`origin\` is \`SEEK_SET\`, \`SEEK_CUR\`, or \`SEEK_END\`), \`ftell(fp)\` (returns current byte offset), and \`rewind(fp)\`.

#### Worked Example: Copying a File Safely

\`\`\`c
#include <stdio.h>
int main(void) {
    FILE *src = fopen("in.txt", "r");
    FILE *dst = fopen("out.txt", "w");
    if (!src || !dst) {
        if (src) fclose(src);
        if (dst) fclose(dst);
        return 1;
    }
    int ch;
    while ((ch = fgetc(src)) != EOF) {
        fputc(ch, dst);
    }
    fclose(src);
    fclose(dst);
    return 0;
}
\`\`\``,
        quickFormulas: `- **Member Operators:** \`s.field\` (value) vs \`p->field\` $\\equiv$ \`(*p).field\` (pointer)
- **Struct vs Union Size:** \`sizeof(struct)\` $\\ge \\sum \\text{sizeof}(\\text{members})$ (due to padding); \`sizeof(union)\` $\\ge \\max(\\text{sizeof}(\\text{members}))$
- **File Modes:** \`"r"\` (read), \`"w"\` (truncate/create), \`"a"\` (append), \`"rb"/"wb"\` (binary)
- **EOF Loop:** \`int c; while ((c = fgetc(fp)) != EOF)\` (must use \`int\`, not \`char\`)
- **Random Access:** \`fseek(fp, offset, SEEK_SET | SEEK_CUR | SEEK_END)\`, \`ftell(fp)\``,
        questions: [
          {
            id: 1,
            text: 'How is `ptr->roll` equivalent to using the dereference and dot operators on a struct pointer `Student *ptr`?',
            difficulty: 'Easy',
            hint: 'Remember parentheses are needed because `.` has higher precedence than `*`.',
            solution: '`ptr->roll` is syntactic sugar for `(*ptr).roll`. Writing `*ptr.roll` without parentheses would fail to compile because `.` binds tighter than `*`.',
            examTag: 'sessional-2',
          },
          {
            id: 2,
            text: 'Distinguish between a `struct` and a `union` in terms of memory allocation.',
            difficulty: 'Easy',
            hint: 'Compare separate offsets vs. overlapping memory.',
            solution: 'In a `struct`, every member receives its own non-overlapping memory offset, so total size is at least the sum of member sizes. In a `union`, all members share the exact same starting memory address, so total size equals the largest member (plus alignment padding) and only one member holds a valid value at any instant.',
            examTag: 'sessional-2',
          },
          {
            id: 3,
            text: 'What is the difference between opening a file in `"w"` mode vs. `"a"` mode with `fopen()`?',
            difficulty: 'Easy',
            hint: 'Consider what happens if the file already exists with data.',
            solution: '`"w"` creates the file if absent, or **erases (truncates)** all existing contents to zero length if present. `"a"` also creates the file if absent, but preserves existing data and forces all writes to append at the end of the file.',
            examTag: 'sessional-2',
          },
          {
            id: 4,
            text: 'Why should the return value of `fgetc(fp)` be stored in an `int` variable rather than a `char`?',
            difficulty: 'Easy',
            hint: 'What value is `EOF` and what values can an unsigned `char` hold?',
            solution: '`fgetc` returns `unsigned char` cast to `int` ($0\\dots 255$) or `EOF` (`-1`). If stored in `char`, either `-1` becomes indistinguishable from valid byte `0xFF` ($255$), or on platforms where `char` is unsigned, `ch != EOF` is always true (infinite loop).',
            examTag: 'sessional-2',
          },
          {
            id: 5,
            text: 'What values are assigned to `MON`, `TUE`, `WED`, `THU` in `enum Day { MON = 1, TUE, WED = 5, THU };`?',
            difficulty: 'Easy',
            hint: 'Unspecified enumerators increment by `1` from the previous enumerator.',
            solution: '`MON = 1`, `TUE = 2`, `WED = 5`, `THU = 6`.',
            examTag: 'sessional-2',
          },
          {
            id: 6,
            text: 'Calculate `sizeof(struct S)` on a typical 64-bit machine (`char`: 1B, `int`: 4B, `double`: 8B) for:\n```c\nstruct S {\n    char a;\n    int b;\n    char c;\n};\n```',
            difficulty: 'Medium',
            hint: 'Account for 4-byte alignment of `int b` and trailing padding to a multiple of 4.',
            solution: '`a` at offset 0 (1B), 3 padding bytes (offsets 1–3) so `b` aligns at offset 4 (4B, offsets 4–7), `c` at offset 8 (1B), plus 3 trailing padding bytes (offsets 9–11) so total size is a multiple of largest alignment (4). Total size: `12` bytes. Reordering `int b; char a; char c;` shrinks it to `8` bytes.',
            examTag: 'sessional-2',
          },
          {
            id: 7,
            text: 'Predict the output of:\n```c\nunion U {\n    int i;\n    unsigned char c[4];\n} u;\nu.i = 0x12345678;\nprintf("%x", u.c[0]);\n```\non a little-endian x86 machine.',
            difficulty: 'Medium',
            hint: 'Little-endian stores the least significant byte (`0x78`) at the lowest address (`u.c[0]`).',
            solution: 'Because x86 is little-endian, the least significant byte `0x78` resides at byte offset `0`. Output: `78`.',
            examTag: 'sessional-2',
          },
          {
            id: 8,
            text: 'Write a C snippet to determine the exact size (in bytes) of a binary file `"data.bin"` using `fseek` and `ftell`.',
            difficulty: 'Medium',
            hint: 'Seek to `SEEK_END` and call `ftell`.',
            solution: '```c\nFILE *fp = fopen("data.bin", "rb");\nif (fp) {\n    fseek(fp, 0, SEEK_END);\n    long size = ftell(fp);\n    printf("Size: %ld bytes\\n", size);\n    fclose(fp);\n}\n```',
            examTag: 'sessional-2',
          },
          {
            id: 9,
            text: 'Explain why `while (!feof(fp))` is an anti-pattern when reading text files in C.',
            difficulty: 'Medium',
            hint: 'When does the EOF indicator flag actually get set?',
            solution: '`feof(fp)` only returns non-zero *after* a read attempt hits past the end of the file. Therefore `while (!feof(fp))` runs one extra iteration after the last item, reusing stale variables or printing garbage. Always check the read function\'s return value directly (e.g., `while (fgets(...) != NULL)`).',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'Write a C program to count the number of lines, words, and characters in a text file `"notes.txt"`.',
            difficulty: 'Medium',
            hint: 'Track an `inWord` boolean flag using `isspace(ch)` from `<ctype.h>`.',
            solution: '```c\n#include <stdio.h>\n#include <ctype.h>\nint main(void) {\n    FILE *fp = fopen("notes.txt", "r");\n    if (!fp) return 1;\n    int ch, chars = 0, words = 0, lines = 0, inWord = 0;\n    while ((ch = fgetc(fp)) != EOF) {\n        chars++;\n        if (ch == \'\\n\') lines++;\n        if (isspace(ch)) inWord = 0;\n        else if (!inWord) { inWord = 1; words++; }\n    }\n    fclose(fp);\n    printf("Lines=%d Words=%d Chars=%d\\n", lines, words, chars);\n    return 0;\n}\n```',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'Why can a struct contain `struct Node *next;` (a pointer to itself), but NOT `struct Node next;`?',
            difficulty: 'Medium',
            hint: 'Consider how the compiler computes `sizeof(struct Node)`.',
            solution: 'Containing `struct Node next;` by value makes `sizeof(struct Node)` recursive and infinite, which the compiler rejects as an incomplete type. A pointer `struct Node *next;` always has a fixed, known size (4 or 8 bytes), allowing self-referential linked structures.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'Write a C function that reads an array of $n$ `Student` structs (`rollNo`, `name`, `cgpa`) from a binary file `"students.dat"`, updates the `cgpa` of a given `rollNo` in-place using `fseek`, and writes the updated record back.',
            difficulty: 'Exam-Level',
            hint: 'Open in `"r+b"` mode; when a record matches, seek backward by `-(long)sizeof(Student)` from `SEEK_CUR` before `fwrite`.',
            solution: '```c\nint updateCGPA(int targetRoll, float newCGPA) {\n    FILE *fp = fopen("students.dat", "r+b");\n    if (!fp) return 0;\n    Student s;\n    while (fread(&s, sizeof(Student), 1, fp) == 1) {\n        if (s.rollNo == targetRoll) {\n            s.cgpa = newCGPA;\n            fseek(fp, -(long)sizeof(Student), SEEK_CUR);\n            fwrite(&s, sizeof(Student), 1, fp);\n            fclose(fp);\n            return 1;\n        }\n    }\n    fclose(fp);\n    return 0;\n}\n```',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'Write a C function `int countNodes(const Node *head)` and `Node *insertFront(Node *head, int val)` for a singly linked list using `malloc`.',
            difficulty: 'Exam-Level',
            hint: 'Allocate a new `Node`, set `node->data = val; node->next = head;`, and return the new head.',
            solution: '```c\nNode *insertFront(Node *head, int val) {\n    Node *n = malloc(sizeof *n);\n    if (!n) return head;\n    n->data = val;\n    n->next = head;\n    return n;\n}\nint countNodes(const Node *head) {\n    int c = 0;\n    while (head) { c++; head = head->next; }\n    return c;\n}\n```',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'Suppose `Student s1, s2;` contains a pointer member `char *name;` allocated via `malloc`. Explain why copying `s2 = s1;` causes a **shallow copy** bug and how to fix it.',
            difficulty: 'Exam-Level',
            hint: 'Think about what happens when both `s1.name` and `s2.name` point to the same heap buffer and one is modified or freed.',
            solution: '`s2 = s1;` copies member bytes bitwise, so `s2.name` holds the exact same heap address as `s1.name` (**shallow copy**). Modifying `s2.name` mutates `s1.name`, and freeing both triggers a **double free**. Fix by performing a **deep copy**: allocate `s2.name = malloc(strlen(s1.name) + 1); strcpy(s2.name, s1.name);`.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'Write a C program accepting two command-line filenames (`argc`, `argv`) that appends the contents of `argv[1]` to `argv[2]` and reports an error if `argc != 3`.',
            difficulty: 'Exam-Level',
            hint: 'Check `if (argc != 3)` and open `argv[1]` in `"r"` and `argv[2]` in `"a"`.',
            solution: '```c\n#include <stdio.h>\nint main(int argc, char *argv[]) {\n    if (argc != 3) {\n        fprintf(stderr, "Usage: %s <src> <dst>\\n", argv[0]);\n        return 1;\n    }\n    FILE *in = fopen(argv[1], "r");\n    FILE *out = fopen(argv[2], "a");\n    if (!in || !out) { if (in) fclose(in); if (out) fclose(out); return 1; }\n    int c;\n    while ((c = fgetc(in)) != EOF) fputc(c, out);\n    fclose(in); fclose(out);\n    return 0;\n}\n```',
            examTag: 'end-sem',
          },
        ],
      },
    ],
  },
  {
    id: 'eel101',
    code: 'EEL101',
    name: 'Basic Electrical Engineering',
    type: 'ES',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'common',
    semesterNumber: 2,
    topics: [
      {
        id: 'eel101-dc-circuit-analysis',
        title: 'DC Circuit Analysis',
        order: 1,
        estimatedTime: 70,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: "Ohm's Law Explained - The Basics Circuit Theory",
            embedUrl: 'https://www.youtube-nocookie.com/embed/HsLLq6Rm5tU',
            fallbackUrl: 'https://www.youtube.com/watch?v=HsLLq6Rm5tU',
            duration: '09:49',
            instructor: 'The Engineering Mindset',
          },
          {
            platform: 'YouTube',
            title: 'Series and Parallel Circuits',
            embedUrl: 'https://www.youtube-nocookie.com/embed/x2EuYqj_0Uk',
            fallbackUrl: 'https://www.youtube.com/watch?v=x2EuYqj_0Uk',
            duration: '08:05',
            instructor: 'Bozeman Science',
          },
        ],
        lectureNotes: `## Fundamental Laws and DC Network Analysis

Electrical circuit analysis relies on two conservation laws established by Gustav Kirchhoff, along with Ohm's Law ($V = I R$) and power dissipation ($P = V I = I^2 R = V^2/R$):

- **Kirchhoff's Current Law (KCL):** Conservation of electric charge states that the algebraic sum of currents entering any node is zero:

$$\\sum_{\\text{node}} I_{\\text{in}} = \\sum_{\\text{node}} I_{\\text{out}}$$

- **Kirchhoff's Voltage Law (KVL):** Conservation of energy states that the algebraic sum of voltage drops around any closed loop is zero:

$$\\sum_{\\text{loop}} V_k = 0$$

### Nodal Analysis and Mesh Analysis

1. **Nodal Analysis** (uses KCL): Choose a reference node (ground, $0\\text{ V}$). Express branch currents leaving non-reference nodes $V_1, V_2, \\dots$ via $I = \\frac{V_a - V_b}{R}$, yielding a system of equations in node voltages. If an ideal voltage source connects two non-reference nodes, group them into a **supernode**.
2. **Mesh Analysis** (uses KVL on planar circuits): Assign clockwise mesh currents $I_1, I_2, \\dots$ to independent loops and write KVL around each mesh. Shared resistors carry the difference of adjacent mesh currents. If a current source lies between two meshes, form a **supermesh**.

### Network Theorems

- **Source Transformation:** A real voltage source $V_s$ in series with $R_s$ is equivalent at its terminals to a current source $I_s = V_s / R_s$ in parallel with $R_s$.
- **Superposition Theorem:** In any linear bilateral network with multiple independent sources, the total current or voltage response equals the algebraic sum of responses due to each independent source acting alone (turning off other voltage sources $\\to$ **short circuit**, and current sources $\\to$ **open circuit**). *(Does NOT apply directly to power, since $P \\propto I^2$ is nonlinear!)*
- **Thevenin's & Norton's Theorems:** Any linear two-terminal DC network can be replaced by a single voltage source $V_{\\text{th}} = V_{oc}$ in series with $R_{\\text{th}}$ (Thevenin), or current source $I_N = I_{sc} = V_{\\text{th}}/R_{\\text{th}}$ in parallel with $R_{\\text{th}}$ (Norton). To find $R_{\\text{th}}$, deactivate all independent sources and compute the resistance looking into the open terminals.
- **Maximum Power Transfer Theorem:** A load resistor $R_L$ connected to a Thevenin equivalent $(V_{\\text{th}}, R_{\\text{th}})$ absorbs maximum power when $R_L = R_{\\text{th}}$, yielding

$$P_{\\max} = \\frac{V_{\\text{th}}^2}{4 R_{\\text{th}}} \\qquad (\\eta = 50\\%)$$

- **Star-Delta ($Y$-$\\Delta$) Transformation:** Converts three-terminal $Y$ resistors $(R_1, R_2, R_3)$ to $\\Delta$ resistors $(R_a, R_b, R_c)$ and vice versa:

$$R_1 = \\frac{R_b R_c}{R_a + R_b + R_c}, \\qquad R_a = \\frac{R_1 R_2 + R_2 R_3 + R_3 R_1}{R_1}$$

#### Worked Example

A $12\\text{ V}$ battery is in series with $4\\,\\Omega$ and $8\\,\\Omega$ resistors connected across load terminals $A$-$B$ where the $8\\,\\Omega$ resistor is in parallel with the load $R_L$. Find the Thevenin equivalent seen by $R_L$ and the maximum power deliverable to $R_L$.

*Solution:* Removing $R_L$, the open-circuit voltage across the $8\\,\\Omega$ branch is $V_{\\text{th}} = 12 \\times \\frac{8}{4 + 8} = 8\\text{ V}$. Shorting the $12\\text{ V}$ source places $4\\,\\Omega$ in parallel with $8\\,\\Omega$, so $R_{\\text{th}} = \\frac{4 \\times 8}{4 + 8} = \\frac{8}{3}\\,\\Omega$. Maximum power occurs at $R_L = \\frac{8}{3}\\,\\Omega$: $P_{\\max} = \\frac{8^2}{4(8/3)} = 6\\text{ W}$.`,
        quickFormulas: `- **Voltage & Current Division:** $V_k = V\\frac{R_k}{\\sum R_i}$, $I_1 = I\\frac{R_2}{R_1 + R_2}$
- **Thevenin / Norton:** $V_{\\text{th}} = V_{oc}$, $I_N = I_{sc}$, $R_{\\text{th}} = V_{oc}/I_{sc}$
- **Max Power Transfer:** $R_L = R_{\\text{th}} \\implies P_{\\max} = \\frac{V_{\\text{th}}^2}{4 R_{\\text{th}}}$
- **Balanced $Y$-$\\Delta$:** $R_Y = R_\\Delta / 3$
- **Transient RL/RC:** $v_C(t) = V_f + (V_0 - V_f)e^{-t/RC}$, $i_L(t) = I_f + (I_0 - I_f)e^{-tR/L}$`,
        questions: [
          {
            id: 1,
            text: 'Three resistors $6\\,\\Omega$, $12\\,\\Omega$, and $4\\,\\Omega$ are connected in parallel across a $24\\text{ V}$ DC source. Find the total equivalent resistance and total source current.',
            difficulty: 'Easy',
            hint: 'Compute $\\frac{1}{R_{\\text{eq}}} = \\frac{1}{6} + \\frac{1}{12} + \\frac{1}{4}$.',
            solution: '$\\frac{1}{R_{\\text{eq}}} = \\frac{2 + 1 + 3}{12} = \\frac{6}{12} = \\frac{1}{2} \\implies R_{\\text{eq}} = 2\\,\\Omega$. Total current $I = \\frac{24}{2} = 12\\text{ A}$.',
            examTag: 'sessional-1',
          },
          {
            id: 2,
            text: 'A current of $10\\text{ A}$ splits between two parallel branches of $6\\,\\Omega$ and $4\\,\\Omega$. Find the current in each branch using current division.',
            difficulty: 'Easy',
            hint: '$I_1 = I_{\\text{total}} \\frac{R_2}{R_1 + R_2}$.',
            solution: '$I_{6\\Omega} = 10 \\times \\frac{4}{6 + 4} = 4\\text{ A}$, and $I_{4\\Omega} = 10 \\times \\frac{6}{6 + 4} = 6\\text{ A}$.',
            examTag: 'sessional-1',
          },
          {
            id: 3,
            text: 'Convert a Delta network of three equal $15\\,\\Omega$ resistors into an equivalent Star ($Y$) network.',
            difficulty: 'Easy',
            hint: 'For balanced networks, $R_Y = R_\\Delta / 3$.',
            solution: 'Each star branch resistance is $R_Y = \\frac{15 \\times 15}{15 + 15 + 15} = \\frac{15}{3} = 5\\,\\Omega$.',
            examTag: 'sessional-1',
          },
          {
            id: 4,
            text: 'Why can the Superposition Theorem NOT be applied directly to compute power dissipated in a resistor?',
            difficulty: 'Easy',
            hint: 'Compare linearity of $I$ vs. $P = I^2 R$.',
            solution: 'Superposition holds only for linear functions of the independent sources (voltage and current). Power $P = I^2 R$ is a quadratic (nonlinear) function of current: $(I_1 + I_2)^2 R \\neq I_1^2 R + I_2^2 R$ because of the cross-term $2I_1 I_2 R$. One must superpose currents/voltages first and then compute power.',
            examTag: 'sessional-1',
          },
          {
            id: 5,
            text: 'A Norton equivalent circuit has $I_N = 5\\text{ A}$ and $R_N = 4\\,\\Omega$. Find its Thevenin equivalent.',
            difficulty: 'Easy',
            hint: 'Use source transformation: $V_{\\text{th}} = I_N R_N$ and $R_{\\text{th}} = R_N$.',
            solution: '$V_{\\text{th}} = 5 \\times 4 = 20\\text{ V}$ in series with $R_{\\text{th}} = 4\\,\\Omega$.',
            examTag: 'sessional-1',
          },
          {
            id: 6,
            text: 'Use Nodal Analysis to find node voltage $V_A$ if node $A$ is connected to a $+12\\text{ V}$ source through $3\\,\\Omega$, to ground through $6\\,\\Omega$, and receives $2\\text{ A}$ from an independent current source.',
            difficulty: 'Medium',
            hint: 'Write KCL at node $A$: sum of currents leaving equals zero.',
            solution: 'KCL at node $A$: $\\frac{V_A - 12}{3} + \\frac{V_A}{6} - 2 = 0$. Multiplying by $6$: $2(V_A - 12) + V_A - 12 = 0 \\implies 3V_A = 36 \\implies V_A = 12\\text{ V}$.',
            examTag: 'sessional-1',
          },
          {
            id: 7,
            text: 'In a two-mesh circuit, Mesh 1 has a $20\\text{ V}$ source and $4\\,\\Omega$ resistor; Mesh 2 has a $10\\text{ V}$ opposing source and $6\\,\\Omega$ resistor; and a $2\\,\\Omega$ resistor is shared between them. Find mesh currents $I_1$ and $I_2$.',
            difficulty: 'Medium',
            hint: 'Write KVL for Mesh 1 and Mesh 2 with clockwise currents $I_1, I_2$.',
            solution: 'Mesh 1 KVL: $20 - 4I_1 - 2(I_1 - I_2) = 0 \\implies 6I_1 - 2I_2 = 20$. Mesh 2 KVL: $-2(I_2 - I_1) - 6I_2 - 10 = 0 \\implies -2I_1 + 8I_2 = -10 \\implies I_1 = 4I_2 + 5$. Substituting into Mesh 1: $6(4I_2 + 5) - 2I_2 = 20 \\implies 22I_2 = -10 \\implies I_2 = -5/11\\text{ A} \\approx -0.455\\text{ A}$, and $I_1 = 5 - 20/11 = 35/11\\text{ A} \\approx 3.182\\text{ A}$.',
            examTag: 'sessional-1',
          },
          {
            id: 8,
            text: 'Use Superposition to find current $I$ in a $4\\,\\Omega$ resistor connected to ground from node $A$, where node $A$ connects via $2\\,\\Omega$ to a $12\\text{ V}$ source on the left and via $4\\,\\Omega$ to a $24\\text{ V}$ source on the right.',
            difficulty: 'Medium',
            hint: 'Solve once with the $24\\text{ V}$ source shorted, and once with the $12\\text{ V}$ source shorted, then add.',
            solution: 'With $24\\text{ V}$ shorted: $4\\,\\Omega \\parallel 4\\,\\Omega = 2\\,\\Omega$, so total resistance seen by $12\\text{ V}$ is $2 + 2 = 4\\,\\Omega \\implies I_s = 3\\text{ A}$, splitting equally into $I_1 = 1.5\\text{ A}$ downward. With $12\\text{ V}$ shorted: $2\\,\\Omega \\parallel 4\\,\\Omega = \\frac{4}{3}\\,\\Omega$, total resistance seen by $24\\text{ V}$ is $4 + \\frac{4}{3} = \\frac{16}{3}\\,\\Omega \\implies I_s\' = 4.5\\text{ A}$. By current division, $I_2 = 4.5 \\times \\frac{2}{2 + 4} = 1.5\\text{ A}$ downward. Total current $I = 1.5 + 1.5 = 3.0\\text{ A}$.',
            examTag: 'sessional-1',
          },
          {
            id: 9,
            text: 'Find the Thevenin equivalent across terminals $A$-$B$ of a bridge-free network: a $30\\text{ V}$ source in series with $6\\,\\Omega$, connected to a node feeding $12\\,\\Omega$ to ground and $4\\,\\Omega$ to terminal $A$ (with terminal $B$ at ground).',
            difficulty: 'Medium',
            hint: 'Open-circuit voltage at $A$ equals the voltage across the $12\\,\\Omega$ resistor since no current flows through the $4\\,\\Omega$ output resistor.',
            solution: 'With $A$-$B$ open, $4\\,\\Omega$ carries $0\\text{ A}$, so $V_{\\text{th}} = 30 \\times \\frac{12}{6 + 12} = 20\\text{ V}$. Shorting the $30\\text{ V}$ source: $R_{\\text{th}} = (6\\,\\Omega \\parallel 12\\,\\Omega) + 4\\,\\Omega = 4 + 4 = 8\\,\\Omega$.',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'An $RC$ circuit with $R = 10\\text{ k}\\Omega$ and $C = 50\\,\\mu\\text{F}$ initially uncharged is connected to a $20\\text{ V}$ DC supply at $t = 0$. Find the time constant $\\tau$, capacitor voltage at $t = 0.5\\text{ s}$, and initial charging current.',
            difficulty: 'Medium',
            hint: '$\\tau = RC$ and $v_C(t) = V_s(1 - e^{-t/\\tau})$.',
            solution: '$\\tau = (10 \\times 10^3)(50 \\times 10^{-6}) = 0.5\\text{ s}$. At $t = 0.5\\text{ s} = \\tau$, $v_C(0.5) = 20(1 - e^{-1}) = 20(0.6321) = 12.64\\text{ V}$. Initial current $I(0^+) = V_s / R = 20 / 10^4 = 2\\text{ mA}$.',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'Find the value of load resistance $R_L$ for maximum power transfer and the resulting efficiency if a $50\\text{ V}$ source has internal resistance $10\\,\\Omega$.',
            difficulty: 'Medium',
            hint: 'Efficiency $\\eta = \\frac{P_L}{P_{\\text{total}}} = \\frac{R_L}{R_{\\text{th}} + R_L}$.',
            solution: 'Maximum power transfers when $R_L = R_{\\text{th}} = 10\\,\\Omega$, giving $P_{\\max} = \\frac{50^2}{4(10)} = 62.5\\text{ W}$. At this point, equal power ($62.5\\text{ W}$) is lost in $R_{\\text{th}}$, so efficiency is $\\eta = \\frac{10}{10 + 10} = 50\\%$.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'Find the equivalent resistance between two adjacent corners of a Wheatstone bridge formed by five $10\\,\\Omega$ resistors (four outer sides plus the central diagonal resistor).',
            difficulty: 'Exam-Level',
            hint: 'Label corners $A$-$B$-$C$-$D$ with diagonal $B$-$D$, apply $V_A = 1\\text{ V}, V_B = 0\\text{ V}$, and solve using Nodal Analysis at $C$ and $D$.',
            solution: 'Label the square $A$-$B$-$C$-$D$ in order, with the diagonal resistor between $B$ and $D$, and find $R_{AB}$. Apply $V_A = 1\\text{ V}$ and ground $V_B = 0\\text{ V}$. Corner $C$ connects only to $B$ and $D$ via equal $10\\,\\Omega$ resistors, so by voltage division $V_C = \\frac{V_B + V_D}{2} = \\frac{V_D}{2}$. Writing KCL at node $D$ (connected to $A$, $B$, and $C$): $\\frac{V_D - 1}{10} + \\frac{V_D - 0}{10} + \\frac{V_D - V_D/2}{10} = 0 \\implies 2.5 V_D = 1 \\implies V_D = 0.4\\text{ V}$. Total current leaving $A$ into $B$ and $D$ is $I = \\frac{1 - 0}{10} + \\frac{1 - 0.4}{10} = 0.1 + 0.06 = 0.16\\text{ A}$. Hence $R_{AB} = \\frac{V_A}{I} = \\frac{1}{0.16} = 6.25\\,\\Omega$.',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'Find the Thevenin equivalent across terminals $A$-$B$ for a circuit containing a dependent current-controlled voltage source $2 I_x$, where a $10\\text{ V}$ source feeds a $4\\,\\Omega$ resistor in series with the $2I_x$ source (opposing the $10\\text{ V}$ polarity) and a $6\\,\\Omega$ shunt resistor carrying current $I_x$ downward across $A$-$B$.',
            difficulty: 'Exam-Level',
            hint: 'Solve for open-circuit $V_{\\text{th}}$ using KVL, then apply a $1\\text{ V}$ test source with the $10\\text{ V}$ source shorted to find $R_{\\text{th}}$.',
            solution: 'Open circuit at $A$-$B$: the single loop current is $I_x$. KVL: $10 - 4I_x - 2I_x - 6I_x = 0 \\implies 12I_x = 10 \\implies I_x = 5/6\\text{ A}$. Thus $V_{\\text{th}} = 6I_x = 5\\text{ V}$. To find $R_{\\text{th}}$, short the $10\\text{ V}$ source and apply a test voltage $V_t = 1\\text{ V}$ across $A$-$B$ drawing current $I_t$. Then $I_x = 1/6\\text{ A}$ downward through $6\\,\\Omega$. Current through the left branch toward node $A$ is $I_{\\text{left}} = \\frac{0 - 2I_x - 1}{4} = \\frac{-1/3 - 1}{4} = -1/3\\text{ A}$ (meaning $1/3\\text{ A}$ enters left branch from $A$). By KCL, $I_t = 1/6 + 1/3 = 0.5\\text{ A}$. Hence $R_{\\text{th}} = V_t / I_t = 1 / 0.5 = 2\\,\\Omega$.',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'A coil of $R = 5\\,\\Omega$ and $L = 2\\text{ H}$ is connected to a $20\\text{ V}$ DC source for a long time ($t < 0$). At $t = 0$, the source is disconnected and a $15\\,\\Omega$ resistor is simultaneously switched across the coil terminals. Find the current $i(t)$ for $t \\ge 0$ and the energy dissipated in the $15\\,\\Omega$ resistor.',
            difficulty: 'Exam-Level',
            hint: 'Inductor current cannot change instantaneously: $i(0^+) = i(0^-) = 20/5$.',
            solution: 'Before switching, steady-state $i(0^-) = 20 / 5 = 4\\text{ A}$. For $t \\ge 0$, the loop has total resistance $R_{\\text{tot}} = 5 + 15 = 20\\,\\Omega$, so $\\tau = L / R_{\\text{tot}} = 2 / 20 = 0.1\\text{ s}$, giving $i(t) = 4e^{-10t}\\text{ A}$. Total stored energy in the inductor is $W = \\frac{1}{2}LI_0^2 = \\frac{1}{2}(2)(4^2) = 16\\text{ J}$. By resistance ratio, the $15\\,\\Omega$ resistor absorbs $\\frac{15}{5 + 15}(16) = 12\\text{ J}$.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'Two batteries $E_1 = 12\\text{ V}, r_1 = 0.2\\,\\Omega$ and $E_2 = 10\\text{ V}, r_2 = 0.3\\,\\Omega$ are connected in parallel to supply a $2\\,\\Omega$ load. Using Millman\'s Theorem (or Nodal Analysis), find the load voltage and the current supplied by each battery.',
            difficulty: 'Exam-Level',
            hint: 'Millman\'s theorem gives $V_L = \\frac{E_1/r_1 + E_2/r_2}{1/r_1 + 1/r_2 + 1/R_L}$.',
            solution: 'Compute conductances: $1/r_1 = 5\\text{ S}$, $1/r_2 = 10/3\\text{ S}$, $1/R_L = 0.5\\text{ S}$. Numerator: $12(5) + 10(10/3) = 60 + 33.33 = 93.33\\text{ A}$. Denominator: $5 + 3.333 + 0.5 = 8.833\\text{ S}$. Thus $V_L = \\frac{93.333}{8.833} = \\frac{280/3}{53/6} = \\frac{560}{53} \\approx 10.566\\text{ V}$. Battery currents: $I_1 = \\frac{12 - 10.566}{0.2} = 7.17\\text{ A}$ (discharging), and $I_2 = \\frac{10 - 10.566}{0.3} = -1.89\\text{ A}$ (charging!).',
            examTag: 'end-sem',
          },
        ],
      },
      {
        id: 'eel101-ac-circuit-analysis',
        title: 'AC Circuit Analysis',
        order: 2,
        estimatedTime: 75,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'AC Circuits Basics, Impedance, Resonant Frequency, RL RC RLC',
            embedUrl: 'https://www.youtube-nocookie.com/embed/C8o2UpqzuKI',
            fallbackUrl: 'https://www.youtube.com/watch?v=C8o2UpqzuKI',
            duration: '36:14',
            instructor: 'The Organic Chemistry Tutor',
          },
          {
            platform: 'YouTube',
            title: 'Lecture 37: Single Phase AC Circuits | NPTEL',
            embedUrl: 'https://www.youtube-nocookie.com/embed/2TBz5_UeWTw',
            fallbackUrl: 'https://www.youtube.com/watch?v=2TBz5_UeWTw',
            duration: '53:12',
            instructor: 'Prof. N.K. De (NPTEL IIT Kharagpur)',
          },
        ],
        lectureNotes: `## Sinusoidal Waveforms, RMS Values, and Phasors

An alternating sinusoidal voltage $v(t) = V_m \\sin(\\omega t + \\phi)$ has angular frequency $\\omega = 2\\pi f = 2\\pi / T$. Because the average of a pure sine wave over a full cycle is zero, AC quantities are specified by their **Root-Mean-Square (RMS)** value (the DC equivalent producing identical heating):

$$V_{\\text{rms}} = \\frac{V_m}{\\sqrt{2}} \\approx 0.707\\,V_m, \\qquad V_{\\text{avg (half-cycle)}} = \\frac{2V_m}{\\pi} \\approx 0.637\\,V_m$$

The **form factor** is $K_f = \\frac{V_{\\text{rms}}}{V_{\\text{avg}}} = \\frac{\\pi}{2\\sqrt{2}} \\approx 1.11$, and the **crest (peak) factor** is $K_p = \\frac{V_m}{V_{\\text{rms}}} = \\sqrt{2} \\approx 1.414$.

Using **phasor representation**, $v(t) = V_m\\sin(\\omega t + \\phi)$ maps to the complex phasor $\\mathbf{V} = V_{\\text{rms}} \\angle \\phi$. Under sinusoidal steady state ($d/dt \\leftrightarrow j\\omega$), circuit elements have **complex impedance** $Z = R + jX$:
- **Resistor:** $Z_R = R$ (voltage and current in phase).
- **Inductor:** $Z_L = j\\omega L = j X_L$ ($X_L = 2\\pi f L$; current **lags** voltage by $90^\\circ$).
- **Capacitor:** $Z_C = \\frac{1}{j\\omega C} = -j X_C$ ($X_C = \\frac{1}{2\\pi f C}$; current **leads** voltage by $90^\\circ$).

### AC Power Triangle and Power Factor

For $\\mathbf{V} = V\\angle\\theta_v$ and $\\mathbf{I} = I\\angle\\theta_i$, let phase angle $\\phi = \\theta_v - \\theta_i$ (positive for inductive/lagging loads). Apparent power $\\mathbf{S} = \\mathbf{V}\\mathbf{I}^* = P + jQ$:
- **Active (Real) Power:** $P = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi$ (Watts, $\\text{W}$).
- **Reactive Power:** $Q = V_{\\text{rms}} I_{\\text{rms}} \\sin\\phi$ (Volt-Amperes Reactive, $\\text{VAR}$).
- **Apparent Power:** $S = V_{\\text{rms}} I_{\\text{rms}} = \\sqrt{P^2 + Q^2}$ ($\\text{VA}$).
- **Power Factor:** $\\text{PF} = \\cos\\phi = P / S$ (lagging for inductive loads, leading for capacitive loads).

### Series & Parallel Resonance and Three-Phase AC

In a **series $RLC$ circuit**, $Z = R + j(X_L - X_C)$. **Resonance** occurs when $X_L = X_C$, i.e.,

$$f_0 = \\frac{1}{2\\pi\\sqrt{LC}}, \\qquad Z_0 = R \\text{ (minimum)}, \\qquad Q\\text{-factor} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}, \\qquad BW = \\frac{f_0}{Q} = \\frac{R}{2\\pi L}$$

In **balanced three-phase systems** (line voltage $V_L$, phase voltage $V_{ph}$, line current $I_L$, phase current $I_{ph}$):
- **Star ($Y$):** $V_L = \\sqrt{3}\\,V_{ph}$ ($V_L$ leads $V_{ph}$ by $30^\\circ$), $I_L = I_{ph}$.
- **Delta ($\\Delta$):** $V_L = V_{ph}$, $I_L = \\sqrt{3}\\,I_{ph}$.
- **Total 3-phase power** (both $Y$ and $\\Delta$): $P = \\sqrt{3}\\,V_L I_L \\cos\\phi$.

#### Worked Example

A series $RLC$ circuit with $R = 10\\,\\Omega$, $L = 0.1\\text{ H}$, and $C = 100\\,\\mu\\text{F}$ is connected to $230\\text{ V}, 50\\text{ Hz}$. Find impedance, current, power factor, and active power.

*Solution:* $X_L = 2\\pi(50)(0.1) = 31.42\\,\\Omega$, $X_C = \\frac{1}{2\\pi(50)(10^{-4})} = 31.83\\,\\Omega$. Net reactance $X = X_L - X_C = -0.41\\,\\Omega$ (slightly capacitive). $Z = \\sqrt{10^2 + (-0.41)^2} \\approx 10.01\\,\\Omega$. Current $I = 230 / 10.01 \\approx 22.98\\text{ A}$. Power factor $\\cos\\phi = R / Z = 10 / 10.01 \\approx 0.999\\text{ leading}$, and $P = I^2 R = (22.98)^2(10) \\approx 5281\\text{ W}$.`,
        quickFormulas: `- **Sinusoid RMS:** $V_{\\text{rms}} = V_m / \\sqrt{2}$
- **Impedances:** $Z_R = R$, $Z_L = j\\omega L$, $Z_C = -j/(\\omega C)$
- **Power:** $P = VI\\cos\\phi$ (W), $Q = VI\\sin\\phi$ (VAR), $S = VI$ (VA)
- **Resonance:** $\\omega_0 = 1/\\sqrt{LC}$, $Q = \\omega_0 L / R$, $BW = f_0 / Q$
- **3-Phase Power:** $P = \\sqrt{3}\\,V_L I_L \\cos\\phi$ ($Y$: $V_L = \\sqrt{3}V_{ph}$; $\\Delta$: $I_L = \\sqrt{3}I_{ph}$)`,
        questions: [
          {
            id: 1,
            text: 'An AC voltage is $v(t) = 325\\sin(314t - \\pi/6)\\text{ V}$. Find its RMS voltage, frequency in Hz, and phase angle.',
            difficulty: 'Easy',
            hint: 'Compare with $V_m\\sin(2\\pi f t + \\phi)$.',
            solution: '$V_{\\text{rms}} = \\frac{325}{\\sqrt{2}} \\approx 230\\text{ V}$. Since $\\omega = 2\\pi f = 314$, $f = \\frac{314}{2\\pi} \\approx 50\\text{ Hz}$. The phase angle is $-\\pi/6 = -30^\\circ$.',
            examTag: 'sessional-1',
          },
          {
            id: 2,
            text: 'Find the inductive reactance of a $50\\text{ mH}$ coil and capacitive reactance of a $20\\,\\mu\\text{F}$ capacitor at $50\\text{ Hz}$.',
            difficulty: 'Easy',
            hint: '$X_L = 2\\pi f L$ and $X_C = \\frac{1}{2\\pi f C}$.',
            solution: '$X_L = 2\\pi(50)(0.05) = 5\\pi \\approx 15.71\\,\\Omega$. $X_C = \\frac{1}{2\\pi(50)(20 \\times 10^{-6})} = \\frac{10^3}{2\\pi} \\approx 159.15\\,\\Omega$.',
            examTag: 'sessional-1',
          },
          {
            id: 3,
            text: 'An impedance $Z = (6 + j8)\\,\\Omega$ is connected across a $200\\text{ V}$ AC supply. Find the current magnitude and power factor.',
            difficulty: 'Easy',
            hint: '$|Z| = \\sqrt{R^2 + X^2}$ and $\\text{PF} = R / |Z|$.',
            solution: '$|Z| = \\sqrt{6^2 + 8^2} = 10\\,\\Omega$. Current $I = \\frac{200}{10} = 20\\text{ A}$. Power factor $\\cos\\phi = \\frac{6}{10} = 0.6\\text{ lagging}$ (since $+j8$ is inductive).',
            examTag: 'sessional-1',
          },
          {
            id: 4,
            text: 'A single-phase motor draws $10\\text{ A}$ at $230\\text{ V}$ with a power factor of $0.8$ lagging. Calculate active power $P$, reactive power $Q$, and apparent power $S$.',
            difficulty: 'Easy',
            hint: 'If $\\cos\\phi = 0.8$, then $\\sin\\phi = 0.6$.',
            solution: '$S = VI = 230 \\times 10 = 2300\\text{ VA} = 2.3\\text{ kVA}$. $P = S\\cos\\phi = 2300(0.8) = 1840\\text{ W}$. $Q = S\\sin\\phi = 2300(0.6) = 1380\\text{ VAR}$.',
            examTag: 'sessional-1',
          },
          {
            id: 5,
            text: 'Calculate the resonant frequency $f_0$ of a series $RLC$ circuit with $R = 5\\,\\Omega$, $L = 10\\text{ mH}$, and $C = 10\\,\\mu\\text{F}$.',
            difficulty: 'Easy',
            hint: 'Use $f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$.',
            solution: '$LC = (10^{-2})(10^{-5}) = 10^{-7}\\text{ s}^2$, so $\\sqrt{LC} = 3.162 \\times 10^{-4}\\text{ s}$. Thus $f_0 = \\frac{1}{2\\pi(3.162 \\times 10^{-4})} \\approx 503.3\\text{ Hz}$.',
            examTag: 'sessional-1',
          },
          {
            id: 6,
            text: 'Find the RMS value of a full-wave rectified sine wave $v(t) = V_m |\\sin(\\omega t)|$ and a half-wave rectified sine wave.',
            difficulty: 'Medium',
            hint: 'Average $v^2(t)$ over period $\\pi$ (full-wave) or $2\\pi$ (half-wave).',
            solution: 'For full-wave rectification, $|\\sin(\\omega t)|^2 = \\sin^2(\\omega t)$ has the same mean ($1/2$) as a full sine wave, so $V_{\\text{rms, full}} = \\frac{V_m}{\\sqrt{2}}$. For half-wave rectification, the wave is zero for half the period, halving the mean-square to $\\frac{V_m^2}{4}$, so $V_{\\text{rms, half}} = \\frac{V_m}{2}$.',
            examTag: 'sessional-1',
          },
          {
            id: 7,
            text: 'In a series $RLC$ circuit at resonance ($f_0 = 1\\text{ kHz}$), $R = 10\\,\\Omega$, $L = 25\\text{ mH}$, and supply voltage is $100\\text{ V}$. Find the quality factor $Q$, bandwidth, and voltage across the inductor at resonance.',
            difficulty: 'Medium',
            hint: 'At resonance $V_L = Q \\cdot V_{\\text{supply}}$.',
            solution: '$X_{L0} = 2\\pi(1000)(0.025) = 50\\pi \\approx 157.08\\,\\Omega$. Quality factor $Q = \\frac{X_{L0}}{R} = \\frac{157.08}{10} = 15.71$. Bandwidth $BW = \\frac{f_0}{Q} = \\frac{1000}{15.71} \\approx 63.66\\text{ Hz}$ (or $\\frac{R}{2\\pi L}$). At resonance $I_0 = 100/10 = 10\\text{ A}$, so $V_L = I_0 X_{L0} = Q \\cdot V = 1571\\text{ V}$ (voltage magnification!).',
            examTag: 'sessional-1',
          },
          {
            id: 8,
            text: 'Two impedances $Z_1 = 8 + j6\\,\\Omega$ and $Z_2 = 3 - j4\\,\\Omega$ are connected in parallel across $100\\angle 0^\\circ\\text{ V}$. Find total current and overall power factor.',
            difficulty: 'Medium',
            hint: 'Compute branch currents $\\mathbf{I}_1 = \\mathbf{V}/Z_1$ and $\\mathbf{I}_2 = \\mathbf{V}/Z_2$, then sum in rectangular form.',
            solution: '$\\mathbf{I}_1 = \\frac{100}{8 + j6} = \\frac{100(8 - j6)}{100} = 8 - j6\\text{ A}$. $\\mathbf{I}_2 = \\frac{100}{3 - j4} = \\frac{100(3 + j4)}{25} = 12 + j16\\text{ A}$. Total current $\\mathbf{I} = (8 + 12) + j(-6 + 16) = 20 + j10\\text{ A} = 22.36\\angle 26.57^\\circ\\text{ A}$. Since current leads voltage by $26.57^\\circ$, $\\text{PF} = \\cos(26.57^\\circ) = \\frac{20}{22.36} = 0.894\\text{ leading}$.',
            examTag: 'sessional-1',
          },
          {
            id: 9,
            text: 'A balanced three-phase star-connected load has per-phase impedance $Z_{ph} = 12 + j9\\,\\Omega$ connected to a $400\\text{ V}$ (line-to-line), $50\\text{ Hz}$ supply. Find the line current and total power consumed.',
            difficulty: 'Medium',
            hint: 'For Star connection, $V_{ph} = V_L / \\sqrt{3}$ and $I_L = I_{ph}$.',
            solution: '$V_{ph} = \\frac{400}{\\sqrt{3}} \\approx 230.94\\text{ V}$. $|Z_{ph}| = \\sqrt{12^2 + 9^2} = 15\\,\\Omega$. $I_L = I_{ph} = \\frac{230.94}{15} \\approx 15.40\\text{ A}$. $\\cos\\phi = \\frac{12}{15} = 0.8$ lagging. Total power $P = \\sqrt{3}(400)(15.40)(0.8) \\approx 8535\\text{ W}$ (or $3 I_{ph}^2 R_{ph} = 3(15.40)^2(12) \\approx 8537\\text{ W}$).',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'An industrial load absorbs $40\\text{ kW}$ at $0.707$ lagging PF from a $400\\text{ V}, 50\\text{ Hz}$ single-phase supply. Find the capacitor kVAR and capacitance needed to improve the power factor to $0.95$ lagging.',
            difficulty: 'Medium',
            hint: 'Use $Q_C = P(\\tan\\phi_1 - \\tan\\phi_2)$ and $C = \\frac{Q_C}{\\omega V^2}$.',
            solution: 'Initially $\\cos\\phi_1 = 0.707 \\implies \\phi_1 = 45^\\circ \\implies \\tan\\phi_1 = 1.000$. Target $\\cos\\phi_2 = 0.95 \\implies \\phi_2 = 18.19^\\circ \\implies \\tan\\phi_2 = 0.3287$. Required reactive compensation $Q_C = 40(1.000 - 0.3287) = 26.85\\text{ kVAR}$. Capacitance $C = \\frac{26850}{2\\pi(50)(400^2)} = \\frac{26850}{5.0265 \\times 10^7} \\approx 534\\,\\mu\\text{F}$.',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'Show that in the Two-Wattmeter Method for measuring balanced 3-phase power, $W_1 + W_2 = \\sqrt{3}\\,V_L I_L \\cos\\phi$ and $\\tan\\phi = \\sqrt{3}\\frac{W_1 - W_2}{W_1 + W_2}$.',
            difficulty: 'Medium',
            hint: 'Recall $W_1 = V_L I_L \\cos(30^\\circ - \\phi)$ and $W_2 = V_L I_L \\cos(30^\\circ + \\phi)$.',
            solution: '$W_1 + W_2 = V_L I_L [\\cos(30^\\circ - \\phi) + \\cos(30^\\circ + \\phi)] = V_L I_L (2\\cos 30^\\circ \\cos\\phi) = \\sqrt{3} V_L I_L \\cos\\phi = P$. Similarly, $W_1 - W_2 = V_L I_L (2\\sin 30^\\circ \\sin\\phi) = V_L I_L \\sin\\phi$. Dividing gives $\\frac{W_1 - W_2}{W_1 + W_2} = \\frac{\\tan\\phi}{\\sqrt{3}}$, so $\\tan\\phi = \\sqrt{3}\\frac{W_1 - W_2}{W_1 + W_2}$.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'A coil having resistance $R$ and inductance $L$ is connected in series with a $50\\,\\mu\\text{F}$ capacitor across $200\\text{ V}, 50\\text{ Hz}$. The current is $4\\text{ A}$ and the voltage across the coil is $240\\text{ V}$, while the voltage across the capacitor is $254.6\\text{ V}$. Find $R$ and $L$ of the coil.',
            difficulty: 'Exam-Level',
            hint: 'Check $V_C = I X_C$, and use $V_{\\text{coil}} = I\\sqrt{R^2 + X_L^2}$ and total $V = I\\sqrt{R^2 + (X_L - X_C)^2}$.',
            solution: '$X_C = \\frac{1}{2\\pi(50)(50\\times 10^{-6})} = 63.66\\,\\Omega$ ($V_C = 4 \\times 63.66 = 254.6\\text{ V}$). Total impedance $|Z| = 200/4 = 50\\,\\Omega$, and coil impedance $|Z_{\\text{coil}}| = 240/4 = 60\\,\\Omega$. Subtracting $R^2 + (X_L - X_C)^2 = 50^2 = 2500$ from $R^2 + X_L^2 = 60^2 = 3600$ gives $2X_L X_C - X_C^2 = 1100 \\implies 2X_L(63.66) = 1100 + 4052.6 = 5152.6 \\implies X_L = 40.47\\,\\Omega$. Hence $L = \\frac{40.47}{100\\pi} \\approx 0.129\\text{ H}$, and $R = \\sqrt{3600 - 40.47^2} = \\sqrt{1962.2} \\approx 44.3\\,\\Omega$.',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'In a two-wattmeter measurement of a balanced 3-phase load, the readings are $W_1 = 4.5\\text{ kW}$ and $W_2 = -1.5\\text{ kW}$. Find total active power, reactive power, and load power factor.',
            difficulty: 'Exam-Level',
            hint: 'Note $W_2 < 0$ implies $\\phi > 60^\\circ$ ($\text{PF} < 0.5$).',
            solution: 'Total active power $P = W_1 + W_2 = 4.5 + (-1.5) = 3.0\\text{ kW}$. Reactive power $Q = \\sqrt{3}(W_1 - W_2) = \\sqrt{3}(4.5 - (-1.5)) = 6\\sqrt{3} \\approx 10.39\\text{ kVAR}$. Phase angle $\\tan\\phi = Q / P = 6\\sqrt{3} / 3 = 2\\sqrt{3} \\implies \\phi = \\arctan(3.464) = 73.90^\\circ$. Power factor $\\cos\\phi = \\cos(73.90^\\circ) \\approx 0.277$.',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'A coil ($R = 10\\,\\Omega, L = 0.2\\text{ H}$) is connected in parallel with a capacitor $C$ across a $230\\text{ V}, 50\\text{ Hz}$ supply. Find the value of $C$ for parallel resonance (unity power factor) and the dynamic impedance $R_d$ at resonance.',
            difficulty: 'Exam-Level',
            hint: 'Set imaginary part of admittance $Y = \\frac{1}{R + jX_L} + j\\omega C$ to zero: $\\omega C = \\frac{X_L}{R^2 + X_L^2}$.',
            solution: '$X_L = 2\\pi(50)(0.2) = 20\\pi \\approx 62.83\\,\\Omega$, so $R^2 + X_L^2 = 100 + 3947.8 = 4047.8\\,\\Omega^2$. For unity PF, $C = \\frac{L}{R^2 + X_L^2} = \\frac{0.2}{4047.8} \\approx 49.4\\,\\mu\\text{F}$. Dynamic impedance $R_d = \\frac{L}{CR} = \\frac{R^2 + X_L^2}{R} = \\frac{4047.8}{10} = 404.8\\,\\Omega$, drawing line current $I = 230 / 404.8 \\approx 0.568\\text{ A}$.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'Compare Star ($Y$) and Delta ($\\Delta$) connections for the same three identical impedances $Z_{ph}$ connected to the same three-phase line voltage $V_L$, proving that $P_\\Delta = 3 P_Y$.',
            difficulty: 'Exam-Level',
            hint: 'Compute phase voltage and phase power $3 V_{ph}^2 R_{ph} / |Z_{ph}|^2$ for both configurations.',
            solution: 'In Star: $V_{ph, Y} = V_L / \\sqrt{3}$, so total power $P_Y = 3 \\frac{V_{ph, Y}^2}{|Z_{ph}|}\\cos\\phi = 3 \\frac{V_L^2 / 3}{|Z_{ph}|}\\cos\\phi = \\frac{V_L^2}{|Z_{ph}|}\\cos\\phi$. In Delta: $V_{ph, \\Delta} = V_L$, so $P_\\Delta = 3 \\frac{V_L^2}{|Z_{ph}|}\\cos\\phi = 3 P_Y$. Hence switching from Star to Delta triples the line current and total power drawn.',
            examTag: 'end-sem',
          },
        ],
      },
      {
        id: 'eel101-transformers',
        title: 'Transformers',
        order: 3,
        estimatedTime: 65,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'How Does a Transformer Work - Working Principle',
            embedUrl: 'https://www.youtube-nocookie.com/embed/UchitHGF4n8',
            fallbackUrl: 'https://www.youtube.com/watch?v=UchitHGF4n8',
            duration: '12:59',
            instructor: 'The Engineering Mindset',
          },
          {
            platform: 'YouTube',
            title: 'Transformers - Physics Problems',
            embedUrl: 'https://www.youtube-nocookie.com/embed/GJm-FOMeG4E',
            fallbackUrl: 'https://www.youtube.com/watch?v=GJm-FOMeG4E',
            duration: '14:21',
            instructor: 'The Organic Chemistry Tutor',
          },
        ],
        lectureNotes: `## Principle of Operation and EMF Equation

A **single-phase transformer** is a static electromagnetic device that transfers AC electrical energy between two electrically isolated circuits via **mutual induction** through a laminated silicon-steel magnetic core (which reduces hysteresis and eddy-current losses).

When sinusoidal AC voltage $V_1$ at frequency $f$ excites the primary ($N_1$ turns), alternating flux $\\phi(t) = \\Phi_m \\sin(\\omega t)$ induces an RMS EMF $E_1$ in the primary and $E_2$ in the secondary ($N_2$ turns):

$$E_1 = 4.44\\,f\\,N_1\\,\\Phi_m, \\qquad E_2 = 4.44\\,f\\,N_2\\,\\Phi_m$$

For an **ideal transformer** (zero winding resistance, zero leakage flux, infinite core permeability, zero core loss):

$$\\frac{V_1}{V_2} = \\frac{E_1}{E_2} = \\frac{N_1}{N_2} = \\frac{I_2}{I_1} = a \\quad (\\text{turns ratio})$$

An impedance $Z_L$ on the secondary reflects to the primary as $Z_L' = a^2 Z_L = (N_1/N_2)^2 Z_L$.

### Practical Equivalent Circuit, Losses, and Efficiency

A practical transformer has winding resistances ($R_1, R_2$), leakage reactances ($X_1, X_2$), and core magnetizing/loss branches ($R_c, X_m$). Referring secondary parameters to primary gives $R_{\\text{eq}1} = R_1 + a^2 R_2$ and $X_{\\text{eq}1} = X_1 + a^2 X_2$.

#### Transformer Losses
1. **Core (Iron) Losses ($P_i = P_h + P_e$):** Constant (independent of load current) for constant $V_1$ and $f$. Measured via the **Open-Circuit (OC) Test** (rated voltage applied to LV side, HV side open).
2. **Copper ($I^2 R$) Losses ($P_{cu}$):** Proportional to square of load fraction $x$ ($P_{cu}(x) = x^2 P_{cu, fl}$). Measured via the **Short-Circuit (SC) Test** (reduced voltage applied to HV side with LV side shorted until rated current flows).

**Efficiency ($\\%$)** at fractional load $x \\in (0, 1]$ and power factor $\\cos\\phi$:

$$\\eta = \\frac{x \\cdot S_{\\text{rated}} \\cdot \\cos\\phi}{x \\cdot S_{\\text{rated}} \\cdot \\cos\\phi + P_i + x^2 P_{cu, fl}} \\times 100\\%$$

Maximum efficiency occurs when variable copper loss equals constant core loss: $x^2 P_{cu, fl} = P_i \\implies x = \\sqrt{P_i / P_{cu, fl}}$.

**Voltage Regulation:** Percentage drop in secondary terminal voltage from no-load to full-load:

$$\\%\\text{VR} = \\frac{E_2 - V_2}{V_2} \\times 100\\% \\approx \\frac{I_2(R_{\\text{eq}2}\\cos\\phi \\pm X_{\\text{eq}2}\\sin\\phi)}{E_2} \\times 100\\%$$

($+$ for lagging PF, $-$ for leading PF).

#### Worked Example

A $20\\text{ kVA}, 2000/200\\text{ V}, 50\\text{ Hz}$ transformer has iron loss $P_i = 250\\text{ W}$ and full-load copper loss $P_{cu, fl} = 400\\text{ W}$. Find efficiency at full load ($0.8$ PF lagging) and the load kVA for maximum efficiency.

*Solution:* At full load ($x = 1$): $P_{\\text{out}} = 20000 \\times 0.8 = 16000\\text{ W}$. $\\eta = \\frac{16000}{16000 + 250 + 400} \\times 100 = \\frac{16000}{16650} \\times 100 \\approx 96.10\\%$. Maximum efficiency occurs at $x = \\sqrt{250/400} = 0.7906$, i.e., at $S = 0.7906 \\times 20 = 15.81\\text{ kVA}$.`,
        quickFormulas: `- **EMF Equation:** $E = 4.44\\,f\\,N\\,\\Phi_m$ ($\\Phi_m = B_m A_{\\text{core}}$)
- **Turns & Impedance Ratio:** $\\frac{E_1}{E_2} = \\frac{N_1}{N_2} = \\frac{I_2}{I_1} = a$, $Z_1' = a^2 Z_2$
- **Efficiency:** $\\eta = \\frac{x S \\cos\\phi}{x S \\cos\\phi + P_i + x^2 P_{cu, fl}}$
- **Max Efficiency Load:** $x = \\sqrt{P_i / P_{cu, fl}}$
- **All-Day Efficiency:** $\\eta_{\\text{all-day}} = \\frac{\\text{24-hr Energy Output (kWh)}}{\\text{24-hr Energy Output} + 24 P_i + \\sum t_k x_k^2 P_{cu, fl}}$`,
        questions: [
          {
            id: 1,
            text: 'A $2200/220\\text{ V}, 50\\text{ Hz}$ single-phase transformer has $60$ turns on the secondary winding. Find the number of primary turns and maximum core flux $\\Phi_m$.',
            difficulty: 'Easy',
            hint: 'Use $N_1/N_2 = V_1/V_2$ and $E_2 = 4.44 f N_2 \\Phi_m$.',
            solution: '$N_1 = 60 \\times \\frac{2200}{220} = 600$ turns. From $220 = 4.44(50)(60)\\Phi_m = 13320\\Phi_m$, we get $\\Phi_m = \\frac{220}{13320} \\approx 0.0165\\text{ Wb} = 16.5\\text{ mWb}$.',
            examTag: 'sessional-2',
          },
          {
            id: 2,
            text: 'Why is the transformer core laminated using thin silicon-steel sheets instead of a solid iron block?',
            difficulty: 'Easy',
            hint: 'Think about the two components of core loss: hysteresis and eddy currents.',
            solution: 'Thin laminations insulated by oxide/varnish break up circulating **eddy-current** loops (reducing $P_e \\propto t^2$), while **silicon steel** ($3\\%\\text{–}4\\%$ Si) increases electrical resistivity (further curbing eddy currents) and narrows the $B$-$H$ loop (reducing **hysteresis loss**).',
            examTag: 'sessional-2',
          },
          {
            id: 3,
            text: 'Why are transformers rated in $\\text{kVA}$ rather than $\\text{kW}$?',
            difficulty: 'Easy',
            hint: 'Check what limits transformer heating: voltage (core loss) and current (copper loss).',
            solution: 'Core loss depends on voltage ($V$), and copper loss depends on current ($I$), neither of which depends on the load power factor ($\\cos\\phi$). Since allowable temperature rise depends purely on $V \\times I$ (apparent power), transformers are rated in $\\text{kVA}$.',
            examTag: 'sessional-2',
          },
          {
            id: 4,
            text: 'An ideal transformer with turns ratio $N_1 : N_2 = 10 : 1$ feeds an $8\\,\\Omega$ speaker on the secondary. What impedance does the primary amplifier see?',
            difficulty: 'Easy',
            hint: 'Use $Z_L\' = (N_1/N_2)^2 Z_L$.',
            solution: '$Z_L\' = (10/1)^2 \\times 8 = 800\\,\\Omega$.',
            examTag: 'sessional-2',
          },
          {
            id: 5,
            text: 'What happens if a transformer rated for AC is accidentally connected to a DC battery of the same rated voltage?',
            difficulty: 'Easy',
            hint: 'At steady DC, $f = 0$, so inductive reactance $X_1 = 2\\pi f L = 0$ and $d\\Phi/dt = 0$.',
            solution: 'With DC, there is no alternating flux, so zero back-EMF ($E_1 = 0$) is induced. Current is limited only by the tiny primary winding resistance $R_1$ ($I = V_{dc}/R_1$), causing massive overcurrent that overheats and burns out the primary winding.',
            examTag: 'sessional-2',
          },
          {
            id: 6,
            text: 'A $10\\text{ kVA}, 500/250\\text{ V}$ transformer has $P_i = 100\\text{ W}$ and $P_{cu, fl} = 225\\text{ W}$. Calculate its maximum efficiency at $0.85$ lagging PF.',
            difficulty: 'Medium',
            hint: 'Find $x = \\sqrt{P_i / P_{cu, fl}}$, where total losses at max efficiency equal $2 P_i$.',
            solution: '$x = \\sqrt{100 / 225} = 10 / 15 = 2/3$. Output power at this load is $P_{\\text{out}} = \\frac{2}{3}(10000)(0.85) = 5666.7\\text{ W}$. Total loss $= 2 P_i = 200\\text{ W}$. Thus $\\eta_{\\max} = \\frac{5666.7}{5666.7 + 200} \\times 100 \\approx 96.59\\%$.',
            examTag: 'sessional-2',
          },
          {
            id: 7,
            text: 'In an Open-Circuit test on the LV side of a $400/200\\text{ V}, 5\\text{ kVA}$ transformer ($200\\text{ V}$ applied), the meters read $I_0 = 1.2\\text{ A}$ and $W_0 = 120\\text{ W}$. Find the core loss resistance $R_c$ and magnetizing reactance $X_m$ referred to the LV side.',
            difficulty: 'Medium',
            hint: 'Find working component $I_w = W_0 / V_0$ and magnetizing component $I_m = \\sqrt{I_0^2 - I_w^2}$.',
            solution: '$I_w = \\frac{120}{200} = 0.6\\text{ A}$, so $R_c = \\frac{V_0}{I_w} = \\frac{200}{0.6} = 333.3\\,\\Omega$. Next, $I_m = \\sqrt{1.2^2 - 0.6^2} = \\sqrt{1.08} \\approx 1.039\\text{ A}$, so $X_m = \\frac{200}{1.039} \\approx 192.5\\,\\Omega$.',
            examTag: 'sessional-2',
          },
          {
            id: 8,
            text: 'In a Short-Circuit test on the HV side of a $10\\text{ kVA}, 2000/200\\text{ V}$ transformer ($I_{1, rated} = 5\\text{ A}$), the readings are $V_{sc} = 60\\text{ V}, I_{sc} = 5\\text{ A}, W_{sc} = 150\\text{ W}$. Find $R_{\\text{eq}1}$ and $X_{\\text{eq}1}$ referred to the HV side.',
            difficulty: 'Medium',
            hint: '$R_{\\text{eq}1} = W_{sc} / I_{sc}^2$ and $Z_{\\text{eq}1} = V_{sc} / I_{sc}$.',
            solution: '$Z_{\\text{eq}1} = \\frac{60}{5} = 12\\,\\Omega$. $R_{\\text{eq}1} = \\frac{150}{5^2} = 6\\,\\Omega$. Therefore $X_{\\text{eq}1} = \\sqrt{12^2 - 6^2} = \\sqrt{108} \\approx 10.39\\,\\Omega$.',
            examTag: 'sessional-2',
          },
          {
            id: 9,
            text: 'Can voltage regulation of a transformer ever be zero or negative? Explain mathematically.',
            difficulty: 'Medium',
            hint: 'Inspect $\\%\\text{VR} \\propto R_{\\text{eq}}\\cos\\phi \\pm X_{\\text{eq}}\\sin\\phi$ under leading power factor.',
            solution: 'Yes! For a capacitive (leading) load, the sign is negative: $\\Delta V \\propto R_{\\text{eq}}\\cos\\phi - X_{\\text{eq}}\\sin\\phi$. Voltage regulation is **zero** when $\\tan\\phi = R_{\\text{eq}}/X_{\\text{eq}}$ (leading), and **negative** (terminal voltage rises above no-load EMF) when $\\tan\\phi > R_{\\text{eq}}/X_{\\text{eq}}$ leading.',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'Why is the OC test normally performed on the LV side while the SC test is performed on the HV side?',
            difficulty: 'Medium',
            hint: 'Consider lab safety and manageable meter current/voltage ranges.',
            solution: 'The OC test requires **rated voltage** (only small no-load current flows), which is safer and easier to source on the **LV side**. The SC test requires **rated current** (at very low impedance drop voltage); rated current is much smaller on the **HV side**, making ammeter sizing and current control convenient.',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'A $50\\text{ kVA}$ distribution transformer has $P_i = 450\\text{ W}$ and $P_{cu, fl} = 900\\text{ W}$. It delivers full load at $0.8$ PF for $6\\text{ hours}$, half load at $0.8$ PF for $10\\text{ hours}$, and no load for $8\\text{ hours}$ in a day. Find its all-day efficiency.',
            difficulty: 'Medium',
            hint: 'Compute total 24-hour energy output (kWh) and add $24 P_i$ plus load-weighted copper losses.',
            solution: 'Energy output: $6(50 \\times 0.8) + 10(25 \\times 0.8) + 0 = 240 + 200 = 440\\text{ kWh}$. Core energy loss: $24 \\times 0.45 = 10.8\\text{ kWh}$. Copper energy loss: $6(1^2)(0.9) + 10(0.5^2)(0.9) = 5.4 + 2.25 = 7.65\\text{ kWh}$. Total input $= 440 + 10.8 + 7.65 = 458.45\\text{ kWh}$. All-day efficiency $= \\frac{440}{458.45} \\times 100 \\approx 95.98\\%$.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'A $50\\text{ kVA}, 4400/220\\text{ V}$ transformer has $R_1 = 3.45\\,\\Omega, R_2 = 0.009\\,\\Omega, X_1 = 5.2\\,\\Omega, X_2 = 0.015\\,\\Omega$. Calculate the total equivalent resistance and reactance referred to (a) the primary, and (b) the secondary.',
            difficulty: 'Exam-Level',
            hint: 'Turns ratio $a = 4400/220 = 20$; scale secondary impedances by $a^2$ to refer to primary, or primary by $1/a^2$ to refer to secondary.',
            solution: '$a = 4400/220 = 20$, $a^2 = 400$. (a) Referred to primary: $R_{\\text{eq}1} = 3.45 + 400(0.009) = 3.45 + 3.60 = 7.05\\,\\Omega$; $X_{\\text{eq}1} = 5.2 + 400(0.015) = 5.2 + 6.0 = 11.2\\,\\Omega$. (b) Referred to secondary: $R_{\\text{eq}2} = 7.05 / 400 = 0.0176\\,\\Omega$; $X_{\\text{eq}2} = 11.2 / 400 = 0.028\\,\\Omega$.',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'Using the transformer parameters from Question 12 ($R_{\\text{eq}2} = 0.0176\\,\\Omega, X_{\\text{eq}2} = 0.028\\,\\Omega$), calculate the full-load percentage voltage regulation at $0.8$ lagging PF and $0.8$ leading PF.',
            difficulty: 'Exam-Level',
            hint: 'Full-load secondary current $I_2 = 50000 / 220 \\approx 227.27\\text{ A}$.',
            solution: '$I_2 = 50000 / 220 = 227.27\\text{ A}$, $\\cos\\phi = 0.8, \\sin\\phi = 0.6$. Lagging: $\\%\\text{VR} = \\frac{227.27(0.0176(0.8) + 0.028(0.6))}{220} \\times 100 = \\frac{227.27(0.01408 + 0.0168)}{220} \\times 100 \\approx +3.19\\%$. Leading: $\\%\\text{VR} = \\frac{227.27(0.01408 - 0.0168)}{220} \\times 100 \\approx -0.28\\%$.',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'A $400/100\\text{ V}$ two-winding transformer is reconnected as a step-down autotransformer rated $500/400\\text{ V}$ (or $400/300\\text{ V}$). If the original two-winding rating is $10\\text{ kVA}$, find the kVA rating as a $500/400\\text{ V}$ autotransformer and the fraction of power transferred conductively vs. inductively.',
            difficulty: 'Exam-Level',
            hint: 'Rated winding currents remain $I_{\\text{HV}} = 10000/400 = 25\\text{ A}$ and $I_{\\text{LV}} = 10000/100 = 100\\text{ A}$. Put the $100\\text{ V}$ winding in series with the $400\\text{ V}$ winding!',
            solution: 'Connect the $100\\text{ V}$ ($100\\text{ A}$) winding in series above the $400\\text{ V}$ ($25\\text{ A}$) winding. Input at $500\\text{ V}$ carries $I_1 = 100\\text{ A}$, giving kVA rating $= 500 \\times 100 = 50\\text{ kVA}$ ($5\\times$ larger!). Here $k = V_L / V_H = 400 / 500 = 0.8$. Power transferred inductively $= (1 - k)S = 0.2(50) = 10\\text{ kVA}$; power transferred conductively $= k S = 0.8(50) = 40\\text{ kVA}$.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'For a transformer core operating at $50\\text{ Hz}$ with $P_h = 180\\text{ W}$ and $P_e = 70\\text{ W}$ at rated $220\\text{ V}$, calculate the new core losses if operated at $264\\text{ V}, 60\\text{ Hz}$ (assuming Steinmetz exponent $n = 1.6$).',
            difficulty: 'Exam-Level',
            hint: 'Since $V/f$ changes, $B_m \\propto V/f$. Also $P_h \\propto f B_m^{1.6}$ and $P_e \\propto f^2 B_m^2 \\propto V^2$.',
            solution: 'Notice $\\frac{V_2}{f_2} = \\frac{264}{60} = 4.4$, and $\\frac{V_1}{f_1} = \\frac{220}{50} = 4.4$! Since $V/f$ is constant, peak flux density $B_m$ stays unchanged! Therefore: $P_{h2} = P_{h1}\\left(\\frac{60}{50}\\right) = 180(1.2) = 216\\text{ W}$, and $P_{e2} = P_{e1}\\left(\\frac{60}{50}\\right)^2 = 70(1.44) = 100.8\\text{ W}$. Total new core loss $= 216 + 100.8 = 316.8\\text{ W}$.',
            examTag: 'end-sem',
          },
        ],
      },
      {
        id: 'eel101-electrical-machines-basics',
        title: 'Electrical Machines Basics',
        order: 4,
        estimatedTime: 70,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'How Does an Induction Motor Work?',
            embedUrl: 'https://www.youtube-nocookie.com/embed/N7TZ4gm3aUg',
            fallbackUrl: 'https://www.youtube.com/watch?v=N7TZ4gm3aUg',
            duration: '12:57',
            instructor: 'The Engineering Mindset',
          },
          {
            platform: 'YouTube',
            title: 'DC Motor, How it works?',
            embedUrl: 'https://www.youtube-nocookie.com/embed/GQatiB-JHdI',
            fallbackUrl: 'https://www.youtube.com/watch?v=GQatiB-JHdI',
            duration: '04:49',
            instructor: 'Learn Engineering',
          },
        ],
        lectureNotes: `## DC Machines (Generators and Motors)

A **DC machine** converts mechanical energy to DC electrical energy (generator) or vice versa (motor) using a stationary magnetic field (stator poles), rotating armature winding, and a **split-ring commutator** with carbon brushes acting as a mechanical rectifier/inverter.

### Generated EMF and Electromagnetic Torque

With $P$ poles, $\\Phi$ flux per pole (Wb), $Z$ total armature conductors, $A$ parallel paths ($A = P$ for **lap** winding, $A = 2$ for **wave** winding), and speed $N$ (rpm):

$$E_g \\text{ (or } E_b\\text{)} = \\frac{\\Phi Z N}{60} \\left(\\frac{P}{A}\\right), \\qquad T_a = \\frac{1}{2\\pi}\\Phi Z I_a \\left(\\frac{P}{A}\\right) \\approx 0.159\\,\\Phi Z I_a \\left(\\frac{P}{A}\\right)$$

- **DC Generator:** $V_t = E_g - I_a R_a$ ($E_g > V_t$).
- **DC Motor:** $V_t = E_b + I_a R_a$ ($V_t > E_b$), where **back EMF** $E_b$ self-regulates armature current $I_a = \\frac{V_t - E_b}{R_a}$. Mechanical power developed is $P_m = E_b I_a$.

#### DC Motor Types & Characteristics
- **DC Shunt Motor:** Field parallel to armature ($\\Phi \\approx$ const); nearly constant speed, $T \\propto I_a$. Used in lathes, fans, centrifugal pumps.
- **DC Series Motor:** Field in series with armature ($I_f = I_a$, so $\\Phi \\propto I_a$ before saturation); $T \\propto I_a^2$ (huge starting torque!). Must **never be started without a load**, or $N \\propto 1/\\Phi \\to \\infty$ dangerously. Used in cranes, electric traction.
- **Speed Control:** $N \\propto \\frac{V_t - I_a R_a}{\\Phi}$ via armature voltage control (below base speed) or field flux weakening (above base speed).

### Three-Phase Induction Motors

When a 3-phase balanced supply at frequency $f$ feeds a $P$-pole stator, it establishes a **Rotating Magnetic Field (RMF)** spinning at **synchronous speed**:

$$N_s = \\frac{120 f}{P}\\text{ rpm}$$

The rotor spins at speed $N_r < N_s$, lagging behind the RMF by **slip ($s$)**:

$$s = \\frac{N_s - N_r}{N_s}, \\qquad f_r = s f$$

- At standstill ($N_r = 0$), $s = 1$; at synchronous speed, $s = 0$ (zero induced rotor EMF and zero torque—hence an induction motor can never reach $N_s$).
- **Starting:** Squirrel-cage motors use DOL (small motors), Star-Delta ($1/3$ starting current and torque), or autotransformer starters; slip-ring motors add external rotor resistance to boost starting torque ($T_{\\max}$ occurs when $R_2 = s X_{20}$).

### Synchronous Machines (Alternators) and Single-Phase Motors

- **Synchronous Generator (Alternator):** Rotor DC field spins at exact synchronous speed $N_s = 120f/P$, inducing 3-phase AC in the stator.
- **Single-Phase Induction Motor:** A single-phase winding creates a pulsating field (equivalent to two equal opposite-rotating fields by **Double-Field Revolving Theory**), giving zero net starting torque! Auxiliary split-phase/capacitor windings create phase displacement ($\\approx 90^\\circ$) to self-start.

#### Worked Example

A $4$-pole, $50\\text{ Hz}$, 3-phase induction motor runs at $1440\\text{ rpm}$ at full load. Find synchronous speed, slip, and rotor frequency.

*Solution:* $N_s = \\frac{120(50)}{4} = 1500\\text{ rpm}$. Slip $s = \\frac{1500 - 1440}{1500} = 0.04$ ($4\\%$). Rotor current frequency $f_r = s f = 0.04 \\times 50 = 2\\text{ Hz}$.`,
        quickFormulas: `- **DC EMF & Torque:** $E = \\frac{\\Phi Z N P}{60 A}$, $T = 0.159\\,\\Phi Z I_a \\frac{P}{A}$ ($A=P$ lap, $A=2$ wave)
- **DC Motor Speed:** $N \\propto \\frac{V - I_a R_a}{\\Phi}$
- **Synchronous Speed:** $N_s = \\frac{120 f}{P}$ rpm
- **Induction Slip & Rotor Freq:** $s = \\frac{N_s - N_r}{N_s}$, $f_r = s f$
- **Power Flow (IM):** $P_{\\text{air-gap}} : P_{\\text{rotor cu}} : P_{\\text{mech}} = 1 : s : (1 - s)$`,
        questions: [
          {
            id: 1,
            text: 'A $6$-pole lap-wound DC generator has $600$ conductors, flux per pole $\\Phi = 0.02\\text{ Wb}$, and runs at $1000\\text{ rpm}$. Calculate the generated EMF.',
            difficulty: 'Easy',
            hint: 'For lap winding, $A = P = 6$.',
            solution: '$E_g = \\frac{\\Phi Z N}{60}\\left(\\frac{P}{A}\\right) = \\frac{(0.02)(600)(1000)}{60}\\left(\\frac{6}{6}\\right) = 200\\text{ V}$.',
            examTag: 'sessional-2',
          },
          {
            id: 2,
            text: 'Why is a starter required when starting a DC shunt motor?',
            difficulty: 'Easy',
            hint: 'Check $I_a = (V - E_b)/R_a$ when $N = 0$ (hence $E_b = 0$).',
            solution: 'At standstill ($N = 0$), back EMF $E_b = 0$. Since armature resistance $R_a$ is very small ($< 1\\,\\Omega$), connecting directly to rated $V$ produces a dangerous starting current $V/R_a$ ($10\\text{–}20\\times$ rated) that can burn the armature and damage the commutator. A starter adds temporary series resistance until $E_b$ builds up.',
            examTag: 'sessional-2',
          },
          {
            id: 3,
            text: 'Find the synchronous speed of an $8$-pole, $50\\text{ Hz}$ three-phase induction motor, and its shaft speed if the slip is $3\\%$.',
            difficulty: 'Easy',
            hint: '$N_s = 120f/P$ and $N_r = (1 - s)N_s$.',
            solution: '$N_s = \\frac{120 \\times 50}{8} = 750\\text{ rpm}$. Rotor speed $N_r = (1 - 0.03)(750) = 727.5\\text{ rpm}$.',
            examTag: 'sessional-2',
          },
          {
            id: 4,
            text: 'Why should a DC series motor NEVER be operated without a mechanical load?',
            difficulty: 'Easy',
            hint: 'At no load, $I_a$ is tiny, so field flux $\\Phi$ approaches residual magnetism.',
            solution: 'In a series motor, field current equals armature current, so $\\Phi \\propto I_a$. Since $N \\propto \\frac{V - I_a R}{\\Phi}$, at no load $I_a$ drops very low, making $\\Phi$ tiny and causing the speed $N$ to shoot up to destructive runaway values.',
            examTag: 'sessional-2',
          },
          {
            id: 5,
            text: 'Why is a single-phase induction motor not self-starting?',
            difficulty: 'Easy',
            hint: 'Apply the Double-Field Revolving Theory.',
            solution: 'A single-phase stator produces a purely pulsating flux, which decomposes into two equal and opposite rotating magnetic fields ($+N_s$ and $-N_s$). At standstill ($N_r = 0$, $s = 1$ for both), the forward and backward torques are equal and opposite, giving zero net starting torque.',
            examTag: 'sessional-2',
          },
          {
            id: 6,
            text: 'A $220\\text{ V}$ DC shunt motor has $R_a = 0.5\\,\\Omega$ and $R_{sh} = 110\\,\\Omega$. When running at full load, it draws $22\\text{ A}$ from the supply. Find the armature current, back EMF, and gross mechanical power developed.',
            difficulty: 'Medium',
            hint: '$I_{sh} = V / R_{sh}$, $I_a = I_L - I_{sh}$, $E_b = V - I_a R_a$, and $P_m = E_b I_a$.',
            solution: '$I_{sh} = 220 / 110 = 2\\text{ A}$. Armature current $I_a = 22 - 2 = 20\\text{ A}$. Back EMF $E_b = 220 - 20(0.5) = 210\\text{ V}$. Gross mechanical power developed $P_m = E_b I_a = 210 \\times 20 = 4200\\text{ W} = 4.2\\text{ kW}$.',
            examTag: 'sessional-2',
          },
          {
            id: 7,
            text: 'If the same $6$-pole, $600$-conductor armature ($\\Phi = 0.02\\text{ Wb}$, $1000\\text{ rpm}$) from Question 1 were **wave-wound** instead of lap-wound, what would be its generated EMF? Compare the current capacities.',
            difficulty: 'Medium',
            hint: 'For wave winding, $A = 2$ regardless of $P$.',
            solution: 'For wave winding, $A = 2$, so $E_g = \\frac{(0.02)(600)(1000)}{60}\\left(\\frac{6}{2}\\right) = 200 \\times 3 = 600\\text{ V}$ ($3\\times$ higher voltage). However, wave winding has $2$ parallel paths instead of $6$, so its rated current capacity is $1/3$ that of lap winding (same total VA power).',
            examTag: 'sessional-2',
          },
          {
            id: 8,
            text: 'A $4$-pole, $50\\text{ Hz}$ 3-phase induction motor takes $40\\text{ kW}$ into the rotor across the air gap while running at $1425\\text{ rpm}$. Calculate the slip, rotor copper loss, and gross mechanical power developed.',
            difficulty: 'Medium',
            hint: 'Use $P_{\\text{rotor cu}} = s P_g$ and $P_{\\text{mech}} = (1 - s) P_g$.',
            solution: '$N_s = 120(50)/4 = 1500\\text{ rpm}$. Slip $s = (1500 - 1425)/1500 = 0.05$. Rotor copper loss $P_{cu} = s P_g = 0.05(40\\text{ kW}) = 2\\text{ kW}$. Gross mechanical power $P_m = (1 - s) P_g = 0.95(40\\text{ kW}) = 38\\text{ kW}$.',
            examTag: 'sessional-2',
          },
          {
            id: 9,
            text: 'Compare squirrel-cage and slip-ring (wound-rotor) 3-phase induction motors on construction, starting torque, and speed control.',
            difficulty: 'Medium',
            hint: 'Contrast short-circuited rotor bars with external rotor resistances via slip rings.',
            solution: 'A **squirrel-cage** rotor has rugged shorted copper/aluminum bars with no brushes—low cost, reliable, high efficiency, but low starting torque ($T_{st}$) and limited speed control (requires VFD). A **slip-ring** rotor has a 3-phase winding brought out to external rheostats—allows inserting resistance at start to boost $T_{st}$ while lowering starting current, and permits limited slip-based speed control, at higher cost/maintenance.',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'Why is the shaft torque of a DC motor slightly less than the armature torque, and how does Star-Delta starting affect a 3-phase cage induction motor?',
            difficulty: 'Medium',
            hint: 'Account for rotational (iron + friction/windage) losses in DC motors, and $V_{ph}$ reduction by $1/\\sqrt{3}$ in Star-Delta.',
            solution: 'Part of the electromagnetic armature torque $T_a$ supplies core and friction/windage losses, leaving $T_{\\text{sh}} = T_a - T_{\\text{loss}}$ at the shaft. In a **Star-Delta starter**, connecting the stator in Star reduces phase voltage to $V_L/\\sqrt{3}$; since $T \\propto V^2$ and line current drops by $3\\times$ (both $I_{ph}$ reduction and $I_L = I_{ph}$), starting line current and starting torque are both reduced to **$1/3$** of their DOL values.',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'Explain the working of a capacitor-start single-phase induction motor and why a centrifugal switch disconnects the starting capacitor near $75\\%$ synchronous speed.',
            difficulty: 'Medium',
            hint: 'Main and auxiliary windings are spaced $90^\\circ$ electrically; the capacitor creates phase lead in $I_{\\text{aux}}$.',
            solution: 'A capacitor in series with the auxiliary winding shifts its current $I_a$ to lead main-winding current $I_m$ by nearly $90^\\circ$, producing a two-phase rotating magnetic field and high starting torque. Once the motor reaches $\\approx 75\\%\\text{–}80\\%$ of $N_s$, the forward rotating field sustains rotation alone, so a centrifugal switch disconnects the short-time-rated electrolytic capacitor and auxiliary winding to prevent overheating.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'A $250\\text{ V}$ DC shunt motor with $R_a = 0.25\\,\\Omega$ runs at $1000\\text{ rpm}$ drawing $I_a = 40\\text{ A}$. If the load torque remains constant and the field flux is reduced by $20\\%$, find the new armature current and speed.',
            difficulty: 'Exam-Level',
            hint: 'Since $T \\propto \\Phi I_a$ is constant, $\\Phi_2 I_{a2} = \\Phi_1 I_{a1}$. Then use $N_2 / N_1 = (E_{b2}/E_{b1})(\\Phi_1/\\Phi_2)$.',
            solution: 'Constant torque requires $0.8\\Phi_1 I_{a2} = \\Phi_1 (40) \\implies I_{a2} = 40 / 0.8 = 50\\text{ A}$. Initial $E_{b1} = 250 - 40(0.25) = 240\\text{ V}$. New $E_{b2} = 250 - 50(0.25) = 237.5\\text{ V}$. Using $N \\propto E_b / \\Phi$: $N_2 = 1000 \\times \\frac{237.5}{240} \\times \\frac{1}{0.8} = 1000 \\times 0.9896 \\times 1.25 \\approx 1237\\text{ rpm}$.',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'A $3$-phase, $50\\text{ Hz}$, $4$-pole induction motor develops maximum torque of $150\\text{ N}\\cdot\\text{m}$ at a slip of $0.15$. What is its starting torque ($s = 1$), and at what speed does maximum torque occur?',
            difficulty: 'Exam-Level',
            hint: 'Use the torque-slip ratio $\\frac{T}{T_{\\max}} = \\frac{2}{s/s_m + s_m/s}$.',
            solution: '$N_s = 120(50)/4 = 1500\\text{ rpm}$. Maximum torque occurs at $N = (1 - 0.15)(1500) = 1275\\text{ rpm}$. At starting ($s = 1$, $s_m = 0.15$): $\\frac{T_{st}}{T_{\\max}} = \\frac{2}{1/0.15 + 0.15/1} = \\frac{2}{6.667 + 0.15} = \\frac{2}{6.817} \\approx 0.2934$. Thus $T_{st} = 0.2934 \\times 150 \\approx 44.0\\text{ N}\\cdot\\text{m}$.',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'A $400\\text{ V}, 50\\text{ Hz}, 6$-pole, 3-phase induction motor delivers $20\\text{ kW}$ shaft output at $960\\text{ rpm}$. Mechanical friction/windage loss is $500\\text{ W}$ and stator loss is $1200\\text{ W}$. Calculate rotor copper loss, rotor input, and overall motor efficiency.',
            difficulty: 'Exam-Level',
            hint: '$P_{\\text{mech}} = P_{\\text{out}} + P_{\\text{fw}}$, and $P_{\\text{rotor cu}} = \\frac{s}{1 - s} P_{\\text{mech}}$.',
            solution: '$N_s = 120(50)/6 = 1000\\text{ rpm}$, so $s = (1000 - 960)/1000 = 0.04$. Gross mechanical power $P_m = 20000 + 500 = 20500\\text{ W}$. Rotor copper loss $P_{cu, r} = \\frac{0.04}{0.96}(20500) \\approx 854.2\\text{ W}$. Rotor input $P_g = 20500 + 854.2 = 21354.2\\text{ W}$. Stator input $P_{\\text{in}} = 21354.2 + 1200 = 22554.2\\text{ W}$. Overall efficiency $\\eta = \\frac{20000}{22554.2} \\times 100 \\approx 88.68\\%$.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'Distinguish between a synchronous motor and an induction motor in terms of speed-load behavior, excitation, and power factor capability.',
            difficulty: 'Exam-Level',
            hint: 'Compare constant speed $N_s$ with DC field excitation vs. lagging slip speed $N_r < N_s$.',
            solution: 'An **induction motor** is singly excited (AC on stator only), always draws lagging magnetizing current, runs slightly below $N_s$ with speed drooping as load rises, and is self-starting. A **synchronous motor** is doubly excited (AC stator + DC rotor field), runs strictly at constant synchronous speed $N_s$ regardless of load (up to pull-out torque), is NOT inherently self-starting, and can operate at lagging, unity, or **leading power factor** (acting as a synchronous condenser when over-excited).',
            examTag: 'end-sem',
          },
        ],
      },
    ],
  },
  {
    id: 'hul102',
    code: 'HUL102',
    name: 'Social Science',
    type: 'HM',
    ltp: [2, 0, 0],
    credits: 2,
    departmentId: 'common',
    semesterNumber: 2,
    topics: [
      {
        id: 'hul102-society-technology-and-ethics',
        title: 'Society, Technology and Ethics',
        order: 1,
        estimatedTime: 55,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'How a handful of tech companies control billions of minds every day | Tristan Harris',
            embedUrl: 'https://www.youtube-nocookie.com/embed/6kPHnl-RsVI',
            fallbackUrl: 'https://www.youtube.com/watch?v=6kPHnl-RsVI',
            duration: '17:01',
            instructor: 'Tristan Harris (TED)',
          },
          {
            platform: 'YouTube',
            title: "How I'm fighting bias in algorithms | Joy Buolamwini",
            embedUrl: 'https://www.youtube-nocookie.com/embed/UG_X_7g63rY',
            fallbackUrl: 'https://www.youtube.com/watch?v=UG_X_7g63rY',
            duration: '08:44',
            instructor: 'Joy Buolamwini (TEDxBeaconStreet)',
          },
        ],
        lectureNotes: `## Science, Technology, and Society (STS)

Technology is never developed in a social vacuum; rather, technology and society **co-evolve** (social construction of technology vs. technological determinism). While industrial and digital revolutions have multiplied productivity, healthcare access, and connectivity, they also reshape labor markets, privacy norms, environmental sustainability, and power hierarchies.

### Normative Ethical Frameworks for Engineers

When confronted with conflicting technical, commercial, and societal obligations, engineers evaluate decisions through four classical ethical lenses:

1. **Utilitarianism (Consequentialism):** Choose the action producing the greatest net benefit over harm for all affected stakeholders (cost-benefit and risk-benefit analysis, while guarding against sacrificing minority rights).
2. **Deontology (Duty Ethics):** Actions are intrinsically right or wrong regardless of outcome; obey universal moral duties and respect human autonomy (*Kant's Categorical Imperative*: never treat people merely as means).
3. **Virtue Ethics:** Focuses on cultivating moral character traits—honesty, courage, accountability, and professional integrity.
4. **Rights Ethics:** Protects fundamental human rights (life, privacy, informed consent, safety) against infringement even if violating them appears commercially expedient.

### Engineering Ethics, Safety, and Algorithmic Accountability

Professional engineering codes (IEEE, ASME, IEI) place a **paramount obligation** on public health, safety, and welfare—superseding employer loyalty or commercial deadlines.

- **Risk, Informed Consent, and Whistleblowing:** Acceptable engineering risk requires transparent communication and informed consent by affected communities. Internal **whistleblowing** escalates unresolved safety hazards through organizational channels; external whistleblowing (to regulators/public) is ethically justified when grave public harm is imminent and internal channels fail (e.g., Space Shuttle *Challenger* O-ring warnings).
- **Digital & AI Ethics:** Algorithmic decision systems (hiring, credit scoring, facial recognition) can amplify historical biases present in training datasets. Responsible engineering requires **algorithmic fairness, explainability, data minimization, privacy-by-design**, and human-in-the-loop oversight.
- **Sustainable Development & Environmental Stewardship:** Engineering must respect **intergenerational equity** (Brundtland definition: meeting present needs without compromising future generations), circular economy principles, e-waste reduction, and life-cycle assessment (LCA).

#### Case Study Summary: Informed Engineering Dissent

When quality-control data reveals structural fatigue below safety factor thresholds before a bridge or software release, an engineer using **deontology** and **IEEE/IEI codes** refuses to sign off on unsafe tolerances, documents empirical test failures, proposes design mitigation, and escalates through formal ethics/safety review rather than yielding to schedule pressure.`,
        quickFormulas: `- **Utilitarian Criterion:** Maximize $\\sum \\text{Benefits} - \\sum \\text{Harms}$ across *all* stakeholders
- **Deontological Test:** Universalizability + treating persons as ends, never merely as tools
- **Brundtland Sustainability:** Present needs met without compromising future generations
- **Risk Definition:** $\\text{Risk} = \\text{Probability of Failure} \\times \\text{Severity of Consequence}$
- **Engineering Code Priority:** Public safety & welfare $>$ Employer/client interest $>$ Personal gain`,
        questions: [
          {
            id: 1,
            text: 'Distinguish between **technological determinism** and the **social construction of technology (SCOT)**.',
            difficulty: 'Easy',
            hint: 'Compare one-way impact of tech on society vs. mutual shaping by social values and economics.',
            solution: 'Technological determinism claims that technological change autonomously drives social structure and culture. Conversely, SCOT argues that human values, economic incentives, politics, and cultural norms actively shape which technologies are designed, funded, and adopted.',
            examTag: 'sessional-1',
          },
          {
            id: 2,
            text: 'What is the paramount duty stated in engineering codes of ethics such as IEEE and Institution of Engineers (India)?',
            difficulty: 'Easy',
            hint: 'Think about who comes first when employer pressure conflicts with public safety.',
            solution: 'Engineers must hold paramount the **safety, health, and welfare of the public** and strive to comply with principles of sustainable development—taking precedence over loyalty to an employer or profit.',
            examTag: 'sessional-1',
          },
          {
            id: 3,
            text: 'Define **conflict of interest** in engineering practice and give one concrete example.',
            difficulty: 'Easy',
            hint: 'Consider situations where secondary financial/personal ties could impair objective judgment.',
            solution: 'A conflict of interest arises when an engineer\'s personal, financial, or external relationships could compromise (or appear to compromise) impartial professional judgment. Example: an engineer specifying a vendor\'s components for a public project while secretly owning shares in that vendor.',
            examTag: 'sessional-1',
          },
          {
            id: 4,
            text: 'What is **algorithmic bias**, and how can facial recognition or hiring models become discriminatory without explicit malicious code?',
            difficulty: 'Easy',
            hint: 'Think about skewed historical training datasets.',
            solution: 'Algorithmic bias occurs when software systematically produces unfair outcomes for particular groups. Even without biased rules, ML models trained on unrepresentative or historically prejudiced datasets (e.g., under-sampling darker skin tones or female applicants) reproduce and amplify those disparities.',
            examTag: 'sessional-1',
          },
          {
            id: 5,
            text: 'State the three pillars of **sustainable development**.',
            difficulty: 'Easy',
            hint: 'Also known as the "Triple Bottom Line".',
            solution: 'The three pillars are **Environmental sustainability** (ecological integrity and resource stewardship), **Social equity** (health, justice, inclusivity), and **Economic viability** (sustainable livelihoods and innovation).',
            examTag: 'sessional-1',
          },
          {
            id: 6,
            text: 'Compare how a **utilitarian** and a **deontologist** would evaluate concealing a rare ($0.01\\%$) fatal brake defect to avoid an expensive vehicle recall.',
            difficulty: 'Medium',
            hint: 'Contrast cost-benefit arithmetic with universal moral duty and respect for human life.',
            solution: 'A naive cost-benefit calculation might weigh recall cost against legal settlements, though true utilitarianism accounting for severe human suffering still condemns concealment. **Deontology** unequivocally forbids concealment regardless of cost, because risking unconsenting lives treats customers merely as means to corporate profit.',
            examTag: 'sessional-1',
          },
          {
            id: 7,
            text: 'Under what ethical conditions is **external whistleblowing** justified for an engineer?',
            difficulty: 'Medium',
            hint: 'Recall Richard De George\'s criteria: severity of harm, internal reporting exhausted, documented evidence, and realistic prospect of preventing harm.',
            solution: 'External whistleblowing is ethically justified when: (1) the product/project poses serious, foreseeable harm to the public; (2) the engineer has reported concerns internally and exhausted organizational remedies; (3) documented, verifiable technical evidence exists; and (4) external disclosure has a reasonable chance of preventing harm.',
            examTag: 'sessional-1',
          },
          {
            id: 8,
            text: 'Explain **planned obsolescence** and analyze why it poses ethical and environmental concerns.',
            difficulty: 'Medium',
            hint: 'Think about non-replaceable glued batteries, software throttling, and e-waste.',
            solution: 'Planned obsolescence is deliberately designing products with artificially short lifespans or unrepairable components to force frequent repurchases. Ethically, it deceives consumers and erodes trust; environmentally, it accelerates raw-material depletion and toxic **e-waste** accumulation.',
            examTag: 'sessional-1',
          },
          {
            id: 9,
            text: 'What is the **attention economy** (discussed by Tristan Harris), and what ethical design responsibilities follow for software engineers?',
            difficulty: 'Medium',
            hint: 'Consider persuasive dark patterns, infinite scroll, and dopamine-driven engagement vs. user autonomy.',
            solution: 'In the attention economy, platforms monetize user screen time through persuasive design (variable rewards, outrage amplification, infinite scroll), eroding mental health and civic discourse. Ethical software engineering favors **humane design**: respecting user intent, transparency, friction against addiction, and algorithmic accountability.',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'Explain **informed consent** in engineering and digital platforms, and why clickwrap "Terms of Service" often fail this standard.',
            difficulty: 'Medium',
            hint: 'Informed consent requires comprehension, voluntariness, and genuine alternatives.',
            solution: 'Informed consent requires that affected individuals understand the nature, risks, and alternatives of a technology and voluntarily accept them. Multi-thousand-word legalistic Terms of Service paired with "accept-or-be-locked-out" choices violate comprehension and voluntariness.',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'Distinguish between **intellectual property** mechanisms: Patents, Copyrights, and Trade Secrets, and note an ethical tension in each.',
            difficulty: 'Medium',
            hint: 'Compare public disclosure for 20-year monopoly (patent) vs. secrecy vs. open-source/access to essential medicines.',
            solution: '**Patents** grant temporary monopoly (~20 yrs) for novel inventions in exchange for public disclosure; **Copyrights** protect creative expression/code; **Trade Secrets** protect confidential formulas indefinitely without disclosure. Ethical tensions arise when excessive patenting restricts life-saving medicines or locks down repairability.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'Analyze the ethical failures behind the **Bhopal Gas Tragedy (1984)** from the perspective of engineering risk management and corporate accountability.',
            difficulty: 'Exam-Level',
            hint: 'Address disabled safety systems, cost-cutting maintenance deferrals, inadequate emergency warnings, and double standards.',
            solution: 'At Union Carbide India Ltd., multiple safety barriers were simultaneously compromised: refrigeration for MIC tanks was shut off to save costs, the flare tower and vent-gas scrubber were non-operational/undersized, instruments gave unreliable readings, and community emergency protocols were absent. It demonstrates the catastrophic failure of **defense-in-depth**, **safety-culture erosion**, and applying lower safety standards in developing regions than in home facilities.',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'Evaluate the **Digital Divide** in India and propose three socio-technical measures to make emerging AI/digital infrastructure equitable.',
            difficulty: 'Exam-Level',
            hint: 'Consider rural connectivity, vernacular language interfaces, assistive accessibility, and digital literacy.',
            solution: 'The digital divide reflects unequal access to broadband, devices, affordability, and digital literacy across urban/rural, gender, and income lines. Equitable measures include: (1) subsidizing last-mile public Wi-Fi/broadband and low-cost devices; (2) designing **vernacular, voice-first, offline-capable** interfaces (like Bhashini) so literacy/English isn\'t a barrier; and (3) embedding accessible design (WCAG) and community digital literacy centers.',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'How does **Life-Cycle Assessment (LCA)** help prevent "greenwashing" in evaluating electric vehicles or biodegradable plastics?',
            difficulty: 'Exam-Level',
            hint: 'Compare tailpipe emissions alone vs. cradle-to-grave resource extraction, manufacturing, grid mix, and end-of-life disposal.',
            solution: 'LCA quantifies environmental impacts across all stages—raw material extraction, manufacturing, transport, operational use, and end-of-life recycling/disposal. For example, an EV charged entirely on coal power or a "compostable" plastic requiring industrial $60^\\circ\\text{C}$ digesters unavailable locally looks green only if one ignores upstream/downstream stages. LCA prevents selective framing.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'A junior engineer discovers that a municipal water-filtration controller logs clean readings during brief sensor dropouts instead of flagging faults. Apply a structured ethical decision-making workflow to resolve this.',
            difficulty: 'Exam-Level',
            hint: 'Follow: identify facts/stakeholders $\\to$ evaluate ethical frameworks $\\to$ list options $\\to$ document and escalate safely.',
            solution: '1) **Facts & Stakeholders:** Silent sensor masking risks exposing citizens to contaminated water. 2) **Frameworks:** Utilitarianism (potential mass illness far outweighs delay cost), Deontology/Code (duty to honesty and public safety forbids falsified telemetry). 3) **Action:** Document reproducible bug logs, write a clean fail-safe patch flagging sensor faults, present risk evidence to the engineering lead/manager, and escalate to safety/ethics compliance if suppressed.',
            examTag: 'end-sem',
          },
        ],
      },
      {
        id: 'hul102-indian-constitution-and-governance',
        title: 'Indian Constitution and Governance',
        order: 2,
        estimatedTime: 55,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Samvidhaan - Episode 1: The Making of the Indian Constitution | Sansad TV',
            embedUrl: 'https://www.youtube-nocookie.com/embed/0U9KDQnIsNk',
            fallbackUrl: 'https://www.youtube.com/watch?v=0U9KDQnIsNk',
            duration: '57:50',
            instructor: 'Sansad TV (Rajya Sabha TV)',
          },
          {
            platform: 'YouTube',
            title: 'Samvidhaan - Episode 2: Making of the Constitution | Sansad TV',
            embedUrl: 'https://www.youtube-nocookie.com/embed/TVz6qKbYBmE',
            fallbackUrl: 'https://www.youtube.com/watch?v=TVz6qKbYBmE',
            duration: '58:42',
            instructor: 'Sansad TV (Rajya Sabha TV)',
          },
        ],
        lectureNotes: `## Making of the Constitution and the Preamble

Drafted by the **Constituent Assembly** (chaired by Dr. Rajendra Prasad, with the **Drafting Committee** chaired by Dr. B. R. Ambedkar), the Constitution of India was adopted on **26 November 1949** and came into force on **26 January 1950**.

The **Preamble** encapsulates its constitutional philosophy: establishing India as a **Sovereign, Socialist, Secular, Democratic Republic** (with *Socialist, Secular, and Integrity* added by the **42nd Amendment, 1976**) committed to securing **Justice** (social, economic, political), **Liberty** (thought, expression, belief, faith, worship), **Equality** (status and opportunity), and **Fraternity** (dignity of the individual and unity of the nation).

### Fundamental Rights, Directive Principles, and Fundamental Duties

- **Fundamental Rights (Part III, Articles 12–35):** Justiciable rights enforceable by the Supreme Court (Art. 32) and High Courts (Art. 226) via writs (*Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto*). Grouped into six categories:
  1. Right to Equality (Art. 14–18)
  2. Right to Freedom (Art. 19–22, including Art. 21 Right to Life & Personal Liberty and Art. 21A Right to Education)
  3. Right against Exploitation (Art. 23–24)
  4. Right to Freedom of Religion (Art. 25–28)
  5. Cultural & Educational Rights (Art. 29–30)
  6. Right to Constitutional Remedies (Art. 32 — called the *"heart and soul"* by Dr. Ambedkar).
- **Directive Principles of State Policy (DPSP, Part IV, Articles 36–51):** Non-justiciable socio-economic guidelines for governance (e.g., uniform civil code Art. 44, village panchayats Art. 40, environmental protection Art. 48A, equal pay for equal work).
- **Fundamental Duties (Part IVA, Article 51A):** Added via the **42nd Amendment (1976)** (Swaran Singh Committee), listing 11 civic duties including respecting the Constitution, protecting public property, safeguarding the environment, and **developing scientific temper, humanism, and the spirit of inquiry (Art. 51A(h))**.

### Federalism, Separation of Powers, and Local Governance

India operates a **parliamentary federal system** with a strong Centre (*quasi-federal*):
- **Union Executive & Legislature:** President (constitutional head), Prime Minister & Council of Ministers (collectively responsible to the **Lok Sabha**), and bicameral Parliament (**Rajya Sabha** + **Lok Sabha**).
- **Division of Powers (7th Schedule):** **Union List** (defense, foreign affairs, railways), **State List** (police, public health, agriculture), and **Concurrent List** (education, forests, criminal law — Union law prevails in conflict).
- **Independent Judiciary & Basic Structure Doctrine:** Supreme Court acts as guardian of the Constitution via **Judicial Review**. In *Kesavananda Bharati (1973)*, Parliament's amending power (Art. 368) was held not to extend to destroying the **Basic Structure** (supremacy of Constitution, rule of law, federalism, secularism, judicial review).
- **Decentralized Governance:** **73rd Amendment (1992)** institutionalized three-tier **Panchayati Raj** (Part IX), and **74th Amendment (1992)** institutionalized **Urban Local Bodies / Municipalities** (Part IXA), bringing grassroots democracy to local communities.

#### Relevance to Engineers and Citizens

Article 51A(h) explicitly obliges citizens to cultivate **scientific temper**; public-sector and infrastructure engineers routinely interface with statutory bodies, environmental clearances (Art. 21 right to clean environment, Art. 48A), Right to Information (RTI Act 2005), and Intellectual Property / IT governance laws.`,
        quickFormulas: `- **Adoption vs. Enforcement:** Adopted **26 Nov 1949**; Effective **26 Jan 1950**
- **Part III (Art. 12–35):** Fundamental Rights (**justiciable** via Art. 32 / Art. 226)
- **Part IV (Art. 36–51):** DPSPs (**non-justiciable** socio-economic ideals)
- **Part IVA (Art. 51A):** 11 Fundamental Duties (Art. 51A(h): Scientific Temper)
- **Key Amendments:** 42nd (1976: Socialist/Secular, Duties), 44th (1978: Property moved to Art. 300A), 73rd/74th (1992: Panchayats/Municipalities), 86th (2002: Art. 21A RTE)`,
        questions: [
          {
            id: 1,
            text: 'Distinguish between the date of **adoption** and the date of **commencement** of the Indian Constitution, and explain the historical reason for choosing 26 January.',
            difficulty: 'Easy',
            hint: 'Recall the 1930 Purna Swaraj resolution.',
            solution: 'The Constitution was adopted by the Constituent Assembly on **26 November 1949** (celebrated as Constitution Day) and came into full force on **26 January 1950** (Republic Day) to commemorate the **26 January 1930** *Purna Swaraj* (Complete Independence) declaration by the Indian National Congress at Lahore.',
            examTag: 'sessional-1',
          },
          {
            id: 2,
            text: 'Which three words were inserted into the Preamble by the **42nd Constitutional Amendment Act, 1976**?',
            difficulty: 'Easy',
            hint: 'Two describe the nature of the state, and one describes national unity.',
            solution: 'The 42nd Amendment inserted **Socialist**, **Secular** (between *Sovereign* and *Democratic*), and **Integrity** (into *unity and integrity of the Nation*).',
            examTag: 'sessional-1',
          },
          {
            id: 3,
            text: 'Why did Dr. B. R. Ambedkar call **Article 32** the "heart and soul" of the Indian Constitution?',
            difficulty: 'Easy',
            hint: 'A right without a remedy is hollow; Art. 32 empowers citizens to petition the Supreme Court directly.',
            solution: 'Article 32 guarantees the **Right to Constitutional Remedies**, empowering any citizen whose Fundamental Rights are violated to move the Supreme Court directly for enforcement through five writs (*Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto*). Without Art. 32, Fundamental Rights would be unenforceable promises.',
            examTag: 'sessional-1',
          },
          {
            id: 4,
            text: 'What is the fundamental difference between **Fundamental Rights (Part III)** and **Directive Principles of State Policy (Part IV)**?',
            difficulty: 'Easy',
            hint: 'Compare court enforceability (justiciability) and negative vs. positive obligations on the State.',
            solution: '**Fundamental Rights** are **justiciable** (enforceable in courts), largely place *negative* restraints preventing the State from infringing individual liberties, and ensure political democracy. **DPSPs** are **non-justiciable** guidelines setting *positive* socio-economic goals for legislation to achieve a welfare state.',
            examTag: 'sessional-1',
          },
          {
            id: 5,
            text: 'Name the three lists in the **Seventh Schedule** of the Constitution and explain which law prevails in case of conflict on the Concurrent List.',
            difficulty: 'Easy',
            hint: 'Union, State, Concurrent; check Article 254.',
            solution: 'The Seventh Schedule divides legislative subjects into the **Union List** (Parliament only), **State List** (State legislatures), and **Concurrent List** (both Parliament and States). Under Article 254, if a State law conflicts with a Central law on a Concurrent List subject, the **Union law prevails** (unless the State law received Presidential assent).',
            examTag: 'sessional-1',
          },
          {
            id: 6,
            text: 'Explain the five constitutional **writs** (*Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto*) briefly.',
            difficulty: 'Medium',
            hint: 'Match each Latin phrase to unlawful detention, public duty, stopping/quashing lower court orders, and usurped public office.',
            solution: '1) **Habeas Corpus** ("to have the body"): orders release of an illegally detained person. 2) **Mandamus** ("we command"): directs a public official/body to perform a legal duty. 3) **Prohibition**: stops a lower court/tribunal from exceeding jurisdiction. 4) **Certiorari**: quashes an illegal order already passed by a lower court/tribunal. 5) **Quo Warranto** ("by what authority"): challenges a person\'s legal right to hold a public office.',
            examTag: 'sessional-1',
          },
          {
            id: 7,
            text: 'What is **Article 51A(h)**, and why is it particularly significant for students of science and engineering?',
            difficulty: 'Medium',
            hint: 'Recall the Fundamental Duty concerning scientific temper.',
            solution: 'Article 51A(h) states that it is the duty of every citizen to *"develop the scientific temper, humanism and the spirit of inquiry and reform."* For engineers, it constitutionally anchors evidence-based reasoning, critical inquiry, rejection of superstition, and socially humane innovation.',
            examTag: 'sessional-1',
          },
          {
            id: 8,
            text: 'Explain the **Basic Structure Doctrine** established in *Kesavananda Bharati v. State of Kerala (1973)*.',
            difficulty: 'Medium',
            hint: 'Contrast Parliament\'s amending power under Art. 368 with judicial protection of foundational constitutional principles.',
            solution: 'In *Kesavananda Bharati (1973)*, a 13-judge Supreme Court bench ruled that while Parliament can amend any part of the Constitution (including Fundamental Rights) under Article 368, it **cannot alter or destroy the "Basic Structure"** of the Constitution—such as constitutional supremacy, secularism, democracy, federalism, separation of powers, and judicial review.',
            examTag: 'sessional-1',
          },
          {
            id: 9,
            text: 'How has the Supreme Court expanded **Article 21 (Right to Life and Personal Liberty)** to include environmental and digital/privacy rights?',
            difficulty: 'Medium',
            hint: 'Mention *Maneka Gandhi* ("due process"), clean air/water rulings, and *Puttaswamy (2017)*.',
            solution: 'Since *Maneka Gandhi v. Union of India (1978)*, Art. 21 means life with *human dignity* under fair, just, and reasonable law. The Court has read into Art. 21 the **right to a clean and pollution-free environment** (*M. C. Mehta* cases), livelihood, shelter, speedy trial, and—in *K. S. Puttaswamy v. Union of India (2017)*—the **Fundamental Right to Privacy**, directly governing digital data protection.',
            examTag: 'end-sem',
          },
          {
            id: 10,
            text: 'Compare the powers and composition of the **Lok Sabha** and the **Rajya Sabha** in India\'s parliamentary system.',
            difficulty: 'Medium',
            hint: 'Consider direct vs. indirect election, tenure, Money Bills (Art. 110), and executive accountability.',
            solution: '**Lok Sabha** (House of the People) is directly elected for 5 years; the Council of Ministers is collectively responsible *only* to it, and it holds decisive authority over **Money Bills**. **Rajya Sabha** (Council of States) is a permanent house (1/3rd retire every 2 years) elected indirectly by State MLAs, representing federal state interests and possessing special powers under Art. 249 and Art. 312 (All-India Services).',
            examTag: 'end-sem',
          },
          {
            id: 11,
            text: 'What major changes did the **73rd and 74th Constitutional Amendments (1992)** introduce to Indian governance?',
            difficulty: 'Medium',
            hint: 'Think about the third tier of democracy: rural Panchayats and urban Municipalities.',
            solution: 'They gave constitutional status to grassroots local self-government: the **73rd Amendment** added Part IX and the **11th Schedule** (29 subjects) for three-tier **Panchayati Raj** institutions, while the **74th Amendment** added Part IXA and the **12th Schedule** (18 subjects) for **Municipalities**, mandating regular 5-year elections, State Finance/Election Commissions, and at least one-third seat reservation for women.',
            examTag: 'end-sem',
          },
          {
            id: 12,
            text: 'Explain why India is often described as **quasi-federal** ("a federal system with a unitary bias"), citing three unitary and three federal features.',
            difficulty: 'Exam-Level',
            hint: 'Check dual polity, written Constitution, independent SC vs. single citizenship, emergency provisions, Governor\'s role.',
            solution: '**Federal features:** (1) Dual government (Union + States), (2) Written supreme Constitution dividing powers via the 7th Schedule, (3) Independent Supreme Court adjudicating Centre-State disputes. **Unitary features:** (1) Single citizenship and unified judiciary, (2) Emergency provisions (Arts. 352, 356, 360) allowing central takeover, (3) Appointment of Governors by the Centre and strong Union residuary powers (Art. 248).',
            examTag: 'end-sem',
          },
          {
            id: 13,
            text: 'How does the **Right to Information (RTI) Act, 2005** strengthen democratic governance, and how does it derive from Fundamental Rights?',
            difficulty: 'Exam-Level',
            hint: 'Link transparency/accountability to Article 19(1)(a) Freedom of Speech and Expression.',
            solution: 'The Supreme Court recognized the citizen\'s right to know as implicit in **Article 19(1)(a)** (freedom of speech and expression). The **RTI Act, 2005** operationalizes this by requiring public authorities to proactively disclose records and answer citizen information requests within 30 days (48 hours if life/liberty is involved), curbing corruption and empowering engineers/citizens to audit public infrastructure works.',
            examTag: 'end-sem',
          },
          {
            id: 14,
            text: 'Discuss the constitutional provisions governing **Environmental Protection** in India across Fundamental Rights, DPSPs, and Fundamental Duties.',
            difficulty: 'Exam-Level',
            hint: 'Connect Article 21, Article 48A, and Article 51A(g).',
            solution: 'India is among the few nations embedding environmental protection across all three pillars: (1) **Article 48A (DPSP)**, added by the 42nd Amendment, directs the State to protect and improve the environment and safeguard forests/wildlife; (2) **Article 51A(g) (Fundamental Duty)** requires every citizen to protect forests, lakes, rivers, and wildlife and have compassion for living creatures; (3) **Article 21** judicial interpretation makes pollution-free air and water an enforceable Fundamental Right.',
            examTag: 'end-sem',
          },
          {
            id: 15,
            text: 'Examine the role of **Public Interest Litigation (PIL)** in advancing social justice in India, and note one concern regarding its misuse.',
            difficulty: 'Exam-Level',
            hint: 'Explain relaxation of *locus standi* (anyone can petition for marginalized groups) vs. frivolous petitions / judicial overreach.',
            solution: 'Pioneered in the late 1970s–80s (Justices P. N. Bhagwati and V. R. Krishna Iyer), **PIL** relaxes *locus standi*, allowing any public-spirited citizen or NGO to approach High Courts or the Supreme Court on behalf of disadvantaged groups unable to afford litigation—yielding landmark rulings on bonded labor, prison reform, environmental cleanup, and RTI. However, excessive or politically motivated PILs can clog court dockets and blur separation of powers into judicial overreach into executive policy.',
            examTag: 'end-sem',
          },
        ],
      },
    ],
  },
];
