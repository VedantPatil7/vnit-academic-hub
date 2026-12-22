import type { Subject } from '@/data/schema';

export const cseSemester6: Subject[] = [
  {
    id: 'csl315',
    code: 'CSL315',
    name: 'DBMS',
    type: 'DC',
    ltp: [3, 0, 2],
    credits: 4,
    departmentId: 'cse',
    semesterNumber: 6,
    topics: [
      {
        id: 'csl315-er-relational',
        title: 'ER & Relational Model',
        order: 1,
        estimatedTime: 55,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Lec-16: Introduction to ER model | ER Model क्या है',
            embedUrl: 'https://www.youtube.com/embed/gbVev8RuZLg?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=gbVev8RuZLg',
            duration: '8:32',
            instructor: 'Gate Smashers',
          },
          {
            platform: 'YouTube',
            title: 'Keys in RDBMS',
            embedUrl: 'https://www.youtube.com/embed/_UZLrD_R0T4?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=_UZLrD_R0T4',
            duration: '22:49',
            instructor: 'Neso Academy',
          },
        ],
        lectureNotes: `### Database Architecture & Data Independence
A **Database Management System (DBMS)** organizes interrelated data using the **Three-Schema Architecture** (ANSI/SPARC):
1. **External (View) Level**: Tailored user/application views hiding sensitive or irrelevant columns.
2. **Conceptual (Logical) Level**: Global schema of entities, attributes, relationships, and integrity constraints.
3. **Physical (Internal) Level**: Storage structures (heap files, B+ trees, hash buckets, compression).

**Logical Data Independence** allows modifying the conceptual schema without rewriting external views; **Physical Data Independence** allows changing file/index layouts without altering the conceptual schema.

### Entity–Relationship (ER) & Extended ER (EER) Modeling
- **Strong vs. Weak Entity**: A **weak entity** lacks a complete primary key of its own; it depends on an **identifying owner** through an identifying relationship and has a **partial key** (discriminator, dashed underline).
- **Attributes**: Simple vs. composite, single-valued vs. multivalued (double oval), stored vs. derived (dashed oval).
- **Cardinality & Participation**: $1:1$, $1:N$, $M:N$; **total participation** (double line) requires every entity to participate in at least one relationship instance.
- **ER-to-Relational Reduction Rules**:
  - Strong entity $E$ $\\to$ table $E$ with primary key $\\text{PK}(E)$.
  - Weak entity $W$ owned by $E$ $\\to$ table $W$ with $\\text{PK}(E) \\cup \\text{partial\\_key}(W)$ and \`ON DELETE CASCADE\`.
  - $1:N$ relationship: Fold the \`1\`-side primary key as a foreign key into the \`N\`-side table (minimizing tables). If participation on \`N\` is total, enforce \`NOT NULL\`.
  - $M:N$ relationship $R(A, B)$: Must create a **separate junction relation** with composite primary key $(\\text{PK}(A), \\text{PK}(B))$.
  - Multivalued attribute $M$ of $E$: Separate table $(\\text{PK}(E), M)$ with composite key $(\\text{PK}(E), M)$.

### Relational Model, Keys & Relational Algebra
A relation $r(R)$ is a subset of $D_1 \\times D_2 \\times \\dots \\times D_n$, where **Superkey** $\\supseteq$ **Candidate Key** (minimal superkey) $\\ni$ **Primary Key**.
- **Core Relational Algebra Operators**:
  - **Selection** $\\sigma_p(r)$ (filters rows), **Projection** $\\pi_L(r)$ (selects columns, removes duplicates), **Rename** $\\rho_x(r)$.
  - **Set operators** (union-compatible): Union $r \\cup s$, Intersection $r \\cap s$, Set Difference $r - s$.
  - **Cartesian Product** $r \\times s$, **Natural Join** $r \\bowtie s = \\pi_{\\text{attrs}}( \\sigma_{r.A = s.A}(r \\times s) )$, **Division** $r \\div s$ (universal quantification: *"for all"* queries):
$$r \\div s = \\pi_{R - S}(r) - \\pi_{R - S}\\Big((\\pi_{R - S}(r) \\times s) - r\\Big)$$

\`\`\`sql
-- Relational schema derived from Strong Entity (Student), Weak Entity (Guardian), M:N (Enrolls)
CREATE TABLE Student (
    roll_no VARCHAR(12) PRIMARY KEY,
    name    VARCHAR(80) NOT NULL
);

CREATE TABLE Guardian (
    roll_no       VARCHAR(12),
    guardian_name VARCHAR(80),
    phone         VARCHAR(15),
    PRIMARY KEY (roll_no, guardian_name),
    FOREIGN KEY (roll_no) REFERENCES Student(roll_no) ON DELETE CASCADE
);
\`\`\``,
        quickFormulas: `- **Relational Algebra Equivalence**:
  - $\\sigma_{p_1 \\land p_2}(r) \\equiv \\sigma_{p_1}(\\sigma_{p_2}(r))$ (cascade)
  - $\\pi_{L_1}(\\pi_{L_2}(r)) \\equiv \\pi_{L_1}(r)$ if $L_1 \\subseteq L_2$
  - **Selection Pushdown**: $\\sigma_p(r \\bowtie s) \\equiv \\sigma_p(r) \\bowtie s$ when $p$ involves only attributes of $r$
- **Division**: $r(R) \\div s(S)$ ($S \\subseteq R$) returns $t \\in \\pi_{R-S}(r)$ such that $\\forall u \\in s,\\; (t, u) \\in r$
- **ER Table Count Minimization**: Merge $1:1$ (preferring total-participation side) and $1:N$ relationships into the $N$-side entity table; $M:N$ and multivalued attributes always require separate tables`,
        questions: [
          {
            id: 1,
            text: 'Distinguish between **Logical Data Independence** and **Physical Data Independence** in the ANSI/SPARC Three-Schema Architecture.',
            difficulty: 'Easy',
            hint: 'Which boundary does each protect?',
            solution: '**Logical data independence** is the capacity to modify the conceptual (logical) schema (e.g., adding an attribute or splitting a table) without changing external views or application programs. **Physical data independence** is the capacity to change the internal storage structure (e.g., switching from heap files to B+ trees or moving disks) without altering the conceptual schema.',
          },
          {
            id: 2,
            text: 'Define **Superkey**, **Candidate Key**, **Primary Key**, and **Alternate Key** for a relation $R(A, B, C, D)$.',
            difficulty: 'Easy',
            hint: 'Candidate keys are minimal superkeys.',
            solution: 'A **Superkey** is any attribute set $K \\subseteq R$ whose values uniquely identify tuples. A **Candidate Key** is a *minimal* superkey (no proper subset is a superkey). The **Primary Key** is the single candidate key chosen by the DBA (`NOT NULL` and unique). Any remaining candidate keys not chosen as the primary key are **Alternate Keys**.',
          },
          {
            id: 3,
            text: 'What is a **Weak Entity Set** in an ER diagram, and how is it mapped to a relational table?',
            difficulty: 'Easy',
            hint: 'Partial key + owner\'s primary key.',
            solution: 'A **weak entity set** does not have enough attributes to form a primary key on its own; it depends on an **identifying (strong) owner entity** via a total-participation $1:N$ identifying relationship. It maps to a table whose primary key is the composite $(\\text{PK}(\\text{owner}), \\text{partial\\_key})$, with a foreign key referencing the owner (`ON DELETE CASCADE`).',
          },
          {
            id: 4,
            text: 'List the conditions required for two relations $r$ and $s$ to be **union-compatible** for $r \\cup s$, $r \\cap s$, and $r - s$.',
            difficulty: 'Easy',
            hint: 'Arity and column domains.',
            solution: '1. Both relations $r$ and $s$ must have the **same arity** (same number of attributes).\n2. Corresponding $i$-th attributes must have **compatible domains** (same data type family).',
          },
          {
            id: 5,
            text: 'What is **Referential Integrity**, and what actions can a DBMS take when a referenced parent tuple is deleted?',
            difficulty: 'Easy',
            hint: 'Foreign key constraint options in SQL.',
            solution: '**Referential integrity** requires every non-null foreign key value in a referencing relation to match an existing primary/candidate key tuple in the referenced relation. On parent deletion, a DBMS can execute `RESTRICT`/`NO ACTION` (reject), `CASCADE` (delete child rows), `SET NULL`, or `SET DEFAULT`.',
          },
          {
            id: 6,
            text: 'An ER diagram has entity sets $E_1(A_1, A_2)$ and $E_2(B_1, B_2, B_3)$ where $B_3$ is multivalued, connected by a $1:N$ relationship $R$ from $E_1$ to $E_2$ with total participation on $E_2$. What is the **minimum number of tables** needed in relational mapping, and what are their keys?',
            difficulty: 'Medium',
            hint: 'Fold $1:N$ into $E_2$; multivalued attribute $B_3$ needs its own table.',
            solution: '**3 tables** minimum:\n1. `E1(A1 PK, A2)`\n2. `E2(B1 PK, B2, A1 NOT NULL FK -> E1)` (merges $R$ into $E_2$; total participation enforces `A1 NOT NULL`)\n3. `E2_B3(B1 FK -> E2, B3, PK(B1, B3))` (for the multivalued attribute $B_3$).',
          },
          {
            id: 7,
            text: 'Given `Student(sid, sname, dept)` and `Enrolled(sid, cid, grade)`, write a **Relational Algebra** expression to find the names of students **not** enrolled in any course.',
            difficulty: 'Medium',
            hint: 'Compute `sid`s with set difference first, then join with `Student`.',
            solution: '$$\\pi_{\\text{sname}}\\Big(\\big(\\pi_{\\text{sid}}(\\text{Student}) - \\pi_{\\text{sid}}(\\text{Enrolled})\\big) \\bowtie \\text{Student}\\Big)$$\n(Equivalently, $\\pi_{\\text{sname}}(\\text{Student}) - \\pi_{\\text{sname}}(\\text{Student} \\bowtie \\text{Enrolled})$ fails if two students share the same `sname`! Always take difference on `sid` first.)',
          },
          {
            id: 8,
            text: 'Write a **Relational Algebra** expression (without using $\\div$ directly, then with $\\div$) to find `sid` of students enrolled in **all** courses offered by department `\'CSE\'`, given `Course(cid, dept)` and `Enrolled(sid, cid)`.',
            difficulty: 'Medium',
            hint: 'Project `Enrolled(sid, cid)` and divide by CSE `cid`s.',
            solution: 'With division:\n$$\\text{CSE\\_Courses} = \\pi_{\\text{cid}}(\\sigma_{\\text{dept}=\'\\text{CSE}\'}(\\text{Course}))$$\n$$\\text{Result} = \\pi_{\\text{sid}, \\text{cid}}(\\text{Enrolled}) \\div \\text{CSE\\_Courses}$$\nWithout $\\div$ (using $\\pi, \\times, -$):\n$$\\text{All\\_Sids} = \\pi_{\\text{sid}}(\\text{Enrolled})$$\n$$\\text{Result} = \\text{All\\_Sids} - \\pi_{\\text{sid}}\\Big((\\text{All\\_Sids} \\times \\text{CSE\\_Courses}) - \\pi_{\\text{sid}, \\text{cid}}(\\text{Enrolled})\\Big)$$',
          },
          {
            id: 9,
            text: 'Given relation $R(A, B)$ with $m$ tuples and $S(B, C)$ with $n$ tuples where $B$ is a foreign key in $S$ referencing primary key $B$ in $R$ (and $S.B$ is `NOT NULL`), what are the minimum and maximum possible sizes of $R \\bowtie S$?',
            difficulty: 'Medium',
            hint: 'Every tuple in $S$ matches exactly one tuple in $R$!',
            solution: 'Because $S.B$ is a non-null foreign key referencing primary key $R.B$, **each tuple in $S$ joins with at most 1 (in fact, exactly 1) tuple in $R$**. Therefore, $|R \\bowtie S| = |S| = \\mathbf{n}$ (both minimum and maximum are exactly $n$).',
          },
          {
            id: 10,
            text: 'How are **Specialization / Generalization** (`ISA` hierarchies) in an EER diagram converted into relational tables? Compare the 3 standard strategies.',
            difficulty: 'Medium',
            hint: 'ER approach vs. single-table-with-nulls vs. concrete-subclasses-only.',
            solution: '1. **Class Table Inheritance (ER style)**: Create a superclass table $S(\\text{PK}, \\dots)$ and one table per subclass $C_i(\\text{PK}, \\dots)$ with FK to $S$. Clean, no nulls, works for overlapping/partial, requires joins.\n2. **Single Table Inheritance (One table for whole hierarchy)**: Merge all attributes into one table with a `type` discriminator. Fast (no joins), but wastes space with `NULL`s.\n3. **Concrete Table Inheritance (Subclasses only)**: Only create tables for subclasses, duplicating superclass attributes. Only valid when covering/total (`complete`), problematic if overlapping.',
          },
          {
            id: 11,
            text: 'Consider a ternary relationship $R(A, B, C)$ where $A, B, C$ are entities with keys $a, b, c$. Suppose the constraint is that **for each $(A, B)$ pair, there is at most one $C$** (and similarly each $(B, C)$ has at most one $A$). Why can a ternary relationship **not** always be replaced losslessly by three binary relationships $R_{AB}, R_{BC}, R_{AC}$?',
            difficulty: 'Exam-Level',
            hint: 'Consider $(a_1, b_1, c_2)$ vs $(a_1, b_1), (b_1, c_1), (a_1, c_1)$ creating phantom triangles.',
            solution: 'If we decompose ternary instances $\\{(a_1, b_1, c_2), (a_1, b_2, c_1), (a_2, b_1, c_1)\\}$ into three binary projections $R_{AB}, R_{BC}, R_{AC}$, taking their natural join $R_{AB} \\bowtie R_{BC} \\bowtie R_{AC}$ generates the **spurious tuple** $(a_1, b_1, c_1)$ that never existed in $R$ (**connection trap**). Also, cardinality arrow constraints on a ternary relationship (e.g., $(A, B) \\to C$) cannot be enforced via binary tables alone; a single ternary table $R(a, b, c)$ with candidate keys $(a, b)$ and $(b, c)$ is required.',
          },
          {
            id: 12,
            text: 'Given `Employee(eid, ename, salary, dept_id)` with $10{,}000$ rows, write a **Relational Algebra** expression to find the **maximum salary** without using aggregate functions ($\`\\mathcal{G}\`$).',
            difficulty: 'Exam-Level',
            hint: 'Subtract all salaries that are strictly smaller than some other salary!',
            solution: 'Let $S = \\pi_{\\text{salary}}(\\text{Employee})$ and $S_1 = \\rho_{\\text{s1}}(S)$, $S_2 = \\rho_{\\text{s2}}(S)$. The salaries that are *not* maximum are those smaller than at least one other salary:\n$$\\text{NonMax} = \\pi_{\\text{s1.salary}}(\\sigma_{\\text{s1.salary} < \\text{s2.salary}}(S_1 \\times S_2))$$\n$$\\text{MaxSalary} = S - \\text{NonMax}$$',
          },
          {
            id: 13,
            text: 'For two relations $R(A, B)$ and $S(B, C)$ where $B$ is **neither** a key in $R$ nor in $S$, prove or disprove: $\\pi_A(R \\bowtie S) = \\pi_A(R)$ when $\\pi_B(R) \\subseteq \\pi_B(S)$, and analyze $|R \\bowtie S|$ bounds.',
            difficulty: 'Exam-Level',
            hint: 'Every tuple in $R$ has its $B$-value matched by at least one tuple in $S$.',
            solution: '**True**: If $\\pi_B(R) \\subseteq \\pi_B(S)$, then for every tuple $(a, b) \\in R$, there exists at least one $(b, c) \\in S$, so $(a, b, c) \\in R \\bowtie S$ and thus $a \\in \\pi_A(R \\bowtie S)$; conversely every $a \\in \\pi_A(R \\bowtie S)$ comes from $R$, so $\\pi_A(R \\bowtie S) = \\pi_A(R)$.\nFor size bounds with $|R|=m, |S|=n$: minimum $|R \\bowtie S| = 0$ (if $\\pi_B(R) \\cap \\pi_B(S) = \\emptyset$); maximum $|R \\bowtie S| = \\mathbf{m \\cdot n}$ (when all tuples in both $R$ and $S$ share a single $B$-value).',
          },
          {
            id: 14,
            text: 'Express **Tuple Relational Calculus (TRC)** for: *"Find names of suppliers who supply every red part"* using `Suppliers(sid, sname)`, `Parts(pid, pname, color)`, and `Catalog(sid, pid, cost)`.',
            difficulty: 'Exam-Level',
            hint: 'Rewrite $\\forall p \\in \\text{Parts}\\; (p.\\text{color}=\'\\text{Red}\' \\implies \\exists c \\in \\text{Catalog}\\dots)$.',
            solution: '$$\\{ t \\mid \\exists s \\in \\text{Suppliers}\\;\\big(t.\\text{sname} = s.\\text{sname} \\land \\forall p \\in \\text{Parts}\\; (p.\\text{color} = \'\\text{Red}\' \\implies \\exists c \\in \\text{Catalog}\\; (c.\\text{sid} = s.\\text{sid} \\land c.\\text{pid} = p.\\text{pid}))\\big) \\}$$\n(Equivalently: $\\neg \\exists p \\in \\text{Parts}\\; (p.\\text{color}=\'\\text{Red}\' \\land \\neg \\exists c \\in \\text{Catalog}\\; (c.\\text{sid}=s.\\text{sid} \\land c.\\text{pid}=p.\\text{pid}))$.)',
          },
          {
            id: 15,
            text: 'Why is **Selection Pushdown** ($\`\\sigma_p(R \\bowtie S) \\equiv \\sigma_p(R) \\bowtie S\`$) critical in query optimization, and when is it **invalid** for an **Outer Join** ($\`R \\mathbin{\\text{⟕}} S\`$)?',
            difficulty: 'Exam-Level',
            hint: 'What happens if predicate $p$ filters NULL-padded attributes of the outer table $S$?',
            solution: 'Selection pushdown shrinks intermediate relation sizes before an expensive join. However, for a **Left Outer Join** $R \\mathbin{\\text{⟕}} S$, pushing a selection $\\sigma_{S.c = 5}(R \\mathbin{\\text{⟕}} S)$ into $S$ as $R \\mathbin{\\text{⟕}} \\sigma_{S.c = 5}(S)$ is **invalid**: in the original query, unmatched $R$ rows have $S.c = \\text{NULL}$ and are **eliminated** by $\\sigma_{S.c=5}$; after pushdown, those $R$ rows still survive the left outer join with `NULL` padding! (Pushing $\\sigma$ on $R$ into $R$ for $R \\mathbin{\\text{⟕}} S$ *is* valid.)',
          },
        ],
      },
      {
        id: 'csl315-sql',
        title: 'SQL',
        order: 2,
        estimatedTime: 60,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Lec-69: SQL Queries and Subqueries (part-3) | Group By clause  | Database Management System',
            embedUrl: 'https://www.youtube.com/embed/apNmMWgFFRg?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=apNmMWgFFRg',
            duration: '9:12',
            instructor: 'Gate Smashers',
          },
          {
            platform: 'YouTube',
            title: 'Lec-50: Introduction to Relational Algebra | Database Management System',
            embedUrl: 'https://www.youtube.com/embed/4YilEjkNPrQ?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=4YilEjkNPrQ',
            duration: '4:24',
            instructor: 'Gate Smashers',
          },
        ],
        lectureNotes: `### SQL Query Evaluation Order vs. Syntax Order
Although an SQL \`SELECT\` statement is written as \`SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY ... LIMIT\`, the **logical execution order** is:
1. **\`FROM\` / \`JOIN\`**: Compute Cartesian product / filtered joins.
2. **\`WHERE\`**: Filter individual rows (cannot reference aggregate aliases or \`COUNT/SUM\`).
3. **\`GROUP BY\`**: Partition surviving rows into groups.
4. **Aggregate evaluation** (\`COUNT\`, \`SUM\`, \`AVG\`, \`MIN\`, \`MAX\`): Note that \`COUNT(*)\` counts NULL rows whereas \`COUNT(col)\` ignores \`NULL\`s!
5. **\`HAVING\`**: Filter groups using aggregate predicates.
6. **\`SELECT\`** (and **Window Functions** \`OVER (PARTITION BY ... ORDER BY ...)\`).
7. **\`DISTINCT\`** $\\to$ **\`ORDER BY\`** $\\to$ **\`LIMIT / OFFSET\`**.

### Three-Valued Logic (\`NULL\` Semantics)
SQL uses Kleene three-valued logic: \`TRUE\`, \`FALSE\`, and \`UNKNOWN\`.
- Any arithmetic or comparison with \`NULL\` (e.g., \`x = NULL\`, \`x <> NULL\`) evaluates to \`UNKNOWN\`. Always use \`IS NULL\` / \`IS NOT NULL\`.
- Truth table: \`TRUE OR UNKNOWN = TRUE\`; \`FALSE AND UNKNOWN = FALSE\`; \`NOT UNKNOWN = UNKNOWN\`.
- **\`WHERE\` Trap with \`NOT IN\`**: If subquery \`S\` returns even a single \`NULL\`, \`x NOT IN S\` evaluates to \`UNKNOWN\` for every row \`x\` and returns **0 rows**! Use \`NOT EXISTS\` instead, which handles \`NULL\` safely.

### Joins, Subqueries & Universal Quantification
- **Inner Join**: Only matching pairs; **Left/Right/Full Outer Join**: Preserves unmatched rows from left/right/both sides with \`NULL\` padding.
- **Correlated Subquery**: Inner query references a column from the outer query and runs conceptually once per outer row (often used with \`EXISTS\`, \`NOT EXISTS\`, or finding the $k$-th highest salary).
- **CTEs (\`WITH\`) & Window Functions**: \`ROW_NUMBER()\`, \`RANK()\`, \`DENSE_RANK()\` compute rankings without collapsing rows like \`GROUP BY\`.

\`\`\`sql
-- Find top-2 highest paid employees per department using DENSE_RANK + CTE
WITH RankedSalaries AS (
    SELECT
        emp_id,
        dept_id,
        salary,
        DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rnk
    FROM Employee
)
SELECT emp_id, dept_id, salary
FROM RankedSalaries
WHERE rnk <= 2;

-- Universal quantification ("students enrolled in ALL CSE courses") via double NOT EXISTS
SELECT s.sid, s.sname
FROM Student s
WHERE NOT EXISTS (
    SELECT c.cid FROM Course c
    WHERE c.dept = 'CSE'
      AND NOT EXISTS (
          SELECT 1 FROM Enrolled e
          WHERE e.sid = s.sid AND e.cid = c.cid
      )
);
\`\`\``,
        quickFormulas: `- **Logical Order**: \`FROM\` $\\to$ \`WHERE\` $\\to$ \`GROUP BY\` $\\to$ \`HAVING\` $\\to$ \`SELECT\` / Window $\\to$ \`DISTINCT\` $\\to$ \`ORDER BY\` $\\to$ \`LIMIT\`
- **Aggregates & NULLs**: \`COUNT(*)\` counts all rows; \`COUNT(col)\`, \`SUM(col)\`, \`AVG(col)\` skip \`NULL\`s ($\`\\text{AVG}(col) = \\frac{\\text{SUM}(col)}{\\text{COUNT}(col)}\`$)
- **\`ANY\` vs \`ALL\`**: \`x > ALL(S)\` $\\equiv x > \\max(S)$; \`x > ANY(S)\` $\\equiv x > \\min(S)$ (empty $S$: \`ALL\` is \`TRUE\`, \`ANY\` is \`FALSE\`)
- **\`NOT IN\` vs \`NOT EXISTS\`**: Prefer \`NOT EXISTS\` whenever the subquery column can be \`NULL\``,
        questions: [
          {
            id: 1,
            text: 'What is the difference between **`WHERE`** and **`HAVING`** clauses in SQL?',
            difficulty: 'Easy',
            hint: 'Before vs. after `GROUP BY`.',
            solution: '`WHERE` filters **individual tuples** *before* grouping and cannot contain aggregate functions (`SUM`, `COUNT`, etc.). `HAVING` filters **groups** *after* `GROUP BY` and aggregate computation.',
          },
          {
            id: 2,
            text: 'What is the difference between **`COUNT(*)`**, **`COUNT(col)`**, and **`COUNT(DISTINCT col)`** when `col` contains `NULL` and duplicate values?',
            difficulty: 'Easy',
            hint: 'Suppose a table has 5 rows with `col` values `(10, 10, 20, NULL, NULL)`.',
            solution: 'For `(10, 10, 20, NULL, NULL)`:\n- `COUNT(*) = 5` (counts all rows, including all-NULL rows).\n- `COUNT(col) = 3` (ignores `NULL`s).\n- `COUNT(DISTINCT col) = 2` (ignores `NULL`s and duplicates, counting `{10, 20}`).',
          },
          {
            id: 3,
            text: 'Contrast **`DELETE`**, **`TRUNCATE`**, and **`DROP`** in SQL.',
            difficulty: 'Easy',
            hint: 'DML vs. DDL, `WHERE` clause, rollback, and schema preservation.',
            solution: '- `DELETE` (DML): Removes selected rows via `WHERE`, logs each row for rollback, fires row triggers, keeps table structure.\n- `TRUNCATE` (DDL): Deallocates all data pages rapidly (minimal logging), resets auto-increment, cannot take `WHERE`, keeps empty table structure.\n- `DROP` (DDL): Permanently removes both data and table schema/indexes/constraints.',
          },
          {
            id: 4,
            text: 'What is the difference between **`UNION`** and **`UNION ALL`**?',
            difficulty: 'Easy',
            hint: 'Duplicate elimination cost.',
            solution: '`UNION` combines two union-compatible result sets and **eliminates duplicate rows** (requiring sorting or hashing). `UNION ALL` retains **all duplicates** and is significantly faster when duplicates are acceptable or impossible.',
          },
          {
            id: 5,
            text: 'Explain SQL **`CHECK`** constraints vs. **`ASSERTION`** / **`TRIGGER`**.',
            difficulty: 'Easy',
            hint: 'Row-level vs. cross-table.',
            solution: 'A `CHECK` constraint validates a predicate on each row upon `INSERT`/`UPDATE` (e.g., `CHECK (salary > 0)`). Cross-table or aggregate invariants use `CREATE ASSERTION` (standard SQL, rarely implemented) or `TRIGGER`s (`BEFORE`/`AFTER INSERT/UPDATE/DELETE`).',
          },
          {
            id: 6,
            text: 'Given `Emp(eid, dept, salary)` with 4 rows: `(1, \'IT\', 100)`, `(2, \'IT\', NULL)`, `(3, \'HR\', 80)`, `(4, \'HR\', 120)`. What does `SELECT dept, AVG(salary), COUNT(salary), COUNT(*) FROM Emp GROUP BY dept` return?',
            difficulty: 'Medium',
            hint: '`AVG` ignores `NULL` in both numerator and denominator!',
            solution: '- For `IT`: `salary` values are `100, NULL` $\\to$ `AVG = 100/1 = 100`, `COUNT(salary) = 1`, `COUNT(*) = 2`.\n- For `HR`: `salary` values are `80, 120` $\\to$ `AVG = 200/2 = 100`, `COUNT(salary) = 2`, `COUNT(*) = 2`.',
          },
          {
            id: 7,
            text: 'Explain why `SELECT * FROM R WHERE R.a NOT IN (SELECT S.a FROM S)` returns **zero rows** when `S.a` contains a single `NULL` value, and rewrite it safely.',
            difficulty: 'Medium',
            hint: 'Expand `x NOT IN (1, NULL)` into `x <> 1 AND x <> NULL`.',
            solution: '`x NOT IN (1, NULL)` evaluates to `(x <> 1) AND (x <> NULL)`. Since `x <> NULL` is `UNKNOWN`, and `TRUE AND UNKNOWN` is `UNKNOWN` (while `FALSE AND UNKNOWN` is `FALSE`), the `WHERE` predicate never evaluates to `TRUE`! Fix:\n```sql\nSELECT * FROM R WHERE NOT EXISTS (SELECT 1 FROM S WHERE S.a = R.a);\n```',
          },
          {
            id: 8,
            text: 'Write an SQL query using a **correlated subquery** (without `LIMIT`/`TOP` or window functions) to find the **3rd highest distinct salary** from `Employee(eid, salary)`.',
            difficulty: 'Medium',
            hint: 'Exactly $2$ distinct salaries are strictly greater than the 3rd highest.',
            solution: '```sql\nSELECT DISTINCT e1.salary\nFROM Employee e1\nWHERE 2 = (\n    SELECT COUNT(DISTINCT e2.salary)\n    FROM Employee e2\n    WHERE e2.salary > e1.salary\n);\n```',
          },
          {
            id: 9,
            text: 'Compare **`RANK()`**, **`DENSE_RANK()`**, and **`ROW_NUMBER()`** on the sorted values `(100, 100, 90, 80)`.',
            difficulty: 'Medium',
            hint: 'How ties and subsequent gaps behave.',
            solution: '- `ROW_NUMBER()`: `1, 2, 3, 4` (arbitrary tie-break)\n- `RANK()`: `1, 1, 3, 4` (leaves a gap after ties)\n- `DENSE_RANK()`: `1, 1, 2, 3` (no gaps after ties)',
          },
          {
            id: 10,
            text: 'When is a SQL **View** **updatable** (`INSERT`/`UPDATE`/`DELETE` allowed directly through the view)?',
            difficulty: 'Medium',
            hint: 'Must map 1-to-1 to rows of a single base table.',
            solution: 'Per SQL standard, a view is generally updatable only if it is defined on a **single base table** with no `DISTINCT`, no `GROUP BY` / `HAVING`, no aggregate/window functions, no `UNION`/`INTERSECT`, and includes all `NOT NULL` columns without defaults (for `INSERT`). Otherwise `INSTEAD OF` triggers are needed.',
          },
          {
            id: 11,
            text: 'Consider `Order(oid, cid, amount)` and `Customer(cid, city)`. Find the **difference** between placing `o.amount > 500` inside the **`ON`** clause vs. inside the **`WHERE`** clause of a **`LEFT JOIN`**:\n```sql\n-- Q1: SELECT c.cid, o.oid FROM Customer c LEFT JOIN Orders o ON c.cid = o.cid AND o.amount > 500;\n-- Q2: SELECT c.cid, o.oid FROM Customer c LEFT JOIN Orders o ON c.cid = o.cid WHERE o.amount > 500;\n```',
            difficulty: 'Exam-Level',
            hint: '`ON` filters right-table matches before NULL-padding; `WHERE` filters after NULL-padding!',
            solution: '- **Q1**: Preserves **all** customers; customers with no orders $> 500$ appear with `o.oid = NULL`.\n- **Q2**: First computes the left join (giving `o.amount = NULL` for unmatched customers), then `WHERE o.amount > 500` evaluates `NULL > 500 = UNKNOWN` and **drops unmatched customers**, silently turning the `LEFT JOIN` into an **`INNER JOIN`**!',
          },
          {
            id: 12,
            text: 'Given `Flight(flno, origin, dest, price)` with directed edges, write a **Recursive CTE (`WITH RECURSIVE`)** in SQL to find all cities reachable from `\'Nagpur\'` with at most $3$ hops along with total price.',
            difficulty: 'Exam-Level',
            hint: 'Anchor term (1 hop) `UNION ALL` recursive step (`hops < 3`).',
            solution: '```sql\nWITH RECURSIVE Reach(city, hops, total_price) AS (\n    SELECT dest, 1, price\n    FROM Flight\n    WHERE origin = \'Nagpur\'\n    UNION ALL\n    SELECT f.dest, r.hops + 1, r.total_price + f.price\n    FROM Reach r\n    JOIN Flight f ON r.city = f.origin\n    WHERE r.hops < 3\n)\nSELECT city, MIN(total_price) AS min_cost\nFROM Reach\nGROUP BY city;\n```',
          },
          {
            id: 13,
            text: 'Given `Sales(dt, amount)` with one row per day, write a single SQL query using window frames to compute a **7-day moving average** (`6` preceding days + current day) ordered by `dt`.',
            difficulty: 'Exam-Level',
            hint: 'Use `ROWS BETWEEN 6 PRECEDING AND CURRENT ROW` (or `RANGE INTERVAL`).',
            solution: '```sql\nSELECT\n    dt,\n    amount,\n    AVG(amount) OVER (\n        ORDER BY dt\n        ROWS BETWEEN 6 PRECEDING AND CURRENT ROW\n    ) AS moving_avg_7d\nFROM Sales;\n```',
          },
          {
            id: 14,
            text: 'Given `Emp(eid, name, dept_id, salary)` and `Dept(dept_id, dname)`, write a query to find departments whose **average salary exceeds the overall company average salary**, AND include departments with 0 employees if needed (state behavior).',
            difficulty: 'Exam-Level',
            hint: '`GROUP BY` + `HAVING AVG(salary) > (SELECT AVG(salary) FROM Emp)`.',
            solution: '```sql\nSELECT d.dept_id, d.dname, AVG(e.salary) AS dept_avg\nFROM Dept d\nJOIN Emp e ON d.dept_id = e.dept_id\nGROUP BY d.dept_id, d.dname\nHAVING AVG(e.salary) > (SELECT AVG(salary) FROM Emp);\n```\n(Note: `INNER JOIN` excludes empty departments; if `LEFT JOIN` were used, `AVG(e.salary)` for empty departments is `NULL`, which still fails `> company_avg` unless wrapped in `COALESCE(AVG(e.salary), 0)`.)',
          },
          {
            id: 15,
            text: 'Explain **SQL Injection** on `"SELECT * FROM Users WHERE user = \'" + u + "\' AND pass = \'" + p + "\'"` with payload `u = "admin\' -- "` and why **Prepared Statements (Parameterized Queries)** eliminate it.',
            difficulty: 'Exam-Level',
            hint: 'Separation of SQL syntax parsing from parameter data binding.',
            solution: 'Payload `admin\' -- ` closes the string literal and turns the rest of the SQL query (`AND pass = ...`) into an SQL comment, bypassing authentication. **Prepared Statements** pre-compile the SQL AST with placeholders (`?` or `$1`) *before* parameters are bound; bound values are treated strictly as **scalar literals**, never parsed as SQL tokens or syntax.',
          },
        ],
      },
      {
        id: 'csl315-normalization',
        title: 'Normalization',
        order: 3,
        estimatedTime: 65,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Lec-33: All Normal Forms with Real life examples | 1NF 2NF 3NF BCNF 4NF 5NF | All in One',
            embedUrl: 'https://www.youtube.com/embed/EGEwkad_llA?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=EGEwkad_llA',
            duration: '11:15',
            instructor: 'Gate Smashers',
          },
          {
            platform: 'YouTube',
            title: 'Lec 18: Lossless Join Decomposition | Non Additive Join Decomposition Property | DBMS Tutorials',
            embedUrl: 'https://www.youtube.com/embed/zb8ESEf36Zc?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=zb8ESEf36Zc',
            duration: '21:57',
            instructor: 'Jenny\'s Lectures CS IT',
          },
        ],
        lectureNotes: `### Anomalies & Functional Dependencies (FDs)
Unnormalized tables suffer from **insertion**, **deletion**, and **update anomalies** caused by data redundancy.
A **Functional Dependency** $X \\to Y$ ($X, Y \\subseteq R$) holds on $R$ if whenever two tuples agree on $X$, they must agree on $Y$.
- **Armstrong's Axioms** (sound & complete):
  - **Reflexivity**: If $Y \\subseteq X$, then $X \\to Y$ (trivial FD).
  - **Augmentation**: If $X \\to Y$, then $XZ \\to YZ$.
  - **Transitivity**: If $X \\to Y$ and $Y \\to Z$, then $X \\to Z$.
  - Derived rules: **Union** ($X \\to Y, X \\to Z \\implies X \\to YZ$), **Decomposition** ($X \\to YZ \\implies X \\to Y, X \\to Z$), **Pseudotransitivity**.
- **Attribute Closure $X^+$**: Set of all attributes functionally determined by $X$ under FD set $F$. $X$ is a **Superkey** iff $X^+ = R$; $X$ is a **Candidate Key** iff $X^+ = R$ and no proper subset $Y \\subset X$ has $Y^+ = R$.

### Normal Forms Hierarchy ($1\\text{NF} \\supset 2\\text{NF} \\supset 3\\text{NF} \\supset \\text{BCNF} \\supset 4\\text{NF}$)
Let **prime attributes** be attributes belonging to *any* candidate key of $R$.
1. **1NF**: All attribute values are atomic (no repeating groups / nested sets).
2. **2NF**: In 1NF and **no partial dependency** — no non-prime attribute depends on a proper subset of any candidate key.
3. **3NF**: For every nontrivial FD $X \\to A$ in $F^+$, either **(a) $X$ is a superkey**, OR **(b) $A$ is a prime attribute**.
4. **BCNF (Boyce–Codd Normal Form)**: For every nontrivial FD $X \\to A$ in $F^+$, **$X$ MUST be a superkey** (strictly stronger than 3NF).
5. **4NF**: Based on **Multivalued Dependencies (MVDs)** $X \\twoheadrightarrow Y$; requires $X$ to be a superkey for every nontrivial MVD.

### Decomposition Properties
Decomposing $R$ into $R_1, R_2$:
- **Lossless-Join (Non-additive)**: $R_1 \\bowtie R_2 = R$ guaranteed iff $(R_1 \\cap R_2) \\to R_1$ **OR** $(R_1 \\cap R_2) \\to R_2$ holds in $F^+$ (for binary decomposition; use **Chase Algorithm** for $k > 2$ tables).
- **Dependency-Preserving**: $(F_1 \\cup F_2)^+ = F^+$ where $F_i$ is the projection of $F^+$ onto $R_i$.
- **Fundamental Trade-off**:
  - **3NF Synthesis** (using **Canonical / Minimal Cover** $F_c$): Always achieves **both lossless-join AND dependency preservation**.
  - **BCNF Decomposition**: Always achieves **lossless-join**, but **may NOT preserve all dependencies**!

\`\`\`python
def closure(attrs: set[str], fds: list[tuple[set[str], set[str]]]) -> set[str]:
    """Compute attribute closure X+ under FDs."""
    res = set(attrs)
    changed = True
    while changed:
        changed = False
        for lhs, rhs in fds:
            if lhs.issubset(res) and not rhs.issubset(res):
                res |= rhs
                changed = True
    return res
\`\`\``,
        quickFormulas: `- **Superkey Check**: $K$ is superkey $\\iff K^+ = R$
- **Normal Forms for nontrivial FD $X \\to A$**:
  - **2NF**: $\\neg (X \\subsetneq \\text{CK} \\text{ and } A \\text{ non-prime})$
  - **3NF**: $X$ is superkey **OR** $A$ is prime
  - **BCNF**: $X$ is superkey
- **Binary Lossless Join**: $(R_1 \\cap R_2)^+ \\supseteq R_1$ **OR** $(R_1 \\cap R_2)^+ \\supseteq R_2$
- **Minimal Cover $F_c$**: (1) Split RHS to singletons, (2) Remove extraneous LHS attributes, (3) Remove redundant FDs`,
        questions: [
          {
            id: 1,
            text: 'State **Armstrong\'s three axioms** for functional dependencies and prove the **Union Rule** ($X \\to Y, X \\to Z \\implies X \\to YZ$).',
            difficulty: 'Easy',
            hint: 'Use Augmentation twice and Transitivity once.',
            solution: '**Axioms**: Reflexivity ($Y \\subseteq X \\implies X \\to Y$), Augmentation ($X \\to Y \\implies XZ \\to YZ$), Transitivity ($X \\to Y \\land Y \\to Z \\implies X \\to Z$).\n**Proof of Union**: Given $X \\to Y$, augment by $X$: $XX \\to XY \\implies X \\to XY$. Given $X \\to Z$, augment by $Y$: $XY \\to YZ$. By transitivity on $X \\to XY$ and $XY \\to YZ$, we get $X \\to YZ$.',
          },
          {
            id: 2,
            text: 'Define **Prime Attribute** and **Non-Prime Attribute** with an example.',
            difficulty: 'Easy',
            hint: 'Membership in *any* candidate key.',
            solution: 'An attribute is **prime** if it belongs to **at least one candidate key** of $R$; otherwise it is **non-prime**. Example: if $R(A,B,C,D)$ has candidate keys $\\{AB, BC\\}$, then $A, B, C$ are prime attributes and $D$ is non-prime.',
          },
          {
            id: 3,
            text: 'Why is a relation with **only two attributes** $R(A, B)$ always in **BCNF**?',
            difficulty: 'Easy',
            hint: 'List all possible nontrivial FDs on 2 attributes.',
            solution: 'The only possible nontrivial single-attribute FDs on $R(A, B)$ are $A \\to B$ and $B \\to A$. If neither holds, the only candidate key is $AB$ and there are no violating FDs. If $A \\to B$ holds, $A^+ = AB$ so $A$ is a superkey; similarly if $B \\to A$ holds, $B$ is a superkey. Hence every nontrivial FD has a superkey LHS.',
          },
          {
            id: 4,
            text: 'What are the two mandatory properties of a good schema decomposition?',
            difficulty: 'Easy',
            hint: 'No spurious tuples and all constraints checkable locally.',
            solution: '1. **Lossless-Join (Non-additive) property**: Joining the decomposed relations reconstructs the original relation without spurious tuples.\n2. **Dependency Preservation**: Every FD in $F$ can be checked within individual decomposed relations without performing expensive joins.',
          },
          {
            id: 5,
            text: 'Explain why **3NF** allows $X \\to A$ when $A$ is prime, whereas **BCNF** forbids it if $X$ is not a superkey.',
            difficulty: 'Easy',
            hint: 'Example: `(Student, Subject) -> Instructor` and `Instructor -> Subject`.',
            solution: 'In $R(\\text{Student}, \\text{Subject}, \\text{Instructor})$ with $(\\text{Student}, \\text{Subject}) \\to \\text{Instructor}$ and $\\text{Instructor} \\to \\text{Subject}$, candidate keys are $(\\text{Student}, \\text{Subject})$ and $(\\text{Student}, \\text{Instructor})$. Since `Subject` is prime, $R$ is in **3NF**, even though $\\text{Instructor} \\to \\text{Subject}$ still causes update redundancy (storing an instructor\'s subject repeatedly). **BCNF** forbids $\\text{Instructor} \\to \\text{Subject}$ because `Instructor` is not a superkey.',
          },
          {
            id: 6,
            text: 'Find all **candidate keys** of $R(A, B, C, D, E, F)$ given $F = \\{AB \\to C,\\; C \\to D,\\; D \\to E,\\; E \\to F,\\; F \\to A\\}$.',
            difficulty: 'Medium',
            hint: '$B$ never appears on any RHS, so $B$ must be in every candidate key!',
            solution: 'Since $B$ never appears on any RHS, $B$ is essential in every candidate key. Check closures of pairs with $B$:\n- $(AB)^+ = \\{A, B, C, D, E, F\\} = R$\n- $(BC)^+ = \\{B, C, D, E, F, A\\} = R$\n- $(BD)^+ = R$, $(BE)^+ = R$, $(BF)^+ = R$.\nAnd $B^+ = \\{B\\} \\neq R$. Thus there are **5 candidate keys**: **$AB, BC, BD, BE, BF$**.',
          },
          {
            id: 7,
            text: 'Determine the **highest normal form** (1NF, 2NF, 3NF, or BCNF) of $R(A, B, C, D)$ with $F = \\{AB \\to C,\\; BC \\to D,\\; CD \\to A,\\; AD \\to B\\}$.',
            difficulty: 'Medium',
            hint: 'Find all candidate keys first; note the cyclic symmetry!',
            solution: 'Closures: $(AB)^+ = ABCD$, $(BC)^+ = ABCD$, $(CD)^+ = ABCD$, $(AD)^+ = ABCD$. No single attribute determines $R$. Thus the candidate keys are **$AB, BC, CD, AD$**. Every FD in $F$ has a candidate key (superkey) on the LHS! Therefore, $R$ is in **BCNF**.',
          },
          {
            id: 8,
            text: 'Given $R(A, B, C, D)$ with $F = \\{A \\to B,\\; B \\to C,\\; C \\to D\\}$ and decomposition $R_1(A, B), R_2(B, C), R_3(C, D)$, verify whether the decomposition is **(a) lossless-join** and **(b) dependency-preserving**.',
            difficulty: 'Medium',
            hint: 'Join pairwise: $(R_1 \\cap R_2) = B \\to BC = R_2$.',
            solution: '(a) **Lossless**: $R_1 \\cap R_2 = B$ and $B^+ = BCD \\supseteq R_2$, so $R_{12}(A, B, C)$ is lossless. Then $R_{12} \\cap R_3 = C$ and $C^+ = CD \\supseteq R_3$, so $R_1 \\bowtie R_2 \\bowtie R_3 = R$ is **lossless**.\n(b) **Dependency-preserving**: $A \\to B$ is in $R_1$, $B \\to C$ is in $R_2$, $C \\to D$ is in $R_3$. All FDs are preserved (**Yes**).',
          },
          {
            id: 9,
            text: 'Compute the **Canonical (Minimal) Cover** $F_c$ of $F = \\{A \\to BC,\\; B \\to C,\\; A \\to B,\\; AB \\to C\\}$.',
            difficulty: 'Medium',
            hint: '1. Singleton RHS; 2. Extraneous LHS; 3. Redundant FDs.',
            solution: '1. **Singleton RHS**: $A \\to B, A \\to C, B \\to C, AB \\to C$.\n2. **Extraneous LHS** in $AB \\to C$: Since $A^+ = ABC$ (Wait: even without $AB \\to C$, $A \\to B$ and $B \\to C$ give $A \\to C$, AND $B^+ = BC$ shows $A$ is extraneous in $AB \\to C$!), reducing $AB \\to C$ to $B \\to C$ (duplicate).\n3. **Redundant FDs** in $\\{A \\to B, A \\to C, B \\to C\\}$: Under $\\{A \\to B, B \\to C\\}$, $A^+ = ABC$ already implies $A \\to C$, so $A \\to C$ is redundant.\nMinimal cover: **$F_c = \\{A \\to B,\\; B \\to C\\}$**.',
          },
          {
            id: 10,
            text: 'Determine the highest normal form of $R(A, B, C, D, E)$ with $F = \\{A \\to B,\\; BC \\to D,\\; D \\to E\\}$.',
            difficulty: 'Medium',
            hint: '$A$ and $C$ are not on any RHS.',
            solution: 'Since $A, C$ never appear on any RHS, $(AC)^+ = ABCDE = R$, so **$AC$** is the sole candidate key. Prime attributes: $\\{A, C\\}$; non-prime: $\\{B, D, E\\}$.\nLook at $A \\to B$: $A$ is a proper subset of candidate key $AC$, and $B$ is non-prime! That is a **partial dependency**, so $R$ fails 2NF and its highest normal form is **1NF**.',
          },
          {
            id: 11,
            text: 'Given $R(A, B, C, D)$ with $F = \\{AB \\to CD,\\; C \\to A\\}$: (a) find all candidate keys, (b) identify the highest normal form, and (c) decompose $R$ into **BCNF** and check whether dependency preservation holds.',
            difficulty: 'Exam-Level',
            hint: 'Notice $C \\to A$ lets you replace $A$ by $C$ in $AB$!',
            solution: '(a) $(AB)^+ = ABCD$, and since $C \\to A$, $(CB)^+ = CABD = ABCD$. Neither $A, B, C$ alone determines $R$. Candidate keys: **$AB$ and $BC$** (prime: $A, B, C$; non-prime: $D$).\n(b) In $C \\to A$, $C$ is not a superkey, but $A$ is prime $\\implies$ **3NF** (violates BCNF).\n(c) **BCNF decomposition**: Violating FD is $C \\to A$ ($C^+ = CA$). Split into $R_1(C, A)$ (key $C$, in BCNF) and $R_2(C, B, D)$ (key $BC$, projection has $BC \\to D$? Wait: $AB \\to CD$ cannot be projected without $A$!). Thus **BCNF decomposition loses $AB \\to CD$** — it is lossless, in BCNF, but **NOT dependency-preserving**.',
          },
          {
            id: 12,
            text: 'Apply the **3NF Synthesis Algorithm** to $R(A, B, C, D, E)$ with $F = \\{A \\to BC,\\; CD \\to E,\\; B \\to D,\\; E \\to A\\}$ to obtain a lossless, dependency-preserving 3NF decomposition.',
            difficulty: 'Exam-Level',
            hint: 'Compute minimal cover $F_c$, create one relation per LHS group, and ensure a candidate key is contained.',
            solution: '1. **Minimal cover**: $F_c = \\{A \\to B, A \\to C, CD \\to E, B \\to D, E \\to A\\}$ (verify no extraneous LHS in $CD \\to E$: $C^+ = C$, $D^+ = D$; no redundant FDs).\n2. **Group by LHS**:\n   - $R_1(A, B, C)$\n   - $R_2(C, D, E)$\n   - $R_3(B, D)$\n   - $R_4(E, A)$\n3. **Candidate keys check**: $A^+ = ABCDE$, $E^+ = EABCD$, $(BC)^+ = BCDEA$, $(CD)^+ = CDEAB$. Since $R_1$ already contains candidate key $A$ (and $R_2$ contains $CD$, $R_4$ contains $E$), no extra key relation is needed!\nFinal lossless, dependency-preserving 3NF schema: **$R_1(A,B,C), R_2(C,D,E), R_3(B,D), R_4(E,A)$**.',
          },
          {
            id: 13,
            text: 'Use the **Chase (Tableau) Algorithm** to test whether decomposing $R(A, B, C, D, E)$ into $R_1(A, B, C)$, $R_2(B, C, D)$, $R_3(A, D, E)$ under $F = \\{A \\to D,\\; BC \\to E\\}$ is **lossless-join**.',
            difficulty: 'Exam-Level',
            hint: 'Initialize 3 rows with $a_i$ where attribute is present and $b_{ij}$ where absent; equate symbols using FDs.',
            solution: 'Initial tableau:\n- Row $R_1$: $(a_1, a_2, a_3, b_{14}, b_{15})$\n- Row $R_2$: $(b_{21}, a_2, a_3, a_4, b_{25})$\n- Row $R_3$: $(a_1, b_{32}, b_{33}, a_4, a_5)$\nApply $A \\to D$: Rows $R_1, R_3$ share $a_1$ $\\implies$ set $b_{14} := a_4$.\nApply $BC \\to E$: Rows $R_1, R_2$ share $(a_2, a_3)$ $\\implies$ set $b_{15} := b_{25}$ (still $b$, not $a_5$!).\nNo further FDs apply. No row becomes $(a_1, a_2, a_3, a_4, a_5)$. Therefore, the decomposition is **LOSSY**.',
          },
          {
            id: 14,
            text: 'How do **Multivalued Dependencies (MVDs)** and **4NF** differ from FDs and BCNF? Illustrate with `Course(course, instructor, textbook)` where instructors and textbooks are independent for a given course.',
            difficulty: 'Exam-Level',
            hint: 'Cross-product of two independent multi-valued facts in one table!',
            solution: 'In `Course(course, instructor, textbook)`, there are **no nontrivial FDs** (all 3 attributes form the sole candidate key, so it is already in **BCNF**). However, `course ->> instructor | textbook` (independent sets per course), forcing $m \\times k$ rows for $m$ instructors and $k$ textbooks. **4NF** requires that for every nontrivial MVD $X \\twoheadrightarrow Y$, $X$ must be a superkey; here `course` is not a superkey, so 4NF decomposes it into `Teaches(course, instructor)` and `UsesBook(course, textbook)`.',
          },
          {
            id: 15,
            text: 'Given two sets of FDs on $R(A, B, C)$: $F = \\{A \\to B,\\; B \\to C,\\; C \\to A\\}$ and $G = \\{A \\to BC,\\; B \\to A,\\; C \\to B\\}$, check whether $F$ and $G$ are **equivalent** ($F^+ = G^+$).',
            difficulty: 'Exam-Level',
            hint: 'Verify every FD $X \\to Y \\in F$ satisfies $Y \\subseteq X^+_G$ and vice versa.',
            solution: 'Check $G \\subseteq F^+$:\n- Under $F$: $A^+_F = ABC \\supseteq BC$ ($A \\to BC$ holds), $B^+_F = BCA \\supseteq A$ ($B \\to A$ holds), $C^+_F = CAB \\supseteq B$ ($C \\to B$ holds).\nCheck $F \\subseteq G^+$:\n- Under $G$: $A^+_G = ABC \\supseteq B$, $B^+_G = BA \\cup C = ABC \\supseteq C$, $C^+_G = CBA \\supseteq A$.\nSince $F \\subseteq G^+$ and $G \\subseteq F^+$, **$F$ and $G$ are equivalent** ($F^+ = G^+$).',
          },
        ],
      },
      {
        id: 'csl315-transactions',
        title: 'Transactions',
        order: 4,
        estimatedTime: 65,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Lec-102: 2 Phase Locking(2PL) Protocol in Transaction Concurrency Control | DBMS',
            embedUrl: 'https://www.youtube.com/embed/1pUaEDNLWi4?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=1pUaEDNLWi4',
            duration: '9:53',
            instructor: 'Gate Smashers',
          },
          {
            platform: 'YouTube',
            title: 'All Postgres Locks Explained | A Deep Dive',
            embedUrl: 'https://www.youtube.com/embed/URwmzTeuHdk?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=URwmzTeuHdk',
            duration: '48:23',
            instructor: 'Hussein Nasser',
          },
        ],
        lectureNotes: `### ACID Properties & Transaction States
A **transaction** is an atomic unit of work transitioning a database from one consistent state to another (**Active** $\\to$ **Partially Committed** $\\to$ **Committed** / **Failed** $\\to$ **Aborted**):
- **Atomicity**: All-or-nothing execution (ensured by **Recovery Manager** via Undo/Redo WAL logging).
- **Consistency**: Preserves integrity constraints if run alone.
- **Isolation**: Concurrent execution behaves as if transactions ran serially (ensured by **Concurrency Control**).
- **Durability**: Once committed, updates survive crashes (persisted via **Write-Ahead Logging (WAL)**).

### Schedules & Serializability
Two operations **conflict** if they belong to *different* transactions, access the *same* data item $X$, and at least one is a **Write** ($R(X)-W(X)$, $W(X)-R(X)$, $W(X)-W(X)$).
- **Conflict Serializability**: A schedule $S$ is conflict-serializable iff it can be transformed into a serial schedule by swapping non-conflicting adjacent operations. Test in $O(V + E)$ via a **Precedence (Serialization) Graph**: add directed edge $T_i \\to T_j$ whenever $T_i$ executes a conflicting operation before $T_j$. **$S$ is conflict-serializable iff the precedence graph is acyclic (DAG)**; topological orders give equivalent serial schedules.
- **View Serializability**: Strictly broader (allows **blind writes**); testing view serializability is **NP-Complete**. Every conflict-serializable schedule is view-serializable, not vice versa.
- **Recoverability & Cascadeless**:
  - **Recoverable**: If $T_j$ reads a value written by $T_i$, $T_i$ must commit before $T_j$ commits.
  - **Cascadeless (ACA)**: $T_j$ only reads committed values (eliminates cascading rollbacks).
  - **Strict**: Neither reads nor overwrites uncommitted writes of $T_i$ until $T_i$ commits/aborts.

### Concurrency Control Protocols
1. **Two-Phase Locking (2PL)**:
   - *Growing phase*: Acquire locks (\`S\` shared, \`X\` exclusive); no releases.
   - *Shrinking phase*: Release locks; no acquisitions.
   - **Basic 2PL** guarantees **conflict serializability**, but may suffer **cascading rollbacks** and **deadlocks**.
   - **Strict 2PL**: Holds all \`X\` locks until \`COMMIT/ABORT\` (strict + conflict-serializable).
   - **Rigorous 2PL**: Holds both \`S\` and \`X\` locks until \`COMMIT/ABORT\`.
2. **Deadlock Prevention & Thomas Write Rule / Timestamp Ordering (TSO)**:
   - **Wait-Die** (non-preemptive: older waits, younger dies) & **Wound-Wait** (preemptive: older wounds younger, younger waits). Both prevent starvation by keeping original timestamps on restart.
   - **Basic TSO**: Assigns $\\text{TS}(T_i)$ at start; enforces serialization order matching timestamp order (deadlock-free, possible starvation).
3. **MVCC (Multiversion Concurrency Control)** & **Snapshot Isolation**: Readers never block writers and writers never block readers by reading consistent snapshots (used in PostgreSQL, InnoDB).

\`\`\`python
def is_conflict_serializable(ops: list[tuple[str, str, str]]) -> bool:
    """ops = [(tid, 'R'|'W', item), ...]. Returns True iff precedence graph is acyclic."""
    edges: dict[str, set[str]] = {}
    txns = {t for t, _, _ in ops}
    for t in txns:
        edges[t] = set()
    for i in range(len(ops)):
        ti, opi, xi = ops[i]
        for j in range(i + 1, len(ops)):
            tj, opj, xj = ops[j]
            if ti != tj and xi == xj and (opi == 'W' or opj == 'W'):
                edges[ti].add(tj)
    # Cycle detection via Kahn's topological sort
    indeg = {t: 0 for t in txns}
    for u in edges:
        for v in edges[u]:
            indeg[v] += 1
    q = [t for t, d in indeg.items() if d == 0]
    visited = 0
    while q:
        u = q.pop()
        visited += 1
        for v in edges[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return visited == len(txns)
\`\`\``,
        quickFormulas: `- **Schedule Hierarchy**: $\\text{Serial} \\subset \\text{Strict} \\subset \\text{Cascadeless} \\subset \\text{Recoverable}$
- **Serializability**: $\\text{Conflict-Serializable} \\subset \\text{View-Serializable}$
- **Conflict Test**: Acyclic precedence graph ($T_i \\to T_j$ on $R_i(X)\\text{–}W_j(X)$, $W_i(X)\\text{–}R_j(X)$, $W_i(X)\\text{–}W_j(X)$)
- **WAL Rule**: Flush \`<T, X, old, new>\` log record to stable storage **before** flushing dirty page $X$ to disk (Undo); flush commit record before returning \`COMMIT\` (Redo)
- **Total Schedules** of $n$ transactions with $k_1, \\dots, k_n$ ops: $\\frac{(k_1 + \\dots + k_n)!}{k_1! k_2! \\cdots k_n!}$, of which $n!$ are serial`,
        questions: [
          {
            id: 1,
            text: 'List the four **ACID properties** and name the DBMS subsystem responsible for enforcing each.',
            difficulty: 'Easy',
            hint: 'Recovery Manager vs. Concurrency Control Manager.',
            solution: '- **Atomicity**: All-or-nothing execution (**Recovery Manager** via Undo logging).\n- **Consistency**: Database invariants preserved (**Application logic + Schema Integrity Constraints**).\n- **Isolation**: Concurrent executions equivalent to serial (**Concurrency Control Manager**, e.g., 2PL/MVCC).\n- **Durability**: Committed changes survive crashes (**Recovery Manager** via Redo WAL + checkpoints).',
          },
          {
            id: 2,
            text: 'What are the three concurrency anomalies (**Dirty Read**, **Non-Repeatable Read**, **Phantom Read**) mitigated by SQL isolation levels?',
            difficulty: 'Easy',
            hint: 'Uncommitted read vs. re-reading modified row vs. re-running a range query.',
            solution: '- **Dirty Read** (`W1(X) -> R2(X) -> Abort1`): Reading uncommitted data that is later rolled back.\n- **Non-Repeatable (Fuzzy) Read** (`R1(X) -> W2(X) -> Commit2 -> R1(X)`): Reading the same row twice within one transaction yields different values.\n- **Phantom Read**: Re-executing a range predicate (`WHERE dept = \'CSE\'`) sees newly inserted/deleted matching rows.',
          },
          {
            id: 3,
            text: 'How many total concurrent schedules and how many serial schedules exist for $3$ transactions having $2, 3, 2$ operations respectively?',
            difficulty: 'Easy',
            hint: 'Multinomial coefficient vs. $n!$.',
            solution: 'Total interleaved schedules $= \\frac{(2+3+2)!}{2!\\,3!\\,2!} = \\frac{5040}{2 \\cdot 6 \\cdot 2} = \\frac{5040}{24} = \\mathbf{210}$.\nSerial schedules $= 3! = \\mathbf{6}$.',
          },
          {
            id: 4,
            text: 'State the two rules of **Strict Two-Phase Locking (Strict 2PL)** and why it prevents cascading aborts.',
            difficulty: 'Easy',
            hint: 'When are exclusive (`X`) locks released?',
            solution: 'Strict 2PL follows Basic 2PL (growing phase before shrinking phase) PLUS the rule that **all Exclusive (`X`) locks held by a transaction are retained until it COMMITs or ABORTs**. Because no other transaction can read or overwrite dirty uncommitted writes, cascading rollbacks cannot happen.',
          },
          {
            id: 5,
            text: 'What is **Write-Ahead Logging (WAL)**, and what do **STEAL** and **NO-FORCE** buffer policies require during crash recovery?',
            difficulty: 'Easy',
            hint: 'STEAL $\\to$ Undo needed; NO-FORCE $\\to$ Redo needed.',
            solution: '**WAL** requires flushing a transaction\'s log records to stable storage before writing modified dirty pages to disk or acknowledging commit. Under **STEAL** (dirty pages of uncommitted transactions may be written to disk), **UNDO** is needed on crash; under **NO-FORCE** (dirty pages need not be flushed on commit), **REDO** is needed on crash.',
          },
          {
            id: 6,
            text: 'Test whether schedule $S$: $R_1(A); R_2(A); W_1(B); W_2(B); R_1(B); W_2(A)$ is **conflict-serializable** using a precedence graph.',
            difficulty: 'Medium',
            hint: 'Check conflicting pairs on $A$ and $B$.',
            solution: 'Conflicts:\n- On $A$: $R_1(A)$ before $W_2(A)$ $\\implies T_1 \\to T_2$; $R_2(A)$ before $W_2(A)$ (same txn).\n- On $B$: $W_1(B)$ before $W_2(B)$ $\\implies T_1 \\to T_2$; $W_2(B)$ before $R_1(B)$ $\\implies T_2 \\to T_1$.\nGraph has cycle **$T_1 \\to T_2 \\to T_1$**. Therefore, $S$ is **NOT conflict-serializable**.',
          },
          {
            id: 7,
            text: 'Determine if schedule $S$: $R_1(X); W_2(X); W_2(Y); C_2; R_1(Y); W_1(X); C_1$ (where $C_i$ denotes commit) is (a) **conflict-serializable**, (b) **recoverable**, and (c) **cascadeless**.',
            difficulty: 'Medium',
            hint: 'Who reads from whom, and what edges appear in the precedence graph?',
            solution: '(a) Conflicts: $R_1(X) \\to W_2(X)$ ($T_1 \\to T_2$), $W_2(Y) \\to R_1(Y)$ ($T_2 \\to T_1$) $\\implies$ cycle $T_1 \\leftrightarrow T_2$, so **NOT conflict-serializable**.\n(b) **Recoverable**: $T_1$ reads $Y$ written by $T_2$ *after* $T_2$ commits ($C_2$), and $C_1$ is after $C_2$ $\\implies$ **Yes, recoverable**.\n(c) **Cascadeless**: $T_1$ reads $Y$ only after $C_2$ (no dirty reads) $\\implies$ **Yes, cascadeless**.',
          },
          {
            id: 8,
            text: 'Give an example of a schedule that is **view-serializable** yet **NOT conflict-serializable** and identify the feature making it possible.',
            difficulty: 'Medium',
            hint: 'Blind writes ($W_2(X)$ without $R_2(X)$).',
            solution: 'Consider $S$: $R_1(X); W_2(X); W_1(X); W_3(X)$ (assume $T_1, T_2, T_3$ commit). Precedence graph has $T_1 \\to T_2$ ($R_1(X), W_2(X)$) and $T_2 \\to T_1$ ($W_2(X), W_1(X)$) $\\implies$ **not conflict-serializable**. However, $S$ is **view-equivalent** to serial schedule $T_1 \\to T_2 \\to T_3$ because: (1) $T_1$ reads initial $X$ in both, (2) no intermediate reads exist, and (3) $T_3$ performs the final write $W_3(X)$ in both! This relies on **blind writes** ($W_2(X), W_3(X)$).',
          },
          {
            id: 9,
            text: 'Compare **Wait-Die** and **Wound-Wait** deadlock prevention schemes when transaction $T_1$ (older, $\\text{TS}=10$) requests a lock held by $T_2$ (younger, $\\text{TS}=20$), and vice versa.',
            difficulty: 'Medium',
            hint: 'Wait-Die: older waits, younger dies. Wound-Wait: older wounds (aborts) younger, younger waits.',
            solution: '- **Wait-Die (non-preemptive)**:\n  - $T_1(10)$ requests lock held by $T_2(20)$: Older $T_1$ **waits**.\n  - $T_2(20)$ requests lock held by $T_1(10)$: Younger $T_2$ **dies (aborts & restarts with TS=20)**.\n- **Wound-Wait (preemptive)**:\n  - $T_1(10)$ requests lock held by $T_2(20)$: Older $T_1$ **wounds (aborts) $T_2$** and takes the lock.\n  - $T_2(20)$ requests lock held by $T_1(10)$: Younger $T_2$ **waits**.',
          },
          {
            id: 10,
            text: 'Does **Basic 2PL** guarantee deadlock freedom? Demonstrate with a $2$-transaction trace.',
            difficulty: 'Medium',
            hint: 'Two transactions acquiring shared locks then upgrading to exclusive locks, or acquiring locks in opposite order.',
            solution: '**No**, Basic 2PL (and Strict 2PL) can deadlock. Trace: $T_1$ gets $X\\text{-lock}(A)$, $T_2$ gets $X\\text{-lock}(B)$, then $T_1$ requests $X\\text{-lock}(B)$ (blocks on $T_2$) and $T_2$ requests $X\\text{-lock}(A)$ (blocks on $T_1$) — cycle in the **Wait-For Graph**! (Deadlocks are resolved via Wait-For Graph detection or timeouts.)',
          },
          {
            id: 11,
            text: 'Given schedule $S$: $R_1(A); W_1(B); R_2(B); W_2(C); R_3(C); W_3(A)$, check whether $S$ is **conflict-serializable**, and if so, list **all** equivalent serial schedules.',
            difficulty: 'Exam-Level',
            hint: 'Watch the edge directions carefully!',
            solution: 'Conflicting pairs:\n- $W_1(B) \\to R_2(B) \\implies T_1 \\to T_2$\n- $W_2(C) \\to R_3(C) \\implies T_2 \\to T_3$\n- $R_1(A) \\to W_3(A) \\implies T_1 \\to T_3$\nEdges: $T_1 \\to T_2 \\to T_3$ and $T_1 \\to T_3$ (DAG, no cycle!). Thus $S$ **IS conflict-serializable**, with unique topological order **$T_1 \\to T_2 \\to T_3$**.',
          },
          {
            id: 12,
            text: 'Explain **Thomas\' Write Rule** in Timestamp Ordering (TSO): when $T_i$ issues $W_i(X)$ and $\\text{TS}(T_i) < W\\text{-TS}(X)$ (with $\\text{TS}(T_i) \\ge R\\text{-TS}(X)$), why can $W_i(X)$ be **ignored** instead of aborting $T_i$?',
            difficulty: 'Exam-Level',
            hint: 'Obsolete write — a newer transaction already overwrote $X$, and nobody in between tried to read $T_i$\'s value.',
            solution: 'Because $\\text{TS}(T_i) \\ge R\\text{-TS}(X)$, no transaction with timestamp $> \\text{TS}(T_i)$ has read the value $T_i$ was supposed to write. Meanwhile, $W\\text{-TS}(X) > \\text{TS}(T_i)$ means a *later* transaction in serial timestamp order has already written $X$ (and no intermediate reader needed $T_i$\'s version). Thus $T_i$\'s write is **obsolete** and can be safely ignored without aborting $T_i$, yielding **view-serializable** (not necessarily conflict-serializable) schedules.',
          },
          {
            id: 13,
            text: 'Trace the **3 phases of ARIES Crash Recovery** (**Analysis**, **Redo**, **Undo**) on a WAL log containing `<Checkpoint>`, `<T1, start>`, `<T1, A, 10, 20>`, `<T2, start>`, `<T2, B, 50, 60>`, `<T1, commit>`, followed by a crash before `T2` commits.',
            difficulty: 'Exam-Level',
            hint: 'Repeating history in Redo, then rolling back losers in reverse LSN order in Undo.',
            solution: '1. **Analysis**: Scans forward from last checkpoint; identifies **Dirty Page Table (DPT)** and active transactions at crash: **`T1` committed (winner)**, **`T2` uncommitted (loser)**.\n2. **Redo (Repeating History)**: Starts from `min(recLSN)` in DPT and replays **all** logged updates (`A <- 20` and `B <- 60`) for both winners and losers to restore exact pre-crash disk state.\n3. **Undo**: Scans backward over loser `T2`\'s records, restoring `B <- 50` and writing a **CLR (Compensation Log Record)** `<T2, B, 50>` plus `<T2, abort>` so a second crash during recovery never repeats undone work.',
          },
          {
            id: 14,
            text: 'Explain **Phantom Reads** under Strict 2PL on existing rows and how **Index-Range Locking (Next-Key Locking)** in InnoDB/PostgreSQL prevents them.',
            difficulty: 'Exam-Level',
            hint: 'Locking only existing rows doesn\'t stop a new matching row from being inserted!',
            solution: 'If $T_1$ runs `SELECT * FROM Emp WHERE age > 30` and locks only currently matching rows, $T_2$ can `INSERT` a new employee with `age = 35` (no existing row lock conflicts!) and commit; when $T_1$ re-runs the query, a **phantom row** appears. **Next-Key Locking** locks both index records **and the gaps** between index keys (or predicates/table partitions), blocking $T_2$\'s `INSERT` into the `(30, +inf)` gap until $T_1$ finishes.',
          },
          {
            id: 15,
            text: 'What is the **Write Skew** anomaly in **Snapshot Isolation (SI)**, give a concrete $2$-transaction example, and explain how **Serializable Snapshot Isolation (SSI)** detects and prevents it?',
            difficulty: 'Exam-Level',
            hint: 'Two transactions read overlapping snapshots and update *disjoint* rows (`Alice` and `Bob` on-call doctors).',
            solution: '**Write Skew**: Invariant requires $\\ge 1$ doctor on call (`Alice=ON, Bob=ON`). $T_1$ reads snapshot `(Alice=ON, Bob=ON)` and sets `Alice=OFF`; concurrently $T_2$ reads the same snapshot and sets `Bob=OFF`. Since $T_1$ and $T_2$ write **disjoint rows**, SI\'s First-Committer-Wins check passes, leaving **0 doctors on call**! **SSI** tracks `rw-antidependency` edges ($T_1 \\xrightarrow{rw} T_2 \\xrightarrow{rw} T_1$ dangerous structures) and aborts one transaction when two consecutive `rw`-conflicts form a potential cycle.',
          },
        ],
      },
      {
        id: 'csl315-indexing',
        title: 'Indexing',
        order: 5,
        estimatedTime: 65,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Lec-112: Clustered Index in Database with Example',
            embedUrl: 'https://www.youtube.com/embed/UpJ9ICmzaAM?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=UpJ9ICmzaAM',
            duration: '6:46',
            instructor: 'Gate Smashers',
          },
          {
            platform: 'YouTube',
            title: 'what is a database index?',
            embedUrl: 'https://www.youtube.com/embed/Jemuod4wKWo?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=Jemuod4wKWo',
            duration: '5:13',
            instructor: 'Hussein Nasser',
          },
        ],
        lectureNotes: `### File Organizations & Single-Level Indexes
Disk I/O dominates database latency because accessing a disk/SSD block (typically $4\\text{ KB}$–$16\\text{ KB}$) takes orders of magnitude longer than RAM comparisons.
- **Dense vs. Sparse Index**:
  - **Dense**: One index entry \`(key, ptr)\` for *every* search key value in the data file (required for **secondary** indexes on unsorted files).
  - **Sparse**: One index entry per **data block** (anchor key). Only possible when the data file is **physically ordered** on the index search key.
- **Primary / Clustering / Secondary Indexes**:
  - **Primary Index**: Sparse index built on the **ordering key** (unique) of a sorted file.
  - **Clustering Index**: Sparse index built on a **non-key ordering** field (e.g., \`dept_id\`); first block of each group is pointed to.
  - **Secondary Index**: Always **dense**, built on a non-ordering field; points either directly to records or via a bucket/indirection block for duplicates.

### B-Trees vs. B+ Trees (Dynamic Multi-Level Balanced Indexes)
Let block size be $B$, key size $K$, block pointer $P_b$, and record pointer $P_r$.
- **B-Tree** of order $p$: Every node holds up to $p$ block pointers and $p-1$ \`(key, record_ptr)\` pairs:
  $$p \\cdot P_b + (p - 1)(K + P_r) \\le B$$
- **B+ Tree** (standard in MySQL InnoDB, PostgreSQL, SQLite):
  - **Internal (non-leaf) nodes** store **ONLY keys and child block pointers** (no record pointers $P_r$!), maximizing **fan-out** $p$:
    $$p \\cdot P_b + (p - 1) \\cdot K \\le B$$
  - **Leaf nodes** store all \`(key, record_ptr)\` pairs (or full rows in a **clustered index**!) and are linked in a **doubly linked list** for fast range queries (\`BETWEEN\`, \`ORDER BY\`):
    $$p_{\\text{leaf}}(K + P_r) + P_b \\le B$$
  - Minimum keys in non-root internal node: $\\lceil p / 2 \\rceil - 1$ (children $\\ge \\lceil p/2 \\rceil$); in leaf node: $\\lfloor p_{\\text{leaf}}/2 \\rfloor$ or $\\lceil (p_{\\text{leaf}} - 1)/2 \\rceil$ (depending on textbook convention — always state the formula!).

### Static vs. Dynamic Hashing
- **Static Hashing**: $h(k) \\bmod M$; suffers from overflow chains or full rehashing when data grows.
- **Extendible Hashing**: Uses a directory of size $2^d$ (**global depth** $d$) and per-bucket **local depth** $d_i$; doubles directory only when a full bucket already has $d_i = d$ (zero overflow pages!).
- **Linear Hashing**: Splits buckets sequentially $0, 1, 2, \\dots$ using a round-robin pointer \`next\` and hash pair $h_i(k), h_{i+1}(k)$ without a directory.

\`\`\`python
def bplus_order(block_size: int, key_size: int, ptr_block: int, ptr_rec: int) -> tuple[int, int]:
    """Compute max internal fanout p and max leaf keys n_leaf for a B+ tree."""
    # Internal: p * ptr_block + (p - 1) * key_size <= block_size
    p_internal = (block_size + key_size) // (ptr_block + key_size)
    # Leaf: n_leaf * (key_size + ptr_rec) + ptr_block <= block_size (1 sibling block ptr)
    n_leaf = (block_size - ptr_block) // (key_size + ptr_rec)
    return p_internal, n_leaf
\`\`\``,
        quickFormulas: `- **B+ Tree Internal Node Order $p$**: $p \\cdot P_b + (p - 1)K \\le B \\implies p = \\left\\lfloor \\frac{B + K}{P_b + K} \\right\\rfloor$
- **B+ Tree Leaf Capacity $n_L$**: $n_L (K + P_r) + P_b \\le B$ (if single next-leaf pointer $P_b$)
- **B-Tree Node Order $p$**: $p \\cdot P_b + (p - 1)(K + P_r) \\le B$
- **Min Children / Keys**: Non-root internal has $\\ge \\lceil p/2 \\rceil$ pointers ($\\lceil p/2 \\rceil - 1$ keys); root has $\\ge 2$ pointers
- **Tree Height Bound**: $h \\le \\left\\lceil \\log_{\\lceil p/2 \\rceil}(N_{\\text{leaves}}) \\right\\rceil + 1$
- **Binary Search in Primary Index** of $b$ index blocks: $\\lceil \\log_2 b \\rceil + 1$ disk block reads`,
        questions: [
          {
            id: 1,
            text: 'Differentiate between a **Dense Index** and a **Sparse Index** in terms of size, lookup speed, and prerequisite file ordering.',
            difficulty: 'Easy',
            hint: 'One entry per record vs. one entry per block.',
            solution: 'A **Dense Index** stores an entry for **every** search key value in the file; it works on unsorted files (secondary indexes) and can answer existence queries from the index alone, at higher storage cost. A **Sparse Index** stores only one entry per **data block** (anchor record); it is much smaller and faster to cache, but strictly requires the data file to be **physically sorted** on the search key.',
          },
          {
            id: 2,
            text: 'Distinguish between a **Primary Index**, a **Clustering Index**, and a **Secondary Index**.',
            difficulty: 'Easy',
            hint: 'Ordering vs. non-ordering, key vs. non-key.',
            solution: '- **Primary Index**: Sparse index on an **ordering key** (unique) field of a sorted file.\n- **Clustering Index**: Sparse index on an **ordering non-key** field (records sharing the same key are grouped in contiguous blocks).\n- **Secondary Index**: **Dense** index on a **non-ordering** field (may point via record-pointer buckets if duplicates exist).',
          },
          {
            id: 3,
            text: 'Give two major reasons why databases use **B+ Trees** instead of classic **B-Trees** for disk indexing.',
            difficulty: 'Easy',
            hint: 'Internal node fan-out and range queries.',
            solution: '1. **Higher Fan-Out & Shorter Height**: B+ tree internal nodes omit record pointers ($P_r$), fitting more keys per disk block ($B$), which shrinks tree height and reduces disk I/Os.\n2. **Efficient Range Scans**: All keys reside in linked leaf nodes, so range queries (`WHERE id BETWEEN 100 AND 500`) traverse sequentially across leaf pages without backtracking up internal nodes.',
          },
          {
            id: 4,
            text: 'Why can a table have at most **one clustered (primary) index** in InnoDB/SQL Server, yet many **non-clustered (secondary) indexes**?',
            difficulty: 'Easy',
            hint: 'Physical row ordering on disk.',
            solution: 'A **clustered index** dictates the actual **physical sort order** of the table\'s rows on disk; rows can only be physically stored in one order. **Secondary (non-clustered) indexes** are separate structures storing `(secondary_key, PK_or_RID)` pointers, so any number of them can exist.',
          },
          {
            id: 5,
            text: 'What is a **Covering Index** (Index-Only Scan), and why does it speed up `SELECT` queries?',
            difficulty: 'Easy',
            hint: 'All requested columns already live inside the index leaf!',
            solution: 'A **Covering Index** contains every column referenced in the `SELECT`, `WHERE`, `JOIN`, and `ORDER BY` clauses of a query. The DBMS satisfies the query purely by reading the index B+ tree (**Index-Only Scan**) without performing expensive random heap/table lookups.',
          },
          {
            id: 6,
            text: 'A file has $100{,}000$ fixed-length records of $200$ bytes each, stored unspanned on disk blocks of size $B = 4096$ bytes. Key size $K = 12$ B and block pointer $P_b = 8$ B. Compute the number of disk block accesses needed to find a record using (a) **Binary search on sorted data file** and (b) **Primary Index**.',
            difficulty: 'Medium',
            hint: 'Blocking factor $Bfr = \\lfloor B / R \\rfloor$; index $Bfr_i = \\lfloor B / (K + P_b) \\rfloor$.',
            solution: 'Data blocking factor $Bfr = \\lfloor 4096 / 200 \\rfloor = 20$ records/block $\\implies b = \\lceil 100{,}000 / 20 \\rceil = 5000$ data blocks.\n(a) **Binary search on data file**: $\\lceil \\log_2(5000) \\rceil = \\mathbf{13}$ block accesses.\n(b) **Primary Index** (1 entry per data block = $5000$ entries): Entry size $= 12 + 8 = 20$ B, index blocking factor $= \\lfloor 4096 / 20 \\rfloor = 204$ entries/block $\\implies b_i = \\lceil 5000 / 204 \\rceil = 25$ index blocks. Accesses $= \\lceil \\log_2(25) \\rceil + 1\\text{ (data block)} = 5 + 1 = \\mathbf{6}$ block accesses.',
          },
          {
            id: 7,
            text: 'Compute the **order $p$** of an internal node and maximum entries in a leaf node of a **B+ Tree** given block size $B = 1024$ B, key size $K = 10$ B, block pointer $P_b = 6$ B, and record pointer $P_r = 8$ B.',
            difficulty: 'Medium',
            hint: 'Internal: $p P_b + (p-1)K \\le B$; Leaf: $n_L (K + P_r) + P_b \\le B$.',
            solution: '- **Internal node order $p$**: $6p + 10(p - 1) \\le 1024 \\implies 16p \\le 1034 \\implies p = \\lfloor 1034 / 16 \\rfloor = \\mathbf{64}$ (64 child pointers, max 63 keys).\n- **Leaf node capacity $n_L$**: $n_L(10 + 8) + 6 \\le 1024 \\implies 18 n_L \\le 1018 \\implies n_L = \\lfloor 1018 / 18 \\rfloor = \\mathbf{56}$ data entries (and 1 sibling pointer).',
          },
          {
            id: 8,
            text: 'Insert keys `10, 20, 30, 40, 50, 60, 25` sequentially into an initially empty **B+ Tree of order $p = 3$** (max $2$ keys per node, max $3$ children). Show the final tree structure.',
            difficulty: 'Medium',
            hint: 'On leaf split of 3 keys, copy the middle key up to the parent; on internal split, push the middle key up.',
            solution: '1. Insert `10, 20` $\\to$ leaf `[10, 20]`.\n2. Insert `30` $\\to$ split `[10]` and `[20, 30]`, root `[20]`.\n3. Insert `40` $\\to$ `[20, 30, 40]` splits to `[20]` and `[30, 40]`, root `[20, 30]`.\n4. Insert `50` $\\to$ `[30, 40, 50]` splits to `[30]` and `[40, 50]`; root `[20, 30, 40]` splits! Internal root becomes `[30]`, children `[20]` and `[40]`, leaves `[10]`, `[20]`, `[30]`, `[40, 50]`.\n5. Insert `60` $\\to$ leaf `[40, 50, 60]` splits to `[40]` and `[50, 60]`, parent `[40, 50]`.\n6. Insert `25` $\\to$ goes into leaf `[20, 25]`.\nFinal tree: Root `[30]`; L1 `[20]` and `[40, 50]`; Leaves `[10] -> [20, 25] -> [30] -> [40] -> [50, 60]`.',
          },
          {
            id: 9,
            text: 'Compare **Extendible Hashing** and **Linear Hashing** on directory overhead, bucket splits, and worst-case space utilization.',
            difficulty: 'Medium',
            hint: 'Directory doubling vs. round-robin `next` pointer.',
            solution: '- **Extendible Hashing**: Uses an in-memory directory of size $2^d$; **never** uses overflow chains for distinct hash prefixes, giving guaranteed $O(1)$ 1-or-2 block lookups, but directory can double abruptly if keys cluster.\n- **Linear Hashing**: Has **no directory**; splits buckets sequentially `0, 1, ...` whenever load factor exceeds a threshold, keeping growth smooth at the cost of temporary short overflow chains.',
          },
          {
            id: 10,
            text: 'Why does a composite B+ tree index on `(A, B, C)` accelerate `WHERE A = 5 AND B > 10` and `WHERE A = 5 ORDER BY B`, yet **fail** to use the index efficiently for `WHERE B = 10` alone?',
            difficulty: 'Medium',
            hint: 'Leftmost Prefix Rule of lexicographically sorted keys.',
            solution: 'Composite index keys are sorted lexicographically by `A`, then `B`, then `C`. Filtering/sorting on any **leftmost prefix** (`(A)`, `(A, B)`, `(A, B, C)`) accesses a contiguous range of leaf entries. Filtering only on `B = 10` has `B` scattered across every distinct `A` value, requiring a full index scan (unless an index skip-scan optimization applies for very low cardinality `A`).',
          },
          {
            id: 11,
            text: 'A B+ tree has internal node order $p = 100$ (so minimum children per non-root internal node is $\\lceil 100/2 \\rceil = 50$) and each leaf holds at least $40$ keys and at most $80$ keys. What is the **minimum** and **maximum** number of keys (records) that can be indexed in a **3-level** B+ tree (root at level 1, internal at level 2, leaves at level 3)?',
            difficulty: 'Exam-Level',
            hint: 'Min: root has 2 children $\\to$ each has 50 leaf children. Max: root has 100 children $\\to$ each has 100 leaf children.',
            solution: '- **Minimum**: Root has $2$ internal children $\\implies 2 \\times 50 = 100$ leaf nodes $\\implies 100 \\times 40 = \\mathbf{4{,}000}$ records.\n- **Maximum**: Root has $100$ internal children $\\implies 100 \\times 100 = 10{,}000$ leaf nodes $\\implies 10{,}000 \\times 80 = \\mathbf{800{,}000}$ records.',
          },
          {
            id: 12,
            text: 'Trace **Extendible Hashing** (bucket size $= 2$) for inserting keys with binary hash suffixes (least-significant bits used first, or MSB — specify MSB): `0010 (2), 0100 (4), 0101 (5), 1000 (8), 0110 (6), 0111 (7)` using **MSB bits**.',
            difficulty: 'Exam-Level',
            hint: 'Start with $d = 1$ (buckets `0` and `1` with local depth $1$).',
            solution: 'Start $d=1$: Dir `0 -> B0(d_l=1)`, `1 -> B1(d_l=1)`.\n1. `0010, 0100` $\\to$ `B0 = {0010, 0100}`.\n2. `0101` overflows `B0` ($d_l=1 = d$): **double dir** to $d=2$ (`00, 01, 10, 11`). Split `B0` on 2nd bit: `00 -> B0a={0010}` ($d_l=2$), `01 -> B0b={0100, 0101}` ($d_l=2$), `10, 11 -> B1` ($d_l=1$).\n3. `1000` $\\to$ `B1={1000}`.\n4. `0110` overflows `B0b` ($d_l=2 = d$): **double dir** to $d=3$! Split `B0b` on 3rd bit: `010 -> {0100, 0101}` ($d_l=3$), `011 -> {0110}` ($d_l=3$).\n5. `0111` $\\to$ fits in `011 -> {0110, 0111}`! Final global depth $d = 3$.',
          },
          {
            id: 13,
            text: 'Compare the **write amplification** and read performance of a **B+ Tree** (in-place page updates) vs. an **LSM-Tree (Log-Structured Merge-Tree)** used in RocksDB/Cassandra.',
            difficulty: 'Exam-Level',
            hint: 'Random 4 KB page rewrites vs. sequential MemTable + SSTable compaction + Bloom filters.',
            solution: 'A **B+ Tree** updates leaf pages **in place**, yielding fast $O(\\log_p N)$ point/range reads without background compaction, but suffers high **random-write I/O amplification** under heavy insert/update workloads. An **LSM-Tree** buffers writes in an in-memory **MemTable** (backed by sequential WAL) and flushes immutable sorted **SSTables** sequentially to disk, maximizing write throughput; reads check MemTable + **Bloom filters** across SSTable levels, trading higher read/space amplification during compaction for sequential writes.',
          },
          {
            id: 14,
            text: 'Given an unclustered (secondary) B+ tree index of height $3$ on a table with $1{,}000{,}000$ rows occupying $10{,}000$ pages, why does a query with **10% selectivity** (`100,000` matching rows) cause the query optimizer to choose a **Full Table Scan** over the secondary index?',
            difficulty: 'Exam-Level',
            hint: 'Random unclustered page reads vs. sequential scan.',
            solution: 'Each of the $100{,}000$ matching secondary-index entries may point to a **different random data page** (up to $100{,}000$ random page I/Os, re-reading the same $10{,}000$ pages repeatedly if buffer pool is small), whereas a **Full Table Scan** reads all $10{,}000$ pages **sequentially** in one pass — often $10\\times\\text{–}50\\times$ faster!',
          },
          {
            id: 15,
            text: 'Explain **Bitmap Indexes** for low-cardinality analytical columns (e.g., `gender`, `region`) and how **B-Tree Concurrency Control (Latch Crabbing / Blink-Tree)** minimizes root lock contention.',
            difficulty: 'Exam-Level',
            hint: 'Bitwise `AND`/`OR` across bitvectors; releasing parent latches early when child is "safe".',
            solution: '- **Bitmap Index**: Stores one bitvector of length $N$ per distinct value; multi-predicate queries (`region=\'West\' AND status=\'Active\'`) execute via CPU bitwise `AND` + population count in nanoseconds (best for read-heavy OLAP).\n- **Latch Crabbing**: When descending a B+ tree for insert/delete, acquire latch on child, verify if child is **"safe"** (won\'t split on insert or merge on delete), and **immediately release all ancestor latches** (including root!), allowing high concurrency.',
          },
        ],
      },
    ],
  },
  {
    id: 'csl308',
    code: 'CSL308',
    name: 'Software Engineering',
    type: 'DC',
    ltp: [3, 0, 0],
    credits: 3,
    departmentId: 'cse',
    semesterNumber: 6,
    topics: [
      {
        id: 'csl308-sdlc',
        title: 'SDLC',
        order: 1,
        estimatedTime: 50,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Spiral Model in Software Engineering | SDLC',
            embedUrl: 'https://www.youtube.com/embed/y2CnstDLhXM?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=y2CnstDLhXM',
            duration: '6:49',
            instructor: 'Gate Smashers',
          },
          {
            platform: 'YouTube',
            title: 'Agile vs Waterfall: Which Project Management Methodology Is Right for You?',
            embedUrl: 'https://www.youtube.com/embed/U28U5QXs4jk?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=U28U5QXs4jk',
            duration: '5:33',
            instructor: 'PM Aspirant',
          },
        ],
        lectureNotes: `### Software Crisis & SDLC Process Models
The **Software Development Life Cycle (SDLC)** structures software creation into Requirements Analysis, System Design, Implementation, Testing, Deployment, and Maintenance:
1. **Waterfall Model**: Sequential phases with formal sign-off gates. Works only when requirements are frozen and well-understood (e.g., safety-critical firmware); **late risk discovery** and high cost of change.
2. **Prototyping & Incremental / Iterative Models**: Build working core increments early for stakeholder feedback; reduces requirements ambiguity.
3. **Boehm's Spiral Model**: Risk-driven cyclic framework combining iterative prototyping with waterfall discipline across 4 quadrants per loop: **(1) Objective setting, (2) Risk analysis & mitigation, (3) Development & testing, (4) Planning next iteration**.
4. **Agile (Scrum & Extreme Programming / XP)**: Short time-boxed **Sprints** (1–4 weeks), cross-functional self-organizing teams, **Product Backlog**, **Sprint Backlog**, **Daily Standup (15 min)**, **Sprint Review**, and **Retrospective**. XP emphasizes **TDD** (Test-Driven Development), **Pair Programming**, **CI/CD**, and **Refactoring**.

### Cost, Effort & Schedule Estimation: COCOMO
Barry Boehm's **Basic COCOMO** estimates effort $E$ (person-months) and development time $D$ (months) from estimated size in **KLOC** (thousands of delivered lines of code):
$$E = a_b \\cdot (\\text{KLOC})^{b_b}, \\qquad D = c_b \\cdot E^{d_b}, \\qquad \\text{Avg Staff} = \\frac{E}{D}$$
Three project modes:
- **Organic** (small team, familiar domain): $a_b=2.4, b_b=1.05, c_b=2.5, d_b=0.38$
- **Semi-Detached** (medium complexity): $a_b=3.0, b_b=1.12, c_b=2.5, d_b=0.35$
- **Embedded** (tight hardware/real-time constraints): $a_b=3.6, b_b=1.20, c_b=2.5, d_b=0.32$

### Function Point (FP) Metric & Capability Maturity Model (CMMI)
Unlike LOC, **Function Points** measure functionality independently of programming language from weighted counts of External Inputs (EI), External Outputs (EO), External Inquiries (EQ), Internal Logical Files (ILF), and External Interface Files (EIF), adjusted by 14 Value Adjustment Factors ($\\text{VAF} = 0.65 + 0.01\\sum F_i$):
$$\\text{FP} = \\text{UFP} \\times \\left(0.65 + 0.01 \\sum_{i=1}^{14} F_i\\right)$$
**CMMI** rates organizational process maturity across 5 levels: **1. Initial** $\\to$ **2. Managed** $\\to$ **3. Defined** $\\to$ **4. Quantitatively Managed** $\\to$ **5. Optimizing**.

\`\`\`python
def cocomo_basic(kloc: float, mode: str = "organic") -> dict[str, float]:
    params = {
        "organic":       (2.4, 1.05, 2.5, 0.38),
        "semi-detached": (3.0, 1.12, 2.5, 0.35),
        "embedded":      (3.6, 1.20, 2.5, 0.32),
    }
    a, b, c, d = params[mode]
    effort_pm = a * (kloc ** b)
    duration_m = c * (effort_pm ** d)
    return {
        "effort_PM": round(effort_pm, 2),
        "duration_months": round(duration_m, 2),
        "avg_staff": round(effort_pm / duration_m, 2),
    }
\`\`\``,
        quickFormulas: `- **Basic COCOMO**: $E = a_b (\\text{KLOC})^{b_b}\\;\\text{PM}$, $D = c_b E^{d_b}\\;\\text{months}$, $\\text{Staff} = E / D$
- **Function Points**: $\\text{FP} = \\text{UFP} \\times (0.65 + 0.01 \\sum_{i=1}^{14} F_i)$
- **Brooks's Law**: Adding manpower to a late software project makes it later (communication channels $= \\frac{n(n-1)}{2}$)
- **Rayleigh-Norden Curve**: Staffing rises to peak during design/coding and tapers during testing`,
        questions: [
          {
            id: 1,
            text: 'List the four quadrants of **Boehm\'s Spiral Model** and identify the primary strength that distinguishes it from Waterfall.',
            difficulty: 'Easy',
            hint: 'Explicit risk identification and prototyping in every loop.',
            solution: 'Four quadrants: (1) Determine objectives, alternatives, and constraints; (2) Evaluate alternatives, identify and **resolve risks** (via prototypes/simulations); (3) Develop and verify next-level product; (4) Plan next phase. Its defining strength is **explicit, continuous risk management** before committing full resources.',
          },
          {
            id: 2,
            text: 'Summarize the **4 core values of the Agile Manifesto**.',
            difficulty: 'Easy',
            hint: 'Individuals & interactions, working software, customer collaboration, responding to change.',
            solution: '1. **Individuals and interactions** over processes and tools.\n2. **Working software** over comprehensive documentation.\n3. **Customer collaboration** over contract negotiation.\n4. **Responding to change** over following a plan.',
          },
          {
            id: 3,
            text: 'What are the **3 Scrum roles**, **3 artifacts**, and **4 core events**?',
            difficulty: 'Easy',
            hint: 'PO, SM, Dev Team; Product Backlog, Sprint Backlog, Increment.',
            solution: '- **Roles**: Product Owner, Scrum Master, Developers.\n- **Artifacts**: Product Backlog, Sprint Backlog, Product Increment.\n- **Events**: Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective (all inside the Sprint container).',
          },
          {
            id: 4,
            text: 'What are the **5 maturity levels of CMMI** in order?',
            difficulty: 'Easy',
            hint: 'Initial $\\to$ Managed $\\to$ Defined $\\to$ ...',
            solution: '1. **Initial** (ad-hoc, heroic efforts)\n2. **Managed** (project-level planning & tracking)\n3. **Defined** (organization-wide standard processes)\n4. **Quantitatively Managed** (statistical process control & metrics)\n5. **Optimizing** (continuous process improvement).',
          },
          {
            id: 5,
            text: 'Why is **Function Point (FP)** often preferred over **LOC (Lines of Code)** for early effort estimation and cross-language productivity comparison?',
            difficulty: 'Easy',
            hint: 'Language independence and availability at requirements stage.',
            solution: 'LOC depends heavily on programming language verbosity (Python vs. Java vs. Assembly) and coding style, penalizing concise languages, and is unknown until coding ends. **Function Points** measure user-visible functionality directly from the **SRS**, remaining language-independent.',
          },
          {
            id: 6,
            text: 'A **Semi-Detached** software project is estimated at **$40\\text{ KLOC}$** ($a_b=3.0, b_b=1.12, c_b=2.5, d_b=0.35$). Calculate Effort ($E$), Development Time ($D$), and Average Staffing.',
            difficulty: 'Medium',
            hint: 'Use $40^{1.12} \\approx 62.23$.',
            solution: '$E = 3.0 \\times 40^{1.12} \\approx 3.0 \\times 62.23 = \\mathbf{186.7\\text{ person-months}}$.\n$D = 2.5 \\times (186.7)^{0.35} \\approx 2.5 \\times 6.23 = \\mathbf{15.58\\text{ months}}$.\nAverage Staff $= 186.7 / 15.58 \\approx \\mathbf{12\\text{ developers}}$.',
          },
          {
            id: 7,
            text: 'Compute the **Function Point (FP)** count for an app with `EI=12` (avg weight 4), `EO=8` (avg weight 5), `EQ=6` (avg weight 4), `ILF=5` (avg weight 10), `EIF=2` (avg weight 7), and total Value Adjustment Factor sum $\\sum_{i=1}^{14} F_i = 45$.',
            difficulty: 'Medium',
            hint: '$\\text{UFP} = \\sum \\text{count} \\times \\text{weight}$, then multiply by $0.65 + 0.01 \\times 45$.',
            solution: '$\\text{UFP} = 12(4) + 8(5) + 6(4) + 5(10) + 2(7) = 48 + 40 + 24 + 50 + 14 = \\mathbf{176}$.\n$\\text{VAF} = 0.65 + 0.01(45) = 1.10$.\n$\\text{FP} = 176 \\times 1.10 = \\mathbf{193.6}$.',
          },
          {
            id: 8,
            text: 'Explain **Brooks\'s Law** (*"Adding manpower to a late software project makes it later"*) quantitatively using communication overhead and ramp-up cost.',
            difficulty: 'Medium',
            hint: 'Number of pairwise links in a team of $n$ people.',
            solution: '1. **Ramp-up drag**: Existing productive engineers must pause coding to onboard newcomers, reducing short-term net output.\n2. **Quadratic communication overhead**: Adding developers increases pairwise communication channels from $\\binom{n}{2} = \\frac{n(n-1)}{2}$ (e.g., going from $6$ to $12$ people jumps links from $15$ to $66$ — $4.4\\times$ coordination cost).\n3. **Sequential task dependencies** cannot be parallelized beyond the critical path.',
          },
          {
            id: 9,
            text: 'Compare **Scrum** and **Kanban** on iteration cadence, WIP limits, role structure, and handling urgent production bugs.',
            difficulty: 'Medium',
            hint: 'Time-boxed sprints vs. continuous pull flow.',
            solution: '- **Scrum**: Fixed-length Sprints (1–4 wks), prescribed roles (PO, SM, Devs), scope protected mid-sprint, measures **velocity** per sprint.\n- **Kanban**: Continuous flow without fixed sprints, explicit **WIP (Work-In-Progress) limits** per board column, optional roles, easily reprioritizes urgent bugs in the queue, measures **cycle time & lead time**.',
          },
          {
            id: 10,
            text: 'Distinguish between **Corrective**, **Adaptive**, **Perfective**, and **Preventive** software maintenance, and identify which consumes the largest share of lifecycle cost.',
            difficulty: 'Medium',
            hint: 'Lientz & Swanson study: users always want new features!',
            solution: '- **Corrective**: Fixing defects/bugs after release (~20%).\n- **Adaptive**: Updating software for new OS, hardware, APIs, or regulations (~25%).\n- **Perfective**: Adding new user-requested features and improving UX/performance (~50%, **largest share**).\n- **Preventive (Reengineering)**: Refactoring/cleaning technical debt to improve future maintainability (~5%).',
          },
          {
            id: 11,
            text: 'In **Intermediate COCOMO**, an Embedded module of $50\\text{ KLOC}$ ($a_i=2.8, b_i=1.20$) has Effort Adjustment Factor $\\text{EAF} = 1.15 \\times 0.90 \\times 1.25$. Compute adjusted effort $E$ and explain why **Intermediate COCOMO** improves upon Basic COCOMO.',
            difficulty: 'Exam-Level',
            hint: '$E = a_i (\\text{KLOC})^{b_i} \\times \\text{EAF}$.',
            solution: 'Nominal effort $E_{\\text{nom}} = 2.8 \\times 50^{1.20} \\approx 2.8 \\times 109.34 = 306.15\\text{ PM}$.\n$\\text{EAF} = 1.15 \\times 0.90 \\times 1.25 = 1.29375$.\nAdjusted effort $E = 306.15 \\times 1.29375 \\approx \\mathbf{396.1\\text{ person-months}}$.\nIntermediate COCOMO improves accuracy by incorporating **15 Cost Drivers** across Product, Hardware, Personnel (e.g., `ACAP`, `PCAP`), and Project attributes.',
          },
          {
            id: 12,
            text: 'Using **Putnam\'s Resource Allocation Model** ($L = C_k \\cdot K^{1/3} \\cdot t_d^{4/3}$), show why compressing delivery schedule $t_d$ by $25\\%$ dramatically explodes total effort $K$ (the **Schedule Compression Trade-off**).',
            difficulty: 'Exam-Level',
            hint: 'Solve for $K$ in terms of $t_d$: $K \\propto t_d^{-4}$!',
            solution: 'Rearranging Putnam\'s equation for fixed size $L$ and technology constant $C_k$: $K = \\left(\\frac{L}{C_k}\\right)^3 t_d^{-4}$.\nIf $t_d$ is compressed to $0.75\\,t_d$, the new effort becomes:\n$$K_{\\text{new}} = K_{\\text{old}} \\cdot (0.75)^{-4} = K_{\\text{old}} \\cdot \\frac{256}{81} \\approx \\mathbf{3.16\\, K_{\\text{old}}}$$ (more than tripling effort for a $25\\%$ schedule reduction — and impossible below Putnam\'s minimum feasible time!).',
          },
          {
            id: 13,
            text: 'Design a **CI/CD + Trunk-Based Development** workflow for a 20-engineer Agile team and contrast it with **GitFlow** on merge conflict frequency and release lead time.',
            difficulty: 'Exam-Level',
            hint: 'Short-lived feature branches + feature flags vs. long-lived `develop`/`release` branches.',
            solution: '**Trunk-Based Development**: Engineers merge small PRs to `main` daily behind **feature flags**, triggering automated CI (lint, unit/integration tests, container build) and progressive CD (canary/blue-green). **GitFlow** maintains long-lived `develop`, `feature/*`, and `release/*` branches, causing painful **integration merge hell** and multi-day release stabilization, whereas Trunk-Based + CI/CD achieves continuous small batches and rapid rollback.',
          },
          {
            id: 14,
            text: 'Explain **Technical Debt** (Ward Cunningham\'s metaphor) using Martin Fowler\'s **Technical Debt Quadrant** (Reckless/Prudent $\\times$ Deliberate/Inadvertent) and quantify how delaying refactoring affects feature velocity over sprints.',
            difficulty: 'Exam-Level',
            hint: 'Interest payments on unaddressed design shortcuts slow down every future change.',
            solution: 'Fowler\'s quadrant distinguishes: (1) **Prudent-Deliberate** (*"Ship now for deadline, refactor next sprint"*), (2) **Prudent-Inadvertent** (*"Now we know how we should have built it"*), (3) **Reckless-Deliberate** (*"No time for tests/design"*), and (4) **Reckless-Inadvertent** (*"What\'s layering?"*). Unpaid debt acts like compounding interest: bug rates and change coupling rise, causing sprint velocity on new business features to decay exponentially unless ~15–20% capacity is allocated to continuous refactoring.',
          },
          {
            id: 15,
            text: 'Given an SRS where a system has 5 tasks with PERT estimates $(O, M, P)$ in days: $T_1(2,4,6)$, $T_2(3,5,13)$ (depends on $T_1$), $T_3(4,6,8)$ (depends on $T_1$), $T_4(1,3,5)$ (depends on $T_2, T_3$), compute the **Critical Path expected duration** and **standard deviation**.',
            difficulty: 'Exam-Level',
            hint: 'Expected time $t_e = \\frac{O + 4M + P}{6}$, variance $\\sigma^2 = \\left(\\frac{P - O}{6}\\right)^2$.',
            solution: '- $T_1$: $t_e = \\frac{2+16+6}{6} = 4$, $\\sigma_1^2 = (4/6)^2 = 4/9$.\n- $T_2$: $t_e = \\frac{3+20+13}{6} = 6$, $\\sigma_2^2 = (10/6)^2 = 25/9$.\n- $T_3$: $t_e = \\frac{4+24+8}{6} = 6$, $\\sigma_3^2 = (4/6)^2 = 4/9$.\n- $T_4$: $t_e = \\frac{1+12+5}{6} = 3$, $\\sigma_4^2 = (4/6)^2 = 4/9$.\nBoth paths $T_1\\text{–}T_2\\text{–}T_4$ and $T_1\\text{–}T_3\\text{–}T_4$ have expected duration $4 + 6 + 3 = \\mathbf{13\\text{ days}}$! Using the higher-variance critical path $T_1\\text{–}T_2\\text{–}T_4$: $\\sigma_{\\text{CP}} = \\sqrt{\\frac{4 + 25 + 4}{9}} = \\frac{\\sqrt{33}}{3} \\approx \\mathbf{1.91\\text{ days}}$.',
          },
        ],
      },
      {
        id: 'csl308-requirements',
        title: 'Requirements',
        order: 2,
        estimatedTime: 50,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Functional vs Non-functional Requirements | Requirement Engineering | Software Engineering',
            embedUrl: 'https://www.youtube.com/embed/IBqO6aUkJSE?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=IBqO6aUkJSE',
            duration: '5:03',
            instructor: 'Gate Smashers',
          },
          {
            platform: 'YouTube',
            title: 'Use Case Diagram in UML | Software Engineering',
            embedUrl: 'https://www.youtube.com/embed/Hj6Lkoi_VoM?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=Hj6Lkoi_VoM',
            duration: '6:55',
            instructor: 'Gate Smashers',
          },
        ],
        lectureNotes: `### Requirements Engineering Pipeline
Requirements Engineering bridges stakeholder intent and technical architecture through four iterative activities:
1. **Elicitation**: Interviews, questionnaires, JAD (Joint Application Design) workshops, ethnography/observation, and prototyping.
2. **Analysis & Negotiation**: Resolving conflicting stakeholder goals, prioritizing via **MoSCoW** (**M**ust have, **S**hould have, **C**ould have, **W**on't have), and feasibility checks (technical, economic, operational).
3. **Specification (SRS — IEEE 830 / ISO 29148)**: Formalizing **Functional Requirements** (what the system *does* — inputs, processing, outputs) and **Non-Functional Requirements (NFRs)** (quality attributes: latency $< 100\\text{ ms}$ at p99, $99.95\\%$ availability, OWASP security, accessibility).
4. **Validation & Management**: Reviews, walkthroughs, traceability matrices (**RTM**), and formal change control.

### Characteristics of a Good SRS
An ideal SRS must be **Correct**, **Unambiguous**, **Complete**, **Consistent**, **Ranked for importance/stability**, **Verifiable** (testable with quantitative bounds, NOT *"system shall be fast"*), **Modifiable**, and **Traceable**.

### Modeling Tools: DFDs, Use Cases & Modularity
- **Data Flow Diagrams (DFD)**: Functional modeling using External Entities (rectangles), Processes (circles/bubbles), Data Stores (open rectangles), and Data Flows (arrows). **Context Diagram (Level-0)** shows the entire system as a single process; **Balancing** requires Level-$k$ inputs/outputs to match its parent Level-$(k-1)$ process.
- **UML Use Cases**: Capture functional interactions between **Actors** and **Use Cases** with **\`<<include>>\`** (mandatory shared sub-behavior) and **\`<<extend>>\`** (optional/conditional insertion).
- **Structured Design (Cohesion & Coupling)**: Aim for **High Cohesion** (Functional $>$ Sequential $>$ Communicational $>$ Procedural $>$ Temporal $>$ Logical $>$ Coincidental) and **Low Coupling** (Data $<$ Stamp $<$ Control $<$ External $<$ Common $<$ Content).

\`\`\`markdown
# Example Requirements Traceability Matrix (RTM) & Verifiable NFR
| Req ID | Type       | Specification                                                    | Design Ref | Test Case |
|--------|------------|------------------------------------------------------------------|------------|-----------|
| FR-01  | Functional | System shall generate PDF fee receipt within 2s of payment ack.  | ARCH-PAY-3 | TC-PAY-12 |
| NFR-01 | Perf/SLA   | API /courses p95 latency <= 150 ms under 500 concurrent users.   | CACHE-02   | LT-04     |
\`\`\``,
        quickFormulas: `- **Cohesion (Best $\\to$ Worst)**: Functional $>$ Sequential $>$ Communicational $>$ Procedural $>$ Temporal $>$ Logical $>$ Coincidental
- **Coupling (Best $\\to$ Worst)**: Data $<$ Stamp $<$ Control $<$ External $<$ Common $<$ Content
- **DFD Balancing Rule**: Total external inputs/outputs of a decomposed Level-$(k)$ DFD must equal those of the parent process in Level-$(k-1)$
- **Halstead Volume** (complexity metric): $V = (N_1 + N_2)\\log_2(\\eta_1 + \\eta_2)$
- **McCabe Cyclomatic Complexity**: $V(G) = E - N + 2P = \\text{Predicates} + 1$`,
        questions: [
          {
            id: 1,
            text: 'Distinguish between **Functional Requirements** and **Non-Functional Requirements (NFRs)** with two concrete examples of each for a university portal.',
            difficulty: 'Easy',
            hint: 'Behavior/features vs. system quality attributes & constraints.',
            solution: '**Functional** (what it does): (1) *"Students can register for up to 24 credits per semester."* (2) *"System emails grade cards upon Senate approval."* **Non-Functional** (how well it performs): (1) *"Login page responds in $\\le 500\\text{ ms}$ for 5,000 concurrent users."* (2) *"All passwords hashed with Argon2id and TLS 1.3 enforced."*',
          },
          {
            id: 2,
            text: 'Rewrite the ambiguous requirement *"The search feature must be fast and user-friendly"* so that it satisfies the **Verifiable** criterion of an IEEE 830 SRS.',
            difficulty: 'Easy',
            hint: 'Replace subjective adjectives with measurable thresholds.',
            solution: '*"95% of keyword search queries over 100,000 indexed courses shall return ranked results in $\\le 200\\text{ ms}$, and first-time students shall locate a course syllabus in $\\le 3$ clicks without training (verified by usability testing with $\\ge 90\\%$ task completion)."*',
          },
          {
            id: 3,
            text: 'What is a **Context Diagram (Level-0 DFD)**, and what rule prevents data stores from appearing at Level 0?',
            difficulty: 'Easy',
            hint: 'Internal memory belongs inside the system boundary.',
            solution: 'A **Context Diagram (Level-0 DFD)** depicts the entire software system as a **single process bubble** interacting with external entities (sources/sinks) via input/output data flows. Internal **data stores** are omitted at Level 0 because they are internal to the system and are only revealed at Level 1 decomposition.',
          },
          {
            id: 4,
            text: 'Contrast **`<<include>>`** and **`<<extend>>`** relationships in UML Use Case diagrams.',
            difficulty: 'Easy',
            hint: 'Mandatory subroutine vs. optional hook.',
            solution: '- **`<<include>>`**: Base use case *always* invokes the included use case (e.g., `Checkout <<include>> AuthenticateUser`); arrow points from base $\\to$ included.\n- **`<<extend>>`**: Extending use case inserts *optional/conditional* behavior at an extension point (e.g., `ApplyPromoCode <<extend>> Checkout`); arrow points from extension $\\to$ base.',
          },
          {
            id: 5,
            text: 'Why do software architects strive for **High Cohesion** and **Low Coupling**?',
            difficulty: 'Easy',
            hint: 'Ripple effects of changes and module reuse.',
            solution: '**High cohesion** means every element inside a module works toward one focused responsibility, making it easier to understand, test, and reuse. **Low coupling** minimizes dependencies between modules so modifying one module causes minimal **ripple effects** across the codebase.',
          },
          {
            id: 6,
            text: 'Rank the 7 levels of **Cohesion** from **Best (most desirable)** to **Worst** and define **Communicational** vs. **Sequential Cohesion**.',
            difficulty: 'Medium',
            hint: 'F-S-C-P-T-L-C.',
            solution: 'Best $\\to$ Worst: **Functional $>$ Sequential $>$ Communicational $>$ Procedural $>$ Temporal $>$ Logical $>$ Coincidental**.\n- **Sequential Cohesion**: Output of part $A$ becomes input to part $B$ inside the module (assembly line).\n- **Communicational Cohesion**: Parts operate on the **same input data structure** or update the same record, without strict data-pipeline order.',
          },
          {
            id: 7,
            text: 'Rank **Coupling** types from **Best (loosest)** to **Worst (tightest)** and explain why **Stamp Coupling** can still harm maintainability compared to **Data Coupling**.',
            difficulty: 'Medium',
            hint: 'Passing an entire composite object when only one field is needed.',
            solution: 'Best $\\to$ Worst: **Data $<$ Stamp $<$ Control $<$ External $<$ Common $<$ Content**.\nIn **Stamp Coupling**, a caller passes an entire composite struct/DTO (e.g., `UserProfile` with 20 fields) to a function that only reads `user.email`. Changing unrelated fields in `UserProfile` forces recompilation/retesting of that function and leaks unnecessary data.',
          },
          {
            id: 8,
            text: 'What is a **Requirements Traceability Matrix (RTM)**, and compare **Forward Traceability** vs. **Backward Traceability**?',
            difficulty: 'Medium',
            hint: 'Following requirements downstream to tests vs. upstream to business goals.',
            solution: 'An **RTM** links requirements to design artifacts, code modules, and test cases.\n- **Forward Traceability**: Tracks every requirement forward to design, implementation, and tests (ensures **nothing is missed**).\n- **Backward Traceability**: Tracks every code module/test back to a valid requirement (detects **gold-plating / unrequested scope creep** and assesses impact when a requirement changes).',
          },
          {
            id: 9,
            text: 'Identify the **DFD syntax errors** in a student\'s Level-1 DFD containing: (a) an arrow directly from External Entity `Bank` to Data Store `Ledger`, (b) a process `Verify` with inputs only and zero outputs (**black hole**), and (c) an arrow directly between two Data Stores.',
            difficulty: 'Medium',
            hint: 'Every valid DFD flow must involve at least one **Process**!',
            solution: 'All three violate fundamental DFD rules:\n(a) External entities cannot read/write Data Stores directly — data must pass through a **Process**.\n(b) A process with inputs and zero outputs is a **Black Hole** (unusable dead-end; conversely outputs without inputs is a **Miracle**).\n(c) Two Data Stores cannot exchange data directly without a **Process** transforming/copying it.',
          },
          {
            id: 10,
            text: 'Distinguish between **Verification** and **Validation** (Barry Boehm\'s classic phrasing) and map SRS reviews vs. User Acceptance Testing (UAT) to them.',
            difficulty: 'Medium',
            hint: '*"Are we building the product right?"* vs. *"Are we building the right product?"*',
            solution: '- **Verification** (*"Are we building the product right?"*): Checks conformance to specifications/standards via static reviews, SRS inspections, unit/integration tests.\n- **Validation** (*"Are we building the right product?"*): Checks whether the built software actually solves the user\'s real-world needs via **UAT**, beta trials, and requirement prototypes.',
          },
          {
            id: 11,
            text: 'Given two conflicting requirements in a banking SRS: `R1` (*"Lock account after 3 failed PIN attempts for 24h"*) and `R2` (*"Allow VIP users instant 24/7 ATM access with OTP fallback"*), classify this SRS defect, propose a resolution, and explain **Requirements Negotiation (WinWin Spiral)**.',
            difficulty: 'Exam-Level',
            hint: 'Consistency defect between global security rule and VIP availability rule.',
            solution: 'This is a **Consistency** defect (contradictory specifications). Resolution: Introduce an explicit exception/precedence clause (*"After 3 wrong PINs, block PIN auth for 24h; allow VIP accounts single-use hardware-token/OTP unlock"*). In Boehm\'s **WinWin negotiation**, stakeholders identify **Win Conditions**, surface **Issues/Conflicts**, negotiate **Options**, and record **Agreements** cleanly in the SRS.',
          },
          {
            id: 12,
            text: 'Apply **Kano Model** classification (**Basic/Must-be**, **Performance/One-dimensional**, **Excitement/Delighter**) to prioritize features for an academic course portal, and explain how Kano categories drift over time.',
            difficulty: 'Exam-Level',
            hint: 'Yesterday\'s delighter becomes today\'s baseline expectation.',
            solution: '- **Must-be (Basic)**: Accurate grade display, login reliability (absence causes severe dissatisfaction; presence gives zero extra praise).\n- **Performance**: Fast timetable search, instant PDF transcript downloads (linear satisfaction).\n- **Delighter**: AI prerequisite conflict advisor, one-click calendar sync.\nOver time, features **drift downward**: Delighters become Performance expectations and eventually Basic hygiene features as competitors copy them.',
          },
          {
            id: 13,
            text: 'Compute **Information Flow Complexity (Henry–Kafura Metric)** for a module $M$ having $3$ input parameters, $1$ global data structure read, $2$ output parameters, and $2$ global structures written, with code length $100$ LOC.',
            difficulty: 'Exam-Level',
            hint: '$\\text{IFC}(M) = \\text{Length} \\times (\\text{fan-in} \\times \\text{fan-out})^2$.',
            solution: '$\\text{fan-in} = 3 + 1 = 4$, $\\text{fan-out} = 2 + 2 = 4$.\n$$\\text{IFC}(M) = 100 \\times (4 \\times 4)^2 = 100 \\times 256 = \\mathbf{25{,}600}$$\nHigh $\\text{IFC}$ flags modules with excessive coupling/global state that are prime candidates for decomposition.',
          },
          {
            id: 14,
            text: 'Explain **Decision Tables** vs. **Decision Trees** for specifying complex business rules in an SRS (e.g., university scholarship eligibility based on CGPA, income, and attendance).',
            difficulty: 'Exam-Level',
            hint: 'Completeness checking ($2^n$ condition combinations) vs. visual readability.',
            solution: 'A **Decision Table** lists conditions, actions, and rules in a matrix, making **completeness** ($2^n$ binary combinations) and **contradiction/redundancy** trivially verifiable; ideal when $\\ge 3$ interacting conditions exist. A **Decision Tree** visualizes sequential branches and probabilities cleanly for non-technical stakeholders, though it grows unwieldy for large rule sets.',
          },
          {
            id: 15,
            text: 'In **Formal Specification** (Z notation / pre- and post-conditions), write an unambiguous contract (`requires` / `ensures`) for `withdraw(acct, amount)` ensuring no negative balance and atomic state update.',
            difficulty: 'Exam-Level',
            hint: 'Refer to pre-state `old(acct.balance)` vs. post-state `acct.balance`.',
            solution: '- **Precondition (`requires`)**: `amount > 0 && acct.status == ACTIVE && acct.balance >= amount`\n- **Postcondition (`ensures`)**: `acct.balance == old(acct.balance) - amount && acct.balance >= 0 && result == SUCCESS`\n- **Invariant**: `forall a in Accounts: a.balance >= 0` (must hold before and after every public operation).',
          },
        ],
      },
      {
        id: 'csl308-design-patterns',
        title: 'Design Patterns',
        order: 3,
        estimatedTime: 60,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: '10 Design Patterns Explained in 10 Minutes',
            embedUrl: 'https://www.youtube.com/embed/tv-_1er1mWI?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=tv-_1er1mWI',
            duration: '11:04',
            instructor: 'Fireship',
          },
          {
            platform: 'YouTube',
            title: 'Liskov\'s Substitution Principle | SOLID Design Principles (ep 1 part 1)',
            embedUrl: 'https://www.youtube.com/embed/ObHQHszbIcE?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=ObHQHszbIcE',
            duration: '16:08',
            instructor: 'Christopher Okhravi',
          },
        ],
        lectureNotes: `### SOLID Principles & Modular Object-Oriented Design
Robert C. Martin's **SOLID** principles guide extensible, low-coupling OO architecture:
- **S — Single Responsibility (SRP)**: A class should have one, and only one, reason to change.
- **O — Open/Closed (OCP)**: Open for extension, closed for modification (via interfaces/polymorphism).
- **L — Liskov Substitution (LSP)**: Subtypes $S \\preceq T$ must be substitutable for $T$ without breaking invariants or strengthening preconditions / weakening postconditions.
- **I — Interface Segregation (ISP)**: Prefer many small role-specific interfaces over one fat monolithic interface.
- **D — Dependency Inversion (DIP)**: High-level policy modules should depend on **abstractions**, not concrete low-level details.

### Gang of Four (GoF) Design Patterns
The 23 classic GoF patterns fall into three families:
1. **Creational Patterns** (abstracting instantiation):
   - **Singleton**: Guarantees a single global instance (use thread-safe double-checked locking or enum/module singleton; beware hidden global state in tests).
   - **Factory Method / Abstract Factory**: Delegates object creation to subclasses or produces families of related objects without specifying concrete classes.
   - **Builder**: Separates step-by-step construction of complex objects from their representation (avoiding telescoping constructors).
2. **Structural Patterns** (composing classes & objects):
   - **Adapter**: Converts an incompatible interface into one the client expects (wrapper).
   - **Decorator**: Attaches dynamic responsibilities to objects at runtime via recursive composition (avoids $2^n$ subclass explosion).
   - **Facade**: Provides a unified simplified interface to a complex subsystem.
   - **Proxy**: Controls access (lazy loading, caching, ACL, remote RPC).
3. **Behavioral Patterns** (communication & algorithms):
   - **Observer**: One-to-many publish–subscribe dependency so observers update automatically on subject state change.
   - **Strategy**: Encapsulates interchangeable algorithms behind a common interface, selectable at runtime.
   - **Command**: Encapsulates a request as an object (supporting undo/redo, queuing, audit logs).

\`\`\`typescript
// Strategy Pattern: interchangeable fee/discount policies (OCP compliant)
interface PricingStrategy {
  calculate(baseAmount: number): number;
}

class StudentDiscount implements PricingStrategy {
  calculate(baseAmount: number): number { return baseAmount * 0.80; }
}

class FestivalDiscount implements PricingStrategy {
  calculate(baseAmount: number): number { return Math.max(0, baseAmount - 500); }
}

class BillingEngine {
  constructor(private strategy: PricingStrategy) {}
  setStrategy(s: PricingStrategy) { this.strategy = s; }
  checkout(amount: number): number { return this.strategy.calculate(amount); }
}
\`\`\``,
        quickFormulas: `- **Pattern Selection Cheat Sheet**:
  - Single instance $\\to$ **Singleton**; Create family of products $\\to$ **Abstract Factory**; Stepwise complex object $\\to$ **Builder**
  - Incompatible API $\\to$ **Adapter**; Add behavior dynamically $\\to$ **Decorator**; Simplify subsystem $\\to$ **Facade**; Access gate $\\to$ **Proxy**
  - Swap algorithm at runtime $\\to$ **Strategy**; Pub-sub event broadcast $\\to$ **Observer**; Undo/queue actions $\\to$ **Command**
- **Prefer Composition over Inheritance**: A Decorator chain of $k$ wrappers avoids $2^k$ static subclasses
- **Cyclomatic Benefit**: Replacing $n$-branch \`switch\` statements with **Strategy/State** reduces per-method complexity from $O(n)$ to $O(1)$`,
        questions: [
          {
            id: 1,
            text: 'Expand the **SOLID** acronym and explain the **Open/Closed Principle (OCP)** with a brief example.',
            difficulty: 'Easy',
            hint: 'Add new payment gateways without editing `if/else` inside `PaymentService`.',
            solution: '**S**ingle Responsibility, **O**pen/Closed, **L**iskov Substitution, **I**nterface Segregation, **D**ependency Inversion.\n**OCP**: Modules should be open for extension and closed for modification. Instead of editing `if (type == "UPI") ... else if (type == "Card")` inside `Checkout`, define a `PaymentProcessor` interface and add new classes (`CryptoProcessor`) without modifying tested `Checkout` code.',
          },
          {
            id: 2,
            text: 'Classify **Singleton, Adapter, Observer, Builder, Decorator, Strategy, Facade, Abstract Factory** into Creational, Structural, and Behavioral patterns.',
            difficulty: 'Easy',
            hint: '3 Creational, 3 Structural, 2 Behavioral.',
            solution: '- **Creational**: Singleton, Builder, Abstract Factory.\n- **Structural**: Adapter, Decorator, Facade.\n- **Behavioral**: Observer, Strategy.',
          },
          {
            id: 3,
            text: 'Differentiate between **Adapter** and **Decorator** structural patterns.',
            difficulty: 'Easy',
            hint: 'Changing an interface vs. enhancing behavior with the same interface.',
            solution: '**Adapter** changes the interface of an existing class to match what a client expects (`LegacyXmlParser` $\\to$ `JsonParser`). **Decorator** keeps the **exact same interface** as the wrapped object while dynamically layering extra behavior (e.g., `BufferedReader(FileReader)` or `EncryptedStream(CompressedStream)`).',
          },
          {
            id: 4,
            text: 'What problem does the **Builder** pattern solve compared to telescoping constructors?',
            difficulty: 'Easy',
            hint: 'Objects with many optional configuration parameters.',
            solution: 'When a class has many optional parameters (`new HttpRequest(url, timeout, retries, headers, proxy, ...)`), telescoping constructors are error-prone and hard to read. **Builder** provides readable fluent step-by-step setters (`.timeout(5000).retries(3).build()`) and can enforce immutability and validation in `.build()`.',
          },
          {
            id: 5,
            text: 'How does the **Observer** pattern achieve loose coupling between a data model and multiple UI views?',
            difficulty: 'Easy',
            hint: 'Subject only knows an `Observer` interface.',
            solution: 'The **Subject** maintains a list of abstract `Observer` subscribers and notifies them on state changes (`notifyAll()`). The Subject has zero compile-time dependency on concrete UI widgets (chart, table, status badge), allowing views to be attached/detached dynamically at runtime.',
          },
          {
            id: 6,
            text: 'Explain **Liskov Substitution Principle (LSP)** using the classic **`Rectangle` vs. `Square`** inheritance violation.',
            difficulty: 'Medium',
            hint: 'What happens when a function expecting `Rectangle` calls `r.setWidth(5); r.setHeight(4); assert(r.area() == 20)`?',
            solution: 'In mathematics a square *is-a* rectangle, but in mutable OO code `Square` overrides `setWidth` and `setHeight` to keep `width == height`. A client passing a `Square` to `resize(Rectangle r)` expecting independent width/height invariants sees `r.area() == 16` instead of `20`, violating **LSP**. Fix: make shapes immutable or derive both from an abstract `Shape` interface.',
          },
          {
            id: 7,
            text: 'Compare the **Strategy** pattern and the **State** pattern — their UML class diagrams look identical, so how do they differ in intent and control?',
            difficulty: 'Medium',
            hint: 'Who chooses the next concrete implementation: the client or the states themselves?',
            solution: 'In **Strategy**, the *client* explicitly injects or switches an independent algorithm (e.g., `MergeSort` vs `QuickSort`), and strategies don\'t know about each other. In **State**, state transitions are driven internally by the `Context` or the `State` objects themselves (e.g., `Draft -> Submitted -> Approved`), encapsulating finite-state machine behavior.',
          },
          {
            id: 8,
            text: 'Write thread-safe **Singleton** code (Double-Checked Locking or Bill Pugh Holder) and explain why naive lazy initialization fails under multithreading.',
            difficulty: 'Medium',
            hint: 'Race condition on `if (instance == null)` and instruction reordering without `volatile`.',
            solution: 'Naive `if (instance == null) instance = new Singleton();` allows two threads to pass `null` simultaneously and construct two instances. Even double-checked locking fails without `volatile` due to constructor instruction reordering!\n```java\npublic class Registry {\n    private Registry() {}\n    private static class Holder {\n        private static final Registry INSTANCE = new Registry();\n    }\n    public static Registry getInstance() { return Holder.INSTANCE; }\n}\n```\n(JVM class initialization guarantees thread-safe lazy loading.)',
          },
          {
            id: 9,
            text: 'Contrast **Decorator**, **Proxy**, and **Facade** in terms of interface similarity and primary intent.',
            difficulty: 'Medium',
            hint: 'Add behavior vs. control access vs. simplify a multi-class API.',
            solution: '- **Decorator**: Same interface; dynamically stacks **additional responsibilities** (client explicitly composes layers).\n- **Proxy**: Same interface; controls **access, lazy init, caching, or remote calls** transparently (often manages real subject lifecycle).\n- **Facade**: **New, simpler** coarse-grained interface hiding a complex multi-class subsystem.',
          },
          {
            id: 10,
            text: 'Demonstrate **Dependency Inversion Principle (DIP)** by refactoring a `NotificationService` that directly instantiates `new SmtpEmailClient()`.',
            difficulty: 'Medium',
            hint: 'Introduce a `MessageSender` interface and inject it via the constructor.',
            solution: 'Before: high-level `NotificationService` depends directly on low-level `SmtpEmailClient` (hard to unit test or swap for SMS).\nAfter (DIP): Define `interface MessageSender { send(to, msg): void }` owned by the domain layer; inject it via constructor (`constructor(private sender: MessageSender)`). Both `NotificationService` and `SmtpEmailClient implements MessageSender` depend on the abstraction.',
          },
          {
            id: 11,
            text: 'Design a **Command** pattern architecture supporting **multi-level Undo/Redo** and **Macro recording** for a text editor, detailing `execute()`, `undo()`, and `CommandHistory`.',
            difficulty: 'Exam-Level',
            hint: 'Store inverse state/delta inside each Command object + two stacks (`undoStack`, `redoStack`).',
            solution: 'Define `interface Command { execute(): void; undo(): void; }`. Concrete commands (`InsertTextCmd(doc, pos, text)`, `DeleteCmd(doc, pos, len)`) capture exact parameters and deleted/overwritten snapshot inside the command object. `EditorInvoker` pushes executed commands onto `undoStack` and clears `redoStack`. `undo()` pops from `undoStack`, calls `cmd.undo()`, and pushes to `redoStack`. A `MacroCommand` (also applying **Composite** pattern) stores `List<Command>`, executes forward and undoes in **reverse order**.',
          },
          {
            id: 12,
            text: 'Explain why a naive **Observer** implementation can cause **memory leaks (Lapsed Listener problem)** and **cascading/inconsistent intermediate updates**, and how weak references / event queues solve them.',
            difficulty: 'Exam-Level',
            hint: 'Long-lived Subject holds strong references to short-lived UI observers.',
            solution: '1. **Lapsed Listener Leak**: If a short-lived screen subscribes to a long-lived singleton Subject and forgets `unsubscribe()`, the Subject\'s strong reference prevents garbage collection. Fix: `WeakReference` observers or scoped lifecycle subscriptions.\n2. **Glitch / Inconsistent State**: If Subject mutates 2 fields and notifies after the 1st, or Diamond dependency (`A -> B, C -> D`) triggers `D` twice with mixed old/new values, batching notifications or topological reactive propagation prevents glitches.',
          },
          {
            id: 13,
            text: 'Compare **Factory Method** vs. **Abstract Factory** when building a cross-platform UI toolkit (`Button`, `Checkbox`, `Scrollbar` across `Windows`, `macOS`, `Linux`).',
            difficulty: 'Exam-Level',
            hint: 'One product via inheritance vs. an entire consistent family via object composition.',
            solution: '**Factory Method** defines a single creator method `createButton()` overridden by subclasses (`WindowsDialog`, `MacDialog`) — good for one product type. **Abstract Factory** defines `interface GUIFactory { createButton(); createCheckbox(); createScrollbar(); }` implemented by `MacFactory` and `WinFactory`, guaranteeing **cross-product family consistency** (never mixing a macOS button with a Windows scrollbar).',
          },
          {
            id: 14,
            text: 'How does the **Visitor** pattern enable **Double Dispatch** in single-dispatch languages (Java/C++), and what is the **Expression Problem** trade-off between OOP and Visitor?',
            difficulty: 'Exam-Level',
            hint: 'Adding new operations vs. adding new AST node classes.',
            solution: 'Single-dispatch OOP resolves `node.eval()` using only `node`\'s runtime class. **Visitor** performs `node.accept(visitor)` $\\to$ `visitor.visitBinaryExpr(this)`, dispatching on *both* the `Node` type and the `Visitor` type (**Double Dispatch**). Trade-off: Classic OOP makes adding new node classes easy but new operations hard; **Visitor** makes adding new operations (`TypeChecker`, `CodeGen`, `PrettyPrinter`) trivial, while adding a new AST node class forces updating every `Visitor` interface.',
          },
          {
            id: 15,
            text: 'Identify the **Model–View–Controller (MVC)** vs. **Model–View–ViewModel (MVVM)** architectural patterns and explain which GoF patterns (Observer, Strategy, Composite) compose classic MVC.',
            difficulty: 'Exam-Level',
            hint: 'Smalltalk MVC trio: View observes Model, Controller acts as Strategy for View, Views form a Composite.',
            solution: 'In classic **MVC**: (1) **Observer** links Model $\\to$ View so UI auto-refreshes on data updates; (2) **Strategy** links View $\\to$ Controller so input handling policies can be swapped; (3) **Composite** structures nested UI View hierarchies. **MVVM** replaces explicit Controller/View wiring with declarative **two-way data binding** between View and a UI-framework-agnostic **ViewModel**.',
          },
        ],
      },
      {
        id: 'csl308-testing',
        title: 'Testing',
        order: 4,
        estimatedTime: 60,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'White Box vs Black Box Testing | Software Engineering',
            embedUrl: 'https://www.youtube.com/embed/89VOHd8F8Ao?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=89VOHd8F8Ao',
            duration: '5:45',
            instructor: 'Gate Smashers',
          },
          {
            platform: 'YouTube',
            title: 'Software Testing Course – Playwright, E2E, and AI Agents',
            embedUrl: 'https://www.youtube.com/embed/jydYq7oAtD8?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=jydYq7oAtD8',
            duration: '1:03:31',
            instructor: 'freeCodeCamp.org',
          },
        ],
        lectureNotes: `### Testing Hierarchy & V-Model
Software testing progresses from fine-grained developer checks to system validation (**Testing Pyramid**):
1. **Unit Testing**: Isolates a single function/class using **Mocks**, **Stubs**, and **Fakes**.
2. **Integration Testing**: Verifies module interfaces via **Top-Down** (needs stubs), **Bottom-Up** (needs drivers), or **Sandwich** strategies.
3. **System Testing**: End-to-end verification against SRS (functional, load/stress, security, usability).
4. **Acceptance Testing (Alpha/Beta/UAT)**: Validates real-world fitness with customers.
5. **Regression Testing**: Re-runs existing test suites after bug fixes/changes to ensure no previously working behavior broke.

### Black-Box Testing Techniques (Specification-Based)
Treats the program as an opaque box using only inputs/outputs:
- **Equivalence Class Partitioning (ECP)**: Divide input domain into valid & invalid classes so one representative catches faults for the entire class.
- **Boundary Value Analysis (BVA)**: Errors cluster at boundaries! For an integer input in $[a, b]$, test **5 values**: $\\{a-1,\\; a,\\; a+1,\\; \\text{nom},\\; b-1,\\; b,\\; b+1\\}$ (6 or 7 with $\\text{nom}$); for $n$ independent variables, normal BVA requires **$4n + 1$** test cases, and **Robust BVA** (including $a-1, b+1$) requires **$6n + 1$** test cases.
- **Decision Table & State Transition Testing**: Systematic coverage of multi-condition rules and state machines.

### White-Box Testing & Cyclomatic Complexity
Uses source code structure / **Control Flow Graph (CFG)**:
- **Coverage Hierarchy**: Statement Coverage $\\subseteq$ Branch (Decision) Coverage $\\subseteq$ Condition Coverage / MC/DC $\\subseteq$ Path Coverage.
- **McCabe's Cyclomatic Complexity $V(G)$**: Measures linearly independent paths through a CFG with $E$ edges, $N$ nodes, and $P$ connected components (usually $P=1$):
  $$V(G) = E - N + 2P = R\\text{ (planar regions)} = \\text{Predicate Nodes } (d) + 1$$
  **Basis Path Testing** guarantees every statement and every branch outcome is executed at least once using $V(G)$ independent paths.
- **Mutation Testing**: Injects tiny syntactic faults (**mutants**, e.g. changing \`<\` to \`<=\` or \`+\` to \`-\`) to measure test suite quality via **Mutation Score**:
  $$\\text{Mutation Score} = \\frac{\\text{Killed Mutants}}{\\text{Total Mutants} - \\text{Equivalent Mutants}}$$

\`\`\`python
# Example: 100% Statement Coverage does NOT imply 100% Branch Coverage!
def discount(price: float, is_vip: bool) -> float:
    if is_vip:
        price = price * 0.8
    return price

# Test 1: discount(100, True) -> 80.0 achieves 100% STATEMENT coverage,
# yet only 50% BRANCH coverage (the False branch of \`if is_vip\` was never tested!).
\`\`\``,
        quickFormulas: `- **Cyclomatic Complexity**: $V(G) = E - N + 2P = \\text{Binary Predicates} + 1 = \\text{Regions}$
- **Boundary Value Analysis (for $n$ variables)**:
  - Normal BVA ($\\min, \\min+, \\text{nom}, \\max-, \\max$): **$4n + 1$** test cases
  - Robust BVA (adds $\\min-, \\max+$): **$6n + 1$** test cases
  - Worst-case BVA: $5^n$ (normal), $7^n$ (robust)
- **Coverage Strength**: $\\text{Path} \\implies \\text{MC/DC} \\implies \\text{Branch} \\implies \\text{Statement}$
- **Defect Removal Efficiency**: $\\text{DRE} = \\frac{E}{E + D}$ ($E=$ bugs found before release, $D=$ bugs found after release)`,
        questions: [
          {
            id: 1,
            text: 'Distinguish between **Error (Mistake)**, **Fault (Bug/Defect)**, and **Failure** per IEEE terminology.',
            difficulty: 'Easy',
            hint: 'Human action $\\to$ code flaw $\\to$ runtime misbehavior.',
            solution: '- **Error**: A human misconception or mistake by a developer.\n- **Fault (Defect/Bug)**: The static flaw introduced into code/documentation by that error.\n- **Failure**: Observable deviation of the running system from specified behavior when execution hits the fault.',
          },
          {
            id: 2,
            text: 'Contrast **Black-Box Testing** and **White-Box Testing** with two examples of each.',
            difficulty: 'Easy',
            hint: 'Specification-driven vs. CFG/code-driven.',
            solution: '**Black-Box** tests functional behavior from specifications without inspecting code (e.g., **Equivalence Partitioning**, **Boundary Value Analysis**). **White-Box** inspects internal logic/CFG paths (e.g., **Branch Coverage**, **Basis Path Testing**, **Data-Flow Testing**).',
          },
          {
            id: 3,
            text: 'Differentiate between a **Test Stub** and a **Test Driver** in integration testing.',
            difficulty: 'Easy',
            hint: 'Top-down vs. bottom-up.',
            solution: 'A **Stub** is a dummy *callee* replacing a lower-level module not yet built (used in **Top-Down** integration). A **Driver** is a dummy *caller* invoking a lower-level module under test (used in **Bottom-Up** integration).',
          },
          {
            id: 4,
            text: 'What is **Alpha Testing** vs. **Beta Testing**?',
            difficulty: 'Easy',
            hint: 'Developer site vs. real customer environment.',
            solution: '**Alpha testing** is conducted at the developer\'s controlled site by internal QA/selected users before release. **Beta testing** distributes a near-final build to external end-users in their real environments to uncover unexpected platform/workflow defects.',
          },
          {
            id: 5,
            text: 'Why can **exhaustively testing** all possible inputs almost never prove a program bug-free?',
            difficulty: 'Easy',
            hint: 'Combinatorial explosion of input space + path combinations.',
            solution: 'Even a trivial function taking two 64-bit integers has $2^{128}$ input pairs, and loops create unbounded execution paths. Thus exhaustive testing is computationally infeasible (**Dijkstra**: *"Testing shows the presence, not the absence of bugs"*).',
          },
          {
            id: 6,
            text: 'A function computes `bonus(years, salary)` where `1 <= years <= 40` and `10000 <= salary <= 500000`. Design test cases using **(a) Equivalence Class Partitioning (ECP)** and compute the exact count for **(b) Normal BVA** and **(c) Robust BVA**.',
            difficulty: 'Medium',
            hint: '$n = 2$ variables: $4n+1$ and $6n+1$.',
            solution: '(a) **ECP** (6 classes: valid `years [1,40]`, invalid `<1`, `>40`; valid `salary [10k,500k]`, invalid `<10k`, `>500k`): **1 valid** test covering both valid classes + **4 invalid** tests (testing one invalid class at a time) $= \\mathbf{5}$ test cases.\n(b) **Normal BVA**: $4(2) + 1 = \\mathbf{9}$ test cases (holding one at nominal while varying the other across $\\{1, 2, 20, 39, 40\\}$ and $\\{10k, 10001, 250k, 499999, 500k\\}$).\n(c) **Robust BVA**: $6(2) + 1 = \\mathbf{13}$ test cases (adds $0, 41$ and $9999, 500001$).',
          },
          {
            id: 7,
            text: 'Draw/analyze the Control Flow Graph and compute **McCabe\'s Cyclomatic Complexity $V(G)$** for:\n```c\nint f(int a, int b, int c) {\n    int x = 0;\n    if (a > 0 && b > 0) {\n        while (c > 0) { x += c; c--; }\n    } else if (a < 0) {\n        x = -1;\n    }\n    return x;\n}\n```',
            difficulty: 'Medium',
            hint: 'Count **atomic** boolean predicates (`a > 0`, `b > 0`, `c > 0`, `a < 0`)!',
            solution: 'Counting atomic conditions (short-circuit `&&` splits into 2 decision nodes): `a > 0`, `b > 0`, `c > 0`, `a < 0` $\\implies 4$ predicate nodes $\\implies V(G) = 4 + 1 = \\mathbf{5}$ (if `a > 0 && b > 0` is treated as 1 compound `if` node without splitting, $3 + 1 = 4$; standard McCabe recommends splitting compound predicates to **5**).',
          },
          {
            id: 8,
            text: 'Construct a small code snippet where a single test case gives **100% Statement Coverage**, **50% Branch Coverage**, and explain why **100% Branch Coverage** does not guarantee **100% Condition Coverage** (and vice versa).',
            difficulty: 'Medium',
            hint: 'Use `if (A && B)`!',
            solution: 'For `if (x > 0) y = 1; return y;`: passing `x = 5` hits every statement (**100% Statement**) yet skips the `False` branch (**50% Branch**).\nFor `if (A || B)`: tests `(T, F)` and `(F, F)` give **100% Branch** (`T` and `F` outcomes), yet `B` was never `True` (**75% Condition**). Conversely, `(T, F)` and `(F, T)` test both `T/F` of `A` and `B` (**100% Condition**), yet both evaluate `A || B` to `True`, hitting only **50% Branch**!',
          },
          {
            id: 9,
            text: 'What is **MC/DC (Modified Condition/Decision Coverage)** required by DO-178C avionics software, and what is the minimum number of tests needed for a decision with $n$ atomic conditions?',
            difficulty: 'Medium',
            hint: 'Each condition independently flips the overall decision outcome; $n + 1$ tests.',
            solution: '**MC/DC** requires: (1) every decision takes `T` and `F`, (2) every atomic condition takes `T` and `F`, and (3) **each condition independently affects the decision outcome** while all other conditions are held fixed. For $n$ conditions, MC/DC takes only **$n + 1$** tests (vs. $2^n$ for full multiple-condition coverage).',
          },
          {
            id: 10,
            text: 'Suppose a test suite of 100 tests targets a function and 40 mutants are generated: 30 are killed, 4 are **equivalent mutants**, and 6 survive. Calculate the **Mutation Score** and explain what an equivalent mutant is.',
            difficulty: 'Medium',
            hint: 'Exclude equivalent mutants from the denominator!',
            solution: 'An **equivalent mutant** is syntactically altered (e.g., changing `for(i=0; i<10; i++)` vs `i!=10`) yet **semantically identical** for all inputs, so no test can ever kill it.\n$$\\text{Mutation Score} = \\frac{30}{40 - 4} = \\frac{30}{36} = \\mathbf{83.33\\%}$$',
          },
          {
            id: 11,
            text: 'Given a Control Flow Graph with $11$ nodes, $15$ edges, and $1$ connected component: (a) find $V(G)$, (b) list the exact steps of **Basis Path Testing**, and (c) explain what $V(G) > 15$ indicates about code maintainability.',
            difficulty: 'Exam-Level',
            hint: '$V(G) = E - N + 2P$.',
            solution: '(a) $V(G) = 15 - 11 + 2(1) = \\mathbf{6}$ linearly independent paths.\n(b) **Basis Path Steps**: (1) Draw CFG from code; (2) Compute $V(G) = 6$; (3) Pick a baseline path and systematically flip one predicate at a time to form $6$ linearly independent basis paths; (4) Design input test data forcing each path.\n(c) Empirical NIST studies show modules with $V(G) > 10\\text{–}15$ exhibit sharply higher defect density and should be refactored into smaller helpers.',
          },
          {
            id: 12,
            text: 'A project discovered $180$ defects prior to release (via inspections + testing) and customers reported $20$ defects in the first 6 months post-release. Compute **Defect Removal Efficiency (DRE)** and explain **Error Seeding (Lincoln–Petersen)** for estimating remaining undetected bugs.',
            difficulty: 'Exam-Level',
            hint: 'If you seed $S$ known bugs and find $s$ of them alongside $n$ real bugs, estimate total real bugs $N \\approx \\frac{S \\cdot n}{s}$.',
            solution: '$\\text{DRE} = \\frac{180}{180 + 20} = \\mathbf{90\\%}$.\n**Error Seeding**: Deliberately inject $S$ artificial defects into code without telling QA. If QA finds $s$ seeded defects and $n$ genuine defects, assuming equal detection probability, estimated total genuine defects is $\\hat{N} = \\frac{S \\cdot n}{s}$ and remaining undiscovered defects $\\approx \\hat{N} - n$.',
          },
          {
            id: 13,
            text: 'In **Data-Flow Testing**, define **`def(v)`**, **`c-use(v)`**, **`p-use(v)`**, and **`all-du-paths`** coverage, and detect the data-flow anomaly in `int x; if (flag) x = 5; y = x + 1;` (**dd/du/ur anomalies**).',
            difficulty: 'Exam-Level',
            hint: 'What happens if `flag` is `False`? `u` = undefined, `d` = defined, `r` = referenced.',
            solution: '- `def`: variable assigned; `c-use`: computation use (`y = x + 1`); `p-use`: predicate use (`if (x > 0)`). **All-du-paths** requires testing every definition-clear path from each `def` to all reachable `c-use`/`p-use`s.\n- In the snippet, along the `flag == False` path, `x` goes from **undefined (`u`) to referenced (`r`)** — a **`ur`-anomaly** (use of uninitialized variable!).',
          },
          {
            id: 14,
            text: 'Compare **Test Selection**, **Test Minimization**, and **Test Prioritization** in large CI **Regression Testing** suites (e.g., 50,000 tests taking 4 hours).',
            difficulty: 'Exam-Level',
            hint: 'APFD metric + risk-based / change-impact filtering.',
            solution: '- **Selection**: Picks only the subset of tests whose code coverage/dependencies overlap modified files (**safe RTS**).\n- **Minimization**: Permanently drops redundant tests covering identical lines/branches (risks losing fault-detection diversity).\n- **Prioritization**: Keeps all tests but reorders them (e.g., recently failed, high-coverage, changed-module tests first) to maximize **APFD** (Average Percentage of Faults Detected) early in CI.',
          },
          {
            id: 15,
            text: 'Differentiate between **Mock**, **Stub**, **Fake**, and **Spy** test doubles (Gerard Meszaros taxonomy) with concrete backend testing examples.',
            difficulty: 'Exam-Level',
            hint: 'State verification vs. behavior (interaction) verification.',
            solution: '- **Stub**: Returns canned responses (`stubRepo.findUser() -> alice`) without logic.\n- **Fake**: Lightweight working implementation (`InMemorySQLiteDB` instead of production Postgres).\n- **Spy**: Wraps a real/stub object and records call counts/arguments for later assertion.\n- **Mock**: Pre-programmed with **interaction expectations** (`expect(mailer.send).toHaveBeenCalledOnceWith(...)`) verifying *how* the SUT collaborates.',
          },
        ],
      },
    ],
  },
  {
    id: 'csl316',
    code: 'CSL316',
    name: 'Language Processors',
    type: 'DC',
    ltp: [3, 0, 2],
    credits: 4,
    departmentId: 'cse',
    semesterNumber: 6,
    topics: [
      {
        id: 'csl316-lexical-analysis',
        title: 'Lexical Analysis',
        order: 1,
        estimatedTime: 55,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Lec-3: Lexical Analysis in Compiler Design with Examples',
            embedUrl: 'https://www.youtube.com/embed/BgNdtk9h8Ok?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=BgNdtk9h8Ok',
            duration: '9:10',
            instructor: 'Gate Smashers',
          },
          {
            platform: 'YouTube',
            title: 'CD | Introduction | Introduction to Lexical Analyzer and Grammars | Ravindrababu Ravula | Free GATE',
            embedUrl: 'https://www.youtube.com/embed/WccZQSERfCM?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=WccZQSERfCM',
            duration: '19:51',
            instructor: 'Prof. Ravindrababu Ravula',
          },
        ],
        lectureNotes: `### Compiler Architecture & Phases
A compiler translates a source program into target machine/IR code across two main stages:
- **Analysis (Front-End)**: **Lexical Analysis** (character stream $\\to$ tokens), **Syntax Analysis** (tokens $\\to$ AST/Parse Tree), **Semantic Analysis** (type checking, scope resolution), and **Intermediate Code Generation** (Three-Address Code / SSA).
- **Synthesis (Back-End)**: **Machine-Independent Optimization** (DCE, CSE, loop invariants), **Code Generation** (instruction selection, register allocation), and **Peephole / Machine-Dependent Optimization**.

### Role of the Lexical Analyzer (Scanner)
The **Lexer** reads raw source characters, strips whitespace/comments, tracks line/column numbers, interacts with the **Symbol Table**, and emits a stream of **Tokens** \`<token-name, attribute-value>\`.
- **Token** vs. **Pattern** vs. **Lexeme**:
  - *Token*: Abstract category (e.g., \`ID\`, \`NUMBER\`, \`IF\`).
  - *Pattern*: Regular expression defining valid strings for a token (e.g., \`[a-zA-Z_][a-zA-Z0-9_]*\`).
  - *Lexeme*: Actual matched substring in source code (e.g., \`totalCount\`).
- **Input Buffering (Two-Buffer Scheme with Sentinels)**: Uses two half-buffers of size $N$ (typically $4096$ B) terminated by an \`EOF\` **sentinel** character, reducing per-character boundary checks from 2 comparisons to 1! Two pointers (\`lexemeBegin\` and \`forward\`) scan ahead.

### Pattern Recognition & Disambiguation Rules
Lexical generators (**Lex / Flex**) compile regex rules $R_1, R_2, \\dots, R_k$ into NFAs (via **Thompson's Construction**), merge them with $\\varepsilon$-transitions from a new start state, convert to a **DFA** (via **Subset Construction**), and optionally **minimize states** (Hopcroft's algorithm) or construct a DFA directly from an augmented syntax tree using \`nullable\`, \`firstpos\`, \`lastpos\`, and \`followpos\`.
Two universal tie-breaking rules resolve ambiguities:
1. **Longest Match (Maximal Munch)**: Always prefer the longest possible prefix matching any pattern (so \`<=\` is \`LE\`, not \`LT\` + \`ASSIGN\`, and \`ifx\` is \`ID\`, not \`IF\` + \`ID\`).
2. **Rule Priority**: If two rules match the exact same longest lexeme (e.g., \`if\` matches both keyword \`IF\` and \`ID\`), pick the **earlier rule** in the Lex specification.

\`\`\`lex
/* Minimal Flex specification illustrating Longest Match & Priority */
%{
#include <stdio.h>
%}
DIGIT   [0-9]
ID      [a-zA-Z_][a-zA-Z0-9_]*
%%
"if"            { printf("<IF>\\n"); }          /* Priority before ID */
"else"          { printf("<ELSE>\\n"); }
{ID}            { printf("<ID, %s>\\n", yytext); }
{DIGIT}+(\\.{DIGIT}+)? { printf("<NUM, %s>\\n", yytext); }
[ \\t\\n]+      { /* skip whitespace */ }
.               { printf("<ERR, %s>\\n", yytext); }
%%
\`\`\``,
        quickFormulas: `- **Direct Regex $\\to$ DFA (\`followpos\`)**:
  - $\\text{nullable}(n)$: $\\varepsilon \\in L(n)$
  - $c_1 \\cdot c_2$: if $\\text{nullable}(c_1)$ then $\\text{firstpos}(c_1) \\cup \\text{firstpos}(c_2)$ else $\\text{firstpos}(c_1)$
  - $\\text{followpos}(i)$: for $c_1 \\cdot c_2$, $\\forall i \\in \\text{lastpos}(c_1),\\; \\text{firstpos}(c_2) \\subseteq \\text{followpos}(i)$; for $c_1^*$, $\\forall i \\in \\text{lastpos}(c_1),\\; \\text{firstpos}(c_1) \\subseteq \\text{followpos}(i)$
- **Maximal Munch**: On DFA dead-state, retract \`forward\` to the **most recent accepting state**
- **Buffer Sentinels**: $1$ test per character instead of $2$ (halves inner-loop branch overhead)`,
        questions: [
          {
            id: 1,
            text: 'Distinguish between **Token**, **Pattern**, and **Lexeme** in `float rate = 3.14;` by listing each for every item in the statement.',
            difficulty: 'Easy',
            hint: 'Category vs. regex rule vs. actual matched substring.',
            solution: '- `float`: Token `FLOAT` (keyword), Pattern `"float"`, Lexeme `"float"`\n- `rate`: Token `<ID, ptr>`, Pattern `[a-zA-Z_][a-zA-Z0-9_]*`, Lexeme `"rate"`\n- `=`: Token `ASSIGN`, Pattern `"="`, Lexeme `"="`\n- `3.14`: Token `<NUM, 3.14>`, Pattern `[0-9]+(\\.[0-9]+)?`, Lexeme `"3.14"`\n- `;`: Token `SEMI`, Pattern `";"`, Lexeme `";"`.',
          },
          {
            id: 2,
            text: 'Why is **Lexical Analysis** separated into its own phase rather than merged into the Parser?',
            difficulty: 'Easy',
            hint: 'Simplicity, buffering/I/O performance, and portability.',
            solution: '1. **Simpler Parser Grammar**: Stripping whitespace, comments, and macro details keeps the CFG concise.\n2. **Efficiency**: Specialized I/O buffering (two-buffer sentinels) and DFA table scanning run much faster than recursive-descent character reading.\n3. **Portability**: Character-set encodings (UTF-8, CRLF) stay isolated inside the lexer.',
          },
          {
            id: 3,
            text: 'State the two **Lex/Flex disambiguation rules** and apply them to input `"ifelse"` and `"if "` given keyword rules before identifier `[a-z]+`.',
            difficulty: 'Easy',
            hint: 'Maximal munch + rule order.',
            solution: 'Rules: (1) **Longest Match (Maximal Munch)**, (2) **First-listed rule wins ties**.\n- `"ifelse"`: `[a-z]+` matches all 6 chars (longer than 2-char `"if"`), producing **`<ID, "ifelse">`**.\n- `"if "`: longest match is `"if"` (matches both `"if"` and `[a-z]+`); rule priority picks **`<IF>`**.',
          },
          {
            id: 4,
            text: 'List the **6 phases of a standard compiler** and indicate which form the **Front-End** vs. **Back-End**.',
            difficulty: 'Easy',
            hint: 'Machine-independent vs. target-machine-dependent.',
            solution: '**Front-End** (source-language dependent, target-independent): (1) Lexical Analysis, (2) Syntax Analysis, (3) Semantic Analysis, (4) Intermediate Code Generation.\n**Back-End** (target-dependent): (5) Code Optimization (target-independent IR passes + machine passes), (6) Code Generation (plus Symbol Table & Error Handler spanning all phases).',
          },
          {
            id: 5,
            text: 'Contrast a **Single-Pass** vs. **Multi-Pass** compiler and explain why C/C++ declarations are ordered while Python/Java allow forward method calls.',
            difficulty: 'Easy',
            hint: 'Memory constraints in early compilers vs. multi-pass AST resolution.',
            solution: 'A **single-pass compiler** emits code directly during parsing (fast, tiny RAM footprint, requires declare-before-use like C/Pascal). A **multi-pass compiler** stores an AST/IR and makes multiple passes (resolving forward references, performing global data-flow optimizations, and retargeting back-ends cleanly).',
          },
          {
            id: 6,
            text: 'Count the number of **tokens** produced by a standard C lexical analyzer for:\n```c\nint main() { /* init */ int x = a+++b; printf("hi\\n"); return 0; }\n```',
            difficulty: 'Medium',
            hint: 'Apply maximal munch to `a+++b` (`a ++ + b`) and treat string literals as 1 token.',
            solution: 'Tokens: `int`, `main`, `(`, `)`, `{`, `int`, `x`, `=`, `a`, `++`, `+`, `b`, `;`, `printf`, `(`, `"hi\\n"`, `)`, `;`, `return`, `0`, `;`, `}` = **22 tokens** (comment `/* init */` is stripped; `a+++b` tokenizes via maximal munch as `a`, `++`, `+`, `b`).',
          },
          {
            id: 7,
            text: 'Explain the **Sentinel Two-Buffer Scheme** (`lexemeBegin`, `forward`, `EOF` sentinels) and derive how many comparisons per character it saves.',
            difficulty: 'Medium',
            hint: 'Normally you check both end-of-buffer AND character class; sentinel merges end-of-buffer into the `switch`!',
            solution: 'Each buffer half ($N$ bytes, e.g. $4096$) appends an extra `EOF` sentinel byte at index $N$. Instead of checking `if (forward == end_of_buf)` on *every* character plus switching on `*forward` (2 tests/char), the lexer simply reads `*forward++` into its `switch`: only when `case EOF:` hits does it check whether `forward` is at Half 1\'s sentinel (reload Half 2), Half 2\'s sentinel (reload Half 1), or true end-of-file — cutting inner-loop checks in half.',
          },
          {
            id: 8,
            text: 'Why do real programming languages need a **Symbol Table**, and compare **Hash Table (chaining)** vs. **Balanced BST** vs. **Stack of Scope Hash Tables** for lexical block scoping?',
            difficulty: 'Medium',
            hint: 'Shadowing in nested `{ ... }` blocks and $O(1)$ lookup.',
            solution: 'The Symbol Table stores identifier attributes (type, scope level, memory offset, linkage). For nested lexical scopes (`{ int x; { float x; } }`), either a **linked stack of hash tables** (push on `{`, lookup innermost-out in $O(1)$ avg, pop on `}`) or a **single global hash table with scope-level linked chains** per identifier name handles shadowing cleanly without destroying outer bindings.',
          },
          {
            id: 9,
            text: 'Why did **FORTRAN** (`DO 5 I = 1.25` vs `DO 5 I = 1,25`) pose a severe lexical lookahead problem, and how does modern language design avoid it?',
            difficulty: 'Medium',
            hint: 'Fortran ignored all whitespace, requiring unbounded lookahead past `=` to distinguish a loop from `DO5I = 1.25`!',
            solution: 'Because early FORTRAN ignored blanks inside statements, `DO5I=1.25` was an assignment to variable `DO5I`, whereas `DO5I=1,25` was a `DO` loop — indistinguishable until reaching `.` vs `,` arbitrarily far ahead! Modern languages require **whitespace delimiters** and **reserved keywords** (`if`, `for`, `while` cannot be variable names), guaranteeing $O(1)$-lookahead tokenization.',
          },
          {
            id: 10,
            text: 'Explain **Retract / Backup** in a Lexer DFA when matching `<=`, `<`, `<>` or floating-point `12.3e+` (invalid exponent!), and why **Maximal Munch can cause quadratic backtracking** on pathological regexes unless tracked carefully.',
            difficulty: 'Medium',
            hint: 'Suppose pattern is `(a|ab)*c` or `NUM = [0-9]+(\\.[0-9]+)?` on `12..3`.',
            solution: 'On `12..3`, reading `12` reaches an accepting state (recorded as `lastAccept`), `.` transitions to a non-accepting state hoping for digits, and the second `.` fails! The lexer **retracts** `forward` back to `lastAccept` (`12`), emits `<NUM, 12>`, and restarts at `.`. If a failing pattern advances $k$ chars past `lastAccept` before failing and retries from `lastAccept+1` repeatedly (e.g. `a+b` vs `a` on `aaaa...` in naive NFA/backtracking engines), time becomes $O(n^2)$ unless memoized or DFA-driven.',
          },
          {
            id: 11,
            text: 'Construct the **Syntax Tree** for augmented regex `(a | b)* a b b #` and compute `nullable`, `firstpos`, `lastpos`, and `followpos` for all leaf positions `1..6`, then build the **Direct DFA**.',
            difficulty: 'Exam-Level',
            hint: 'Positions: `1:a`, `2:b` inside `(a|b)*`; `3:a`, `4:b`, `5:b`, `6:#`.',
            solution: 'Positions: `1(a), 2(b), 3(a), 4(b), 5(b), 6(#)`.\n- `firstpos(root) = {1, 2, 3}` (since `(a|b)*` is nullable!).\n- `followpos`: `1 -> {1,2,3}`, `2 -> {1,2,3}`, `3 -> {4}`, `4 -> {5}`, `5 -> {6}`, `6 -> {}`.\n- **DFA States**:\n  - $A = \\{1,2,3\\}$ (Start): on `a` $\\to \\text{fp}(1)\\cup\\text{fp}(3) = \\{1,2,3,4\\}=B$; on `b` $\\to \\{1,2,3\\}=A$.\n  - $B = \\{1,2,3,4\\}$: on `a` $\\to B$; on `b` $\\to \\text{fp}(2)\\cup\\text{fp}(4) = \\{1,2,3,5\\}=C$.\n  - $C = \\{1,2,3,5\\}$: on `a` $\\to B$; on `b` $\\to \\text{fp}(2)\\cup\\text{fp}(5) = \\{1,2,3,6\\}=D$ (**Accepting**, contains `6`).\n  - $D = \\{1,2,3,6\\}$: on `a` $\\to B$; on `b` $\\to A$.',
          },
          {
            id: 12,
            text: 'In **C++ / Java**, why does the nested template syntax `vector<vector<int>>` famously create a **lexer–parser feedback problem** (`>>` token vs two `>` tokens), and how did C++11 solve it?',
            difficulty: 'Exam-Level',
            hint: 'Maximal munch tokenizes `>>` as `RIGHT_SHIFT`!',
            solution: 'By Maximal Munch, `>>` is scanned as a single `RIGHT_SHIFT` token instead of two `>` (`GT`) template closers (pre-C++11 forced `vector<vector<int> >`). **C++11** solved this in the parser: inside template argument lists, the parser **splits** a `>>` token into two `>` tokens whenever closing a template bracket.',
          },
          {
            id: 13,
            text: 'Explain the **Lexer Hack** needed to parse C declarations like `T * x;` (multiplication `T * x` vs pointer declaration `T *x`) where `T` may be a `typedef` name or an ordinary variable.',
            difficulty: 'Exam-Level',
            hint: 'Parser updates Symbol Table when seeing `typedef`, and Lexer queries Symbol Table to emit `TYPEDEF_NAME` vs `ID`!',
            solution: 'C\'s grammar is **not context-free** without knowing whether `T` is a type: `(T) * x` is either a cast of dereferenced `x` or multiplication! The **Lexer Hack** shares the **Symbol Table** between parser and lexer: when the parser processes `typedef int T;`, it registers `T` as a type in the active scope; thereafter the lexer checks the symbol table and emits token **`TYPEDEF_NAME`** instead of `ID`.',
          },
          {
            id: 14,
            text: 'Compare **Table-Driven DFA** vs. **Direct-Coded (Hardcoded `switch/goto`) Lexer** on cache locality, binary size, and instruction pipeline efficiency.',
            difficulty: 'Exam-Level',
            hint: '2D transition array lookup `state = table[state][ch]` vs. compiled jump instructions.',
            solution: '- **Table-Driven** (Flex default): Stores `next[state][char_class]` (compact, easy to compress via comb/equivalence classes), incurs an L1 data-cache memory load + indirect branch per byte.\n- **Direct-Coded** (e.g., `re2c`, hand-written Clang/GCC lexers): Compiles states into CPU `switch`/`if` blocks (`goto` state machine), eliminating table loads and enabling CPU branch prediction & vectorization (SIMD whitespace/string scanning) at $2\\times\\text{–}5\\times$ higher throughput.',
          },
          {
            id: 15,
            text: 'How do **Lexical Error Recovery** strategies (**Panic Mode**, **Delete/Insert/Replace/Transpose** single-character edits) handle unexpected characters like `@` or unclosed string literals `"abc` without crashing the parser?',
            difficulty: 'Exam-Level',
            hint: 'Diagnostic reporting + resuming at next valid delimiter/newline.',
            solution: 'When no regex matches in **Panic Mode**, the lexer logs the line/column diagnostic, **deletes** (skips) the offending character `@`, and continues scanning from the next character so the parser still receives valid remaining tokens. For unclosed string literals (`"abc\\n`), scanners terminate the string at newline/EOF, emit an error diagnostic + synthetic string token, preventing cascading errors across the whole file.',
          },
        ],
      },
      {
        id: 'csl316-parsing',
        title: 'Parsing',
        order: 2,
        estimatedTime: 70,
        examTags: ['sessional-1', 'sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Lec-8: LL(1) Parsing Table | Check Whether a Grammar is LL(1) or Not',
            embedUrl: 'https://www.youtube.com/embed/WTxdKQmsfho?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=WTxdKQmsfho',
            duration: '10:57',
            instructor: 'Gate Smashers',
          },
          {
            platform: 'YouTube',
            title: 'What is Parsing & Types of Parsers | Top-Down & Bottom-Up Parsers | Compiler Design',
            embedUrl: 'https://www.youtube.com/embed/u5Ehozx7Gn8?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=u5Ehozx7Gn8',
            duration: '14:23',
            instructor: 'Sudhakar Atchala',
          },
        ],
        lectureNotes: `### Top-Down Parsing & LL(1) Grammars
A **Top-Down Parser** builds the parse tree from root $S$ down to leaves (**Leftmost Derivation**).
- **Pre-processing for Recursive-Descent / LL(1)**:
  1. **Eliminate Left Recursion**: $A \\to A\\alpha \\mid \\beta$ becomes $A \\to \\beta A'$, $A' \\to \\alpha A' \\mid \\varepsilon$ (apply Paull's algorithm for indirect left recursion $A \\Rightarrow^+ A\\alpha$).
  2. **Left Factoring**: $A \\to \\alpha\\beta_1 \\mid \\alpha\\beta_2$ becomes $A \\to \\alpha A'$, $A' \\to \\beta_1 \\mid \\beta_2$.
- **$\`\\text{FIRST}(\\alpha)\`$ and $\`\\text{FOLLOW}(A)\`$**:
  - $\\text{FIRST}(\\alpha)$: Set of terminals beginning strings derivable from $\\alpha$ (plus $\\varepsilon$ if $\\alpha \\Rightarrow^* \\varepsilon$).
  - $\\text{FOLLOW}(A)$: Set of terminals (plus \`$\`) that can appear immediately to the right of $A$ in some sentential form.
- **LL(1) Condition**: For every $A \\to \\alpha \\mid \\beta$, (1) $\\text{FIRST}(\\alpha) \\cap \\text{FIRST}(\\beta) = \\emptyset$, and (2) if $\\alpha \\Rightarrow^* \\varepsilon$, then $\\text{FIRST}(\\beta) \\cap \\text{FOLLOW}(A) = \\emptyset$. Equivalently, every cell $M[A, a]$ in the **LL(1) Predictive Parsing Table** holds at most 1 production.

### Bottom-Up Parsing & LR Family
A **Shift–Reduce Parser** builds the parse tree from leaves up to $S$ (**Reverse Rightmost Derivation**), identifying **handles** on the stack:
- **LR(0) Items**: Productions with a dot, e.g., $A \\to \\alpha \\cdot \\beta$. Closure & Goto build the canonical DFA of item sets.
- **Parser Power Hierarchy**:
  $$\\text{LR(0)} \\subsetneq \\text{SLR(1)} \\subsetneq \\text{LALR(1)} \\subsetneq \\text{CLR(1) / LR(1)}$$
  - **LR(0)**: Reduces unconditionally on $[A \\to \\alpha\\cdot]$ (zero lookahead — fails even on simple expression grammars).
  - **SLR(1)**: Places \`reduce A -> alpha\` ONLY in columns $a \\in \\text{FOLLOW}(A)$ (same state count as LR(0)).
  - **CLR(1) / Canonical LR(1)**: Items carry exact 1-token lookahead $[A \\to \\alpha \\cdot \\beta, a]$; huge state count!
  - **LALR(1)** (used by **Yacc / Bison**): Merges CLR(1) states sharing identical LR(0) cores; same tiny state count as SLR(1), nearly CLR(1) power (never introduces S/R conflicts, may introduce R/R conflicts).
- **Operator Precedence & Ambiguity**: Ambiguous grammars are **never** LL(1) or LR(1), yet Bison resolves shift/reduce conflicts on \`E -> E + E | E * E\` using \`%left '+'\`, \`%left '*'\` precedence rules!

\`\`\`python
def compute_first(prods: dict[str, list[list[str]]], nonterminals: set[str]) -> dict[str, set[str]]:
    first: dict[str, set[str]] = {nt: set() for nt in nonterminals}
    changed = True
    while changed:
        changed = False
        for lhs, rhss in prods.items():
            for rhs in rhss:
                if rhs == ["eps"]:
                    if "eps" not in first[lhs]:
                        first[lhs].add("eps"); changed = True
                    continue
                all_nullable = True
                for sym in rhs:
                    if sym not in nonterminals:
                        if sym not in first[lhs]:
                            first[lhs].add(sym); changed = True
                        all_nullable = False; break
                    added = first[sym] - {"eps"}
                    if not added.issubset(first[lhs]):
                        first[lhs] |= added; changed = True
                    if "eps" not in first[sym]:
                        all_nullable = False; break
                if all_nullable and "eps" not in first[lhs]:
                    first[lhs].add("eps"); changed = True
    return first
\`\`\``,
        quickFormulas: `- **Left Recursion Removal**: $A \\to A\\alpha \\mid \\beta \\iff A \\to \\beta A',\\; A' \\to \\alpha A' \\mid \\varepsilon$
- **LL(1) Table Construction**: For $A \\to \\alpha$, add to $M[A, a]$ for $a \\in \\text{FIRST}(\\alpha)$; if $\\varepsilon \\in \\text{FIRST}(\\alpha)$, add to $M[A, b]$ for $b \\in \\text{FOLLOW}(A)$
- **Grammar Hierarchy**: $\\text{LL(1)} \\subsetneq \\text{CLR(1)}$; $\\text{LR(0)} \\subsetneq \\text{SLR(1)} \\subsetneq \\text{LALR(1)} \\subsetneq \\text{CLR(1)}$
- **LR Conflicts**: **Shift/Reduce (S/R)** (action has shift AND reduce on same terminal) vs. **Reduce/Reduce (R/R)** (two different reductions on same terminal)
- **Non-deterministic CFLs**: Require **CYK** ($O(n^3 |G|)$ CNF), **Earley**, or **GLR** parsing`,
        questions: [
          {
            id: 1,
            text: 'Why can a **Top-Down Recursive Descent** parser enter an infinite loop on a **left-recursive** grammar ($E \\to E + T \\mid T$), and how is immediate left recursion removed?',
            difficulty: 'Easy',
            hint: '`parseE()` immediately calls `parseE()` without consuming any input token!',
            solution: 'Because `parseE()` recursively invokes `parseE()` before advancing the input pointer, causing unbounded stack overflow. Immediate left recursion $A \\to A\\alpha \\mid \\beta$ is replaced by right recursion: $A \\to \\beta A\'$ and $A\' \\to \\alpha A\' \\mid \\varepsilon$.',
          },
          {
            id: 2,
            text: 'What is **Left Factoring**, and transform $S \\to \\text{if } E \\text{ then } S \\mid \\text{if } E \\text{ then } S \\text{ else } S \\mid a$ to make its common prefix unambiguous for predictive parsing?',
            difficulty: 'Easy',
            hint: 'Factor out $\\text{if } E \\text{ then } S$.',
            solution: '**Left factoring** defers a production choice until enough tokens have been seen to distinguish alternatives:\n$$S \\to \\text{if } E \\text{ then } S\\; S\' \\mid a, \\qquad S\' \\to \\text{else } S \\mid \\varepsilon$$\n(Note: `S\'` still has a dangling-else LL(1) conflict resolved by preferring `else` shift/match over $\\varepsilon$.)',
          },
          {
            id: 3,
            text: 'Define **Handle** in bottom-up shift–reduce parsing.',
            difficulty: 'Easy',
            hint: 'Substring $\\beta$ matching $A \\to \\beta$ in a rightmost derivation step.',
            solution: 'A **handle** of a right-sentential form $\\gamma$ is a production $A \\to \\beta$ together with a position in $\\gamma$ where $\\beta$ can be reduced to $A$ to yield the **previous** right-sentential form in a reverse **rightmost derivation** (guaranteed to sit at the top of the parser stack!).',
          },
          {
            id: 4,
            text: 'Order **LR(0), SLR(1), LALR(1), CLR(1), LL(1)** by language/grammar recognition power.',
            difficulty: 'Easy',
            hint: 'Note that LL(1) is a strict subset of CLR(1) (and incomparable to LR(0)/SLR(1) in general, though practically weaker than LALR(1)).',
            solution: 'Among LR parsers: **$\\text{LR(0)} \\subsetneq \\text{SLR(1)} \\subsetneq \\text{LALR(1)} \\subsetneq \\text{CLR(1)}$**.\nEvery **LL(1)** grammar without $\\varepsilon$-ambiguities is in **CLR(1)** (and almost all practical LL(1) grammars are SLR(1)/LALR(1), though pathological LL(1) grammars exist that are not SLR(1)).',
          },
          {
            id: 5,
            text: 'What are the four actions in an **LR Parsing Table** (`ACTION` and `GOTO`)?',
            difficulty: 'Easy',
            hint: 'S, R, A, E.',
            solution: '1. **Shift $s_j$**: Push current input terminal and state $j$ onto stack.\n2. **Reduce $A \\to \\beta$**: Pop $2|\\beta|$ symbols (or $|\\beta|$ states/symbols), look up `GOTO[top_state, A]`, push $A$ and new state.\n3. **Accept**: Parsing succeeds.\n4. **Error**: Invoke syntax error recovery.',
          },
          {
            id: 6,
            text: 'Eliminate **indirect and direct left recursion** from:\n$$S \\to A a \\mid b, \\qquad A \\to A c \\mid S d \\mid \\varepsilon$$',
            difficulty: 'Medium',
            hint: 'Order nonterminals $(S, A)$; substitute $S$ into $A \\to S d$ before eliminating $A$\'s direct left recursion!',
            solution: 'Substitute $S \\to A a \\mid b$ into $A \\to S d$: $A \\to A c \\mid A a d \\mid b d \\mid \\varepsilon$.\nNow eliminate direct left recursion on $A$ ($\\alpha \\in \\{c, ad\\}$, $\\beta \\in \\{bd, \\varepsilon\\}$):\n$$S \\to A a \\mid b$$\n$$A \\to b d A\' \\mid A\'$$\n$$A\' \\to c A\' \\mid a d A\' \\mid \\varepsilon$$',
          },
          {
            id: 7,
            text: 'Compute **$\`\\text{FIRST}\`$** and **$\`\\text{FOLLOW}\`$** for all nonterminals in the expression grammar:\n$$E \\to T E\', \\quad E\' \\to + T E\' \\mid \\varepsilon, \\quad T \\to F T\', \\quad T\' \\to * F T\' \\mid \\varepsilon, \\quad F \\to (E) \\mid \\text{id}$$',
            difficulty: 'Medium',
            hint: 'Start `FOLLOW(E)` with `$` and propagate through `E -> TE\'` and `F -> (E)`.',
            solution: '- `FIRST(F) = FIRST(T) = FIRST(E) = { (, id }`\n- `FIRST(E\') = { +, eps }`, `FIRST(T\') = { *, eps }`\n- `FOLLOW(E) = FOLLOW(E\') = { ), $ }`\n- `FOLLOW(T) = FOLLOW(T\') = { +, ), $ }`\n- `FOLLOW(F) = { *, +, ), $ }`',
          },
          {
            id: 8,
            text: 'Check whether the grammar $S \\to a S b S \\mid b S a S \\mid \\varepsilon$ is **LL(1)**.',
            difficulty: 'Medium',
            hint: 'Compute `FIRST` of all three alternatives and `FOLLOW(S)`!',
            solution: '`FIRST(aSbS) = {a}`, `FIRST(bSaS) = {b}`, `FIRST(eps) = {eps}`. Now find `FOLLOW(S)`: from $S \\to a S b S$, `$b \\in \\text{FOLLOW}(S)$`; from $S \\to b S a S$, `$a \\in \\text{FOLLOW}(S)$`; and `$ \\in \\text{FOLLOW}(S)`. So `FOLLOW(S) = { a, b, $ }`! Because $S \\to \\varepsilon$ overlaps with `FIRST(aSbS) = {a}` and `FIRST(bSaS) = {b}` in `M[S, a]` and `M[S, b]`, it is **NOT LL(1)** (in fact, it\'s ambiguous!).',
          },
          {
            id: 9,
            text: 'Why is the classic grammar $S \\to L = R \\mid R,\\; L \\to * R \\mid \\text{id},\\; R \\to L$ **NOT SLR(1)**, yet **IS CLR(1) and LALR(1)**?',
            difficulty: 'Medium',
            hint: 'Inspect the state containing `$S \\to L \\cdot = R$` and `$R \\to L \\cdot$`!',
            solution: 'In the state reached on `L`, items are $S \\to L \\cdot = R$ (wants **shift** on `=`) and $R \\to L \\cdot$ (wants **reduce** on `FOLLOW(R)`). Because $S \\to L = R$ has `=` followed by $R$, and $R \\to L$, `=` is in `FOLLOW(L)` $\\subseteq$ `FOLLOW(R)`! Thus **SLR(1) hits a Shift/Reduce conflict on `=`** — even though `=` can NEVER validly follow `R` when `L` appears at the start of `S -> R`! **CLR(1)/LALR(1)** attach exact lookahead `[R -> L., $]` (not `=`), resolving the conflict cleanly.',
          },
          {
            id: 10,
            text: 'Explain why merging CLR(1) cores to build **LALR(1)** can **never create a new Shift/Reduce conflict**, yet **can create a new Reduce/Reduce conflict**.',
            difficulty: 'Medium',
            hint: 'Shift depends ONLY on the core item (`A -> alpha . a beta`), independent of lookahead!',
            solution: 'If a merged LALR(1) state has a Shift on `a` (from core $[B \\to \\alpha \\cdot a \\beta, x]$) and a Reduce on `a` (from $[A \\to \\gamma \\cdot, a]$), then the *original* CLR(1) state containing $[A \\to \\gamma \\cdot, a]$ ALSO had the exact same core $[B \\to \\alpha \\cdot a \\beta, y]$ and already had that S/R conflict! However, merging two conflict-free CLR(1) states $\{[A \\to \\gamma\\cdot, a], [B \\to \\gamma\\cdot, b]\}$ and $\{[A \\to \\gamma\\cdot, b], [B \\to \\gamma\\cdot, a]\}$ produces $[A \\to \\gamma\\cdot, a/b]$ and $[B \\to \\gamma\\cdot, a/b]$ — a brand-new **R/R conflict** on both `a` and `b`!',
          },
          {
            id: 11,
            text: 'Construct the complete **LL(1) Predictive Parsing Table** for $S \\to A a A b \\mid B b B a,\\; A \\to \\varepsilon,\\; B \\to \\varepsilon$ and verify whether it is LL(1).',
            difficulty: 'Exam-Level',
            hint: 'Note $A, B$ only derive $\\varepsilon$, so `FIRST(AaAb) = {a}` and `FIRST(BbBa) = {b}`!',
            solution: '`FIRST(A)={eps}`, `FIRST(B)={eps}`.\n`FIRST(AaAb) = {a}`, `FIRST(BbBa) = {b}` (disjoint!).\n`FOLLOW(S) = {$}`, `FOLLOW(A) = {a, b}`, `FOLLOW(B) = {a, b}`.\nTable entries:\n- `M[S, a] = S -> AaAb`, `M[S, b] = S -> BbBa`\n- `M[A, a] = A -> eps`, `M[A, b] = A -> eps`\n- `M[B, a] = B -> eps`, `M[B, b] = B -> eps`\nEvery cell has **at most 1 entry**, so this grammar **IS LL(1)** (even though `FOLLOW(A) = {a, b}`, $A$ only has one $\\varepsilon$-production!).',
          },
          {
            id: 12,
            text: 'Given an **ambiguous** grammar $E \\to E + E \\mid E * E \\mid \\text{id}$, trace the shift–reduce stack when parsing `id + id * id` using Yacc/Bison disambiguation (`%left \'+\'`, `%left \'*\'`).',
            difficulty: 'Exam-Level',
            hint: 'At stack `$E + E` and lookahead `*`, `*` has higher precedence than `+`, so **SHIFT**!',
            solution: '1. Shift `id` $\\to$ Reduce `E -> id` (stack `E`, input `+ id * id`).\n2. Shift `+`, shift `id` $\\to$ Reduce `E -> id` (stack `E + E`, lookahead `*`).\n3. **Conflict** (`E -> E + E .` vs `E -> E . * E` on `*`): Since `*` $>$ `+`, **SHIFT `*`**!\n4. Shift `id` $\\to$ Reduce `E -> id` (stack `E + E * E`, lookahead `$`).\n5. Reduce `E -> E * E` (stack `E + E`) $\\to$ Reduce `E -> E + E` (stack `E`) $\\to$ **Accept**.',
          },
          {
            id: 13,
            text: 'Build the **LR(0) automaton** for $S\' \\to S,\\; S \\to (S)S \\mid \\varepsilon$ and prove whether it is **LR(0)** or **SLR(1)**.',
            difficulty: 'Exam-Level',
            hint: 'State $I_0$ contains both $S \\to \\cdot (S)S$ (shift `(`) and $S \\to \\cdot$ (reduce $\\varepsilon$)!',
            solution: '$I_0 = \\text{closure}(S\' \\to \\cdot S) = \\{S\' \\to \\cdot S,\\; S \\to \\cdot (S)S,\\; S \\to \\cdot\\}$.\n- **LR(0)?** **No**: $I_0$ has a shift item on `(` AND complete item $S \\to \\cdot$ (LR(0) S/R conflict!).\n- **SLR(1)?** Compute `FOLLOW(S)`: from $S \\to (S)S$, `)` and `$` are in `FOLLOW(S)` (note `(` is NOT in `FOLLOW(S)`!). Since shift is on `(` and `FOLLOW(S) = { ), $ }` is **disjoint** from `{ ( }`, every conflict disappears! Thus the grammar **IS SLR(1)**.',
          },
          {
            id: 14,
            text: 'Compare **Pratt Parsing (Top-Down Operator Precedence)** vs. **LALR(1)** vs. **PEG (Parsing Expression Grammars)** in modern compilers (Rust, Go, Python 3.10+).',
            difficulty: 'Exam-Level',
            hint: 'Why did Python switch from LL(1) to PEG, and why do Rust/Clang use Recursive Descent + Pratt?',
            solution: '- **Pratt + Hand-written Recursive Descent** (Rust, Go, Clang, V8): Gives crisp custom **error messages**, clean handling of operator precedence tables (`bp` binding powers), and zero parser-generator boilerplate.\n- **PEG** (Python 3.10+): Uses **ordered choice** (`/` instead of `|`), eliminates ambiguity by design, and parses in $O(n)$ via **Packrat memoization** (unlike LL(1), needs no left factoring!).\n- **LALR(1)** (PostgreSQL, Ruby, Bison): Declarative, fast table-driven $O(n)$ bottom-up parsing, though error diagnostics and context-sensitive hacks require more work.',
          },
          {
            id: 15,
            text: 'Using the **CYK (Cocke–Younger–Kasami)** dynamic programming algorithm in $O(n^3)$, test whether string $w = \\text{baaba}$ is in $L(G)$ for CNF grammar: $S \\to AB \\mid BC,\\; A \\to BA \\mid a,\\; B \\to CC \\mid b,\\; C \\to AB \\mid a$.',
            difficulty: 'Exam-Level',
            hint: 'Build triangular DP table $T[i, j]$ for substrings of length $1$ up to $5$.',
            solution: 'Length 1 (`b, a, a, b, a`): `T[1,1]={B}`, `T[2,2]={A,C}`, `T[3,3]={A,C}`, `T[4,4]={B}`, `T[5,5]={A,C}`.\nLength 2: `T[1,2]=BA->{A}, BC->{S} = {S,A}`; `T[2,3]=(A|C)(A|C)->none = {}`; `T[3,4]=AB->{S,C}`; `T[4,5]=BA->{A}, BC->{S} = {S,A}`.\nLength 3: `T[1,3]` (`T[1,1]T[2,3]` empty; `T[1,2]T[3,3]`=`{S,A}{A,C}`=`{}`) -> `{}`; `T[2,4]` (`T[2,2]T[3,4]`=`{A,C}{S,C}` -> `CC={B}`) -> `{B}`; `T[3,5]` (`T[3,3]T[4,5]`=`{A,C}{S,A}`, `T[3,4]T[5,5]`=`{S,C}{A,C}` -> empty) -> `{}`.\nLength 4: `T[1,4]` (`T[1,1]T[2,4]=BB->{}`, `T[1,2]T[3,4]={S,A}{S,C}` empty) -> `{}`; `T[2,5]` (`T[2,2]T[3,5]={}, T[2,3]...={}, T[2,4]T[5,5]={B}{A,C}={S,A}`) -> `{S,A}`.\nLength 5: `T[1,5]` checks `T[1,1]T[2,5]={B}{S,A}={A}` and `T[1,2]T[3,5]={}, T[1,4]T[5,5]={}`, wait — check `T[1,1]T[2,5]` gives `{A}` (does NOT contain `S`!). Check `T[1,3]`: empty; `T[1,4]`: empty. Wait: check `T[1,2]T[3,5]` empty, `T[1,3]T[4,5]` empty. Therefore $S \\notin T[1,5]$ $\\implies$ **`baaba` is REJECTED**!',
          },
        ],
      },

      {
        id: 'csl316-semantic-analysis',
        title: 'Semantic Analysis',
        order: 3,
        estimatedTime: 60,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Lec-17: What is SDT(Syntax Directed Translation) & its Applications | Semantic Analysis',
            embedUrl: 'https://www.youtube.com/embed/_CloXDbYAAg?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=_CloXDbYAAg',
            duration: '6:31',
            instructor: 'Gate Smashers',
          },
          {
            platform: 'YouTube',
            title: 'CD | Syntax Directed Translation | S attributed and L attributed definitions | Ravindrababu Ravula',
            embedUrl: 'https://www.youtube.com/embed/rdnAJBoFKOw?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=rdnAJBoFKOw',
            duration: '26:12',
            instructor: 'Prof. Ravindrababu Ravula',
          },
        ],
        lectureNotes: `### Syntax-Directed Definitions (SDDs) & Translation Schemes (SDTs)
**Semantic Analysis** enforces context-sensitive rules that CFGs cannot express (variable declaration before use, type compatibility, function arity, \`break\` inside a loop) and translates the AST into **Intermediate Representation (IR)**.
An **SDD** attaches **attributes** to grammar symbols and semantic rules to productions:
- **Synthesized Attribute**: Computed strictly from attributes of a node's **children** (and itself). An **S-Attributed SDD** uses *only* synthesized attributes — naturally evaluated **bottom-up** during LR parsing!
- **Inherited Attribute**: Computed from attributes of a node's **parent**, **left siblings**, or itself.
- **L-Attributed SDD**: Every inherited attribute of symbol $X_j$ on the RHS of $A \\to X_1 X_2 \\dots X_n$ depends *only* on: (1) inherited attributes of parent $A$, and (2) synthesized or inherited attributes of **left siblings** $X_1, \\dots, X_{j-1}$ (left-to-right!). Every S-attributed SDD is trivially L-attributed, and L-attributed SDDs can be evaluated in a single **depth-first left-to-right** pass (or top-down LL(1) parse).

### Type Checking & Type Systems
- **Static vs. Dynamic Typing**: Static checks types at compile time (C, Rust, Java, TypeScript); dynamic tags values at runtime (Python, JS).
- **Name vs. Structural Equivalence**:
  - *Structural Equivalence*: Two types are identical iff their type trees have the exact same structure (e.g., TypeScript interfaces, Go interfaces).
  - *Name Equivalence*: Two types are identical iff they share the same declared type name (C \`struct\`s, Java classes).
- **Hindley–Milner Type Inference**: Infers polymorphic types (ML, Haskell, Rust) via **Unification** (e.g., solving \`alpha -> beta = int -> bool\` $\\implies \\alpha=\\text{int}, \\beta=\\text{bool}$).

### Intermediate Code Generation (Three-Address Code & Backpatching)
**Three-Address Code (TAC)** uses at most three operands per instruction (\`x = y op z\`), represented via **Quadruples** \`(op, arg1, arg2, result)\`, **Triples** \`(op, arg1, arg2)\` (positional references), or **Indirect Triples**.
- **Short-Circuit Boolean Backpatching**: Avoids evaluating \`B1 && B2\` fully and prevents multiple passes over jump targets by maintaining \`truelist\` and \`falselist\` of jump indices, resolved via \`backpatch(list, target_label)\` and \`merge(l1, l2)\`!
- **SSA (Static Single Assignment)**: Every variable is assigned **exactly once**, using $\\phi$-functions at control-flow merge points (\`x3 = phi(x1, x2)\`), simplifying dead-code elimination and constant propagation.

\`\`\`c
// Source: if (a < b && c < d) x = y + 1;
// TAC using short-circuit evaluation + backpatching:
// 100: if a < b goto 102
// 101: goto 106            (falselist patched to exit 106)
// 102: if c < d goto 104   (truelist patched to 104)
// 103: goto 106            (falselist patched to exit 106)
// 104: t1 = y + 1
// 105: x = t1
// 106: ...
\`\`\``,
        quickFormulas: `- **S-Attributed $\\subset$ L-Attributed**: S-attributed evaluates bottom-up (LR); L-attributed evaluates left-to-right DFS / top-down (LL)
- **L-Attributed Rule**: For $A \\to X_1 \\dots X_n$, inherited attr of $X_j$ may use **only** $A.\\text{inh}$ and attrs of $X_1 \\dots X_{j-1}$ (never $X_{j+1} \\dots X_n$!)
- **Backpatching Primitives**: \`makelist(i)\`, \`merge(p1, p2)\`, \`backpatch(p, instr)\`
- **Boolean \`B1 || B2\`**: \`backpatch(B1.falselist, M.instr)\`; \`B.truelist = merge(B1.truelist, B2.truelist)\`; \`B.falselist = B2.falselist\`
- **Array Row-Major Offset** $A[i_1][i_2]$ ($d_2$ cols, element width $w$): $\\text{base} + ((i_1 - l_1) d_2 + (i_2 - l_2)) \\times w$`,
        questions: [
          {
            id: 1,
            text: 'Distinguish between **Synthesized** and **Inherited** attributes in a Syntax-Directed Definition (SDD).',
            difficulty: 'Easy',
            hint: 'Information flow bottom-up vs. top-down/left-to-right.',
            solution: 'A **synthesized attribute** at a parse-tree node $N$ is computed solely from attribute values of $N$\'s **children** (and $N$ itself). An **inherited attribute** at $N$ is computed from attribute values of $N$\'s **parent**, **siblings**, and/or $N$ itself (used to pass context like declaration types down a variable list).',
          },
          {
            id: 2,
            text: 'Define **S-Attributed** vs. **L-Attributed** SDDs and state which parsing method suits each naturally.',
            difficulty: 'Easy',
            hint: 'Bottom-up LR vs. top-down LL / DFS.',
            solution: 'An **S-Attributed SDD** uses *only* synthesized attributes and is evaluated bottom-up during **LR parsing** (attributes sit on the LR value stack). An **L-Attributed SDD** allows synthesized attributes plus inherited attributes that depend *only* on parent or **left siblings** (left-to-right order), fitting **top-down (LL)** parsing and left-to-right AST traversals.',
          },
          {
            id: 3,
            text: 'Compare **Quadruples**, **Triples**, and **Indirect Triples** for representing Three-Address Code (TAC) when an optimizer reorders instructions.',
            difficulty: 'Easy',
            hint: 'Explicit temporary names vs. array-index references.',
            solution: '- **Quadruples** `(op, arg1, arg2, result)`: Store explicit temp names (`t1`). Moving an instruction during optimization does **not** break references (**best for optimization**).\n- **Triples** `(op, arg1, arg2)`: Omit `result` and refer to instructions by index `(0)`. Reordering breaks indices!\n- **Indirect Triples**: Keep a separate list of *pointers* to triples; optimizer reorders the pointer list cleanly.',
          },
          {
            id: 4,
            text: 'What is **Static Single Assignment (SSA)** form and why do modern compilers (LLVM, GCC, V8) require **$\\phi$-functions**?',
            difficulty: 'Easy',
            hint: 'What happens after an `if/else` assigns different versions `x1` and `x2`?',
            solution: 'In **SSA**, every variable is assigned **at most once** statically (e.g., `x1`, `x2`). At a control-flow join (after `if/else`), a **$\\phi$-function** `x3 = phi(x1, x2)` selects `x1` or `x2` depending on which predecessor edge entered the block. This makes def–use chains explicit and simplifies dead-code elimination, GVN, and constant propagation.',
          },
          {
            id: 5,
            text: 'Contrast **Name Equivalence** and **Structural Equivalence** of types in a type checker.',
            difficulty: 'Easy',
            hint: 'Given `type A = struct { int x; }; type B = struct { int x; };`.',
            solution: 'Under **Name Equivalence**, `A` and `B` are **distinct** types because they have different type names/declarations. Under **Structural Equivalence**, `A` and `B` are **identical** because their underlying field names/types (`{ int x }`) match structurally.',
          },
          {
            id: 6,
            text: 'Check whether the following SDD for `A -> L M R` is **L-Attributed**:\n1. `L.in = A.in`\n2. `M.in = L.syn`\n3. `R.in = M.in + A.syn`\n4. `A.syn = R.syn`',
            difficulty: 'Medium',
            hint: 'Look carefully at rule 3: does `R.in` depend on `A.syn`? Wait — what about `A.syn = R.syn`? Cycle!',
            solution: '**NOT L-Attributed** (in fact, circular!). First, `R.in` depends on **`A.syn`** (a *synthesized* attribute of the parent $A$, which violates L-attributed rules allowing only *inherited* attributes of $A$ and attributes of left siblings!). Moreover, `A.syn = R.syn` creates a direct **dependency cycle** `A.syn -> R.in -> R.syn -> A.syn`.',
          },
          {
            id: 7,
            text: 'Translate the expression `x = a * -b + a * -b` into **(a) an AST**, **(b) a DAG** (with common subexpression sharing), and **(c) Quadruple TAC**.',
            difficulty: 'Medium',
            hint: 'Notice `a * -b` appears twice!',
            solution: '(a) **AST** has two separate subtrees for `a * (-b)`.\n(b) **DAG** merges identical leaves (`a`, `b`), unary `-` node (`-b`), and `*` node (`a * -b`), feeding both inputs of `+` from the same `*` node.\n(c) **TAC (from DAG)**:\n`t1 = uminus b`\n`t2 = a * t1`\n`t3 = t2 + t2`\n`x = t3` (4 instructions instead of 6!).',
          },
          {
            id: 8,
            text: 'Translate `while (a < b) { if (c == 0) a = a + 1; else b = b - 1; }` into **Three-Address Code** using explicit labels `L1..L4`.',
            difficulty: 'Medium',
            hint: 'Loop header `L1`, body `L2`, else `L3`, exit `L4`.',
            solution: '```text\nL1: if a < b goto L2\n    goto L4\nL2: if c == 0 goto L_then\n    goto L3\nL_then:\n    t1 = a + 1\n    a = t1\n    goto L1\nL3: t2 = b - 1\n    b = t2\n    goto L1\nL4:\n```',
          },
          {
            id: 9,
            text: 'Write **Syntax-Directed Translation (SDT)** rules for binary integer parsing `B -> B L | L`, `L -> 0 | 1` (synthesizing decimal value `val`), and contrast it with left-factored `S -> L R` (requiring an **inherited** attribute).',
            difficulty: 'Medium',
            hint: 'Bottom-up `B -> B1 L` computes `B.val = 2 * B1.val + L.val`.',
            solution: 'Bottom-up (S-attributed):\n- `L -> 0 { L.val = 0 }`, `L -> 1 { L.val = 1 }`\n- `B -> L { B.val = L.val }`, `B -> B1 L { B.val = 2 * B1.val + L.val }`.\nFor top-down LL(1) `B -> L R`, `R -> L R | eps`: bit significance depends on position! We pass accumulated prefix value as an **inherited** attribute `R.in`: `R.in = L.val` and `R1.in = 2 * R.in + L.val` (L-attributed).',
          },
          {
            id: 10,
            text: 'Compute the **addressing formula (TAC)** for accessing `A[i][j]` where `A` is a `10 x 20` array of `4`-byte `int`s with 0-based indexing in **Row-Major** vs. **Column-Major** order starting at `base`.',
            difficulty: 'Medium',
            hint: 'Row-major multiplies `i` by `#cols = 20`; Column-major multiplies `j` by `#rows = 10`.',
            solution: '- **Row-Major** (C/Java): `offset = (i * 20 + j) * 4 = 80*i + 4*j`, `addr = base + offset`.\n- **Column-Major** (Fortran/MATLAB): `offset = (j * 10 + i) * 4 = 40*j + 4*i`, `addr = base + offset`.',
          },
          {
            id: 11,
            text: 'Trace **Backpatching** step-by-step on `a < b || c < d && e < f` (starting at instruction `100`), showing `truelist`, `falselist`, and every `backpatch()` call.',
            difficulty: 'Exam-Level',
            hint: '`&&` binds tighter than `||`: parse as `(a < b) || ((c < d) && (e < f))`.',
            solution: '1. `B1 (a < b)`: emits `100: if a < b goto _`, `101: goto _`; `B1.tl = {100}`, `B1.fl = {101}`.\n2. `M1` records `M1.instr = 102` (after `||`).\n3. `B2 (c < d)`: emits `102: if c < d goto _`, `103: goto _`; `B2.tl = {102}`, `B2.fl = {103}`.\n4. `M2` records `M2.instr = 104` (after `&&`).\n5. `B3 (e < f)`: emits `104: if e < f goto _`, `105: goto _`; `B3.tl = {104}`, `B3.fl = {105}`.\n6. Reduce `B_and -> B2 && M2 B3`: **`backpatch({102}, 104)`**; `B_and.tl = {104}`, `B_and.fl = {103, 105}`.\n7. Reduce `B -> B1 || M1 B_and`: **`backpatch({101}, 102)`**; `B.tl = {100, 104}`, `B.fl = {103, 105}`.',
          },
          {
            id: 12,
            text: 'Run **Type Unification (Hindley–Milner)** to infer the polymorphic type of `compose f g x = f (g x)` and detect the type error in `bad f = f f` (self-application without recursive types).',
            difficulty: 'Exam-Level',
            hint: 'Assign fresh type variables `f: t1, g: t2, x: t3` and equate `t2 = t3 -> t4`, `t1 = t4 -> t5`; for `f f`, check the **Occurs Check**!',
            solution: '- For `compose`: Let `f: t1, g: t2, x: t3`. Application `g x` yields `t2 = t3 -> a`; application `f (g x)` yields `t1 = a -> b`. Thus `compose` has principal polymorphic type: **`(a -> b) -> (t3 -> a) -> t3 -> b`**.\n- For `bad f = f f`: Let `f: t`. Applying `f` to `f` requires unifying `t` with `t -> r`. Because `t` appears strictly inside `t -> r`, the **Occurs Check** fails — preventing infinite cyclic types and rejecting `f f` as ill-typed.',
          },
          {
            id: 13,
            text: 'Evaluate the **output** of this **SDT** on input `2 + 3 * 4`: `E -> E1 + T { print("+"); } | T`, `T -> T1 * F { print("*"); } | F`, `F -> num { print(num.val); }`, and explain how to convert an **SDT with embedded actions** in the middle of a production for bottom-up LR parsing.',
            difficulty: 'Exam-Level',
            hint: 'Post-order actions print Reverse Polish Notation (postfix); mid-rule actions use marker nonterminals `M -> eps`!',
            solution: 'Output on `2 + 3 * 4`: **`2 3 4 * +`** (postfix translation!).\nTo implement a **mid-rule action** `A -> alpha { action } beta` in an LR parser (which only executes actions upon *reduction* at the end of a RHS), replace `{ action }` with a fresh **marker nonterminal** `M -> eps { action }`, giving `A -> alpha M beta` (provided `M` doesn\'t cause S/R or R/R conflicts).',
          },
          {
            id: 14,
            text: 'Explain **Activation Records (Stack Frames)**, **Control Links (Dynamic Links)** vs. **Access Links (Static Links)**, and how nested lexical closures (e.g., Pascal / JS / Python inner functions) access outer local variables.',
            difficulty: 'Exam-Level',
            hint: 'Dynamic chain tracks caller; static chain tracks enclosing lexical scope!',
            solution: 'Each procedure call pushes an **Activation Record** (args, return addr, **control link** to caller\'s frame, **access link**, saved regs, locals). A **Control Link** follows the runtime call stack (for returning), whereas an **Access (Static) Link** points to the most recent frame of the **lexically enclosing** function. To access a variable at nesting depth difference $\\Delta d$, the compiled code follows $\\Delta d$ access links (or uses a **Display** array for $O(1)$ lookup).',
          },
          {
            id: 15,
            text: 'Explain **Strict vs. Loose Static Type Checking** for **Covariance vs. Contravariance** of function types: if `Dog <: Animal`, why is `(Animal -> void) <: (Dog -> void)` (**contravariant** in parameter types) rather than covariant?',
            difficulty: 'Exam-Level',
            hint: 'LSP: a callback expecting a `Dog` can safely be passed a function that handles *any* `Animal`, NOT vice versa!',
            solution: 'Suppose `feedDog(handler: Dog -> void)` passes a `Dog` (and calls `dog.bark()`) to `handler`. If you pass a function expecting `(Animal -> void)`, it only relies on `Animal` methods, which `Dog` supports — completely **type-safe**! Conversely, if `Dog -> void` were allowed where `Animal -> void` is expected, passing a `Cat` to `handler` would crash calling `.bark()`. Thus function types are **contravariant in argument types** and **covariant in return types** (`(A1 -> R1) <: (A2 -> R2)` iff `A2 <: A1` and `R1 <: R2`).',
          },
        ],
      },
      {
        id: 'csl316-code-generation',
        title: 'Code Generation',
        order: 4,
        estimatedTime: 65,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Lec-23: What is 3-Address Code in Compiler',
            embedUrl: 'https://www.youtube.com/embed/tJUYVGDn0JE?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=tJUYVGDn0JE',
            duration: '5:17',
            instructor: 'Gate Smashers',
          },
          {
            platform: 'YouTube',
            title: 'DAG representation of a basic block||construction of dag from basic blocks',
            embedUrl: 'https://www.youtube.com/embed/fAjIlKmCuUY?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=fAjIlKmCuUY',
            duration: '14:04',
            instructor: 'Sudhakar Atchala',
          },
        ],
        lectureNotes: `### Basic Blocks & Control Flow Graphs (CFG)
To optimize and generate efficient target assembly, TAC is partitioned into **Basic Blocks** — maximal straight-line sequences of instructions with **one entry point** (the *leader*) and **one exit point** (no internal branches):
- **Leader Identification Rules**:
  1. First instruction of the TAC program is a leader.
  2. Any instruction that is the **target** of a conditional or unconditional jump (\`goto\`) is a leader.
  3. Any instruction immediately **following** a conditional or unconditional jump is a leader.
- **Control Flow Graph (CFG)**: Nodes are Basic Blocks; directed edge $B_1 \\to B_2$ exists if $B_2$ immediately follows $B_1$ (fall-through) or $B_1$ ends with a jump to $B_2$'s leader.

### Code Optimizations (Local, Loop & Global Data-Flow)
1. **Local (within a Basic Block via DAG)**: Common Subexpression Elimination (CSE), Constant Folding/Propagation, Algebraic Simplification ($x * 1 \\to x$, $x * 2 \\to x \\ll 1$), Dead Code Elimination (DCE).
2. **Loop Optimizations** (where 90% of CPU time is spent):
   - **Code Motion (LICM)**: Hoist **loop-invariant computations** outside the loop header.
   - **Induction Variable Elimination & Strength Reduction**: Replace slow multiplications \`t = 4 * i\` inside a loop with additions \`t += 4\`.
   - **Loop Unrolling & Loop Fusion**: Reduce branch/loop-control overhead and improve instruction-level parallelism (ILP).
3. **Global Data-Flow Analysis**: Iterative lattice equations over the CFG, e.g., **Live Variable Analysis** (backward data-flow: $\\text{in}[B] = \\text{use}_B \\cup (\\text{out}[B] - \\text{def}_B)$, $\\text{out}[B] = \\bigcup_{S \\in \\text{succ}(B)} \\text{in}[S]$) and **Reaching Definitions** (forward data-flow).

### Register Allocation & Code Generation
Registers are scarce and orders of magnitude faster than RAM:
- **Graph Coloring (Chaitin's Algorithm)**: Build an **Interference Graph** where nodes are live variables/temps and an edge $(u, v)$ exists iff $u$ and $v$ are simultaneously live at some program point. **$k$-coloring** assigns $k$ CPU registers! Simplifies nodes of degree $< k$ onto a stack; if all remaining nodes have degree $\\ge k$, **spill** a variable (least-used / highest-degree) to stack memory.
- **Sethi–Ullman (Ershov) Labeling**: Optimal register count for expression trees without spills: leaf needs $1$ (or $0$ for right operand in memory ISA); internal node with child labels $l_1, l_2$ needs $\\max(l_1, l_2)$ if $l_1 \\neq l_2$, else **$l_1 + 1$**!
- **Peephole Optimization**: Sliding window over generated assembly eliminating redundant load/store pairs (\`MOV R0, a; MOV a, R0\`), unreachable code, jumps to jumps, and strength reductions.

\`\`\`python
# Backward Live Variable Analysis on Basic Blocks
def liveness(blocks: list[str], succ: dict[str, list[str]],
             use: dict[str, set[str]], defs: dict[str, set[str]]):
    live_in = {b: set() for b in blocks}
    live_out = {b: set() for b in blocks}
    changed = True
    while changed:
        changed = False
        for b in reversed(blocks):
            out_b = set().union(*(live_in[s] for s in succ[b])) if succ[b] else set()
            in_b = use[b] | (out_b - defs[b])
            if out_b != live_out[b] or in_b != live_in[b]:
                live_out[b], live_in[b] = out_b, in_b
                changed = True
    return live_in, live_out
\`\`\``,
        quickFormulas: `- **Live Variable Analysis (Backward May)**:
  $$\\text{out}[B] = \\bigcup_{S \\in \\text{succ}(B)} \\text{in}[S], \\qquad \\text{in}[B] = \\text{use}_B \\cup (\\text{out}[B] - \\text{def}_B)$$
- **Reaching Definitions (Forward May)**:
  $$\\text{in}[B] = \\bigcup_{P \\in \\text{pred}(B)} \\text{out}[P], \\qquad \\text{out}[B] = \\text{gen}_B \\cup (\\text{in}[B] - \\text{kill}_B)$$
- **Ershov Number (Expression Tree Registers)**: $L(n) = \\begin{cases} \\max(L_1, L_2) & L_1 \\neq L_2 \\\\ L_1 + 1 & L_1 = L_2 \\end{cases}$
- **Minimum Registers for Expression**: Evaluate the **higher-label child subtree first** to achieve $L(\\text{root})$ registers without spilling`,
        questions: [
          {
            id: 1,
            text: 'State the three rules for identifying **Leaders** when partitioning Three-Address Code into **Basic Blocks**.',
            difficulty: 'Easy',
            hint: 'First line, jump target, and line right after a jump.',
            solution: '1. The **first** three-address instruction in the program/function is a leader.\n2. Any instruction that is the **target** of a conditional or unconditional jump is a leader.\n3. Any instruction that **immediately follows** a conditional or unconditional jump is a leader.\nEach Basic Block consists of a leader and all instructions up to (not including) the next leader.',
          },
          {
            id: 2,
            text: 'Define **Live Variable** at a program point $p$ and explain why liveness matters for register allocation and dead-code elimination.',
            difficulty: 'Easy',
            hint: 'Is the current value ever read before being overwritten?',
            solution: 'Variable $x$ is **live** at point $p$ if there exists *some* path from $p$ to a **use** of $x$ that does not redefine $x$ along the way; otherwise $x$ is **dead**. Two variables that are never live simultaneously can share the **same CPU register**, and an assignment to a variable that is dead immediately afterward is **dead code** (removable!).',
          },
          {
            id: 3,
            text: 'Give three examples of **Peephole Optimizations** on assembly instructions.',
            difficulty: 'Easy',
            hint: 'Redundant load/store, jump chains, algebraic identities.',
            solution: '1. **Redundant Load/Store Elimination**: `ST a, R0; LD R0, a` $\\to$ delete `LD R0, a`.\n2. **Jump-over-Jump / Chain Compression**: `goto L1 ... L1: goto L2` $\\to$ `goto L2`.\n3. **Strength Reduction / Algebraic**: `MUL R0, #8` $\\to$ `SHL R0, #3`; `ADD R0, #0` $\\to$ remove.',
          },
          {
            id: 4,
            text: 'Contrast **Constant Folding** and **Constant Propagation** with a short code example.',
            difficulty: 'Easy',
            hint: 'Evaluating `2 * 3.14` at compile time vs. substituting `x = 5` into `y = x + 1`.',
            solution: '- **Constant Folding**: Evaluates constant expressions at compile time (`int s = 60 * 60 * 24;` $\\to$ `int s = 86400;`).\n- **Constant Propagation**: Replaces uses of variables known to hold constant values (`pi = 3; r = 2 * pi;` $\\to$ `r = 2 * 3;`, which Constant Folding then folds to `6`!).',
          },
          {
            id: 5,
            text: 'What is **Loop-Invariant Code Motion (LICM)**, and what safety condition prevents blindly hoisting `t = a / b` out of a `while` loop?',
            difficulty: 'Easy',
            hint: 'What if the loop executes $0$ times and `b == 0`?',
            solution: '**LICM** moves expressions whose operands don\'t change inside a loop into a **preheader** before the loop. However, hoisting an exception-raising operation (`a / b`, pointer dereference `*p`) is **unsafe** unless either the loop is guaranteed to execute $\\ge 1$ time (e.g., `do-while` or peeled check) or the operation cannot trap!',
          },
          {
            id: 6,
            text: 'Partition the following TAC into **Basic Blocks** and list all CFG edges:\n`1: i = 1`\n`2: j = 1`\n`3: t1 = 10 * i`\n`4: t2 = t1 + j`\n`5: t3 = 8 * t2`\n`6: a[t3] = 0.0`\n`7: j = j + 1`\n`8: if j <= 10 goto 3`\n`9: i = i + 1`\n`10: if i <= 10 goto 2`\n`11: halt`',
            difficulty: 'Medium',
            hint: 'Leaders: `1` (first), `2` (target of 10), `3` (target of 8), `9` (after 8), `11` (after 10).',
            solution: 'Leaders: `1, 2, 3, 9, 11`.\n- `B1` (`1`), `B2` (`2`), `B3` (`3..8`), `B4` (`9..10`), `B5` (`11`).\nCFG Edges: `B1 -> B2`, `B2 -> B3`, `B3 -> B3` (on `j<=10`), `B3 -> B4` (fall-through), `B4 -> B2` (on `i<=10`), `B4 -> B5` (fall-through).',
          },
          {
            id: 7,
            text: 'Use the **Sethi–Ullman (Ershov) Labeling Algorithm** to find the **minimum number of registers** needed (without spilling) to evaluate `(a + b) - (e - (c + d))` (with all leaves loaded into registers).',
            difficulty: 'Medium',
            hint: 'Leaves have label `1` (or `1` on left, `0` on right in memory-operand machine — compute for **register-register RISC** where all leaves = `1`).',
            solution: 'In a RISC register-only model (every leaf has Ershov number $1$):\n- `a + b`: left `1`, right `1` $\\implies \\max(1, 1) + 1 = \\mathbf{2}$.\n- `c + d`: left `1`, right `1` $\\implies \\mathbf{2}$.\n- `e - (c + d)`: left `1`, right `2` (unequal!) $\\implies \\max(1, 2) = \\mathbf{2}$.\n- Root `(a+b) - (e-(c+d))`: left `2`, right `2` (equal!) $\\implies 2 + 1 = \\mathbf{3}$ registers minimum (evaluate either subtree first, keep its result in `R1`, evaluate other using `R2, R3`).',
          },
          {
            id: 8,
            text: 'Perform **Strength Reduction** and **Induction Variable Elimination** on the loop:\n`L1: t1 = 4 * i; t2 = a[t1]; sum = sum + t2; i = i + 1; if i < n goto L1`',
            difficulty: 'Medium',
            hint: 'Introduce `t1` incrementing by `+4` directly, then compare `t1 < 4*n` so `i` can be eliminated!',
            solution: '1. **Strength Reduction**: Initialize `t1 = 4 * i` before the loop and replace `t1 = 4 * i` inside the loop with `t1 = t1 + 4` right after `i = i + 1`.\n2. **Induction Variable Elimination**: Precompute `limit = 4 * n` before loop, replace `if i < n` with `if t1 < limit`, and delete `i = i + 1` (if `i` is dead after the loop)!',
          },
          {
            id: 9,
            text: 'Given 4 variables `{a, b, c, d}` whose live intervals across statements `1..5` are: `a: [1, 4]`, `b: [2, 5]`, `c: [1, 2]`, `d: [4, 5]`, draw the **Interference Graph** and find its **chromatic number** (minimum registers).',
            difficulty: 'Medium',
            hint: 'Two intervals overlap iff they are simultaneously live at some point.',
            solution: 'Overlaps (edges):\n- `a [1,4]` overlaps `b [2,5]`, `c [1,2]`, `d [4,5]` (Wait: if `a` dies at use in stmt 4 and `d` is defined in stmt 4, they may not interfere; assuming overlapping live ranges `[1,4]` and `[4,5]` share point 4 -> edge `(a, d)`).\n- `b [2,5]` overlaps `a, c, d`.\n- `c [1,2]` overlaps `a, b`; `d [4,5]` overlaps `a, b`.\nNotice `{a, b, c}` forms a triangle ($K_3$), while `c` and `d` do **not** overlap! So `c` and `d` can share `R3`, giving chromatic number **3 registers** (`a->R1, b->R2, c->R3, d->R3`).',
          },
          {
            id: 10,
            text: 'Explain **Code Generation from a DAG** (`a = b + c; b = a - d; c = b + c; d = a - d;`) and how **heuristic node ordering** minimizes register spills and keeps live values intact.',
            difficulty: 'Medium',
            hint: 'Notice `d = a - d` shares `a - d` with `b = a - d`, while `b` and `d` have different live names!',
            solution: 'In the DAG: `t1 = b0 + c0` (labeled `a`), `t2 = t1 - d0` (labeled `b, d`), `t3 = t2 + c0` (labeled `c`). If `b, c, d` are live at block exit, we must ensure `d = t2` isn\'t overwritten before computing `t3`, and emit `a = t1; b = t2; d = t2; c = t3`. **Heuristic DAG ordering** lists children immediately before parents when possible (depth-first evaluation of left/heavier subtrees) so intermediate values remain hot in registers.',
          },
          {
            id: 11,
            text: 'Run **Chaitin–Briggs Graph Coloring** for $k = 2$ registers on a 4-node interference graph with edges `(a,b), (b,c), (c,d), (d,a), (a,c)` (a diamond with chord `a-c`). Show the simplify stack, spill decision, and final register assignment.',
            difficulty: 'Exam-Level',
            hint: 'Degrees: `deg(b)=2, deg(d)=2, deg(a)=3, deg(c)=3`. Since NO node has degree $< 2$, pick an optimistic spill candidate!',
            solution: '1. All nodes have $\\text{deg} \\ge 2$ (`b:2, d:2, a:3, c:3`). **Optimistic coloring (Briggs)** pushes a candidate (say `c`, or lowest spill-cost/degree node `b`) onto the stack as a *potential spill* and removes it.\n2. Removing `c` leaves `b(1), d(1), a(2)` $\\to$ now `b` (`deg=1 < 2`) and `d` (`deg=1 < 2`) simplify cleanly, leaving `a(0)`!\n3. **Select (Pop & Color)**:\n   - Pop `a`: assign `R1`.\n   - Pop `d`: neighbor `a(R1)` $\\to$ assign `R2`.\n   - Pop `b`: neighbor `a(R1)` $\\to$ assign `R2`.\n   - Pop `c`: neighbors are `a(R1), b(R2), d(R2)` $\\implies$ both `R1` and `R2` are taken! **Actual Spill**: `c` is spilled to stack memory (requires inserting reload/store around `c`\'s uses/defs and re-running coloring).',
          },
          {
            id: 12,
            text: 'Compute the fixed-point **Live Variable Analysis (`in[B]`, `out[B]`)** for a 3-block loop:\n- `B1`: `a = 1; b = 2` (`succ = B2`)\n- `B2`: `c = a + b; d = c * 2` (`succ = B2, B3`)\n- `B3`: `return d` (`succ = []`)',
            difficulty: 'Exam-Level',
            hint: '`use[B2] = {a, b}`, `def[B2] = {c, d}`; `use[B3] = {d}`.',
            solution: 'Sets: `B1(use={}, def={a,b})`, `B2(use={a,b}, def={c,d})`, `B3(use={d}, def={})`.\n- **Iter 1 (backward)**:\n  - `out[B3] = {}`, `in[B3] = {d}`\n  - `out[B2] = in[B2] U in[B3] = {d}` $\\implies$ `in[B2] = {a, b} U ({d} - {c, d}) = {a, b}`\n  - `out[B1] = in[B2] = {a, b}` $\\implies$ `in[B1] = {} U ({a, b} - {a, b}) = {}`.\n- **Iter 2**: `out[B2]` becomes `in[B2] U in[B3] = {a, b, d}`, `in[B2]` stays `{a, b}`, `in[B1]` stays `{}`. **Converged!** (`a, b` live into `B2` and stay live across the backedge `B2 -> B2`).',
          },
          {
            id: 13,
            text: 'Differentiate between **Natural Loops**, **Back Edges** ($n \\to d$ where $d$ **dominates** $n$), and **Reducible vs. Irreducible Flow Graphs** in global optimization.',
            difficulty: 'Exam-Level',
            hint: 'Dominator relation `d dom n`: every path from Entry to `n` passes through `d`.',
            solution: 'Node $d$ **dominates** $n$ ($d \\text{ dom } n$) if every path from CFG entry to $n$ passes through $d$. A **back edge** is $n \\to d$ where $d \\text{ dom } n$; its **natural loop** is $d$ plus all nodes that can reach $n$ without going through $d$. A CFG is **reducible** if every loop has a **single entry header** (produced by structured `while/for/if`); arbitrary `goto`s jumping into the middle of a loop create multi-entry **irreducible loops**, breaking standard interval/loop optimizations.',
          },
          {
            id: 14,
            text: 'Explain **Linear Scan Register Allocation** (used in JIT compilers like V8, HotSpot C1, LLVM `-O0`/fast-ISel) and compare its time complexity and code quality against **Graph Coloring**.',
            difficulty: 'Exam-Level',
            hint: '$O(N \\log N)$ sweep over sorted live intervals vs. $O(V^2)$ graph construction & coloring.',
            solution: '**Linear Scan** flattens instructions into linear order, computes one `[start, end]` live interval per virtual register, sorts intervals by `start`, and sweeps left-to-right maintaining an `active` min-heap of occupied registers — spilling the interval with the **furthest endpoint** when $> k$ intervals overlap. It runs in **$O(N \\log k)$** (vs. quadratic $O(V^2)$ interference-graph building in Chaitin), ideal for low-latency **JIT** compilation with ~90–95% of graph-coloring quality.',
          },
          {
            id: 15,
            text: 'Explain **Instruction Scheduling** (avoiding RAW/WAW/WAR pipeline stalls) and **Register Allocation** **phase-ordering dilemma** in out-of-order/in-order CPUs.',
            difficulty: 'Exam-Level',
            hint: 'Allocating registers first adds false WAR/WAW dependencies; scheduling first increases register pressure (spills)!',
            solution: '- **Schedule before Register Allocation**: Maximizes ILP and hides load-use latencies, *but* overlaps independent lifetimes, inflating live variable counts and causing **extra register spills**.\n- **Allocate Registers before Scheduling**: Avoids spills, *but* reusing the same physical register `R1` creates artificial **anti-dependencies (WAR)** and **output-dependencies (WAW)** that tie the scheduler\'s hands.\nProduction compilers (LLVM/GCC) solve this by running **pre-RA scheduling** (latency/pressure-aware), **Register Allocation**, and a **post-RA scheduling** pass.',
          },
        ],
      },
    ],
  },
];
