import type { Subject } from '@/data/schema';

export const cseSemester4: Subject[] = [
  {
    id: 'cse-csl214',
    code: 'CSL214',
    name: 'Data Structures II',
    type: 'DC',
    ltp: [3, 1, 2],
    credits: 5,
    departmentId: 'cse',
    semesterNumber: 4,
    topics: [
      {
        id: 'cse-csl214-t1',
        title: 'AVL Trees',
        order: 1,
        estimatedTime: 65,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: '10.1 AVL Tree - Insertion and Rotations',
            embedUrl: 'https://www.youtube.com/embed/jDM6_TnYIqE?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=jDM6_TnYIqE',
            duration: '43:08',
            instructor: 'Abdul Bari',
          },
          {
            platform: 'YouTube',
            title: '5.17 Red Black Tree Insertion | Insertion Algorithm | Data Structure Tutorials',
            embedUrl: 'https://www.youtube.com/embed/qA02XWRTBdw?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=qA02XWRTBdw',
            duration: '27:41',
            instructor: 'Jenny\'s Lectures CS IT',
          },
        ],
        quickFormulas: `- Balance Factor: $\\text{BF}(v) = h(\\text{left}) - h(\\text{right}) \\in \\{-1, 0, +1\\}$
- Minimum nodes for height $h$ ($h(\\text{leaf})=0$): $N(h) = N(h-1) + N(h-2) + 1 = F_{h+3} - 1$
- Maximum height for $n$ nodes: $h < 1.44 \\log_2(n + 2) - 0.328 = O(\\log n)$
- Rotations: LL $\\to$ Right Rotate; RR $\\to$ Left Rotate; LR $\\to$ Left then Right; RL $\\to$ Right then Left
- Insertion: at most $1$ single or double rotation; Deletion: up to $O(\\log n)$ rotations`,
        lectureNotes: `## AVL Trees: Self-Balancing Binary Search Trees

Named after Adelson-Velsky and Landis (1962), an **AVL tree** is a height-balanced BST that guarantees $O(\\log n)$ worst-case time for search, insertion, and deletion by enforcing a local height invariant at every node.

### Balance Factor and Height Bound
For any node $v$, the **balance factor** is:
$$\\text{BF}(v) = \\text{height}(v.\\text{left}) - \\text{height}(v.\\text{right}) \\in \\{-1, 0, +1\\}$$
Let $N(h)$ denote the minimum number of nodes in an AVL tree of height $h$ (with $N(0) = 1$, $N(1) = 2$, empty tree height $-1$). To minimize nodes while preserving height $h$, one subtree has height $h - 1$ and the other has height $h - 2$:
$$N(h) = N(h - 1) + N(h - 2) + 1 = F_{h+3} - 1$$
Since Fibonacci numbers grow exponentially as $\\varphi^h / \\sqrt{5}$ where $\\varphi = \\frac{1 + \\sqrt{5}}{2} \\approx 1.618$, it follows that:
$$h \\le \\log_{\\varphi}(n + 1) \\approx 1.44 \\log_2(n + 2) - 0.328$$

### Rebalancing Rotations
When an insertion or deletion breaks $|\\text{BF}(z)| = 2$ at the lowest unbalanced ancestor $z$, four cases arise based on the two steps toward the taller grandchild:
1. **LL Case** ($\\text{BF}(z) = +2,\\, \\text{BF}(z.\\text{left}) \\ge 0$): **Single Right Rotation** at $z$.
2. **RR Case** ($\\text{BF}(z) = -2,\\, \\text{BF}(z.\\text{right}) \\le 0$): **Single Left Rotation** at $z$.
3. **LR Case** ($\\text{BF}(z) = +2,\\, \\text{BF}(z.\\text{left}) = -1$): **Left Rotate** $z.\\text{left}$, then **Right Rotate** $z$.
4. **RL Case** ($\\text{BF}(z) = -2,\\, \\text{BF}(z.\\text{right}) = +1$): **Right Rotate** $z.\\text{right}$, then **Left Rotate** $z$.

Crucially, an AVL **insertion** restores subtree height after *at most one* rotation (single or double), whereas **deletion** may shrink subtree height and propagate rotations all the way up to the root ($O(\\log n)$ rotations).

\`\`\`cpp
struct AVLNode {
    int key, height;
    AVLNode *left, *right;
    AVLNode(int k) : key(k), height(1), left(nullptr), right(nullptr) {}
};

int ht(AVLNode* n) { return n ? n->height : 0; }

AVLNode* rightRotate(AVLNode* y) {
    AVLNode* x = y->left;
    AVLNode* T2 = x->right;
    x->right = y;
    y->left = T2;
    y->height = 1 + std::max(ht(y->left), ht(y->right));
    x->height = 1 + std::max(ht(x->left), ht(x->right));
    return x;
}
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'What are the allowed values of the Balance Factor $\\text{BF}(v)$ in a valid AVL tree?',
            difficulty: 'Easy',
            hint: 'Left height minus right height differs by at most 1.',
            solution: '$\\text{BF}(v) \\in \\{-1, 0, +1\\}$ for every node $v$.',
          },
          {
            id: 2,
            text: 'Insert keys `10, 20, 30` into an initially empty AVL tree. Which rotation occurs and what is the final root?',
            difficulty: 'Easy',
            hint: 'Inserting `30` creates an RR imbalance at `10`.',
            solution: 'RR imbalance at `10` ($\\text{BF}=-2$) triggers a **Single Left Rotation** at `10`. Final root: `20` (left `10`, right `30`).',
          },
          {
            id: 3,
            text: 'Insert keys `30, 10, 20` into an initially empty AVL tree. Identify the imbalance type and the resulting balanced tree.',
            difficulty: 'Easy',
            hint: 'Path from `30` to `20` goes Left then Right.',
            solution: 'LR imbalance at `30` ($\\text{BF}=+2$, $\\text{BF}(10)=-1$). Left-rotate `10` $\\to$ Right-rotate `30`. Root becomes `20` with left `10` and right `30`.',
          },
          {
            id: 4,
            text: 'What is the minimum number of nodes in an AVL tree of height $h = 4$ (defining a single node to have height $0$)?',
            difficulty: 'Easy',
            hint: 'Use $N(0)=1, N(1)=2, N(h) = N(h-1) + N(h-2) + 1$.',
            solution: '$N(0)=1, N(1)=2, N(2)=4, N(3)=7, N(4)=12$ nodes.',
          },
          {
            id: 5,
            text: 'Why does an AVL tree guarantee $O(\\log n)$ worst-case search time?',
            difficulty: 'Easy',
            hint: 'Relate height $h$ to the number of nodes $n$.',
            solution: 'Because $N(h) = F_{h+3} - 1 = \\Omega(\\varphi^h)$, the height of any $n$-node AVL tree satisfies $h < 1.44 \\log_2(n + 2) = O(\\log n)$, and BST search takes $O(h)$ time.',
          },
          {
            id: 6,
            text: 'Insert the sequence `14, 17, 11, 7, 53, 4, 13, 12, 8` into an empty AVL tree, noting every rotation performed.',
            difficulty: 'Medium',
            hint: 'Watch for imbalance when `12` and `8` are inserted.',
            solution: 'Up to `13`: root `14` (left `11` [7(4), 13], right `17` [-, 53]). Insert `12` (left of `13`): `11` has $\\text{BF}=0$, `14` has left ht 4 vs right ht 2 ($\\text{BF}=+2$), wait: `11` has left(7->4, ht=2) and right(13->12, ht=2) so $\\text{BF}(11)=0$, `14` has left ht 3, right ht 2 ($\\text{BF}=+1$)! Now insert `8` (right of `7`): `7` gets $\\text{BF}=0$, no imbalance! Check `12` again if `11` had `7(4)` and `13(12)`: `11` balanced, `14` balanced (`3-2=1`). Try `60` or verify heights: `14(h=4): 11(h=3)[7(h=2)[4,8], 13(h=2)[12,-]], 17(h=2)[-,53]`. Every node has $|\\text{BF}| \\le 1$—no rotations needed until an extra child breaks it!',
          },
          {
            id: 7,
            text: 'Insert `50, 25, 75, 10, 30, 5, 15, 20` into an empty AVL tree and show the tree after rebalancing.',
            difficulty: 'Medium',
            hint: 'Inserting `20` makes `10` or `25` unbalanced.',
            solution: 'Before `20`: `50` [left `25` (`10`[5, 15], `30`), right `75`]. Insert `20` (right of `15`): `15` BF=-1, `10` BF=-1, `25` has left ht 3 (`10->15->20`), right ht 1 (`30`) $\\implies \\text{BF}(25) = +2$ and $\\text{BF}(10) = -1$ (LR case!). Left-rotate `10` (making `15` parent of `10`[5,-] and `20`), then Right-rotate `25` (making `15` root of left subtree, with left `10`[5,-] and right `25`[20, 30]). Root `50` now has balanced left `15` (ht 3) and right `75` (ht 1)? Wait: `50` has left ht 3, right ht 1 $\\implies \\text{BF}(50) = +2$! Actually before `20`, `25` had ht 3 (`10->15`) and `75` had ht 1, so `50` ALREADY had BF=+2 when `5` was inserted! Let us trace `5` earlier: `50` [25(10(5,-),30), 75] $\\to$ `25` ht 3, `75` ht 1 $\\to$ LL at `50`! Right-rotate `50` $\\to$ `25` becomes root! Then `15, 20` insert cleanly under `10` with an LR rotation at `10` (`15` moves up).',
          },
          {
            id: 8,
            text: 'Compare AVL Trees and Red-Black Trees in terms of maximum height, rotation frequency during insertion/deletion, and real-world usage.',
            difficulty: 'Medium',
            hint: 'AVL is more strictly balanced ($1.44 \\log_2 n$ vs $2 \\log_2 n$); Red-Black does fewer rotations on updates.',
            solution: 'AVL height $\\le 1.44 \\log_2 n$ vs. Red-Black height $\\le 2 \\log_2 n$. Thus AVL offers slightly faster lookups (read-heavy workloads), while Red-Black requires at most $2$ rotations on insert and $3$ rotations on delete (vs. $O(\\log n)$ rotations on AVL delete), making Red-Black preferred in write-heavy libraries (`std::map`, Linux CFS).',
          },
          {
            id: 9,
            text: 'Why can an AVL **insertion** always be rebalanced with at most ONE single or double rotation, whereas **deletion** may require $\\Theta(\\log n)$ rotations?',
            difficulty: 'Medium',
            hint: 'Check what happens to the height of the rotated subtree relative to its height *before* the operation.',
            solution: 'On insertion, the lowest unbalanced ancestor $z$ grew in height by $+1$ (say from $h$ to $h+1$). Performing the appropriate single or double rotation restores $z$\'s subtree height back to $h$, so all ancestors above $z$ see zero net height change and need no further rotations. On deletion, shrinking a subtree from $h+1$ to $h$ and rotating may leave the rotated subtree at height $h$ (1 less than before deletion), propagating height deficits up the ancestor chain.',
          },
          {
            id: 10,
            text: 'Given an AVL tree of $n$ nodes, explain how to augment it to support `kthSmallest(k)` and `countRange(low, high)` in $O(\\log n)$ time.',
            difficulty: 'Medium',
            hint: 'Store `size` (subtree node count) at every node and update it during rotations.',
            solution: 'Maintain `node->size = 1 + size(left) + size(right)`, updating in $O(1)$ during rotations and inserts/deletes. `kthSmallest(k)` checks `leftSize = size(node->left)`: if `k == leftSize + 1` return `node`; if `k <= leftSize` recurse left; else recurse right with `k - leftSize - 1`. `rank(x)` computes elements $\\le x$ in $O(\\log n)$, giving `countRange(low, high) = rank(high) - rank(low - 1)`.',
          },
          {
            id: 11,
            text: 'Construct the exact recurrence and prove by induction that $N(h) = F_{h+3} - 1$ for minimum-node AVL trees of height $h$ (with $N(0)=1, N(1)=2$).',
            difficulty: 'Exam-Level',
            hint: 'Assume the formula holds for $k \\le h-1$ and evaluate $N(h-1) + N(h-2) + 1$.',
            solution: 'Base: $h=0: F_3 - 1 = 2 - 1 = 1 = N(0)$; $h=1: F_4 - 1 = 3 - 1 = 2 = N(1)$. Inductive step: to form a valid AVL tree of height $h$ with minimal nodes, the root has one subtree of height $h-1$ (minimum $N(h-1)$ nodes) and one of height $h-2$ (minimum $N(h-2)$ nodes). Thus $N(h) = N(h-1) + N(h-2) + 1 = (F_{h+2} - 1) + (F_{h+1} - 1) + 1 = (F_{h+2} + F_{h+1}) - 1 = F_{h+3} - 1$.',
          },
          {
            id: 12,
            text: 'Design an AVL deletion example on a minimal-style tree where **two or more** rotations are triggered sequentially as rebalancing propagates up to the root.',
            difficulty: 'Exam-Level',
            hint: 'Delete from the shorter subtree of a Fibonacci-like AVL tree of height $4$ (12 nodes).',
            solution: 'Build the 12-node minimum AVL tree of height 4: root `8` has left subtree of height 2 (`4` with `2[1,-], 6`) and right subtree of height 3 (`11` with `9[-,10], 13[12,14]`)—actually let left be height 2 (4 nodes: `2,4,6,1`) and right be height 3 (7 nodes: `9,10,11,12,13,14,15`? No, min height-3 has 7 nodes: `11` -> `9[8?], 13[12,14]`; let root `7`, left `4[2[1,-], 5]` (4 nodes, ht 2), right `11[9[8,-], 13[12,14]]`? Wait: `9` needs height 1 (`8`), `13` needs height 2 (`12, 14` plus `15`? No, min ht 2 is 4 nodes: `13` has `12` and `14->15`, so `7` has left ht 2 (4 nodes) and right ht 3 (7 nodes)). Deleting `1` shrinks left subtree from ht 2 to ht 1 (Wait: `4` still has `5` at ht 0, wait `2` loses `1`, `4` has left `2` (ht 0), right `5` (ht 0), so left subtree of `7` drops from ht 2 to ht 1! Now `7` has BF=-2 (RR/RL) $\\to$ rotates `7` with `11`, whose new subtree height drops from 4 to 3, triggering another imbalance at `7`\'s parent if embedded in a larger height-5 Fibonacci AVL tree!).',
          },
          {
            id: 13,
            text: 'Show how to **join (concatenate)** two AVL trees $T_1$ and $T_2$ (where all keys in $T_1 < k <$ all keys in $T_2$) in $O(|h_1 - h_2| + 1)$ time.',
            difficulty: 'Exam-Level',
            hint: 'Walk down the right spine of the taller tree (if $h_1 > h_2$) until reaching a node of height $\\approx h_2$, splice in $k$, and rebalance upward.',
            solution: 'Assume $h_1 \\ge h_2$. Walk down the rightmost path of $T_1$ to find a node $u$ of height $h_2$ or $h_2 - 1$, with parent $p$. Create node $k$ with left child $u$ and right child $T_2$, attach $k$ as $p.\\text{right}$, and walk back up to the root of $T_1$ updating heights and performing AVL rotations. Time is $O(h_1 - h_2 + 1)$.',
          },
          {
            id: 14,
            text: 'Given an AVL tree, prove that a single Right Rotation preserves the **BST invariant** and restores height balance in the LL case.',
            difficulty: 'Exam-Level',
            hint: 'Write the inorder sequences before and after rotating $y$ and $x = y.\\text{left}$.',
            solution: 'Before rotation, node $y$ has left child $x$ (with subtrees $T_1, T_2$) and right child $T_3$. The inorder sequence is $T_1, x, T_2, y, T_3$. After Right Rotation, $x$ becomes root with left $T_1$ and right $y$ (which has left $T_2$, right $T_3$); inorder remains $T_1, x, T_2, y, T_3$, proving BST order is preserved. In the LL insertion case, $h(T_1) = h+1$, $h(T_2) = h$, $h(T_3) = h$, so after rotation $\\text{BF}(y) = h - h = 0$ and $\\text{BF}(x) = (h+1) - (h+1) = 0$.',
          },
          {
            id: 15,
            text: 'What is the maximum number of rotations possible when inserting $n$ keys sequentially into an initially empty AVL tree? Can it be $\\Theta(n)$?',
            difficulty: 'Exam-Level',
            hint: 'Each insertion triggers at most 1 single or double rotation (at most 2 primitive pointer rotations).',
            solution: 'Since each AVL insertion triggers **at most 1** rebalancing operation (1 single rotation or 1 double rotation = at most 2 primitive rotations), inserting $n$ keys performs at most $2n = O(n)$ primitive rotations total—and inserting sorted keys $1, 2, \\dots, n$ actually triggers $\\Theta(n)$ rotations (one left rotation roughly every power-of-2 / tree growth step, specifically $n - O(\\log n)$ rotations!).',
          },
        ],
      },
      {
        id: 'cse-csl214-t2',
        title: 'B-Trees',
        order: 2,
        estimatedTime: 65,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: '10.2  B Trees and B+ Trees. How they are useful in Databases',
            embedUrl: 'https://www.youtube.com/embed/aZjYr87r1b8?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=aZjYr87r1b8',
            duration: '39:41',
            instructor: 'Abdul Bari',
          },
          {
            platform: 'YouTube',
            title: '5.27 Insertion in B-Tree of Order 4 (Data Structure)',
            embedUrl: 'https://www.youtube.com/embed/aNU9XYYCHu8?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=aNU9XYYCHu8',
            duration: '15:23',
            instructor: 'Jenny\'s Lectures CS IT',
          },
        ],
        quickFormulas: `- CLRS Minimum Degree $t \\ge 2$ (Order $m = 2t$):
  - Keys per non-root node: $[t - 1,\\; 2t - 1]$
  - Children per internal non-root node: $[t,\\; 2t]$
  - Root has $\\ge 1$ key (when non-empty) and $\\ge 2$ children (if internal)
- Order-$m$ Knuth definition: max children $= m$, max keys $= m - 1$, min children (non-root internal) $= \\lceil m/2 \\rceil$, min keys $= \\lceil m/2 \\rceil - 1$
- Maximum height of B-Tree with $n$ keys: $h \\le \\log_t \\left(\\frac{n+1}{2}\\right)$
- B+ Tree: all records/pointers in leaves; leaves linked sequentially for $O(\\log_B n + k)$ range scans`,
        lectureNotes: `## B-Trees and B+ Trees for Disk-Based Indexing

Binary trees (AVL, Red-Black) fail to minimize disk I/O because each node access can trigger a millisecond-scale disk/SSD page read. A **B-Tree** is a balanced multiway search tree designed so that each node matches one disk block (e.g., $4\\text{ KB}$ or $16\\text{ KB}$), giving a branching factor of hundreds and tree height $\\le 3\\text{--}4$ even for billions of keys.

### B-Tree Invariants (Minimum Degree $t \\ge 2$)
Using CLRS convention with minimum degree $t$ (corresponding to maximum order $m = 2t$):
1. Every node has at most $2t - 1$ keys (and at most $2t$ children).
2. Every node *except the root* has at least $t - 1$ keys (and internal nodes have $\\ge t$ children).
3. All leaves appear at the **exact same depth** $h$.
4. Keys inside a node are sorted $k_1 < k_2 < \\dots < k_s$, and child $C_i$ contains keys strictly between $k_i$ and $k_{i+1}$.

The worst-case height $h$ for $n$ keys occurs when every non-root node has the minimum $t - 1$ keys:
$$n \\ge 1 + (t - 1)\\sum_{i=1}^{h} 2t^{i-1} = 2t^h - 1 \\implies h \\le \\log_t\\left(\\frac{n + 1}{2}\\right)$$

### Splitting, Merging, and B+ Trees
- **Insertion**: Keys always enter a leaf. If a node is full ($2t - 1$ keys), it **splits** around its median key $k_t$ into two $(t - 1)$-key nodes, promoting $k_t$ up to the parent (proactive splitting avoids two-pass upward propagation).
- **Deletion**: Maintain $\\ge t$ keys before descending, either by **borrowing (rotating)** a key from an adjacent sibling or **merging** two $(t-1)$-key siblings together with the separating parent key.
- **B+ Trees** (standard in PostgreSQL, MySQL InnoDB, NTFS, ext4): Internal nodes store *only* routing keys (no data pointers), increasing fan-out! All actual data/record pointers live in **leaves**, which are doubly linked in sorted order for fast sequential range queries (\`WHERE id BETWEEN 100 AND 500\`).

\`\`\`python
# B-Tree node capacity helper
def btree_bounds(order_m: int):
    import math
    max_children = order_m
    max_keys = order_m - 1
    min_children = math.ceil(order_m / 2)
    min_keys = min_children - 1
    return {
        "max_children": max_children,
        "max_keys": max_keys,
        "min_children_internal": min_children,
        "min_keys_non_root": min_keys,
    }
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'For a B-Tree of order $m = 5$ (max $5$ children per node), state the minimum and maximum number of keys in: (a) the root, (b) a non-root internal node.',
            difficulty: 'Easy',
            hint: 'Min keys $= \\lceil m/2 \\rceil - 1$, max keys $= m - 1$.',
            solution: '(a) Root: min $1$ key (if non-empty), max $4$ keys. (b) Non-root node: min $\\lceil 5/2 \\rceil - 1 = 2$ keys, max $4$ keys.',
          },
          {
            id: 2,
            text: 'Why do databases and file systems use B-Trees / B+ Trees instead of AVL trees for disk indexes?',
            difficulty: 'Easy',
            hint: 'Compare tree height and node size relative to a $4\\text{ KB}$ disk page.',
            solution: 'Disk reads fetch an entire $4\\text{ KB}$–$16\\text{ KB}$ block at once. B-Trees pack hundreds of keys per node (high fan-out), reducing tree height from $\\sim 30$ (binary tree for $10^9$ keys) to $3\\text{--}4$, minimizing costly disk I/O seeks.',
          },
          {
            id: 3,
            text: 'In a B-Tree of minimum degree $t = 3$, what is the maximum number of keys a single node can hold before it must split?',
            difficulty: 'Easy',
            hint: 'Max keys $= 2t - 1$.',
            solution: '$2(3) - 1 = 5$ keys (splitting occurs when full at $5$ keys, producing two $2$-key nodes + $1$ promoted key).',
          },
          {
            id: 4,
            text: 'State the two primary differences between a B-Tree and a B+ Tree.',
            difficulty: 'Easy',
            hint: 'Where are data pointers stored, and how are leaf nodes connected?',
            solution: '1. In a B+ Tree, data pointers (records) are stored ONLY in leaf nodes; internal nodes store only routing keys (allowing higher fan-out). 2. B+ Tree leaf nodes are linked together in a sequential linked list for fast range scans.',
          },
          {
            id: 5,
            text: 'What is the maximum number of keys in a B-Tree of order $4$ and height $h = 2$ (root at depth $0$, leaves at depth $2$)?',
            difficulty: 'Easy',
            hint: 'Each node has max $3$ keys and max $4$ children.',
            solution: 'Level 0: $1$ node ($3$ keys). Level 1: $4$ nodes ($12$ keys). Level 2: $16$ nodes ($48$ keys). Total $= 3 + 12 + 48 = 63 = 4^3 - 1$ keys.',
          },
          {
            id: 6,
            text: 'Insert keys `10, 20, 30, 40, 50, 60, 70, 80, 90` sequentially into an empty B-Tree of order $m = 3$ (max $2$ keys per node). Show the final tree.',
            difficulty: 'Medium',
            hint: 'Whenever a node reaches 3 keys, split and promote the middle key.',
            solution: '`10,20` $\\to$ `+30` splits to `20: [10] | [30]`. `+40` $\\to$ `[30,40]`. `+50` splits right to `[20,40]: [10] | [30] | [50]`. `+60` $\\to$ `[50,60]`. `+70` splits right to `[20,40,60]` $\\to$ root overflows and splits at `40`! Root `40`: left `20:[10],[30]`, right `60:[50],[70]`. `+80` $\\to$ `[70,80]`. `+90` splits right leaf promoting `80` to `[60,80]` with leaves `[50], [70], [90]`.',
          },
          {
            id: 7,
            text: 'A B+ Tree uses $4\\text{ KB}$ ($4096\\text{ B}$) disk blocks, $8$-byte search keys, $6$-byte block pointers, and $8$-byte record pointers. Calculate the **order** (max children $p$) of an internal node and max records $p_{\\text{leaf}}$ of a leaf node.',
            difficulty: 'Medium',
            hint: 'Internal node: $p \\cdot 6 + (p - 1) \\cdot 8 \\le 4096$. Leaf node: $p_{\\text{leaf}} \\cdot (8 + 8) + 6 \\le 4096$ (last $6$ B is sibling pointer).',
            solution: 'Internal: $14p - 8 \\le 4096 \\implies 14p \\le 4104 \\implies p = 293$ children ($292$ keys). Leaf: $16 p_{\\text{leaf}} + 6 \\le 4096 \\implies 16 p_{\\text{leaf}} \\le 4090 \\implies p_{\\text{leaf}} = 255$ key-record pairs.',
          },
          {
            id: 8,
            text: 'Using the B+ Tree node capacities from Question 7 ($p = 293$ internal fan-out, $p_{\\text{leaf}} = 255$ records/leaf), what is the minimum and maximum number of records indexed by a 3-level B+ Tree (root, internal, leaf)?',
            difficulty: 'Medium',
            hint: 'Min internal children $= \\lceil 293/2 \\rceil = 147$; min leaf records $= \\lceil 255/2 \\rceil = 128$; root min children $= 2$.',
            solution: 'Minimum: root has 2 children $\\times$ 147 internal children $\\times$ 128 leaf records $= 2 \\times 147 \\times 128 = 37{,}632$ records. Maximum: $293 \\times 293 \\times 255 = 21{,}891{,}495$ records (over 21.8 million in just 3 disk reads!).',
          },
          {
            id: 9,
            text: 'Explain the three cases that arise when deleting a key $k$ from an **internal node** $x$ in a B-Tree of minimum degree $t$ (CLRS algorithm).',
            difficulty: 'Medium',
            hint: 'Check the sizes of left child $y$ (predecessor) and right child $z$ (successor) flanking $k$.',
            solution: '1. If left child $y$ has $\\ge t$ keys, find predecessor $k\'$ in $y$, recursively delete $k\'$ from $y$, and replace $k$ with $k\'$. 2. Else if right child $z$ has $\\ge t$ keys, find successor $k\'$ in $z$, recursively delete $k\'$, and replace $k$ with $k\'$. 3. Else both $y$ and $z$ have $t-1$ keys: merge $k$ and $z$ into $y$ (now $2t-1$ keys), free $z$, and recursively delete $k$ from $y$.',
          },
          {
            id: 10,
            text: 'What is the maximum height of a B-Tree of order $m = 6$ ($t = 3$) storing $n = 1{,}000{,}000$ keys?',
            difficulty: 'Medium',
            hint: 'Use $h \\le \\lfloor \\log_t\\left(\\frac{n + 1}{2}\\right) \\rfloor$.',
            solution: '$h \\le \\lfloor \\log_3(500{,}000.5) \\rfloor$. Since $3^{11} = 177{,}147$ and $3^{12} = 531{,}441$, $h \\le 11$.',
          },
          {
            id: 11,
            text: 'Prove the B-Tree height upper bound $h \\le \\log_t\\left(\\frac{n + 1}{2}\\right)$ for a B-Tree of minimum degree $t \\ge 2$ storing $n \\ge 1$ keys.',
            difficulty: 'Exam-Level',
            hint: 'Sum the minimum number of nodes at each depth $0, 1, 2, \\dots, h$ and multiply by minimum keys per node.',
            solution: 'Root has $\\ge 1$ key and (if $h \\ge 1$) $\\ge 2$ children at depth $1$. Every non-root node at depth $1 \\le d \\le h$ has $\\ge t - 1$ keys, and each internal node at depth $1 \\le d < h$ has $\\ge t$ children. Thus depth $d \\ge 1$ has at least $2t^{d-1}$ nodes. Total keys $n \\ge 1 + (t - 1) \\sum_{d=1}^{h} 2 t^{d-1} = 1 + 2(t - 1) \\frac{t^h - 1}{t - 1} = 2t^h - 1$. Rearranging gives $t^h \\le \\frac{n+1}{2} \\implies h \\le \\log_t\\left(\\frac{n+1}{2}\\right)$.',
          },
          {
            id: 12,
            text: 'Analyze the **CPU vs. Disk I/O cost** of searching and inserting in a B-Tree of minimum degree $t$ with $n$ keys, and explain why CLRS performs *proactive splitting* on the downward pass.',
            difficulty: 'Exam-Level',
            hint: 'Proactive splitting splits any full ($2t-1$) node encountered on the way down so the parent always has room for a promoted key.',
            solution: 'Disk accesses: $O(h) = O(\\log_t n)$ page reads/writes. CPU comparisons per node: $O(t)$ linear scan or $O(\\log t)$ binary search, giving $O(t \\log_t n)$ (or $O(\\log n)$ with binary search). **Proactive splitting** splits every full child ($2t-1$ keys) *before* descending into it; this guarantees its parent is non-full when a child splits later, allowing insertion in a **single downward pass** (holding at most 2 nodes in memory/locks at a time, great for concurrency!).',
          },
          {
            id: 13,
            text: 'In a B-Tree of order $m = 4$ (also known as a **2-3-4 tree**), demonstrate the structural isomorphism with **Red-Black Trees**.',
            difficulty: 'Exam-Level',
            hint: 'Represent a 2-node as 1 black node, a 3-node as 1 black + 1 red child, and a 4-node as 1 black parent with 2 red children.',
            solution: 'Every 2-3-4 node converts to a small binary subtree: a 2-node (1 key) becomes a Black node; a 3-node (2 keys) becomes a Black parent with one Red child; a 4-node (3 keys) becomes a Black parent with two Red children. Because all leaves of a 2-3-4 tree lie at the exact same depth, every root-to-leaf path in the resulting binary tree has the exact same **black-height**, and no two Red nodes are adjacent—satisfying all Red-Black Tree axioms!',
          },
          {
            id: 14,
            text: 'Show why **bulk loading** a B+ Tree on $N$ sorted records is dramatically faster than $N$ individual insertions, and describe the algorithm.',
            difficulty: 'Exam-Level',
            hint: 'Sort records first, pack leaves sequentially at target fill factor, and build internal levels bottom-up.',
            solution: 'Individual random insertions incur $O(N \\log_B N)$ random disk I/Os (nearly every leaf access misses buffer pool). Bulk loading: (1) external merge-sort the $N$ entries, (2) sequentially write full/fill-factor leaf pages and link them, (3) build parent internal layers bottom-up as pages fill. This requires only sequential I/O ($O((N/B)\\log_{M/B}(N/B))$ for sorting + $O(N/B)$ to write the tree) and achieves nearly $100\\%$ space utilization.',
          },
          {
            id: 15,
            text: 'In a B+ Tree of order $p = 3$ (internal max 3 pointers/2 keys) and leaf max 2 keys, insert `2, 5, 8, 12, 15, 18` and then delete `12`, showing how B+ Tree splitting and deletion differ from a standard B-Tree.',
            difficulty: 'Exam-Level',
            hint: 'When a leaf splits in a B+ Tree, the middle/right-start key is **copied** up to the parent (it stays in the leaf!), whereas internal splits **push** the key up.',
            solution: '`2, 5` in leaf `[2,5]`. `+8` splits leaf into `[2]` and `[5,8]`, **copying** `5` up to root `[5]`. `+12` $\\to$ `[5,8,12]` splits into `[5]` and `[8,12]`, copying `8` up to root `[5,8]`. `+15` $\\to$ `[8,12,15]` splits into `[8]` and `[12,15]`, pushing `12` up; root `[5,8,12]` splits (internal push!) into root `[8]` with children `[5]` (leaves `[2],[5]`) and `[12]` (leaves `[8],[12,15]`). `+18` $\\to$ `[12,15,18]` splits into `[12]` and `[15,18]`, copying `15` up to `[12,15]`. Deleting `12` removes it from leaf `[12]`; borrowing `15` from `[15,18]` leaves `[15]` and `[18]`, updating routing key to `18` (Note: routing key `12` in internal node need not even exist in leaves if we keep `15`, or updates to `15`).',
          },
        ],
      },
      {
        id: 'cse-csl214-t3',
        title: 'Graph Algorithms',
        order: 3,
        estimatedTime: 75,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: '5.1 Graph Traversals - BFS & DFS -Breadth First Search and Depth First Search',
            embedUrl: 'https://www.youtube.com/embed/pcKY4hjDrxk?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=pcKY4hjDrxk',
            duration: '18:31',
            instructor: 'Abdul Bari',
          },
          {
            platform: 'YouTube',
            title: 'L-4.13: Bellman Ford Algorithm | Dijkstra\'s Vs Bellman Ford | Single Source Shortest Path',
            embedUrl: 'https://www.youtube.com/embed/SiI03wnREt4?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=SiI03wnREt4',
            duration: '16:32',
            instructor: 'Gate Smashers',
          },
        ],
        quickFormulas: `- BFS / DFS (Adjacency List): $O(V + E)$
- Topological Sort (Kahn's BFS / DFS post-order): $O(V + E)$ (DAGs only)
- Tarjan / Kosaraju Strongly Connected Components (SCC): $O(V + E)$
- Dijkstra's Algorithm (Binary Heap): $O((V + E) \\log V)$ (non-negative weights only)
- Bellman-Ford Algorithm: $O(VE)$ (handles negative weights, detects negative cycles)
- Floyd-Warshall All-Pairs Shortest Path: $O(V^3)$ time, $O(V^2)$ space`,
        lectureNotes: `## Graph Traversal, Shortest Paths, and Connectivity

Graphs model networks, dependencies, and state transitions. With an **adjacency list**, space is $\\Theta(V + E)$ (optimal for sparse graphs); an **adjacency matrix** uses $\\Theta(V^2)$ space with $O(1)$ edge lookup.

### Traversals, Edge Classification, and Topological Sort
- **BFS** explores vertices in non-decreasing distance from source $s$ in $O(V + E)$, solving unweighted single-source shortest paths and bipartiteness.
- **DFS** classifies edges into **Tree, Back, Forward, and Cross** edges via discovery/finish timestamps $(d[u], f[u])$. A directed graph has a cycle iff DFS finds a **back edge** $(u, v)$ where $v$ is currently on the recursion stack.
- **Topological Sort**: Linear ordering of a **DAG** (Directed Acyclic Graph) such that $u$ precedes $v$ for every edge $u \\to v$. Computed via Kahn's in-degree queue or reversing DFS finish times in $O(V + E)$.
- **Strongly Connected Components (SCCs)**: Maximal subgraphs where every vertex reaches every other. **Kosaraju's** (two DFS passes: on $G$, then on $G^T$ in decreasing finish order) and **Tarjan's** (one DFS using \`lowlink\`) both run in $O(V + E)$.

### Shortest Path Algorithms
1. **Dijkstra's Algorithm**: Greedy relaxation using a min-priority queue in $O((V + E) \\log V)$. **Fails on negative edge weights** because once a vertex is popped, its distance is finalized.
2. **Bellman-Ford Algorithm**: Relaxes all $E$ edges $V - 1$ times in $O(VE)$. Handles negative weights and detects reachable negative-weight cycles on a $V$-th pass.
3. **Floyd-Warshall Algorithm**: Dynamic programming over intermediate vertex set $\\{1, \\dots, k\\}$:
$$d^{(k)}[i][j] = \\min\\left(d^{(k-1)}[i][j],\\; d^{(k-1)}[i][k] + d^{(k-1)}[k][j]\\right)$$
Computes all-pairs shortest paths in $\\Theta(V^3)$ time; negative diagonal $d[i][i] < 0$ signals a negative cycle.

\`\`\`cpp
// Dijkstra's Shortest Path with Min-Heap
vector<long long> dijkstra(int V, const vector<vector<pair<int,int>>>& adj, int src) {
    vector<long long> dist(V, LLONG_MAX);
    priority_queue<pair<long long,int>, vector<pair<long long,int>>, greater<>> pq;
    dist[src] = 0;
    pq.push({0, src});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }
    return dist;
}
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'What is the time complexity of BFS and DFS when a graph is represented as: (a) an Adjacency List, (b) an Adjacency Matrix?',
            difficulty: 'Easy',
            hint: 'Consider how long it takes to scan neighbors of every vertex.',
            solution: '(a) Adjacency List: $O(V + E)$. (b) Adjacency Matrix: $O(V^2)$.',
          },
          {
            id: 2,
            text: 'Why can\'t a directed graph with a cycle have a valid topological ordering?',
            difficulty: 'Easy',
            hint: 'Consider any cycle $v_1 \\to v_2 \\to \\dots \\to v_k \\to v_1$.',
            solution: 'A topological order requires $v_1 < v_2 < \\dots < v_k < v_1$ in the linear order, which is impossible ($v_1 < v_1$ contradiction).',
          },
          {
            id: 3,
            text: 'Give a simple 3-vertex directed graph with a negative edge (and no negative cycle) where Dijkstra\'s algorithm produces the **wrong** shortest path.',
            difficulty: 'Easy',
            hint: 'Start at `S`, go to `A` with weight `5` and `B` with weight `2`, then add `A -> B` with weight `-4`? Wait: `B` gets popped first!',
            solution: 'Edges: `S -> A (weight 2)`, `S -> B (weight 5)`, `B -> A (weight -4)`. Dijkstra pops `A` first (dist 2, finalized!), then pops `B` (dist 5) and relaxes `B -> A` to $5 - 4 = 1$, which fails if `A` is never re-expanded (or if `A` was marked visited).',
          },
          {
            id: 4,
            text: 'In DFS on an undirected graph, which edge types from directed DFS (Tree, Back, Forward, Cross) can NEVER appear?',
            difficulty: 'Easy',
            hint: 'Undirected edges are explored in both directions as soon as the first endpoint is visited.',
            solution: '**Forward** and **Cross** edges never occur in undirected DFS; every non-tree edge is a **Back** edge.',
          },
          {
            id: 5,
            text: 'How many iterations of edge relaxation does the Bellman-Ford algorithm perform on a graph with $V$ vertices and $E$ edges?',
            difficulty: 'Easy',
            hint: 'Any simple path has at most $V - 1$ edges.',
            solution: '$V - 1$ full passes over all $E$ edges (plus an optional $V$-th pass to detect negative cycles).',
          },
          {
            id: 6,
            text: 'Compute a valid topological ordering of the DAG with vertices `{0,1,2,3,4,5}` and edges `5->2, 5->0, 4->0, 4->1, 2->3, 3->1` using Kahn\'s algorithm.',
            difficulty: 'Medium',
            hint: 'Initial in-degrees: `0:2, 1:2, 2:1, 3:1, 4:0, 5:0`.',
            solution: 'Start queue with `[4, 5]`. Pop `4` $\\to$ decrement `0(1), 1(1)`. Pop `5` $\\to$ decrement `2(0), 0(0)`, push `2, 0`. Pop `2` $\\to$ decrement `3(0)`, push `3`. Pop `0`. Pop `3` $\\to$ decrement `1(0)`, push `1`. Pop `1`. Valid order: `4, 5, 2, 0, 3, 1`.',
          },
          {
            id: 7,
            text: 'Explain how **0-1 BFS** computes shortest paths in graphs with edge weights $\\in \\{0, 1\\}$ in $O(V + E)$ time without a priority queue.',
            difficulty: 'Medium',
            hint: 'Use a double-ended queue (`deque`) pushing 0-weight relaxations to the front and 1-weight relaxations to the back.',
            solution: 'Maintain a `deque`: when relaxing edge $(u, v)$ of weight $w \\in \\{0, 1\\}$ with $d[u] + w < d[v]$, update $d[v] = d[u] + w$; if $w = 0$, `push_front(v)`, else `push_back(v)`. Because deque distances only differ by at most 1, the deque stays sorted like Dijkstra\'s min-heap in $O(V + E)$ total time.',
          },
          {
            id: 8,
            text: 'In a DAG, how do you find the **Single-Source Shortest Paths** (even with negative edge weights!) and **Longest Path** in $O(V + E)$ time?',
            difficulty: 'Medium',
            hint: 'Process vertices in topological order!',
            solution: 'Topologically sort the DAG in $O(V + E)$, then iterate over vertices $u$ in topological order, relaxing every outgoing edge $(u, v)$. Since all predecessors of $u$ have already been finalized, each edge is relaxed once in $O(V + E)$ regardless of negative weights. Negating edge weights computes Longest Path.',
          },
          {
            id: 9,
            text: 'Define an **Articulation Point (Cut Vertex)** and a **Bridge** in an undirected graph, and state Tarjan\'s `disc[u]` and `low[u]` conditions for detecting them.',
            difficulty: 'Medium',
            hint: '`low[v]` is the earliest discovery time reachable from subtree of `v` via at most one back edge.',
            solution: 'A **Bridge** is an edge $(u, v)$ whose removal increases connected components: condition is `low[v] > disc[u]`. An **Articulation Point** $u$ is a vertex whose removal increases components: either $u$ is DFS root with $\\ge 2$ DFS tree children, or non-root $u$ has a child $v$ with `low[v] >= disc[u]`.',
          },
          {
            id: 10,
            text: 'Run Floyd-Warshall on the 3-vertex weighted digraph: `1->2 (4), 2->3 (-2), 3->1 (-3)` (all other off-diagonals $\\infty$, diagonals $0$). Does it detect a negative cycle?',
            difficulty: 'Medium',
            hint: 'Look at the diagonal entry $d[1][1]$ after $k=3$.',
            solution: 'Cycle `1 -> 2 -> 3 -> 1` has total weight $4 + (-2) + (-3) = -1 < 0$. After $k=1$: $d[3][2] = 1$. After $k=2$: $d[1][3] = 2, d[3][3] = -1$! Already at $k=2$ (and $k=3$), diagonal entries become $-1 < 0$, detecting the negative cycle.',
          },
          {
            id: 11,
            text: 'Explain **Kosaraju\'s Algorithm** for Strongly Connected Components and prove why running the second DFS on $G^T$ in decreasing finish-time order from the first DFS isolates exact SCCs.',
            difficulty: 'Exam-Level',
            hint: 'Consider the condensation DAG of SCCs: the vertex with the highest finish time in $G$ MUST belong to a **source SCC** in $G$ (a sink SCC in $G^T$).',
            solution: 'Step 1: Run DFS on $G$, pushing vertices onto a stack by finish time. Step 2: Reverse all edges to form $G^T$. Step 3: Pop vertices and run DFS on $G^T$; each DFS tree yields one SCC. Proof: In the condensation DAG $G^{\\text{SCC}}$, if edge $C_1 \\to C_2$ exists in $G$, then $\\max_{u \\in C_1} f[u] > \\max_{v \\in C_2} f[v]$ (if $C_1$ is entered first, it finishes after $C_2$; if $C_2$ is entered first, $C_2$ finishes completely before $C_1$ starts). Hence the global maximum finish time belongs to a *source* SCC $C_0$ of $G$. In $G^T$, $C_0$ has *no outgoing edges* to any other SCC, so DFS from $C_0$ in $G^T$ visits exactly $C_0$ and stops. Induction removes $C_0$ and repeats.',
          },
          {
            id: 12,
            text: 'Describe **Johnson\'s Algorithm** for All-Pairs Shortest Paths on sparse graphs with negative edge weights (no negative cycles), and derive its time complexity.',
            difficulty: 'Exam-Level',
            hint: 'Use Bellman-Ford once from an auxiliary source $s$ to compute vertex potentials $h(v)$, reweight edges $w\'(u,v) = w(u,v) + h(u) - h(v) \\ge 0$, then run Dijkstra from every vertex.',
            solution: 'Add a dummy vertex $s$ with $0$-weight edges to all $v \\in V$. Run Bellman-Ford from $s$ in $O(VE)$ to get potentials $h(v) = \\delta(s, v)$ (abort if negative cycle). By the triangle inequality, $h(v) \\le h(u) + w(u,v) \\implies w\'(u,v) = w(u,v) + h(u) - h(v) \\ge 0$ for every edge! Moreover, any path $p: u \\leadsto v$ telescopes to $w\'(p) = w(p) + h(u) - h(v)$, preserving shortest paths. Now run Dijkstra from each of the $V$ vertices in $O(V(V+E)\\log V)$, totaling $O(V^2 \\log V + VE)$—much faster than Floyd-Warshall $O(V^3)$ on sparse graphs.',
          },
          {
            id: 13,
            text: 'State the **Max-Flow Min-Cut Theorem** and explain how **Edmonds-Karp** improves Ford-Fulkerson from pseudo-polynomial $O(E \\cdot f^*)$ to strongly polynomial $O(V E^2)$.',
            difficulty: 'Exam-Level',
            hint: 'Edmonds-Karp always picks a *shortest* augmenting path (fewest edges) using BFS.',
            solution: 'Max-Flow Min-Cut states that the maximum $s$-$t$ flow value equals the minimum capacity of any $s$-$t$ cut $(S, T)$. Ford-Fulkerson can take $O(E \\cdot |f^*|)$ if capacities are large and augmenting paths alternate on a $1$-capacity bridge. Edmonds-Karp uses **BFS** to pick the shortest augmenting path in residual graph $G_f$: shortest-path distance $\\delta_f(s, v)$ never decreases, and each edge can become critical (saturated) at most $V/2$ times, bounding total augmentations to $O(VE)$ and total time to $O(VE^2)$.',
          },
          {
            id: 14,
            text: 'Prove the correctness of **Dijkstra\'s Algorithm** by induction on the set $S$ of finalized (popped) vertices when all edge weights are non-negative.',
            difficulty: 'Exam-Level',
            hint: 'Consider the first vertex $u$ popped from the priority queue whose `dist[u] > delta(s, u)`, and examine the first edge $(x, y)$ along the true shortest path leaving $S$.',
            solution: 'Base: $S = \\emptyset$, `dist[s] = 0 = delta(s, s)`. Inductive step: suppose for all $v \\in S$, `dist[v] = delta(s, v)`. Let $u$ be the next vertex popped with minimum `dist[u]`, and assume for contradiction `dist[u] > delta(s, u)`. Take a true shortest path $p: s \\leadsto u$; since $s \\in S$ and $u \\notin S$, $p$ must cross from $S$ to $V \\setminus S$ at some first edge $(x, y)$ with $x \\in S, y \\notin S$. Because $x \\in S$ was already processed, edge $(x, y)$ was relaxed, so `dist[y] <= dist[x] + w(x,y) = delta(s, x) + w(x,y) = delta(s, y)`. Since all subsequent edges on $p$ from $y$ to $u$ have weight $\\ge 0$, `delta(s, y) <= delta(s, u) < dist[u]`, giving `dist[y] < dist[u]`. Thus $y$ would have been popped before $u$, contradiction!',
          },
          {
            id: 15,
            text: 'How do you find a **Maximum Bipartite Matching** using Network Flow, and how does **Hall\'s Marriage Theorem** characterize when a complete matching exists?',
            difficulty: 'Exam-Level',
            hint: 'Add source $S$ connected to left part $L$, sink $T$ from right part $R$, all capacities $1$.',
            solution: 'Construct flow network: add $S \\to u$ (cap 1) for all $u \\in L$, $v \\to T$ (cap 1) for all $v \\in R$, and direct bipartite edges $u \\to v$ (cap 1). Because capacities are integers, Ford-Fulkerson / Dinic\'s finds an integral max flow whose unit flow paths correspond 1-to-1 with edges in a maximum matching (Dinic runs in $O(E\\sqrt{V})$). **Hall\'s Theorem**: $L$ has a matching of size $|L|$ iff for every subset $A \\subseteq L$, $|N(A)| \\ge |A|$.',
          },
        ],
      },
      {
        id: 'cse-csl214-t4',
        title: 'Dynamic Programming',
        order: 4,
        estimatedTime: 75,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'DP 1. Introduction to Dynamic Programming | Memoization | Tabulation | Space Optimization Techniques',
            embedUrl: 'https://www.youtube.com/embed/tyB0ztf0DNY?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=tyB0ztf0DNY',
            duration: '33:51',
            instructor: 'take U forward',
          },
          {
            platform: 'YouTube',
            title: '0/1 knapsack problem-Dynamic Programming | Data structures and algorithms',
            embedUrl: 'https://www.youtube.com/embed/PfkBS9qIMRE?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=PfkBS9qIMRE',
            duration: '27:31',
            instructor: 'Jenny\'s Lectures CS IT',
          },
        ],
        quickFormulas: `- Two hallmarks of DP: **Optimal Substructure** + **Overlapping Subproblems**
- 0/1 Knapsack: $dp[i][w] = \\max(dp[i-1][w],\\; v_i + dp[i-1][w - w_i])$, Time $O(nW)$
- LCS($X_m, Y_n$): $L[i][j] = 1 + L[i-1][j-1]$ if $x_i = y_j$, else $\\max(L[i-1][j], L[i][j-1])$
- Matrix Chain Multiplication: $m[i][j] = \\min_{i \\le k < j} (m[i][k] + m[k+1][j] + p_{i-1}p_k p_j)$, Time $O(n^3)$
- LIS (Patience Sorting + Binary Search): $O(n \\log n)$`,
        lectureNotes: `## Dynamic Programming: Memoization, Tabulation, and Classical Formulations

**Dynamic Programming (DP)** solves optimization and counting problems by caching solutions to overlapping subproblems rather than recomputing them exponentially. Unlike Greedy algorithms, DP evaluates all viable subproblem choices; unlike Divide-and-Conquer (which solves *disjoint* subproblems like Merge Sort), DP exploits **overlapping subproblems** and **optimal substructure** (an optimal global solution contains optimal subproblem solutions).

### Top-Down Memoization vs. Bottom-Up Tabulation
- **Memoization (Top-Down)**: Recursive formulation with a cache (\`dp[state]\`); computes only reachable states.
- **Tabulation (Bottom-Up)**: Iterative topological fill over states; avoids recursion overhead and enables **space optimization** (e.g., rolling 1D array in 0/1 Knapsack).

### Canonical DP Patterns
1. **0/1 Knapsack**: Given weights $w_i$, values $v_i$, and capacity $W$:
$$dp[w] = \\max(dp[w],\\; v_i + dp[w - w_i]) \\quad \\text{(iterate } w \\text{ from } W \\text{ down to } w_i \\text{)}$$
Runs in $O(nW)$ **pseudo-polynomial** time. (Note: iterating $w$ *forward* solves Unbounded Knapsack!)
2. **Sequence Alignment / LCS / Edit Distance**: Over prefixes $(i, j)$ in $O(mn)$ time and $O(\\min(m, n))$ space.
3. **Interval DP (Matrix Chain Multiplication, OBST)**: Fills table by increasing subchain length $L = 2 \\dots n$ in $O(n^3)$ time.
4. **Bitmask DP (TSP)**: $dp[\\text{mask}][u]$ over subsets $S \\subseteq V$ in $O(n^2 2^n)$ time—turning $O(n!)$ into tractable exponential time for $n \\le 20$.
5. **Tree DP & Digit DP**: Tree DP computes subtree aggregates bottom-up via post-order DFS (e.g., Tree Diameter, Maximum Independent Set on trees in $O(V)$). Digit DP counts numbers in $[L, R]$ satisfying digit constraints by tracking \`(pos, tight, state)\` across base-10 digits.

### State Design & Solution Reconstruction
Every DP design follows four disciplined steps: (1) define the state clearly (what minimal parameters make future decisions Markovian?), (2) write the recurrence and base cases, (3) establish topological evaluation order, and (4) maintain parent/choice pointers if the optimal sequence—not just its scalar cost—must be reconstructed.

\`\`\`cpp
// Space-optimized 0/1 Knapsack in O(nW) time and O(W) space
int knapsack01(int W, const vector<int>& wt, const vector<int>& val) {
    vector<int> dp(W + 1, 0);
    for (size_t i = 0; i < wt.size(); ++i) {
        for (int w = W; w >= wt[i]; --w) {
            dp[w] = std::max(dp[w], val[i] + dp[w - wt[i]]);
        }
    }
    return dp[W];
}
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'State the two structural properties a problem must exhibit for Dynamic Programming to be applicable.',
            difficulty: 'Easy',
            hint: 'One concerns combining sub-solutions; the other concerns repeated sub-calls.',
            solution: '1. **Optimal Substructure** (optimal solution can be built from optimal solutions to subproblems). 2. **Overlapping Subproblems** (the recursive tree revisits the same subproblems repeatedly).',
          },
          {
            id: 2,
            text: 'Find the length of the Longest Common Subsequence (LCS) of `ABCBDAB` and `BDCABA`.',
            difficulty: 'Easy',
            hint: 'Fill the DP table or match common subsequences of length 4 (`BCBA`, `BDAB`, `BCAB`).',
            solution: 'Length is $4$ (e.g., `BCBA` or `BDAB`).',
          },
          {
            id: 3,
            text: 'Why is the $O(nW)$ DP algorithm for 0/1 Knapsack called **pseudo-polynomial** rather than polynomial?',
            difficulty: 'Easy',
            hint: 'How many bits are needed to represent the input number $W$?',
            solution: 'The input size of capacity $W$ is $b = \\lceil \\log_2 W \\rceil$ bits, so $W = 2^b$ is exponential in the bit-length of the input. Thus $O(nW) = O(n \\cdot 2^b)$ is exponential in input size unless $W$ is polynomially bounded.',
          },
          {
            id: 4,
            text: 'In the 1D space-optimized 0/1 Knapsack loop, why MUST we iterate capacity $w$ **backward** from $W$ down to $w_i$ instead of forward?',
            difficulty: 'Easy',
            hint: 'What happens if `dp[w - w_i]` was already updated during the current item $i$\'s loop?',
            solution: 'Iterating backward ensures `dp[w - w_i]` still holds the value from row $i - 1$ (item $i$ used at most once). Iterating forward reuses item $i$ multiple times (solving Unbounded Knapsack instead).',
          },
          {
            id: 5,
            text: 'Compute the Edit Distance (Levenshtein distance: insert, delete, substitute each cost 1) between `SATURDAY` and `SUNDAY`.',
            difficulty: 'Easy',
            hint: 'Delete `A`, `T`, substitute `R -> N`? Wait: `S-A-T-U-R-D-A-Y` $\\to$ `S-U-N-D-A-Y`: delete `A`, delete `T`, substitute `R -> N`.',
            solution: '3 operations: delete `A`, delete `T`, replace `R` with `N`. Edit distance $= 3$.',
          },
          {
            id: 6,
            text: 'Solve the 0/1 Knapsack instance with capacity $W = 7$ and items $(w, v) = \\{(1, 1), (3, 4), (4, 5), (5, 7)\\}$ by filling out the DP table.',
            difficulty: 'Medium',
            hint: 'Compare combining `(3,4)` + `(4,5)` vs `(5,7)` + `(1,1)`.',
            solution: 'Item 1 `(1,1)`: `[0,1,1,1,1,1,1,1]`. Item 2 `(3,4)`: `[0,1,1,4,5,5,5,5]`. Item 3 `(4,5)`: `[0,1,1,4,5,6,6,9]`. Item 4 `(5,7)`: `[0,1,1,4,5,7,8,9]`. Optimal value $= 9$ (items `(3,4)` and `(4,5)`).',
          },
          {
            id: 7,
            text: 'Find the minimum number of scalar multiplications and optimal parenthesization for Matrix Chain Multiplication with dimensions $A_1(10 \\times 30), A_2(30 \\times 5), A_3(5 \\times 60)$.',
            difficulty: 'Medium',
            hint: 'Compare $((A_1 A_2) A_3)$ vs $(A_1 (A_2 A_3))$.',
            solution: '$((A_1 A_2) A_3)$: $(10 \\cdot 30 \\cdot 5) + (10 \\cdot 5 \\cdot 60) = 1500 + 3000 = 4500$. $(A_1 (A_2 A_3))$: $(30 \\cdot 5 \\cdot 60) + (10 \\cdot 30 \\cdot 60) = 9000 + 18000 = 27000$. Optimal: $((A_1 A_2) A_3)$ with $4{,}500$ multiplications.',
          },
          {
            id: 8,
            text: 'Design an $O(n \\log n)$ algorithm for Longest Increasing Subsequence (LIS) and trace it on `[10, 9, 2, 5, 3, 7, 101, 18]`.',
            difficulty: 'Medium',
            hint: 'Maintain `tails[len]` = smallest possible tail of an increasing subsequence of length `len + 1`, updating via `lower_bound`.',
            solution: 'Trace `tails`: `10 -> [10]`, `9 -> [9]`, `2 -> [2]`, `5 -> [2,5]`, `3 -> [2,3]`, `7 -> [2,3,7]`, `101 -> [2,3,7,101]`, `18 -> [2,3,7,18]`. Length of LIS $= 4$ (e.g., `[2, 3, 7, 18]`). Each element triggers one binary search: $O(n \\log n)$.',
          },
          {
            id: 9,
            text: 'Given coins $\{1, 3, 4\}$ and target $6$, show why Greedy fails while DP finds the optimal coin change.',
            difficulty: 'Medium',
            hint: 'Greedy picks `4` first, leaving `2`.',
            solution: 'Greedy picks `4 + 1 + 1` ($3$ coins). DP recurrence $dp[x] = 1 + \\min_{c \\le x} dp[x - c]$ finds `3 + 3` ($2$ coins).',
          },
          {
            id: 10,
            text: 'Formulate the **Rod Cutting** problem of length $n$ with prices $p_1, \\dots, p_n$ and solve for $n = 4$ with $p = [1, 5, 8, 9]$.',
            difficulty: 'Medium',
            hint: '$r[j] = \\max_{1 \\le i \\le j} (p_i + r[j - i])$.',
            solution: '$r[0]=0$, $r[1]=1$, $r[2]=\\max(5, 1+1)=5$, $r[3]=\\max(8, 1+5, 5+1)=8$, $r[4]=\\max(9, 1+8, 5+5, 8+1)=10$ (cut into $2 + 2$).',
          },
          {
            id: 11,
            text: 'Formulate **Weighted Interval Scheduling** (jobs $(s_i, f_i, w_i)$) using DP and achieve $O(n \\log n)$ runtime.',
            difficulty: 'Exam-Level',
            hint: 'Sort jobs by finish time $f_i$, define $p(i)$ as the latest compatible job ($f_{p(i)} \\le s_i$) found via binary search.',
            solution: 'Sort jobs by non-decreasing $f_i$ ($O(n \\log n)$). Precompute $p(i) = \\max\\{j < i : f_j \\le s_i\\}$ using binary search in $O(n \\log n)$. Recurrence: $dp[0] = 0$, $dp[i] = \\max(dp[i-1],\\; w_i + dp[p(i)])$. Total time $O(n \\log n)$, space $O(n)$.',
          },
          {
            id: 12,
            text: 'Show how **Hirschberg\'s Algorithm** computes the *actual* LCS string (not just its length) of two strings of lengths $m, n$ in $O(mn)$ time and only **$O(\\min(m, n))$ space**.',
            difficulty: 'Exam-Level',
            hint: 'Divide string $X$ at $m/2$, compute forward LCS row on $X[1..m/2]$ and backward LCS row on $X[m/2+1..m]$ using $O(n)$ space, pick the optimal split index $k^*$ in $Y$, and recurse.',
            solution: 'Splitting $X$ at $mid = m/2$: run linear-space DP forward on $X[1..mid]$ vs $Y$ to get last row `L1[0..n]`, and run linear-space DP backward on $X[mid+1..m]$ vs $Y$ to get `L2[0..n]`. Choose $k^* = \\arg\\max_k (L1[k] + L2[k])$ as the midpoint split of $Y$, and recurse on $(X[1..mid], Y[1..k^*])$ and $(X[mid+1..m], Y[k^*+1..n])$. Work is $T(m, n) = mn + T(m/2, k^*) + T(m/2, n-k^*) \\le 2mn = O(mn)$, while only $O(n)$ space is alive on the call stack.',
          },
          {
            id: 13,
            text: 'Write the **Held-Karp Bitmask DP** recurrence for the Traveling Salesperson Problem (TSP) on $n$ cities, and state its time and space complexity.',
            difficulty: 'Exam-Level',
            hint: 'State $(mask, u)$ represents shortest path starting at city $0$, visiting subset `mask`, and ending at city $u$.',
            solution: 'Let $dp[S][u]$ be the minimum cost path from $0$ visiting exactly vertex set $S$ ($0 \\in S$) and ending at $u \\in S$. Base: $dp[\\{0\\}][0] = 0$. Transition: $dp[S][u] = \\min_{v \\in S \\setminus \\{u\\}} (dp[S \\setminus \\{u\\}][v] + w(v, u))$. Answer: $\\min_{u \\neq 0} (dp[\\{0..n-1\\}][u] + w(u, 0))$. Number of states: $O(n 2^n)$, $O(n)$ transition each $\\implies O(n^2 2^n)$ time, $O(n 2^n)$ space.',
          },
          {
            id: 14,
            text: 'Solve the **Egg Dropping Puzzle** with $k$ eggs and $n$ floors using DP, and explain how switching the DP state to `dp[eggs][moves]` improves complexity from $O(k n^2)$ to $O(k \\log n)$ moves.',
            difficulty: 'Exam-Level',
            hint: 'Instead of minimizing moves for $n$ floors, maximize floors coverable with $k$ eggs and $m$ moves: $f(k, m) = 1 + f(k-1, m-1) + f(k, m-1)$.',
            solution: 'Standard DP: $dp[k][n] = 1 + \\min_{1 \\le x \\le n} \\max(dp[k-1][x-1], dp[k][n-x])$ takes $O(kn^2)$ (or $O(kn \\log n)$ with binary search). Dual DP: let $F(k, m)$ be the max floors testable with $k$ eggs and $m$ drops. Drop at floor $F(k-1, m-1) + 1$: if it breaks, we have $k-1$ eggs and $m-1$ drops below; if it survives, we have $k$ eggs and $m-1$ drops above! So $F(k, m) = 1 + F(k-1, m-1) + F(k, m-1)$. Since $F(k, m)$ grows $\\ge 2^m$ (for large $k$), $m \\le \\lceil \\log_2(n+1) \\rceil$, taking $O(k \\log n)$ time.',
          },
          {
            id: 15,
            text: 'Given a tree $T$ with $n$ nodes and node weights $w[u]$, design an $O(n)$ **Tree DP** to find the Maximum Weight Independent Set (no two adjacent nodes chosen).',
            difficulty: 'Exam-Level',
            hint: 'For each node $u$, store two states: `dp[u][0]` (exclude $u$) and `dp[u][1]` (include $u$).',
            solution: 'Root the tree arbitrarily at $r$ and run post-order DFS. For each node $u$: `dp[u][1] = w[u] + sum_{v in children(u)} dp[v][0]` (if $u$ is taken, children cannot be taken), and `dp[u][0] = sum_{v in children(u)} max(dp[v][0], dp[v][1])` (if $u$ is skipped, each child may or may not be taken). Answer is `max(dp[r][0], dp[r][1])` in $O(n)$ time and space.',
          },
        ],
      },
      {
        id: 'cse-csl214-t5',
        title: 'Complexity',
        order: 5,
        estimatedTime: 60,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'MIT OCW',
            title: '5. Amortization: Amortized Analysis',
            embedUrl: 'https://www.youtube.com/embed/3MpzavN3Mco?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=3MpzavN3Mco',
            duration: '1:15:53',
            instructor: 'MIT OpenCourseWare',
          },
          {
            platform: 'YouTube',
            title: '1.8.1 Asymptotic Notations Big Oh - Omega - Theta #1',
            embedUrl: 'https://www.youtube.com/embed/A03oI0znAoc?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=A03oI0znAoc',
            duration: '15:46',
            instructor: 'Abdul Bari',
          },
        ],
        quickFormulas: `- Asymptotic bounds: $f = O(g)$ (upper), $\\Omega(g)$ (lower), $\\Theta(g)$ (tight), $o(g)$ (strict upper)
- Master Theorem for $T(n) = aT(n/b) + f(n)$ ($a \\ge 1, b > 1$), let $c_{\\text{crit}} = \\log_b a$:
  1. $f(n) = O(n^{c_{\\text{crit}} - \\epsilon}) \\implies T(n) = \\Theta(n^{c_{\\text{crit}}})$
  2. $f(n) = \\Theta(n^{c_{\\text{crit}}} \\log^k n)$ ($k \\ge 0$) $\\implies T(n) = \\Theta(n^{c_{\\text{crit}}} \\log^{k+1} n)$
  3. $f(n) = \\Omega(n^{c_{\\text{crit}} + \\epsilon})$ + regularity ($a f(n/b) \\le c f(n)$) $\\implies T(n) = \\Theta(f(n))$
- Amortized Analysis: Aggregate, Accounting, Potential ($\\hat{c}_i = c_i + \\Phi(D_i) - \\Phi(D_{i-1})$)
- Complexity Classes: $\\mathbf{P} \\subseteq \\mathbf{NP} \\subseteq \\mathbf{PSPACE} \\subseteq \\mathbf{EXP}$`,
        lectureNotes: `## Asymptotic Analysis, Recurrences, Amortized Cost, and P vs. NP

Algorithmic complexity characterizes how time and space grow as input size $n \\to \\infty$, independent of machine constants.

### Asymptotic Notations and Recurrence Solving
- $f(n) = O(g(n))$: $\\exists c > 0, n_0$ such that $0 \\le f(n) \\le c g(n)$ for all $n \\ge n_0$.
- $f(n) = \\Omega(g(n))$: $f(n) \\ge c g(n)$ eventually; $f(n) = \\Theta(g(n))$ iff both $O$ and $\\Omega$ hold.
- **Growth Hierarchy**: $1 \\prec \\log \\log n \\prec \\log n \\prec \\sqrt{n} \\prec n \\prec n \\log n \\prec n^2 \\prec 2^n \\prec n! \\prec n^n$.

To solve divide-and-conquer recurrences $T(n) = aT(n/b) + f(n)$, compare $f(n)$ against the leaf-work $n^{\\log_b a}$ via the **Master Theorem**; for uneven splits like $T(n) = T(n/3) + T(2n/3) + n$, use **Recursion Trees** or the **Akra-Bazzi** theorem.

### Amortized Analysis
Amortized analysis bounds the *average cost per operation over a worst-case sequence* (distinct from probabilistic average-case analysis):
1. **Aggregate Method**: Bound total cost $T(n)$ of $n$ operations, report $T(n)/n$.
2. **Accounting Method**: Overcharge cheap operations with stored credit to pay for rare expensive operations.
3. **Potential Method**: Define potential $\\Phi(D_i) \\ge \\Phi(D_0)$ and amortized cost $\\hat{c}_i = c_i + \\Phi(D_i) - \\Phi(D_{i-1})$, so $\\sum \\hat{c}_i = \\sum c_i + \\Phi(D_n) - \\Phi(D_0) \\ge \\sum c_i$.

### Introduction to P, NP, and Reductions
- **P**: Decision problems solvable in deterministic polynomial time $O(n^k)$.
- **NP**: Decision problems whose "yes" instances can be *verified* in polynomial time given a certificate (equivalently, solvable in poly-time on a nondeterministic TM).
- **NP-Complete**: Problems in NP to which every problem in NP reduces in polynomial time ($L' \\le_p L$), e.g., **SAT, 3-SAT, Clique, Vertex Cover, Subset Sum, Hamiltonian Cycle**.

\`\`\`python
# Binary counter increment amortized cost demonstration
def count_flips(n_increments, bits=16):
    counter = [0] * bits
    total_flips = 0
    for _ in range(n_increments):
        i = 0
        while i < bits and counter[i] == 1:
            counter[i] = 0
            total_flips += 1
            i += 1
        if i < bits:
            counter[i] = 1
            total_flips += 1
    return total_flips / n_increments  # Always < 2.0!
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Rank the following functions in strictly increasing asymptotic order: $n \\log n,\\; 2^{\\log_2 n},\\; n^{1.5},\\; (\\log n)^{\\log n},\\; 2^{\\sqrt{\\log n}},\\; n!$.',
            difficulty: 'Easy',
            hint: 'Simplify $2^{\\log_2 n} = n$ and take logarithms to compare $(\\log n)^{\\log n} = n^{\\log \\log n}$ vs polynomials.',
            solution: '$2^{\\sqrt{\\log n}} \\prec n \\;(=2^{\\log_2 n}) \\prec n \\log n \\prec n^{1.5} \\prec (\\log n)^{\\log n} \\;(=n^{\\log\\log n}) \\prec n!$.',
          },
          {
            id: 2,
            text: 'Solve $T(n) = 4T(n/2) + n$ using the Master Theorem.',
            difficulty: 'Easy',
            hint: 'Compute $n^{\\log_2 4} = n^2$ and compare with $f(n) = n$.',
            solution: '$n^{\\log_2 4} = n^2$. Since $f(n) = n = O(n^{2 - 1})$, Case 1 applies: $T(n) = \\Theta(n^2)$.',
          },
          {
            id: 3,
            text: 'Solve $T(n) = 2T(n/2) + n \\log n$ using the Master Theorem.',
            difficulty: 'Easy',
            hint: 'Case 2 applies with $k = 1$ ($f(n) = \\Theta(n^{\\log_2 2} \\log^1 n)$).',
            solution: '$n^{\\log_2 2} = n$. Since $f(n) = \\Theta(n^1 \\log^1 n)$, Case 2 ($k=1$) gives $T(n) = \\Theta(n \\log^2 n)$.',
          },
          {
            id: 4,
            text: 'What is the difference between **average-case** analysis and **amortized** analysis?',
            difficulty: 'Easy',
            hint: 'Does amortized analysis assume any probability distribution over inputs?',
            solution: 'Average-case analysis averages over a *probabilistic input distribution* (random inputs). Amortized analysis makes *zero probabilistic assumptions* and guarantees the average cost per operation over *any worst-case sequence* of operations.',
          },
          {
            id: 5,
            text: 'Define the complexity classes **P**, **NP**, and **NP-Complete**.',
            difficulty: 'Easy',
            hint: 'Decidable in poly-time vs. verifiable in poly-time vs. hardest in NP.',
            solution: '**P**: decision problems solvable in deterministic polynomial time. **NP**: decision problems verifiable in polynomial time given a witness/certificate. **NP-Complete**: problems in NP that are also NP-hard (every problem in NP polynomial-time reduces to them).',
          },
          {
            id: 6,
            text: 'Solve $T(n) = 2T(\\sqrt{n}) + \\log n$ by substituting $n = 2^m$.',
            difficulty: 'Medium',
            hint: 'Let $S(m) = T(2^m)$, so $\\sqrt{n} = 2^{m/2}$.',
            solution: 'Let $n = 2^m$ and $S(m) = T(2^m)$. Then $S(m) = 2S(m/2) + m$. By Master Theorem Case 2, $S(m) = \\Theta(m \\log m)$. Substituting $m = \\log_2 n$ gives $T(n) = \\Theta(\\log n \\cdot \\log \\log n)$.',
          },
          {
            id: 7,
            text: 'Solve $T(n) = T(n/3) + T(2n/3) + \\Theta(n)$ using a Recursion Tree.',
            difficulty: 'Medium',
            hint: 'Every full level sums to $cn$; the shortest leaf path has depth $\\log_3 n$ and the longest has depth $\\log_{3/2} n$.',
            solution: 'Every level above the shallowest leaf sums to $cn$. Shortest path to base case has depth $\\log_3 n$, longest has depth $\\log_{3/2} n$. Thus $\\Omega(n \\log_3 n) \\le T(n) \\le O(n \\log_{3/2} n)$, giving $T(n) = \\Theta(n \\log n)$.',
          },
          {
            id: 8,
            text: 'Using the **Potential Method**, prove that a sequence of $n$ `push`, `pop`, and `multipop(k)` operations on an initially empty stack runs in $O(1)$ amortized time per operation.',
            difficulty: 'Medium',
            hint: 'Define $\\Phi(D_i) = \\text{stack size after } i\\text{-th operation}$.',
            solution: 'Let $\\Phi(D_i) = |S_i| \\ge 0 = \\Phi(D_0)$. For `push`: $c_i=1, \\Delta\\Phi = +1 \\implies \\hat{c}_i = 2$. For `pop`: $c_i=1, \\Delta\\Phi = -1 \\implies \\hat{c}_i = 0$. For `multipop(k)` popping $k\' = \\min(k, |S_{i-1}|)$ items: $c_i = k\', \\Delta\\Phi = -k\' \\implies \\hat{c}_i = k\' - k\' = 0$. Every operation has amortized cost $\\le 2 = O(1)$.',
          },
          {
            id: 9,
            text: 'Why does the Master Theorem NOT directly apply to $T(n) = 2T(n/2) + \\frac{n}{\\log n}$, and what is its true asymptotic solution?',
            difficulty: 'Medium',
            hint: '$f(n) = n / \\log n$ is smaller than $n$, but NOT polynomially smaller ($n / n^{1-\\epsilon}$).',
            solution: 'The ratio $n / (n / \\log n) = \\log n$ is sub-polynomial (less than $n^\\epsilon$ for every $\\epsilon > 0$), so neither Case 1 nor Case 2 applies. Summing the recursion tree levels directly gives $\\sum_{i=0}^{\\log_2 n - 1} \\frac{n}{\\log_2 n - i} = n \\sum_{k=1}^{\\log_2 n} \\frac{1}{k} = n H_{\\log_2 n} = \\Theta(n \\log \\log n)$.',
          },
          {
            id: 10,
            text: 'Prove that if a problem $A$ is NP-Complete and $A \\in \\mathbf{P}$, then $\\mathbf{P} = \\mathbf{NP}$.',
            difficulty: 'Medium',
            hint: 'Use the definition of NP-completeness: every $L \\in \\mathbf{NP}$ satisfies $L \\le_p A$.',
            solution: 'Take any $L \\in \\mathbf{NP}$. Because $A$ is NP-complete, there exists a polynomial-time reduction $f$ such that $x \\in L \\iff f(x) \\in A$ with $|f(x)|$ polynomial in $|x|$. Composing $f$ with the polynomial-time algorithm for $A$ decides $L$ in polynomial time. Hence $\\mathbf{NP} \\subseteq \\mathbf{P}$, and since $\\mathbf{P} \\subseteq \\mathbf{NP}$, $\\mathbf{P} = \\mathbf{NP}$.',
          },
          {
            id: 11,
            text: 'Use the **Potential Method** to prove that a dynamic table that **doubles** at $n = \\text{cap}$ and **halves** when load drops below $\\text{cap}/4$ achieves $O(1)$ amortized cost per `insert` and `delete` (avoiding thrashing at the $\\text{cap}/2$ boundary).',
            difficulty: 'Exam-Level',
            hint: 'Define $\\Phi(T) = 2n - \\text{cap}$ when $\\alpha \\ge 1/2$, and $\\Phi(T) = \\text{cap}/2 - n$ when $\\alpha < 1/2$.',
            solution: 'Notice $\\Phi(T) \\ge 0$ always and $\\Phi = 0$ immediately after any expansion or contraction (when $n = \\text{cap}/2$). If $\\alpha \\ge 1/2$ and `insert` triggers expansion ($n = \\text{cap}$): $\\Phi_{\\text{before}} = 2n - n = n$, after doubling to $2n$ and inserting 1 item ($n+1$): $\\Phi_{\\text{after}} = 2(n+1) - 2n = 2$, actual cost $= n + 1$, so $\\hat{c} = (n + 1) + (2 - n) = 3$. If $\\alpha < 1/2$ and `delete` triggers contraction ($n = \\text{cap}/4$): $\\Phi_{\\text{before}} = \\text{cap}/2 - \\text{cap}/4 = n$, after halving $\\text{cap}\' = \\text{cap}/2 = 2n$ and deleting 1 ($n-1$): $\\Phi_{\\text{after}} = n - (n - 1) = 1$, actual cost $= n$, $\\hat{c} = n + (1 - n) = 1$. Non-resizing operations have $\\hat{c} \\le 3$. All ops are $O(1)$ amortized!',
          },
          {
            id: 12,
            text: 'Give a polynomial-time reduction from **3-SAT** to **CLIQUE** (or **INDEPENDENT SET**) and prove correctness.',
            difficulty: 'Exam-Level',
            hint: 'Create a cluster of 3 vertices per clause; connect vertices from *different* clauses iff their literals are non-contradictory ($x$ and $\\neg x$ not connected).',
            solution: 'Given a 3-CNF formula $\\phi = C_1 \\land \\dots \\land C_k$, create 3 vertices $v_{i,1}, v_{i,2}, v_{i,3}$ for each clause $C_i$. Add an undirected edge between $v_{i,a}$ and $v_{j,b}$ iff $i \\neq j$ AND the corresponding literals are consistent (not $x$ and $\\neg x$). This takes $O(k^2)$ time. Correctness: ($\\Rightarrow$) A satisfying assignment makes at least one literal true in each $C_i$; picking one true literal per clause yields $k$ pairwise consistent vertices from distinct clauses, forming a $k$-clique. ($\\Leftarrow$) Any $k$-clique must pick exactly one vertex per clause (no intra-clause edges) and no contradictory literals, yielding a valid satisfying truth assignment.',
          },
          {
            id: 13,
            text: 'Prove that **Union-Find** with Union-by-Rank and Path Compression runs in $O(m \\, \\alpha(n))$ time for $m$ operations, and first prove the simpler $O(\\log n)$ bound with Union-by-Rank alone.',
            difficulty: 'Exam-Level',
            hint: 'Show by induction that a tree of rank $r$ has at least $2^r$ nodes.',
            solution: 'With Union-by-Rank alone, a root\'s rank increases by $+1$ only when merged with an equal-rank root. By induction, a tree of rank $r$ contains at least $2^r$ nodes (base $r=0: 2^0=1$; merging two rank-$(r-1)$ trees yields $\\ge 2^{r-1} + 2^{r-1} = 2^r$ nodes). Since there are $n$ nodes, max rank $\\le \\lfloor \\log_2 n \\rfloor$, so `find` and `union` take $O(\\log n)$ worst-case time. Adding Path Compression flattens trees during `find`, reducing $m$ operations to $O(m \\, \\alpha(n))$ where $\\alpha(n) \\le 4$ (inverse Ackermann) for all practical $n$.',
          },
          {
            id: 14,
            text: 'Give a $2$-approximation algorithm for **Vertex Cover** and prove both its $O(V+E)$ runtime and its $2$-approximation guarantee.',
            difficulty: 'Exam-Level',
            hint: 'Repeatedly pick an arbitrary uncovered edge $(u, v)$ and add BOTH $u$ and $v$ to the cover.',
            solution: 'Algorithm: Initialize $C = \\emptyset, E\' = E$. While $E\' \\neq \\emptyset$, pick any edge $(u, v) \\in E\'$, add both $u$ and $v$ to $C$, and delete all edges incident to $u$ or $v$ from $E\'$. Runtime: $O(V + E)$. Approximation proof: the set of picked edges $M$ forms a **maximal matching** (no two edges in $M$ share a vertex). Any optimal vertex cover $C^*$ must include at least one endpoint of every edge in $M$, so $|C^*| \\ge |M|$. Our algorithm outputs $|C| = 2|M| \\le 2|C^*|$.',
          },
          {
            id: 15,
            text: 'Solve the recurrence $T(n) = T(n-1) + \\frac{1}{n}$ and $T(n) = 2T(n/2) + \\frac{n}{\\log n}$? Wait: compute the tight asymptotic bound for $T(n) = T(\\lfloor n/2 \\rfloor) + T(\\lfloor n/4 \\rfloor) + n$.',
            difficulty: 'Exam-Level',
            hint: 'Test $T(n) \\le cn$ by substitution or check $\\frac{1}{2} + \\frac{1}{4} = \\frac{3}{4} < 1$ in a recursion tree.',
            solution: 'At depth $k$, the sum of subproblem sizes is $(1/2 + 1/4)^k n = (3/4)^k n$. Summing the geometric series across all levels: $T(n) \\le \\sum_{k=0}^{\\infty} (3/4)^k n = 4n = O(n)$. Since the root already performs $n$ work, $T(n) = \\Omega(n)$, yielding $T(n) = \\Theta(n)$.',
          },
        ],
      },
    ],
  },

  {
    id: 'csl204',
    code: 'CSL204',
    name: 'Programming Languages',
    type: 'DC',
    ltp: [3, 0, 2],
    credits: 4,
    departmentId: 'cse',
    semesterNumber: 4,
    topics: [
      {
        id: 'csl204-paradigms',
        title: 'Language Paradigms',
        order: 1,
        estimatedTime: 50,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Programming Paradigms - Computerphile',
            embedUrl: 'https://www.youtube.com/embed/sqV3pL5x8PI?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=sqV3pL5x8PI',
            duration: '10:44',
            instructor: 'Computerphile',
          },
          {
            platform: 'YouTube',
            title: 'Object Oriented vs Functional Programming with TypeScript',
            embedUrl: 'https://www.youtube.com/embed/fsVL_xrYO0w?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=fsVL_xrYO0w',
            duration: '12:07',
            instructor: 'Fireship',
          },
        ],
        quickFormulas: `**Four Core Paradigms:**
- **Imperative / Procedural**: Explicit state mutation via statements ($\\text{state}_{t+1} = \\delta(\\text{state}_t, \\text{cmd})$). Examples: C, Pascal.
- **Object-Oriented**: State + behavior bundled in objects; dynamic dispatch & inheritance. Examples: Java, C++, Smalltalk.
- **Functional (Declarative)**: Pure functions, immutability, referential transparency ($e_1 = e_2 \\implies f(e_1) = f(e_2)$). Examples: Haskell, OCaml, Lisp.
- **Logic (Declarative)**: Facts + Horn clauses + resolution/unification ($H \\leftarrow B_1 \\land \\dots \\land B_k$). Example: Prolog.
- **Syntax vs Semantics**: BNF/EBNF defines syntax; Operational, Denotational, and Axiomatic ($\\{P\\}\\; C \\;\\{Q\\}$) define semantics.`,
        lectureNotes: `### Programming Language Paradigms & Formal Semantics

A **programming paradigm** is a fundamental style of organizing computation, state, and control flow. Understanding paradigms allows engineers to pick the right abstraction—whether mutating memory registers in C, composing pure functions in Haskell, or querying constraints in Prolog.

#### 1. Imperative vs. Declarative Computation
- **Imperative** languages specify *how* to compute by issuing commands that mutate program state stored in variables (von Neumann model). Control constructs include sequence, selection, and iteration.
- **Declarative** languages specify *what* result is desired rather than explicit step-by-step state mutation. Two primary declarative families exist:
  1. **Functional**: Computation as evaluation of mathematical functions without side effects.
  2. **Logic**: Computation as theorem proving via unification and backtracking over Horn clauses.

#### 2. Syntax, Semantics, and Binding Times
Language syntax is formalized with Context-Free Grammars in **Backus-Naur Form (BNF)**. Semantics can be specified via:
- **Operational Semantics**: Meaning defined by transitions on an abstract machine: $\\langle e, \\sigma \\rangle \\Downarrow v$.
- **Axiomatic Semantics (Hoare Logic)**: Preconditions and postconditions $\\{P\\}\\; S \\;\\{Q\\}$ for formal verification.
- **Denotational Semantics**: Mapping syntactic phrases to mathematical objects in a semantic domain $\\mathcal{D}$.

Binding associates attributes (type, value, memory address) with names at language design time, compile time (static), link time, load time, or runtime (dynamic).

#### 3. Parameter Passing & Evaluation Strategies
- **Call-by-Value (Eager)**: Evaluates argument before entry; safe from aliasing on primitives.
- **Call-by-Reference**: Passes l-value (address); callee can mutate caller's variable.
- **Call-by-Name / Call-by-Need (Lazy)**: Delays evaluation until needed; call-by-need memoizes the result (used in Haskell).

\`\`\`python
# Contrasting Imperative vs Functional vs Logic-style in Python
# 1. Imperative: explicit loop and state mutation
total = 0
for x in [1, 2, 3, 4]:
    if x % 2 == 0:
        total += x * x

# 2. Functional: pure transformation via map/filter/reduce
from functools import reduce
total_fp = reduce(lambda a, b: a + b, map(lambda x: x * x, filter(lambda x: x % 2 == 0, [1, 2, 3, 4])), 0)

# 3. Declarative comprehension
total_decl = sum(x * x for x in [1, 2, 3, 4] if x % 2 == 0)
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Distinguish between **imperative** and **declarative** programming paradigms with two language examples of each.',
            difficulty: 'Easy',
            hint: 'Focus on "how to mutate state" vs. "what relation/value holds".',
            solution: 'Imperative languages (C, Python/Pascal) execute explicit commands that mutate state step-by-step. Declarative languages (Haskell for functional, Prolog/SQL for logic/relational) describe the desired outcome or logical relationships while the runtime handles execution strategy.',
          },
          {
            id: 2,
            text: 'What is **referential transparency**, and why does it fail in imperative code with global variables?',
            difficulty: 'Easy',
            hint: 'Can you replace a function call with its return value everywhere without changing program behavior?',
            solution: 'An expression is referentially transparent if replacing it with its evaluated value does not alter program meaning. Global mutable state breaks it because calling $f(x)$ twice with the same $x$ may return different values or trigger side effects.',
          },
          {
            id: 3,
            text: 'Name the three main approaches to specifying **formal programming language semantics**.',
            difficulty: 'Easy',
            hint: 'Abstract machine transitions, Hoare triples, and mathematical mappings.',
            solution: '1. **Operational semantics** (step-by-step execution on an abstract machine), 2. **Axiomatic semantics** (Hoare triples $\\{P\\}\\;S\\;\\{Q\\}$), and 3. **Denotational semantics** (mapping syntax to mathematical functions/domains).',
          },
          {
            id: 4,
            text: 'Give the difference between **static scoping** (lexical) and **dynamic scoping**.',
            difficulty: 'Easy',
            hint: 'Is a free variable resolved using the source code structure or the runtime call stack?',
            solution: 'Static scoping resolves non-local names by searching enclosing syntactic blocks in the source code (compile-time structure). Dynamic scoping resolves names by walking the runtime call stack to the most recent active activation record containing the variable.',
          },
          {
            id: 5,
            text: 'Explain **orthogonality** in programming language design.',
            difficulty: 'Easy',
            hint: 'Think of independent features combining without unexpected restrictions.',
            solution: 'Orthogonality means a small set of primitive constructs can be combined in any way without arbitrary exceptions or context-dependent rules (e.g., functions being valid return values, arguments, and list elements uniformly).',
          },
          {
            id: 6,
            text: 'Trace the output of the following pseudocode under **call-by-value**, **call-by-reference**, and **call-by-name**: `x = 1; def f(y): y = y + 1; print(x); f(x); print(x)`.',
            difficulty: 'Medium',
            hint: 'Remember call-by-name substitutes `x` directly for `y` inside `f`.',
            solution: '- **Call-by-value**: `y` is a local copy of `1` $\\implies$ `1` inside `f`, then `1` after `f`.\n- **Call-by-reference**: `y` aliases `x` $\\implies$ `x` becomes `2`, prints `2`, `2`.\n- **Call-by-name**: `y = y + 1` becomes `x = x + 1` $\\implies$ `x` becomes `2`, prints `2`, `2`.',
          },
          {
            id: 7,
            text: 'Using **Jensen\'s Device**, show an example where **call-by-name** produces a result impossible with call-by-value.',
            difficulty: 'Medium',
            hint: 'Pass an index `i` and an expression `A[i]` that depends on `i` into a `sum` function.',
            solution: 'In `sum(expr, i, lo, hi)` where `sum` increments `i` from `lo` to `hi` and adds `expr` each iteration, passing `sum(A[i], i, 0, n-1)` under call-by-name re-evaluates `A[i]` on every step as `i` changes, computing $\\sum_{i=0}^{n-1} A[i]$. Under call-by-value, `A[i]` is evaluated once at call entry.',
          },
          {
            id: 8,
            text: 'Compare **eager evaluation** (strict) and **lazy evaluation** (call-by-need) on `def first(a, b): return a` called as `first(5, 1/0)`.',
            difficulty: 'Medium',
            hint: 'Which argument is evaluated before entering `first`?',
            solution: 'Under **eager evaluation** (C, Java, Python), `1/0` is evaluated before calling `first`, raising a `ZeroDivisionError`. Under **lazy evaluation** (Haskell), `b` is never demanded inside `first`, so `first(5, 1/0)` safely returns `5`.',
          },
          {
            id: 9,
            text: 'Explain **unification** and **backtracking** in Prolog when resolving the query `?- ancestor(alice, X).` over facts `parent(alice, bob).`, `parent(bob, carol).` and rules `ancestor(X, Y) :- parent(X, Y).`, `ancestor(X, Y) :- parent(X, Z), ancestor(Z, Y).`.',
            difficulty: 'Medium',
            hint: 'Trace the SLD resolution tree from top clause to bottom.',
            solution: '1. Matches Rule 1 with `X=alice`, unifies `parent(alice, Y)` with `parent(alice, bob)` $\\implies$ yields `X = bob`.\n2. On backtracking, tries Rule 2: unifies `parent(alice, Z)` with `parent(alice, bob)` ($Z=\\text{bob}$), then recursively queries `ancestor(bob, Y)`.\n3. Rule 1 matches `parent(bob, carol)` $\\implies$ yields `X = carol`. Further backtracking fails and halts.',
          },
          {
            id: 10,
            text: 'What is the **l-value** vs **r-value** of an expression, and why is `a + b = 5` invalid in C?',
            difficulty: 'Medium',
            hint: 'Does `a + b` denote a writable storage location?',
            solution: 'An **l-value** designates an identifiable memory location (address), whereas an **r-value** is a temporary data value stored at a location. The expression `a + b` produces an r-value (temporary sum in a register), not an addressable l-value, so assignment to it is illegal.',
          },
          {
            id: 11,
            text: 'Trace the output of the code below under **static scoping** vs **dynamic scoping**:\n`int x = 10; void p() { print(x); } void q() { int x = 20; p(); } int main() { q(); }`',
            difficulty: 'Exam-Level',
            hint: 'Where is `p` defined vs. where is `p` called?',
            solution: '- **Static (Lexical) Scoping**: `p` is defined at top level where global `x = 10` is visible, so `p()` prints **`10`**.\n- **Dynamic Scoping**: `p` is called from `q`, whose activation record on the call stack binds `x = 20`, so `p()` prints **`20`**.',
          },
          {
            id: 12,
            text: 'Prove the Hoare triple $\\{n \\ge 0\\}\\; s := 0; i := 1; \\textbf{while } i \\le n \\textbf{ do } (s := s + i; i := i + 1) \\;\\{s = \\frac{n(n+1)}{2}\\}$ by stating a valid **loop invariant**.',
            difficulty: 'Exam-Level',
            hint: 'Relate $s$ to $i-1$ and ensure $1 \\le i \\le n+1$.',
            solution: 'Choose loop invariant $I \\equiv \\left(s = \\frac{(i-1)i}{2} \\land 1 \\le i \\le n + 1\\right)$.\n1. **Initialization**: Before loop, $s=0, i=1$, and $n \\ge 0 \\implies 0 = \\frac{0\\cdot 1}{2} \\land 1 \\le 1 \\le n+1$. True.\n2. **Maintenance**: Assuming $I \\land i \\le n$, after $s\' = s + i$ and $i\' = i + 1$: $s\' = \\frac{(i-1)i}{2} + i = \\frac{i(i+1)}{2} = \\frac{(i\'-1)i\'}{2}$, and $1 \\le i\' \\le n+1$. True.\n3. **Termination**: Loop exits when $\\neg(i \\le n)$, i.e. $i > n$. Combined with $i \\le n+1$, we get $i = n+1$, so $s = \\frac{n(n+1)}{2}$.',
          },
          {
            id: 13,
            text: 'Compare **call-by-value-result** (copy-in copy-out) vs **call-by-reference** when aliasing occurs between a global variable `g` and parameter `p` in `void foo(int p) { p = p + 1; g = g + 10; }`, initially `g = 5`, called as `foo(g)`.',
            difficulty: 'Exam-Level',
            hint: 'In copy-in copy-out, `p` is copied back to `g` on return, overwriting `g`!',
            solution: '- **Call-by-reference**: `p` and `g` alias the same cell. `p = p + 1` makes `g = 6`; `g = g + 10` makes `g = 16`. Final `g = 16`.\n- **Call-by-value-result**: On entry `p = 5` (copy-in). `p = p + 1` sets local `p = 6`; `g = g + 10` sets global `g = 15`. On return (copy-out), `p` overwrites `g`, leaving **`g = 6`**.',
          },
          {
            id: 14,
            text: 'What is a **coroutine** vs a **subroutine**? Show how asymmetric coroutines enable cooperative multitasking and generators in $O(1)$ stack overhead.',
            difficulty: 'Exam-Level',
            hint: 'Subroutines follow LIFO (`call`/`return`); coroutines can `yield` and `resume` preserving local frame state.',
            solution: 'A **subroutine** enters at the top and destroys its activation record upon `return` (strict LIFO). A **coroutine** preserves its local state and instruction pointer across `yield` / `resume` transfers, allowing multiple entry/exit points. By retaining independent small stack frames (or stackless state machines), generators produce infinite streams lazily in $O(1)$ active work per item and enable cooperative scheduling without OS kernel context-switch overhead.',
          },
          {
            id: 15,
            text: 'Design an unambiguous BNF grammar for arithmetic expressions with `+`, `-` (left-associative, lower precedence), `*`, `/` (left-associative, higher precedence), unary `-` (highest precedence), and parentheses.',
            difficulty: 'Exam-Level',
            hint: 'Use one non-terminal per precedence level and left recursion for left-associativity.',
            solution: '```bnf\n<expr>   ::= <expr> "+" <term> | <expr> "-" <term> | <term>\n<term>   ::= <term> "*" <factor> | <term> "/" <factor> | <factor>\n<factor> ::= "-" <factor> | "(" <expr> ")" | <number>\n```\nLeft recursion in `<expr>` and `<term>` enforces left-associativity; placing `<factor>` deeper enforces higher precedence for unary `-` and parentheses.',
          },
        ],
      },
      {
        id: 'csl204-type-systems',
        title: 'Type Systems',
        order: 2,
        estimatedTime: 50,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Static vs Dynamic Typing',
            embedUrl: 'https://www.youtube.com/embed/GqXpFycPWLE?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=GqXpFycPWLE',
            duration: '5:34',
            instructor: 'Boot dev',
          },
          {
            platform: 'MIT OCW',
            title: '8. Object Oriented Programming',
            embedUrl: 'https://www.youtube.com/embed/-DP1i2ZU9gk?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=-DP1i2ZU9gk',
            duration: '41:44',
            instructor: 'MIT OpenCourseWare',
          },
        ],
        quickFormulas: `**Type System Dimensions:**
- **Checking Time**: Static (compile-time: C++, Rust, Haskell) vs. Dynamic (runtime tags: Python, JS).
- **Type Safety (Soundness)**: "Well-typed programs cannot go wrong" ($\\Gamma \\vdash e : \\tau \\land e \\to^* e' \\implies e'$ is a value or can step).
- **Polymorphism**:
  1. **Parametric** ($\\forall \\alpha.\\; \\alpha \\to \\alpha$): generics/templates.
  2. **Ad-hoc**: overloading, typeclasses.
  3. **Subtyping**: $S <: T$ (Liskov Substitution Principle).
- **Function Subtyping (Contravariant Arg, Covariant Return)**:
  $$\\frac{T_1 <: S_1 \\quad S_2 <: T_2}{S_1 \\to S_2 <: T_1 \\to T_2}$$`,
        lectureNotes: `### Type Systems, Polymorphism & Type Inference

A **type system** is a tractable syntactic method for proving the absence of certain program behaviors by classifying phrases according to the kinds of values they compute (Benjamin Pierce). Types catch bugs early, serve as machine-checked documentation, and enable compiler optimizations.

#### 1. Static vs. Dynamic & Strong vs. Weak Typing
- **Static vs. Dynamic**: Static typing checks type judgments $\\Gamma \\vdash e : \\tau$ before execution (Java, Rust, Haskell). Dynamic typing attaches type tags to runtime values and checks compatibility during execution (Python, Ruby).
- **Strong vs. Weak**: Strongly typed languages prevent arbitrary reinterpretation of raw memory (e.g., disallowing adding an integer to an arbitrary string pointer without explicit conversion). Weakly typed languages (like C with unchecked casts) allow raw bit reinterpretation, risking memory corruption.

#### 2. Typing Judgments & Hindley-Milner Inference
Type checking uses inference rules over a typing context $\\Gamma$ mapping variables to types:
$$\\frac{\\Gamma \\vdash e_1 : \\tau_1 \\to \\tau_2 \\quad \\Gamma \\vdash e_2 : \\tau_1}{\\Gamma \\vdash e_1\\;e_2 : \\tau_2} \\quad (\\text{T-App})$$

Languages like OCaml and Haskell use **Hindley-Milner (Algorithm W)** to infer the *most general (principal) type* automatically without type annotations via constraint generation and first-order unification.

#### 3. Kinds of Polymorphism & Variance
- **Parametric Polymorphism**: Code operates uniformly over any type $\\alpha$ (e.g., \`List<T>\`).
- **Ad-hoc Polymorphism**: Different implementations per type (operator overloading, Haskell typeclasses, Rust traits).
- **Subtype Polymorphism ($S <: T$)**: Any expression of subtype $S$ can safely be used where supertype $T$ is expected.
  - **Covariant**: preserves direction ($S <: T \\implies \\text{ReadOnly}<S> <: \\text{ReadOnly}<T>$).
  - **Contravariant**: reverses direction (function arguments: $T_1 <: S_1 \\implies (S_1 \\to R) <: (T_1 \\to R)$).
  - **Invariant**: neither (mutable containers like \`Array<T>\` in safe generics!).

\`\`\`typescript
// Function subtyping: contravariant parameter, covariant return
class Animal { name = 'animal'; }
class Dog extends Animal { bark() {} }

type Handler = (d: Dog) => Animal;
// Valid subtype: accepts broader Animal, returns narrower Dog
const safeHandler: Handler = (a: Animal): Dog => new Dog();
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Clarify the difference between **static vs. dynamic typing** and **strong vs. weak typing**, giving one language example in each quadrant.',
            difficulty: 'Easy',
            hint: 'Static/dynamic = *when* types are checked; strong/weak = *whether* unsafe implicit conversions/casts are blocked.',
            solution: '- **Static & Strong**: Haskell, Rust, Java.\n- **Static & Weak**: C (allows arbitrary pointer casts and `void*` arithmetic).\n- **Dynamic & Strong**: Python (checks at runtime, refuses `1 + "a"`).\n- **Dynamic & Weak**: JavaScript / PHP (`"5" - 2 === 3`, `"5" + 2 === "52"`).',
          },
          {
            id: 2,
            text: 'What are **structural typing** and **nominal typing**?',
            difficulty: 'Easy',
            hint: 'Does compatibility depend on the shape of fields/methods or on explicit class/type names?',
            solution: '**Nominal typing** (Java, C++) checks compatibility by explicit type declarations/names (`class A` is not compatible with identical `class B` unless `A extends B`). **Structural typing** (TypeScript, Go interfaces, OCaml) checks compatibility purely by shape/members.',
          },
          {
            id: 3,
            text: 'Distinguish between **parametric polymorphism** and **ad-hoc polymorphism**.',
            difficulty: 'Easy',
            hint: 'Same code for all types vs. type-specific implementations.',
            solution: 'Parametric polymorphism uses a single generic implementation for all types (e.g., `length<T>(list: T[])`). Ad-hoc polymorphism provides distinct code per type (e.g., `+` overloading or Rust `Display` trait).',
          },
          {
            id: 4,
            text: 'What does **type soundness** ("well-typed programs cannot go wrong") mean formally?',
            difficulty: 'Easy',
            hint: 'Recall Milner\'s slogan via Progress and Preservation.',
            solution: 'Type soundness guarantees that if an expression passes static type checking, executing it will never produce an untrapped runtime type error (like treating an integer as a function pointer). Formally it is proved via **Progress** and **Preservation**.',
          },
          {
            id: 5,
            text: 'Why is **duck typing** associated with dynamically typed languages?',
            difficulty: 'Easy',
            hint: '"If it walks like a duck and quacks like a duck..."',
            solution: 'In duck typing (Python, Ruby), an object\'s suitability is determined at runtime solely by whether it supports the methods/attributes actually accessed during execution, rather than an explicit static interface or inheritance hierarchy.',
          },
          {
            id: 6,
            text: 'Using **Hindley-Milner** type inference, deduce the most general type of `compose f g x = f (g x)`.',
            difficulty: 'Medium',
            hint: 'Assign fresh type variables $f : \\alpha$, $g : \\beta$, $x : \\gamma$ and unify from inside out.',
            solution: 'Let $x : \\gamma$, $g : \\beta$, $f : \\alpha$. Since `g x` is applied, $\\beta = \\gamma \\to \\delta$. Since `f (g x)` is applied, $\\alpha = \\delta \\to \\epsilon$, and the body has type $\\epsilon$. Thus `compose` has principal type: $(\\delta \\to \\epsilon) \\to (\\gamma \\to \\delta) \\to \\gamma \\to \\epsilon$.',
          },
          {
            id: 7,
            text: 'Why are **mutable arrays** unsafe if treated covariantly (as Java historically did with `Object[] a = new String[2]`)?',
            difficulty: 'Medium',
            hint: 'Try writing an `Integer` into `a[0]`.',
            solution: 'If `String[] <: Object[]`, the compiler allows `Object[] a = new String[2]; a[0] = 42;`. At runtime, storing an `Integer` into a `String[]` corrupts type safety, forcing Java to insert runtime `ArrayStoreException` checks on every reference array write. Safe languages make mutable arrays **invariant**.',
          },
          {
            id: 8,
            text: 'Compare **algebraic data types (sum + product types)** with C `union`s.',
            difficulty: 'Medium',
            hint: 'What prevents reading the wrong variant from a C `union`?',
            solution: 'A C `union` is *untagged*: the compiler does not track which member is active, enabling undefined behavior. A **sum type** (tagged union, e.g., Rust `enum`, Haskell `data`) stores an explicit discriminant tag and enforces exhaustive pattern matching, guaranteeing type safety.',
          },
          {
            id: 9,
            text: 'State the **Progress** and **Preservation** theorems used to prove type safety.',
            difficulty: 'Medium',
            hint: 'Progress = not stuck; Preservation = type stays the same after one step.',
            solution: '- **Progress**: If $\\vdash e : \\tau$ (closed well-typed term), then either $e$ is already a value or there exists $e\'$ such that $e \\to e\'$.\n- **Preservation (Subject Reduction)**: If $\\Gamma \\vdash e : \\tau$ and $e \\to e\'$, then $\\Gamma \\vdash e\' : \\tau$.',
          },
          {
            id: 10,
            text: 'How are **generics** implemented differently in C++ (templates), Java (type erasure), and Rust (monomorphization)?',
            difficulty: 'Medium',
            hint: 'Compare binary code size, runtime reflection/casting, and zero-cost abstraction.',
            solution: '- **C++ / Rust (Monomorphization)**: Generates separate specialized machine code for each concrete type instantiation—zero runtime overhead, faster execution, larger binary size.\n- **Java (Type Erasure)**: Replaces type parameters with `Object` (or bounds) and inserts casts at compile time—one bytecode class per generic, no primitive specialization, backward-compatible.',
          },
          {
            id: 11,
            text: 'Explain why function types $S_1 \\to S_2 <: T_1 \\to T_2$ require **contravariance** in the argument ($T_1 <: S_1$) and **covariance** in the return ($S_2 <: T_2$).',
            difficulty: 'Exam-Level',
            hint: 'A caller expecting $T_1 \\to T_2$ passes a $T_1$ and expects a $T_2$ back.',
            solution: 'Suppose caller code expects a function $g : T_1 \\to T_2$, and we supply $f : S_1 \\to S_2$.\n1. The caller will pass an argument $x$ of type $T_1$ into $f$. For $f$ to accept $x$ safely, $f$ must accept *at least* all $T_1$ values, so $T_1 <: S_1$ (contravariant).\n2. $f$ returns a value $y$ of type $S_2$, which the caller treats as $T_2$. For this to be safe, every $S_2$ must be a valid $T_2$, so $S_2 <: T_2$ (covariant).',
          },
          {
            id: 12,
            text: 'Perform **Hindley-Milner unification** on the equation $\\alpha \\to (\\beta \\times \\text{Int}) = (\\gamma \\to \\gamma) \\to (\\text{Bool} \\times \\delta)$, and test whether $\\alpha = \\alpha \\to \\text{Int}$ unifies.',
            difficulty: 'Exam-Level',
            hint: 'Check the **occurs check** on the second equation!',
            solution: '1. Equating domain and codomain: $\\alpha = \\gamma \\to \\gamma$ and $\\beta \\times \\text{Int} = \\text{Bool} \\times \\delta \\implies \\beta = \\text{Bool}, \\delta = \\text{Int}$. Most general unifier: $[\\alpha \\mapsto \\gamma \\to \\gamma,\\; \\beta \\mapsto \\text{Bool},\\; \\delta \\mapsto \\text{Int}]$.\n2. For $\\alpha = \\alpha \\to \\text{Int}$, variable $\\alpha$ occurs inside the term $\\alpha \\to \\text{Int}$, failing the **occurs check** (infinite type). Thus unification fails (rejects self-application like `\\x -> x x`).',
          },
          {
            id: 13,
            text: 'Why is `let x = \\y -> y in (x 1, x true)` valid in **ML/Haskell** (`let`-polymorphism), whereas `(\\x -> (x 1, x true)) (\\y -> y)` is rejected?',
            difficulty: 'Exam-Level',
            hint: 'Hindley-Milner only generalizes type variables at `let` bindings, not lambda parameters!',
            solution: 'In `let x = \\y -> y`, the right-hand side is generalized to the polymorphic type scheme $\\forall \\alpha.\\; \\alpha \\to \\alpha$, allowing `x` to be instantiated independently as $\\text{Int} \\to \\text{Int}$ and $\\text{Bool} \\to \\text{Bool}$. In `(\\x -> ...)`, lambda-bound `x` must receive a *monomorphic* type $\\tau$, which cannot unify with both $\\text{Int} \\to \\text{Int}$ and $\\text{Bool} \\to \\text{Bool}$ simultaneously (rank-1 polymorphism limitation).',
          },
          {
            id: 14,
            text: 'Explain **type narrowing / flow-sensitive typing** and how **Option/Maybe types** eliminate null-pointer dereferences compared to C/Java `null`.',
            difficulty: 'Exam-Level',
            hint: 'Compare Tony Hoare\'s "billion-dollar mistake" (ambient `null` in every reference type) with `Option<T>`.',
            solution: 'In Java/C, `null` inhabits every reference/pointer type, so the type system cannot distinguish nullable from non-nullable values. `Option<T> = Some(T) | None` makes absence explicit in the type signature; you cannot call `T`\'s methods on `Option<T>` directly. Flow-sensitive typing / pattern matching narrows the type to `T` only inside the `Some` branch, statically proving null safety.',
          },
          {
            id: 15,
            text: 'Show how **Affine / Ownership types** (as in Rust) prevent **use-after-free** and **data races** at compile time.',
            difficulty: 'Exam-Level',
            hint: 'Focus on single ownership + aliasing XOR mutability (`&T` vs `&mut T`).',
            solution: '1. **Move semantics (Affine types)**: Each heap value has one owner and is dropped once when its owner leaves scope; moving transfers ownership, making further use of the old binding a compile error (no use-after-free / double-free).\n2. **Borrow checker invariant**: At any point in time, a value can have *either* multiple shared immutable references (`&T`) *or* exactly one exclusive mutable reference (`&mut T`), statically eliminating data races.',
          },
        ],
      },
      {
        id: 'csl204-functional',
        title: 'Functional Programming',
        order: 3,
        estimatedTime: 50,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Curried Functions - Computerphile',
            embedUrl: 'https://www.youtube.com/embed/psmu_VAuiag?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=psmu_VAuiag',
            duration: '10:17',
            instructor: 'Computerphile',
          },
          {
            platform: 'YouTube',
            title: 'Map, Filter and Reduce in Python | Python Tutorial - Day #53',
            embedUrl: 'https://www.youtube.com/embed/OErhjT4f5Cs?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=OErhjT4f5Cs',
            duration: '13:01',
            instructor: 'CodeWithHarry',
          },
        ],
        quickFormulas: `**Lambda Calculus & FP Core:**
- **Syntax**: $e ::= x \\mid \\lambda x.\\; e \\mid e_1\\;e_2$
- **$\\alpha$-conversion**: Renaming bound variables ($\\lambda x.\\; x \\equiv_\\alpha \\lambda y.\\; y$).
- **$\\beta$-reduction**: Function application ($(\\lambda x.\\; M)\\;N \\to_\\beta M[x := N]$).
- **Currying**: $(A \\times B \\to C) \\cong (A \\to (B \\to C))$.
- **Recursion & Folds**:
  - $\\text{foldr}\\; f\\; z\\; [x_1, x_2] = f\\; x_1\\; (f\\; x_2\\; z)$ (right-assoc, supports infinite lists under laziness).
  - $\\text{foldl}\\; f\\; z\\; [x_1, x_2] = f\\; (f\\; z\\; x_1)\\; x_2$ (left-assoc, tail-recursive via strict $\\text{foldl\'}$).`,
        lectureNotes: `### Functional Programming & Lambda Calculus

Functional programming (FP) treats computation as the evaluation of pure mathematical functions, avoiding mutable state and side effects. Its theoretical foundation is Alonzo Church's **untyped and typed $\\lambda$-calculus**, equivalent in computational power to Turing machines (Church-Turing Thesis).

#### 1. Untyped Lambda Calculus
Every expression is either a variable $x$, a function abstraction $\\lambda x.\\; e$, or an application $e_1\\;e_2$ (left-associative). Key reduction rules:
- **$\\alpha$-conversion**: Rename bound variables to avoid **variable capture** during substitution.
- **$\\beta$-reduction**: $(\\lambda x.\\; M)\\;N \\to_\\beta M[x := N]$.
- **$\\eta$-conversion**: $\\lambda x.\\; (f\\; x) \\to_\\eta f$ (when $x \\notin FV(f)$).

**Church-Rosser Theorem**: If $M \\to^* N_1$ and $M \\to^* N_2$, there exists $P$ such that $N_1 \\to^* P$ and $N_2 \\to^* P$. Hence normal forms, if they exist, are unique regardless of reduction order!

#### 2. Higher-Order Functions, Closures & Currying
- **First-class functions** can be passed as arguments, returned from functions, and stored in data structures.
- A **closure** pairs a function's code pointer with its lexical **environment** (captured free variables).
- **Currying** transforms an $n$-ary function into nested unary functions, enabling **partial application**.

#### 3. Tail Recursion, Lazy Evaluation & Monads
A function is **tail-recursive** if the recursive call is the very last operation before returning—compilers optimize this via **Tail-Call Optimization (TCO)** into an $O(1)$-space loop (using an accumulator parameter). Under **lazy (call-by-need) evaluation** (e.g., Haskell), expressions are thunked and evaluated only when forced, enabling infinite streams and separating control from data generation (\`take 10 primes\`), whereas strict languages use eager call-by-value. Pure languages isolate I/O, state, and failure cleanly using algebraic type classes: **Functors** (\`fmap\`), **Applicatives** (\`<*>\`), and **Monads** (\`return\`, \`>>=\`) satisfying left-identity, right-identity, and associativity laws.

\`\`\`haskell
-- Pure Haskell: tail-recursive sum & higher-order pipeline
sumTail :: [Int] -> Int -> Int
sumTail []     acc = acc
sumTail (x:xs) acc = sumTail xs (acc + x)

-- Currying + composition + fold
sumEvenSquares :: [Int] -> Int
sumEvenSquares = foldl' (+) 0 . map (^2) . filter even
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'What are the three syntactic forms of the untyped **$\\lambda$-calculus**?',
            difficulty: 'Easy',
            hint: 'Variables, defining functions, and calling functions.',
            solution: '1. **Variable**: $x$, 2. **Abstraction**: $\\lambda x.\\; e$ (anonymous function), and 3. **Application**: $e_1\\;e_2$.',
          },
          {
            id: 2,
            text: 'Define **pure function** and give an example of an impure function.',
            difficulty: 'Easy',
            hint: 'Two requirements: determinism and no observable side effects.',
            solution: 'A pure function (1) always returns the exact same output for the same inputs and (2) causes zero observable side effects (no mutation, no I/O). Example of impure: `rand()` or `print("hi")` or a function mutating a global counter.',
          },
          {
            id: 3,
            text: 'What is a **closure** in functional programming?',
            difficulty: 'Easy',
            hint: 'Function body + captured lexical environment.',
            solution: 'A closure is a function value paired with an environment binding all free variables referenced in its body from the enclosing lexical scope where the function was created—allowing those variables to outlive the outer function\'s stack frame.',
          },
          {
            id: 4,
            text: 'Explain **currying** and **partial application** with a short code example.',
            difficulty: 'Easy',
            hint: 'Converting `f(a, b)` into `f(a)(b)`.',
            solution: 'Currying converts a multi-argument function `(a, b) -> c` into `a -> (b -> c)`. Partial application fixes the first argument to specialize the function: e.g., `const add = a => b => a + b; const add5 = add(5); add5(3); // 8`.',
          },
          {
            id: 5,
            text: 'Why are `map`, `filter`, and `fold` called **higher-order functions**?',
            difficulty: 'Easy',
            hint: 'What types do their arguments take?',
            solution: 'Because they accept another function as an argument (or return a function as a result) to parameterize iteration logic.',
          },
          {
            id: 6,
            text: 'Perform $\\beta$-reduction to normal form on $(\\lambda x.\\; \\lambda y.\\; x\\; (x\\; y))\\; (\\lambda z.\\; z + 1)\\; 3$.',
            difficulty: 'Medium',
            hint: 'Substitute $x := \\lambda z.\\; z+1$, then $y := 3$.',
            solution: '$(\\lambda x.\\; \\lambda y.\\; x\\;(x\\;y))\\;(\\lambda z.\\;z+1)\\;3 \\to_\\beta (\\lambda y.\\; (\\lambda z.\\; z+1)\\;((\\lambda z.\\; z+1)\\;y))\\;3 \\to_\\beta (\\lambda z.\\;z+1)\\;((\\lambda z.\\;z+1)\\;3) \\to_\\beta (\\lambda z.\\;z+1)\\;4 \\to_\\beta 5$.',
          },
          {
            id: 7,
            text: 'Identify the **free variables** $FV(e)$ and **bound variables** in $\\lambda x.\\; (x\\; y\\; (\\lambda y.\\; y\\; z))$.',
            difficulty: 'Medium',
            hint: 'Notice the inner $\\lambda y$ shadows $y$ only inside its own body!',
            solution: '- Outer `y` is **free**; inner `y` inside `\\y. y z` is **bound**.\n- `x` is **bound** by outer `\\x`.\n- `z` is **free**.\nHence $FV(e) = \\{y, z\\}$.',
          },
          {
            id: 8,
            text: 'Explain why naive substitution $(\\lambda x.\\; \\lambda y.\\; x\\; y)\\; y$ is wrong without **$\\alpha$-conversion**.',
            difficulty: 'Medium',
            hint: 'Variable capture!',
            solution: 'Naively replacing $x$ by $y$ yields $\\lambda y.\\; y\\; y$, turning the *free* argument $y$ into a variable bound by $\\lambda y$ (**variable capture**). First $\\alpha$-convert $\\lambda y.\\; x\\; y$ to $\\lambda w.\\; x\\; w$, then $\\beta$-reduce to get $\\lambda w.\\; y\\; w$.',
          },
          {
            id: 9,
            text: 'Convert recursive `fact(n)` into a **tail-recursive** version and explain why **TCO** saves stack space.',
            difficulty: 'Medium',
            hint: 'Introduce an accumulator parameter `acc`.',
            solution: '```python\ndef fact_tail(n, acc=1):\n    return acc if n <= 1 else fact_tail(n - 1, n * acc)\n```\nBecause `fact_tail(n - 1, n * acc)` is the final action (nothing remains after it returns), Tail-Call Optimization overwrites the current stack frame instead of pushing a new one, using $O(1)$ stack space.',
          },
          {
            id: 10,
            text: 'Compare `foldr` and `foldl` on subtraction over `[10, 4, 2]` with initial value `1`.',
            difficulty: 'Medium',
            hint: '`foldr (-) 1 [10, 4, 2] = 10 - (4 - (2 - 1))`.',
            solution: '- `foldr (-) 1 [10, 4, 2]` $= 10 - (4 - (2 - 1)) = 10 - (4 - 1) = 10 - 3 = \\mathbf{7}$.\n- `foldl (-) 1 [10, 4, 2]` $= ((1 - 10) - 4) - 2 = (-9 - 4) - 2 = \\mathbf{-15}$.',
          },
          {
            id: 11,
            text: 'Compare **Normal-Order Reduction** (leftmost-outermost) vs **Applicative-Order Reduction** (leftmost-innermost) on $(\\lambda x.\\; 42)\\; ((\\lambda y.\\; y\\; y)\\; (\\lambda y.\\; y\\; y))$.',
            difficulty: 'Exam-Level',
            hint: 'Recall $\\Omega = (\\lambda y.\\; y\\; y)(\\lambda y.\\; y\\; y)$ loops forever!',
            solution: '- **Applicative-order** reduces arguments first, so it repeatedly expands $\\Omega \\to_\\beta \\Omega \\to_\\beta \\dots$ and **never terminates**.\n- **Normal-order** reduces the outermost redex $(\\lambda x.\\; 42)\\; \\Omega$ first, discarding $x$ and returning **`42`** in one step. (Standardization Theorem: if *any* reduction reaches a normal form, normal-order is guaranteed to find it.)',
          },
          {
            id: 12,
            text: 'Using **Church numerals** $c_n = \\lambda f.\\; \\lambda x.\\; f^n(x)$, define `ADD` and verify `ADD c_1 c_2` reduces to `c_3`.',
            difficulty: 'Exam-Level',
            hint: '`ADD = \\m. \\n. \\f. \\x. m f (n f x)`.',
            solution: 'Define $\\text{ADD} = \\lambda m.\\;\\lambda n.\\;\\lambda f.\\;\\lambda x.\\; m\\;f\\;(n\\;f\\;x)$.\nApplying to $c_1, c_2$: $\\text{ADD}\\;c_1\\;c_2 \\to_\\beta \\lambda f.\\;\\lambda x.\\; c_1\\;f\\;(c_2\\;f\\;x) \\to_\\beta \\lambda f.\\;\\lambda x.\\; c_1\\;f\\;(f\\;(f\\;x)) \\to_\\beta \\lambda f.\\;\\lambda x.\\; f\\;(f\\;(f\\;x)) = c_3$.',
          },
          {
            id: 13,
            text: 'How does the **Y-combinator** $Y = \\lambda f.\\; (\\lambda x.\\; f\\; (x\\; x))\\; (\\lambda x.\\; f\\; (x\\; x))$ enable recursion without named functions? Show $Y\\;g = g\\;(Y\\;g)$.',
            difficulty: 'Exam-Level',
            hint: 'Apply one $\\beta$-step to $Y\\;g$.',
            solution: '$Y\\;g = (\\lambda f.\\;(\\lambda x.\\;f\\;(x\\;x))(\\lambda x.\\;f\\;(x\\;x)))\\;g \\to_\\beta (\\lambda x.\\;g\\;(x\\;x))(\\lambda x.\\;g\\;(x\\;x)) \\to_\\beta g\\;((\\lambda x.\\;g\\;(x\\;x))(\\lambda x.\\;g\\;(x\\;x))) = g\\;(Y\\;g)$. Passing a step-function $g = \\lambda r.\\; \\lambda n.\\; \\dots (r\\;(n-1))$ yields recursion purely via anonymous lambdas.',
          },
          {
            id: 14,
            text: 'Explain why **lazy `foldr` works on infinite lists** (e.g., `take 3 (foldr (:) [] [1..])`) while **`foldl` hangs**, and why strict **`foldl\'`** should be used on large finite lists.',
            difficulty: 'Exam-Level',
            hint: 'In `foldr f z (x:xs) = f x (foldr f z xs)`, if `f` is lazy in its 2nd arg (like `:` or `||`), recursion is deferred.',
            solution: 'In `foldr f z (x:xs) = f x (foldr f z xs)`, `f` receives the rest of the fold as a lazy thunk; constructors like `(:)` or short-circuiting `(||)` inspect the head without forcing the tail, so `foldr` short-circuits on infinite lists. `foldl` must reach the base case `[]` before returning its result, diverging on infinite lists and building huge deferred thunk chains ($O(n)$ heap space) on large finite lists—fixed by strict `foldl\'` forcing the accumulator at each step.',
          },
          {
            id: 15,
            text: 'State the three **Monad Laws** (`return` and `>>=`) and explain why they guarantee compositionality of effectful pipelines.',
            difficulty: 'Exam-Level',
            hint: 'Left identity, right identity, and associativity.',
            solution: '1. **Left identity**: `return a >>= f  ==  f a`\n2. **Right identity**: `m >>= return  ==  m`\n3. **Associativity**: `(m >>= f) >>= g  ==  m >>= (\\x -> f x >>= g)`\nThese laws ensure `return` acts as a neutral no-op and sequential bindings can be freely refactored/grouped without altering meaning (equivalent to `do`-notation and Kleisli composition `>=>`).',
          },
        ],
      },
      {
        id: 'csl204-oop',
        title: 'OOP',
        order: 4,
        estimatedTime: 50,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Object Oriented Programming with Python - Full Course for Beginners',
            embedUrl: 'https://www.youtube.com/embed/Ej_02ICOIgs?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=Ej_02ICOIgs',
            duration: '2:12:35',
            instructor: 'freeCodeCamp.org',
          },
          {
            platform: 'YouTube',
            title: 'Lec 3: OOPs Concepts in C++ | Object Oriented Programming Pillars | C++ Tutorials for Beginners',
            embedUrl: 'https://www.youtube.com/embed/2Dhec_2zGUk?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=2Dhec_2zGUk',
            duration: '27:53',
            instructor: 'Jenny\'s Lectures CS IT',
          },
        ],
        quickFormulas: `**OOP Core Pillars & Runtime Mechanics:**
- **4 Pillars**: Encapsulation, Abstraction, Inheritance, Polymorphism.
- **Static vs Dynamic Dispatch**:
  - Static (compile-time): overloading, non-virtual calls ($0$ indirections).
  - Dynamic (runtime): overriding via **vtable** pointer (\`vptr\` $\\to$ \`vtable[slot]\`, 1 pointer dereference).
- **Diamond Problem**: Solved in C++ via \`virtual\` inheritance; avoided in Java/C# via single class inheritance + multiple interfaces; linearized in Python via **C3 MRO**.
- **SOLID**: Single Responsibility, Open-Closed, Liskov Substitution ($S <: T$ preserves invariants), Interface Segregation, Dependency Inversion.`,
        lectureNotes: `### Object-Oriented Programming & Runtime Dispatch

**Object-Oriented Programming (OOP)** models software as interacting **objects** encapsulating private state and exposing public methods (message passing). Rather than separating passive structs from global functions, OOP binds behavior directly to the data it owns.

#### 1. Encapsulation, Abstraction & Inheritance
- **Encapsulation**: Hiding internal representation behind access modifiers (\`private\`, \`protected\`, \`public\`) so invariants cannot be bypassed externally.
- **Abstraction**: Exposing a minimal behavioral contract (interfaces / abstract base classes) while hiding implementation details.
- **Inheritance vs. Composition**: Inheritance expresses an *is-a* relationship and reuses/extends superclass behavior; **composition** (*has-a*) is generally preferred because it avoids tight coupling to superclass internals (**fragile base class problem**).

#### 2. Dynamic Dispatch & Virtual Method Tables (vtables)
When a base pointer \`Base* ptr = new Derived(); ptr->speak();\` invokes an overridden method, the target function depends on the *dynamic* runtime type of the object, not the *static* pointer type. C++ and Java compilers implement this in $O(1)$ time using a **vtable**:
1. Each class with virtual methods gets one static **vtable** array holding function pointers.
2. Each object instance stores a hidden **\`vptr\`** (usually the first 8 bytes) pointing to its class's vtable.
3. Calling \`ptr->speak()\` compiles to \`(*ptr->vptr[SLOT_SPEAK])(ptr)\`.

#### 3. Multiple Inheritance & Liskov Substitution
Multiple inheritance introduces the **Diamond Problem** when class \`D\` inherits from \`B\` and \`C\`, both inheriting from \`A\`. C++ solves duplication via \`virtual\` base classes; Python resolves method lookup deterministically via **C3 Linearization (MRO)**. Crucially, valid subtyping obeys the **Liskov Substitution Principle (LSP)**: subclasses must not strengthen preconditions or weaken postconditions.

\`\`\`cpp
#include <iostream>
struct Shape {
    virtual double area() const = 0; // pure virtual -> abstract class
    virtual ~Shape() = default;      // virtual destructor prevents leaks!
};
struct Circle : Shape {
    double r;
    explicit Circle(double r) : r(r) {}
    double area() const override { return 3.14159 * r * r; }
};
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Define the four core pillars of OOP: **Encapsulation**, **Abstraction**, **Inheritance**, and **Polymorphism**.',
            difficulty: 'Easy',
            hint: 'Data hiding, essential contract, code reuse/is-a hierarchy, many forms.',
            solution: '- **Encapsulation**: Bundling data and methods while restricting direct external access to internal state.\n- **Abstraction**: Exposing essential interface contracts while hiding implementation complexity.\n- **Inheritance**: Creating new classes from existing ones to reuse/extend behavior (*is-a*).\n- **Polymorphism**: Allowing a single interface or base reference to behave differently based on concrete object types.',
          },
          {
            id: 2,
            text: 'Contrast **method overloading** and **method overriding**.',
            difficulty: 'Easy',
            hint: 'Same class + different signature (compile-time) vs. subclass + identical signature (runtime).',
            solution: '**Overloading** defines multiple methods with the same name and *different parameter lists* in the same scope (resolved at compile time). **Overriding** redefines a base class virtual method with the *same signature* in a subclass (resolved dynamically at runtime).',
          },
          {
            id: 3,
            text: 'What is the difference between an **abstract class** and an **interface**?',
            difficulty: 'Easy',
            hint: 'Instance fields/constructors + single inheritance vs. pure contract + multiple implementation.',
            solution: 'An **abstract class** can hold instance fields, constructors, and both concrete and abstract methods, and usually supports single inheritance. An **interface** defines a pure behavioral contract without instance state, and a class can implement multiple interfaces.',
          },
          {
            id: 4,
            text: 'Why is **composition over inheritance** recommended in modern software design?',
            difficulty: 'Easy',
            hint: 'Think about coupling to parent class implementation details.',
            solution: 'Inheritance tightly couples subclasses to parent implementation details (the fragile base class problem) and locks hierarchies at compile time. Composition delegates work to injected interfaces, enabling runtime swapping and modular testing.',
          },
          {
            id: 5,
            text: 'What does `super()` (or base constructor chaining) do when instantiating a derived class?',
            difficulty: 'Easy',
            hint: 'Which part of the object must be initialized first?',
            solution: 'It invokes the parent class constructor before executing the derived constructor body so that all inherited fields and invariants are properly initialized from base to derived.',
          },
          {
            id: 6,
            text: 'Explain step-by-step how a **vptr** and **vtable** implement dynamic dispatch in C++.',
            difficulty: 'Medium',
            hint: 'Where does `vptr` live vs. where does `vtable` live in memory?',
            solution: '1. The compiler generates one read-only **vtable** per polymorphic class containing function pointers to its virtual overrides.\n2. Every object instance carries a hidden **`vptr`** field initialized in its constructor to point to its runtime class\'s vtable.\n3. A call `p->f()` loads `p->vptr`, indexes the fixed slot for `f`, and jumps to that function address in $O(1)$ time.',
          },
          {
            id: 7,
            text: 'Why MUST a polymorphic C++ base class declare a **`virtual` destructor**?',
            difficulty: 'Medium',
            hint: 'What happens during `delete basePtr;` when `basePtr` points to a `Derived` owning heap memory?',
            solution: 'If the base destructor is non-virtual, `delete basePtr` uses static binding and calls *only* `~Base()`, skipping `~Derived()`. Any resources (heap memory, file handles) owned by `Derived` leak (and in C++, deleting through a base without a virtual destructor is undefined behavior).',
          },
          {
            id: 8,
            text: 'Explain the **Diamond Problem** in multiple inheritance and how C++ `virtual` inheritance fixes it.',
            difficulty: 'Medium',
            hint: 'Classes `B` and `C` both inherit from `A`; `D` inherits from `B` and `C`. How many `A` subobjects exist in `D`?',
            solution: 'Without virtual inheritance, `D` contains *two* separate copies of `A` (one via `B`, one via `C`), causing ambiguity when accessing `A::x`. Declaring `class B : virtual public A` and `class C : virtual public A` ensures `D` shares a **single** shared `A` subobject (constructed by the most-derived class `D`).',
          },
          {
            id: 9,
            text: 'Why does the classic `Square extends Rectangle` hierarchy violate the **Liskov Substitution Principle (LSP)**?',
            difficulty: 'Medium',
            hint: 'Test `rect.setWidth(5); rect.setHeight(4); assert(rect.area() == 20);`.',
            solution: 'A mutable `Rectangle` promises width and height vary independently: setting `width=5, height=4` must yield `area=20`. If `Square` overrides `setHeight(4)` to also set `width=4` to preserve its invariant, `area` becomes `16`, breaking callers expecting `Rectangle`\'s postcondition.',
          },
          {
            id: 10,
            text: 'What is **object slicing** in C++ and how do you prevent it?',
            difficulty: 'Medium',
            hint: 'Passing a `Derived` object *by value* to a function taking `Base`.',
            solution: 'Assigning or passing a `Derived` object *by value* into a `Base` copies only the `Base` subobject, "slicing off" all `Derived` fields and resetting the `vptr` to `Base`\'s vtable. Prevent it by passing polymorphic objects by **reference** or **(smart) pointer** (`Base&` / `std::unique_ptr<Base>`).',
          },
          {
            id: 11,
            text: 'Compare **single dispatch** (C++/Java) vs **multiple dispatch** (Julia / CLOS / Visitor pattern) when colliding `Asteroids`, `Spaceships`, and `Planets` via `collide(a, b)`.',
            difficulty: 'Exam-Level',
            hint: 'Single dispatch checks only the receiver `a.collide(b)` dynamically; what about `b`?',
            solution: 'In single-dispatch OOP, `a.collide(b)` selects the override using *only* the runtime type of `a`; `b`\'s static type is used for overload resolution, failing when `b` is held as a base `Entity*`. Multiple dispatch selects the method using the runtime types of **all** arguments (`(a, b)`). In single-dispatch languages, **double dispatch** (the Visitor pattern: `a.collide(b)` calls `b.collideWithAsteroid(this)`) simulates 2-argument dispatch.',
          },
          {
            id: 12,
            text: 'Compute Python\'s **C3 Linearization (MRO)** for: `class A: ...; class B(A): ...; class C(A): ...; class D(B, C): ...`. Also give an example where C3 MRO fails with `TypeError`.',
            difficulty: 'Exam-Level',
            hint: '$L[D] = [D] + \\text{merge}(L[B], L[C], [B, C])$. Check monotonicity!',
            solution: '$L[A]=[A, O]$, $L[B]=[B, A, O]$, $L[C]=[C, A, O]$.\n$L[D] = [D] + \\text{merge}([B, A, O], [C, A, O], [B, C])$:\n- `B` is good head $\\to [D, B] + \\text{merge}([A, O], [C, A, O], [C])$.\n- `A` is in tail of `[C, A, O]`, so skip `A`; pick `C` $\\to [D, B, C] + \\text{merge}([A, O], [A, O])$.\n- Pick `A`, then `O` $\\implies$ **`[D, B, C, A, object]`**.\nFailure case: `class X(A, B)` and `class Y(B, A)` and `class Z(X, Y)` violates local precedence ordering (`A` before `B` vs `B` before `A`), raising `TypeError`.',
          },
          {
            id: 13,
            text: 'Trace the **fragile base class problem** with a `CountingHashSet extends HashSet` whose `addAll(list)` calls `super.addAll(list)` while overriding both `add` and `addAll` to increment `count`.',
            difficulty: 'Exam-Level',
            hint: 'What if `HashSet.addAll` internally calls `this.add` for each element?',
            solution: 'If `HashSet.addAll(c)` loops and calls `this.add(x)` via dynamic dispatch, then calling `s.addAll([1,2,3])` increments `count` by `3` in `CountingHashSet.addAll`, AND calls `CountingHashSet.add` 3 times, double-counting `count = 6`! Even worse, a future `HashSet` update switching `addAll` to bypass `add()` breaks `CountingHashSet` silently.',
          },
          {
            id: 14,
            text: 'Contrast **subtype polymorphism (OOP)** and **typeclass/trait polymorphism** (Haskell typeclasses / Rust traits) on solving the **Expression Problem**.',
            difficulty: 'Exam-Level',
            hint: 'Which dimension is easy to extend without modifying existing files: adding new data variants vs. adding new operations?',
            solution: '- **OOP classes**: Adding a *new data variant* (e.g., `Multiply` class) is easy without touching old classes, whereas adding a *new operation* (e.g., `prettyPrint()`) requires editing the base interface and every existing subclass.\n- **Algebraic data types + pattern matching**: Easy to add new functions, hard to add new variants.\n- **Typeclasses / Rust traits**: Allow implementing a new trait for existing types AND implementing existing traits for new types independently across modules, cleanly solving the Expression Problem.',
          },
          {
            id: 15,
            text: 'Why are **constructors NOT virtual** in C++, and what happens if a constructor calls a `virtual` method `init()`?',
            difficulty: 'Exam-Level',
            hint: 'During `Base()`, the `Derived` fields haven\'t been constructed yet, so what does `vptr` point to?',
            solution: 'Before a `Derived` object exists, its `Base` constructor runs while `Derived` members are uninitialized. Therefore, inside `Base::Base()`, C++ sets `vptr` to `Base`\'s vtable, so calling a virtual method `init()` dispatches to `Base::init()`, *never* `Derived::init()`. (Conversely, Java dispatches to `Derived.init()` where `Derived` fields are still `0/null`, a notorious bug source.)',
          },
        ],
      },
      {
        id: 'csl204-memory',
        title: 'Memory',
        order: 5,
        estimatedTime: 50,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'This Is How Rust Stops Memory Leaks',
            embedUrl: 'https://www.youtube.com/embed/DJdUjjOmyx8?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=DJdUjjOmyx8',
            duration: '5:53',
            instructor: 'Low Level',
          },
          {
            platform: 'YouTube',
            title: 'Stack vs Heap Memory - Simple Explanation',
            embedUrl: 'https://www.youtube.com/embed/5OJRqkYbK-4?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=5OJRqkYbK-4',
            duration: '5:28',
            instructor: 'Alex Hyett',
          },
        ],
        quickFormulas: `**Memory Segments & Automatic Reclamation:**
- **Static/Global**: Fixed addresses for program lifetime.
- **Stack (LIFO)**: Activation records (return addr, saved registers, locals, dynamic link, static/access link for lexical nesting).
- **Heap**: Dynamic lifetime; managed manually (\`malloc/free\`), via **RAII/Ownership**, or **Garbage Collection**.
- **GC Algorithms**:
  - **Reference Counting**: $O(1)$ incremental pause, fails on cycles unless weak refs/cycle detector used.
  - **Mark & Sweep**: $O(\\text{Live} + \\text{Heap})$ time, causes fragmentation unless compacted.
  - **Cheney's Semi-Space Copying**: $O(\\text{Live})$ time (only touches live objects!), zero fragmentation, $50\\%$ space overhead.
  - **Generational**: Weak generational hypothesis ("most objects die young").`,
        lectureNotes: `### Memory Management, Activation Records & Garbage Collection

How a language allocates, accesses, and reclaims memory determines its performance predictability, safety guarantees, and concurrency model. A typical process address space divides into **Text (code)**, **Static/Data**, **Heap** (growing upward), and **Call Stack** (growing downward).

#### 1. Activation Records (Stack Frames)
Every function invocation pushes an **activation record** onto the runtime stack containing:
- Arguments and return value slot
- **Return address** (saved instruction pointer)
- **Dynamic link (Control link)**: pointer to the caller's frame for stack unwinding
- **Static link (Access link)**: pointer to the lexically enclosing frame (used in nested functions like Pascal/Python to access non-local variables)
- Local variables and temporaries

Returning from a function pops the frame in $O(1)$ time—which is why returning a pointer to a stack-local variable creates a **dangling pointer**.

#### 2. Heap Allocation & Fragmentation
The heap supports arbitrary object lifetimes via **free lists** (First-Fit, Best-Fit, Buddy allocator). Over time, alternating allocations and frees create **external fragmentation** (ample total free bytes, but split into unusable small chunks).

#### 3. Garbage Collection vs. Manual / Ownership Management
- **Reference Counting (Python, Swift)**: Stores a refcount per object; reclaims immediately when count hits $0$, but cannot reclaim **reference cycles** alone without a tracing cycle collector.
- **Tracing GC (JVM, Go)**: Starts from **GC roots** (stack variables, registers, globals) and traces reachable objects:
  - **Mark-Sweep**: Marks reachable graph, sweeps unmarked cells; suffers fragmentation unless followed by compaction.
  - **Copying (Cheney's)**: Copies live objects from *From-space* to *To-space* via BFS, compacting memory automatically in time proportional *only* to live objects.
  - **Generational GC**: Separates young (Eden/Survivor) and old generations because most objects die young.

\`\`\`c
// Classic dangling pointer vs safe RAII/heap pattern
int* bad_ptr() {
    int local = 42;
    return &local; // UB: local dies when stack frame pops!
}
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'List the standard contents of a **stack activation record** (stack frame).',
            difficulty: 'Easy',
            hint: 'Include links, return info, locals, and arguments.',
            solution: 'Parameters, return address, saved registers, **dynamic link** (caller frame pointer), **static link** (lexical parent frame, if nested functions exist), local variables, and temporary evaluation space.',
          },
          {
            id: 2,
            text: 'Contrast **stack allocation** and **heap allocation** in speed, lifetime, and fragmentation.',
            difficulty: 'Easy',
            hint: 'Pointer bump vs. free-list/GC.',
            solution: '**Stack**: $O(1)$ pointer bump allocation, LIFO lifetime bound to function scope, zero fragmentation, small fixed size. **Heap**: slower allocator/GC overhead, arbitrary lifetime outliving function returns, prone to fragmentation, large capacity.',
          },
          {
            id: 3,
            text: 'Distinguish between **internal fragmentation** and **external fragmentation**.',
            difficulty: 'Easy',
            hint: 'Wasted bytes *inside* an allocated block vs. small unusable free holes *between* blocks.',
            solution: '**Internal fragmentation** is unused space *inside* an allocated block (e.g., alignment padding or buddy-system rounding a 17-byte request to 32 bytes). **External fragmentation** occurs when total free memory is enough for a request, but split into non-contiguous small gaps.',
          },
          {
            id: 4,
            text: 'What is a **dangling pointer** vs. a **memory leak**?',
            difficulty: 'Easy',
            hint: 'Freed too early vs. never freed after becoming unreachable.',
            solution: 'A **dangling pointer** still references a memory location that has already been freed or popped off the stack (risking use-after-free corruption). A **memory leak** occurs when allocated heap memory becomes unreachable by the program without being freed.',
          },
          {
            id: 5,
            text: 'State the **Weak Generational Hypothesis** and how generational GCs exploit it.',
            difficulty: 'Easy',
            hint: 'What percentage of newly allocated objects survive their first few milliseconds?',
            solution: 'The Weak Generational Hypothesis states that **most objects die young**. Generational GCs divide the heap into a small **Young Generation** (collected frequently with a fast copying collector) and a **Tenured/Old Generation** (collected rarely), dramatically cutting pause times and throughput overhead.',
          },
          {
            id: 6,
            text: 'Explain why **Reference Counting** fails to reclaim a circular doubly-linked list, and how Python/Swift solve this.',
            difficulty: 'Medium',
            hint: 'Even after external variables go out of scope, two nodes still point to each other!',
            solution: 'If node `A` points to `B` and `B` points to `A`, dropping external references leaves both with `refcount = 1`, so neither is ever freed. **Swift** solves this using `weak` / `unowned` references that don\'t increment strong counts; **Python** pairs refcounting with a periodic **cycle-detecting tracing GC** over container objects.',
          },
          {
            id: 7,
            text: 'Explain the role of the **static link (access link)** vs the **dynamic link (control link)** in nested procedures.',
            difficulty: 'Medium',
            hint: 'One follows the lexical nesting tree; the other follows the runtime call stack.',
            solution: 'The **dynamic link** points to the caller\'s activation record to restore the stack frame on return. The **static link** points to the most recent activation record of the lexically enclosing function, allowing nested functions to look up non-local variables at a fixed static nesting depth offset $(d, \\text{offset})$.',
          },
          {
            id: 8,
            text: 'Compare **First-Fit**, **Best-Fit**, and **Buddy System** heap allocators.',
            difficulty: 'Medium',
            hint: 'Think of search time vs. external vs. internal fragmentation.',
            solution: '- **First-Fit**: Picks first free block $\\ge$ size; fast, tends to accumulate small fragments near front of list.\n- **Best-Fit**: Picks smallest sufficient block; minimizes wasted hole size on that step, slower ($O(n)$ search) and creates tiny unusable slivers.\n- **Buddy System**: Splits blocks in powers of $2$; $O(1)$ coalescing via XORing buddy addresses, trades low external fragmentation for higher internal fragmentation.',
          },
          {
            id: 9,
            text: 'Why is **Cheney\'s Copying GC** asymptotically faster than Mark-Sweep when $95\\%$ of the young generation is dead?',
            difficulty: 'Medium',
            hint: 'Which objects does Mark-Sweep touch during the sweep phase vs. Cheney\'s collector?',
            solution: 'Mark-Sweep visits live objects during Mark ($O(L)$) AND scans the *entire* heap during Sweep ($O(H)$). Cheney\'s copying collector ONLY visits and copies **live** objects ($O(L)$), ignoring dead garbage completely—so when $95\\%$ of objects are dead, it does $20\\times$ less traversal work and compacts live objects for free.',
          },
          {
            id: 10,
            text: 'How does **tri-color marking** (White, Grey, Black) work in concurrent/incremental garbage collectors?',
            difficulty: 'Medium',
            hint: 'White = unvisited/candidate garbage, Grey = discovered but children unscanned, Black = scanned.',
            solution: 'Initially all objects are **White**, roots are shaded **Grey**. While Grey is non-empty, pop a Grey object, shade its White neighbors Grey, and mark it **Black**. When Grey is empty, remaining White objects are unreachable garbage. The **strong tri-color invariant** forbids Black objects from pointing directly to White objects (enforced via write barriers during concurrent mutation).',
          },
          {
            id: 11,
            text: 'Trace a **Cheney\'s Two-Space Copying GC** step-by-step using `scan` and `free` pointers on roots `R -> A`, `A -> B`, `A -> C`, `B -> C`, with unreachable cycle `D <-> E`.',
            difficulty: 'Exam-Level',
            hint: 'Cheney\'s uses the To-Space itself as a BFS queue with `scan` and `free` pointers ($O(1)$ extra stack!).',
            solution: '1. Copy root target `A` to `To[0]`, put forwarding pointer in old `A`, `scan=0`, `free=1`.\n2. Scan `A` at `To[0]`: copy `B` to `To[1]` and `C` to `To[2]`, leave forwarding pointers in old `B, C`, update `A`\'s pointers, `scan=1`, `free=3`.\n3. Scan `B` at `To[1]`: `B->C` sees old `C` already has a forwarding pointer to `To[2]`, so update `B->To[2]` without duplicating `C`! `scan=2`.\n4. Scan `C` at `To[2]`: no children $\\implies$ `scan=3 == free`. Done! `D` and `E` are never touched and From-space is wiped in $O(1)$.',
          },
          {
            id: 12,
            text: 'Suppose nested procedures are `main()` (depth 0) $\\to$ `outer()` (depth 1, defines `int k`) $\\to$ `rec(n)` (depth 2, recursive) $\\to$ `inner()` (depth 2). If `main -> outer -> rec(2) -> rec(1) -> inner`, draw the **dynamic** vs **static** link chain when `inner` accesses `k`.',
            difficulty: 'Exam-Level',
            hint: 'How many static links does `inner` (depth 2) follow to reach `outer` (depth 1)?',
            solution: '**Dynamic chain (call stack)**: `inner -> rec(1) -> rec(2) -> outer -> main`.\n**Static links**: Both `rec` and `inner` are defined inside `outer`, so their static links point directly to `outer`\'s activation record (skipping `rec(1)` and `rec(2)`!). Thus `inner` (depth 2) follows $2 - 1 = 1$ static link hop directly to `outer` to read `k`.',
          },
          {
            id: 13,
            text: 'In a generational GC, if an **Old-generation** object is mutated to point to a **Young-generation** object, how does a **minor GC** avoid scanning the entire Old generation?',
            difficulty: 'Exam-Level',
            hint: 'Think of **write barriers** and **remembered sets / card tables**.',
            solution: 'The compiler inserts a tiny **write barrier** on pointer stores (`old.field = young`). Whenever an Old-gen slot receives a Young-gen pointer, the barrier marks the corresponding 512-byte chunk in a **Card Table** (or logs it in a **Remembered Set**). During a minor GC, the collector adds only dirty cards—not the whole Old generation—to the root set.',
          },
          {
            id: 14,
            text: 'Explain **Escape Analysis** in JVM/Go compilers and how it turns heap allocations into stack allocations (or scalar replacements).',
            difficulty: 'Exam-Level',
            hint: 'When does an allocated object *not* outlive its creating function or cross threads?',
            solution: 'Escape analysis statically determines whether a pointer to a newly allocated object leaves the current function (e.g., returned, stored in a global/field, or passed to another goroutine/thread). If the object **does not escape**, the compiler allocates it on the **stack** (freed in $O(1)$ on return with zero GC pressure) or applies **scalar replacement** to decompose its fields directly into CPU registers.',
          },
          {
            id: 15,
            text: 'Compare **stop-the-world GC**, **RAII / C++ smart pointers** (`unique_ptr`/`shared_ptr`), and **Rust Ownership** across throughput, tail latency (p99), and memory overhead.',
            difficulty: 'Exam-Level',
            hint: 'Consider allocation batching, refcount atomic increments, pause times, and heap headroom.',
            solution: '- **Tracing GC**: Highest peak allocation throughput (bump pointer) and safe cycles, but incurs **stop-the-world/barrier tail-latency pauses** and requires $2\\times\\text{–}3\\times$ heap headroom to avoid GC thrashing.\n- **C++ `shared_ptr` (Atomic RC)**: Deterministic reclamation (no GC pauses), but atomic refcount updates hurt multi-core throughput and leaks cycles without `weak_ptr`.\n- **Rust Ownership / `unique_ptr`**: Zero runtime RC/GC overhead, minimal memory footprint, deterministic $O(1)$ drop pauses, and compile-time safety without needing GC pauses.',
          },
        ],
      },
    ],
  },

  {
    id: 'mal206',
    code: 'MAL206',
    name: 'Linear Algebra',
    type: 'BS',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'cse',
    semesterNumber: 4,
    topics: [
      {
        id: 'mal206-vector-spaces',
        title: 'Vector Spaces',
        order: 1,
        estimatedTime: 50,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'MIT OCW',
            title: '6. Column Space and Nullspace',
            embedUrl: 'https://www.youtube.com/embed/8o5Cmfpeo6g?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=8o5Cmfpeo6g',
            duration: '46:01',
            instructor: 'MIT OpenCourseWare',
          },
          {
            platform: 'YouTube',
            title: 'Linear combinations, span, and basis vectors | Chapter 2, Essence of linear algebra',
            embedUrl: 'https://www.youtube.com/embed/k7RM-ot2NWY?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=k7RM-ot2NWY',
            duration: '9:59',
            instructor: '3Blue1Brown',
          },
        ],
        quickFormulas: `**Four Fundamental Subspaces of $A \\in \\mathbb{R}^{m \\times n}$ (rank $r$):**
- **Column Space** $C(A) \\subseteq \\mathbb{R}^m$: $\\dim C(A) = r$.
- **Nullspace** $N(A) \\subseteq \\mathbb{R}^n$: $\\dim N(A) = n - r$.
- **Row Space** $C(A^T) \\subseteq \\mathbb{R}^n$: $\\dim C(A^T) = r$, $C(A^T) \\perp N(A)$.
- **Left Nullspace** $N(A^T) \\subseteq \\mathbb{R}^m$: $\\dim N(A^T) = m - r$, $C(A) \\perp N(A^T)$.
- **Rank-Nullity Theorem**: $\\text{rank}(A) + \\text{nullity}(A) = n$.
- **Gram-Schmidt Orthogonalization**:
  $$q_k = \\frac{v_k - \\sum_{j=1}^{k-1} \\langle v_k, q_j \\rangle q_j}{\\left\\|v_k - \\sum_{j=1}^{k-1} \\langle v_k, q_j \\rangle q_j\\right\\|}$$`,
        lectureNotes: `### Vector Spaces, Basis & the Four Fundamental Subspaces

A **vector space** $(V, +, \\cdot)$ over a field $\\mathbb{F}$ (typically $\\mathbb{R}$ or $\\mathbb{C}$) is a non-empty set closed under vector addition and scalar multiplication satisfying the 8 vector space axioms. A non-empty subset $W \\subseteq V$ is a **subspace** iff it is closed under linear combinations: $\\alpha u + \\beta v \\in W$ for all $u, v \\in W, \\alpha, \\beta \\in \\mathbb{F}$.

#### 1. Linear Independence, Basis & Dimension
Vectors $\\{v_1, \\dots, v_k\\}$ are **linearly independent** if $\\sum_{i=1}^k c_i v_i = \\mathbf{0} \\implies c_1 = \\dots = c_k = 0$. A **basis** for $V$ is a linearly independent spanning set; every basis of $V$ has the same size, called $\\dim(V)$.

#### 2. Rank-Nullity & Strang's Fundamental Theorem
For any $m \\times n$ matrix $A$ reduced to Row Echelon Form $U$:
- **Pivot columns** of $A$ form a basis for the column space $C(A)$ ($\\dim = r$).
- **Nonzero rows** of $U$ form a basis for the row space $C(A^T)$ ($\\dim = r$).
- **Special solutions** (setting one free variable to $1$ and others to $0$ in $Ux = 0$) form a basis for the nullspace $N(A)$ ($\\dim = n - r$).
- Hence $\\text{rank}(A) + \\text{nullity}(A) = n$, and orthogonally: $C(A^T) \\oplus N(A) = \\mathbb{R}^n$, $C(A) \\oplus N(A^T) = \\mathbb{R}^m$.

#### 3. Inner Products, Orthogonal Projections & Gram-Schmidt
Given linearly independent vectors, **Gram-Schmidt** subtracts projections onto previously constructed unit vectors to build an orthonormal basis $\\{q_1, \\dots, q_k\\}$. Orthogonally projecting any vector $b \\in \\mathbb{R}^m$ onto a subspace $W = C(A)$ yields the unique closest point $p = A \\hat{x}$ solving the **Normal Equations** $A^T A \\hat{x} = A^T b$, minimizing the Euclidean residual $\\|b - Ax\\|_2^2$. This geometric principle directly powers linear least-squares regression and signal denoising.

\`\`\`python
import numpy as np

def gram_schmidt(V):
    """Orthonormalize columns of matrix V using Modified Gram-Schmidt."""
    Q = V.astype(float).copy()
    for i in range(Q.shape[1]):
        for j in range(i):
            Q[:, i] -= np.dot(Q[:, j], Q[:, i]) * Q[:, j]
        Q[:, i] /= np.linalg.norm(Q[:, i])
    return Q
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Check whether $W = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid x + 2y - z = 0\\}$ is a **subspace** of $\\mathbb{R}^3$. What if the equation is $x + 2y - z = 1$?',
            difficulty: 'Easy',
            hint: 'Does the zero vector $(0,0,0)$ belong to the set?',
            solution: '- $x + 2y - z = 0$ contains $(0,0,0)$ and is closed under addition and scalar multiplication (it is $N([1, 2, -1])$), so it **is a subspace** (dimension 2 plane through origin).\n- $x + 2y - z = 1$ does NOT contain $(0,0,0)$, so it is **not a subspace** (affine plane).',
          },
          {
            id: 2,
            text: 'Determine if $v_1=(1,2,3)$, $v_2=(2,4,6)$, $v_3=(0,1,1)$ are **linearly independent**.',
            difficulty: 'Easy',
            hint: 'Look at $v_2$ vs. $v_1$.',
            solution: 'Notice $v_2 = 2v_1$, so $2v_1 - v_2 + 0v_3 = \\mathbf{0}$ is a nontrivial linear combination. Therefore they are **linearly dependent**.',
          },
          {
            id: 3,
            text: 'If $A$ is a $4 \\times 7$ matrix of rank $3$, what are the dimensions of all **four fundamental subspaces**?',
            difficulty: 'Easy',
            hint: '$m=4, n=7, r=3$.',
            solution: '$\\dim C(A) = r = 3$, $\\dim C(A^T) = r = 3$, $\\dim N(A) = n - r = 7 - 3 = 4$, and $\\dim N(A^T) = m - r = 4 - 3 = 1$.',
          },
          {
            id: 4,
            text: 'What is the **dimension** of the vector space $\\mathcal{P}_3$ of polynomials of degree at most $3$?',
            difficulty: 'Easy',
            hint: 'Count the standard basis polynomials $\\{1, x, x^2, x^3\\}$.',
            solution: 'Standard basis is $\\{1, x, x^2, x^3\\}$, which has **4** linearly independent elements, so $\\dim(\\mathcal{P}_3) = 4$.',
          },
          {
            id: 5,
            text: 'When does $Ax = b$ have **at least one solution**? When does it have a **unique solution**?',
            difficulty: 'Easy',
            hint: 'Relate $b$ to $C(A)$ and uniqueness to $N(A)$.',
            solution: '$Ax = b$ has a solution iff $b \\in C(A)$ (equivalently $\\text{rank}([A \\mid b]) = \\text{rank}(A)$). The solution is unique iff $b \\in C(A)$ AND $N(A) = \\{\\mathbf{0}\\}$ (full column rank $r = n$).',
          },
          {
            id: 6,
            text: 'Find bases for $C(A)$ and $N(A)$ of $A = \\begin{bmatrix} 1 & 2 & 1 & 3 \\\\ 2 & 4 & 3 & 8 \\\\ 1 & 2 & 2 & 5 \\end{bmatrix}$.',
            difficulty: 'Medium',
            hint: 'Perform Gaussian elimination to RREF; identify pivot and free columns.',
            solution: 'Row operations $R_2 \\leftarrow R_2 - 2R_1$, $R_3 \\leftarrow R_3 - R_1$ give $\\begin{bmatrix} 1 & 2 & 1 & 3 \\\\ 0 & 0 & 1 & 2 \\\\ 0 & 0 & 1 & 2 \\end{bmatrix} \\to \\begin{bmatrix} 1 & 2 & 0 & 1 \\\\ 0 & 0 & 1 & 2 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$.\nPivots in cols 1 and 3 ($r=2$):\n- Basis of $C(A)$: $\\{(1,2,1)^T, (1,3,2)^T\\}$ (original pivot cols 1, 3).\n- Free variables $x_2, x_4$: $x_1 = -2x_2 - x_4, x_3 = -2x_4$. Setting $(x_2, x_4) = (1,0)$ and $(0,1)$ gives basis for $N(A)$: $\\{(-2,1,0,0)^T, (-1,0,-2,1)^T\\}$.',
          },
          {
            id: 7,
            text: 'Apply **Gram-Schmidt** to $v_1 = (1, 1, 0)^T$ and $v_2 = (1, 0, 1)^T$ to produce an orthonormal basis.',
            difficulty: 'Medium',
            hint: 'Project $v_2$ onto $q_1 = v_1 / \\|v_1\\|$.',
            solution: '$q_1 = \\frac{1}{\\sqrt{2}}(1, 1, 0)^T$.\nCompute $u_2 = v_2 - \\langle v_2, q_1 \\rangle q_1 = (1,0,1)^T - \\frac{1}{\\sqrt{2}} \\cdot \\frac{1}{\\sqrt{2}}(1,1,0)^T = (\\frac{1}{2}, -\\frac{1}{2}, 1)^T$.\n$\\|u_2\\| = \\sqrt{\\frac{1}{4}+\\frac{1}{4}+1} = \\sqrt{\\frac{3}{2}}$, so $q_2 = \\frac{1}{\\sqrt{6}}(1, -1, 2)^T$.',
          },
          {
            id: 8,
            text: 'Prove that if $S$ and $T$ are subspaces of $V$, then $S \\cap T$ is ALWAYS a subspace, whereas $S \\cup T$ is generally NOT.',
            difficulty: 'Medium',
            hint: 'Take two distinct lines through the origin in $\\mathbb{R}^2$ for the counterexample.',
            solution: 'For $u, v \\in S \\cap T$, both $u, v \\in S$ and $u, v \\in T$, so $\\alpha u + \\beta v$ lies in both $S$ and $T$, hence in $S \\cap T$. For union, let $S = x\\text{-axis}$ and $T = y\\text{-axis}$ in $\\mathbb{R}^2$: $(1,0) \\in S \\cup T$ and $(0,1) \\in S \\cup T$, but $(1,0)+(0,1) = (1,1) \\notin S \\cup T$.',
          },
          {
            id: 9,
            text: 'Compute the **orthogonal projection** matrix $P$ onto the subspace spanned by $a = (1, 2, 2)^T$, and check $P^2 = P$.',
            difficulty: 'Medium',
            hint: 'For a single vector $a$, $P = \\frac{a a^T}{a^T a}$.',
            solution: '$a^T a = 1 + 4 + 4 = 9$, so $P = \\frac{1}{9}\\begin{bmatrix} 1 & 2 & 2 \\\\ 2 & 4 & 4 \\\\ 2 & 4 & 4 \\end{bmatrix}$. Note $P^2 = \\frac{a a^T}{9}\\frac{a a^T}{9} = \\frac{a (a^T a) a^T}{81} = \\frac{a a^T}{9} = P$, and $P^T = P$.',
          },
          {
            id: 10,
            text: 'Find the **least-squares solution** $\\hat{x}$ to $Ax = b$ where $A = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$ and $b = \\begin{bmatrix} 6 \\\\ 0 \\\\ 0 \\end{bmatrix}$.',
            difficulty: 'Medium',
            hint: 'Solve the normal equations $A^T A \\hat{x} = A^T b$.',
            solution: '$A^T A = \\begin{bmatrix} 3 & 3 \\\\ 3 & 5 \\end{bmatrix}$, $A^T b = \\begin{bmatrix} 6 \\\\ 0 \\end{bmatrix}$. Solving $3\\hat{x}_1 + 3\\hat{x}_2 = 6$ and $3\\hat{x}_1 + 5\\hat{x}_2 = 0$ gives $2\\hat{x}_2 = -6 \\implies \\hat{x}_2 = -3$, $\\hat{x}_1 = 5$. Thus $\\hat{x} = (5, -3)^T$ (line $y = 5 - 3t$).',
          },
          {
            id: 11,
            text: 'Prove that for any real matrix $A$, $\\text{rank}(A^T A) = \\text{rank}(A)$ by proving $N(A^T A) = N(A)$.',
            difficulty: 'Exam-Level',
            hint: 'Show $A^T A x = 0 \\implies x^T A^T A x = \\|Ax\\|^2 = 0$.',
            solution: 'Clearly $Ax = 0 \\implies A^T A x = 0$, so $N(A) \\subseteq N(A^T A)$. Conversely, suppose $A^T A x = 0$. Left-multiply by $x^T$: $0 = x^T A^T A x = (Ax)^T (Ax) = \\|Ax\\|_2^2 \\implies Ax = 0$, so $N(A^T A) \\subseteq N(A)$. Thus $N(A^T A) = N(A)$. Since both matrices have $n$ columns, Rank-Nullity gives $\\text{rank}(A^T A) = n - \\dim N(A^T A) = n - \\dim N(A) = \\text{rank}(A)$.',
          },
          {
            id: 12,
            text: 'Prove that the **Row Space** $C(A^T)$ and **Nullspace** $N(A)$ are **orthogonal complements** in $\\mathbb{R}^n$.',
            difficulty: 'Exam-Level',
            hint: 'Show every row of $A$ is orthogonal to every $x \\in N(A)$, then compare dimensions.',
            solution: 'If $x \\in N(A)$, then $Ax = 0$, meaning the dot product of every row $r_i$ of $A$ with $x$ is $0$. Any vector in $C(A^T)$ is a linear combination $\\sum c_i r_i = A^T y$, so $(A^T y)^T x = y^T (Ax) = 0$. Hence $C(A^T) \\perp N(A)$, so $C(A^T) \\cap N(A) = \\{\\mathbf{0}\\}$. Moreover, $\\dim C(A^T) + \\dim N(A) = r + (n - r) = n$, proving $C(A^T) \\oplus N(A) = \\mathbb{R}^n$.',
          },
          {
            id: 13,
            text: 'Use the **Cauchy-Schwarz Inequality** $|\\langle u, v \\rangle| \\le \\|u\\| \\|v\\|$ to prove the **Triangle Inequality** $\\|u + v\\| \\le \\|u\\| + \\|v\\|$.',
            difficulty: 'Exam-Level',
            hint: 'Expand $\\|u + v\\|^2 = \\langle u + v, u + v \\rangle$.',
            solution: '$\\|u + v\\|^2 = \\|u\\|^2 + 2\\langle u, v \\rangle + \\|v\\|^2 \\le \\|u\\|^2 + 2|\\langle u, v \\rangle| + \\|v\\|^2 \\le \\|u\\|^2 + 2\\|u\\|\\|v\\| + \\|v\\|^2 = (\\|u\\| + \\|v\\|)^2$. Taking non-negative square roots yields $\\|u + v\\| \\le \\|u\\| + \\|v\\|$.',
          },
          {
            id: 14,
            text: 'Show that if $A$ is $m \\times n$ and $B$ is $n \\times p$, then $\\text{rank}(AB) \\le \\min(\\text{rank}(A), \\text{rank}(B))$, and prove **Sylvester\'s rank inequality**: $\\text{rank}(AB) \\ge \\text{rank}(A) + \\text{rank}(B) - n$.',
            difficulty: 'Exam-Level',
            hint: 'Every column of $AB$ lies in $C(A)$, and consider restricting $A$ to $C(B)$.',
            solution: '1. Each column $AB e_j = A(Be_j) \\in C(A)$, so $C(AB) \\subseteq C(A) \\implies \\text{rank}(AB) \\le \\text{rank}(A)$. Similarly $C((AB)^T) = C(B^T A^T) \\subseteq C(B^T) \\implies \\text{rank}(AB) \\le \\text{rank}(B)$.\n2. Restrict the linear map $T_A$ to the subspace $C(B)$ of dimension $\\text{rank}(B)$: its image is $C(AB)$ and its kernel is $N(A) \\cap C(B)$. By Rank-Nullity on the restriction: $\\text{rank}(B) = \\text{rank}(AB) + \\dim(N(A) \\cap C(B)) \\le \\text{rank}(AB) + \\dim N(A) = \\text{rank}(AB) + (n - \\text{rank}(A))$, giving $\\text{rank}(AB) \\ge \\text{rank}(A) + \\text{rank}(B) - n$.',
          },
          {
            id: 15,
            text: 'Find the **dimension** and a **basis** of $U + W$ and $U \\cap W$ in $\\mathbb{R}^4$, where $U = \\text{span}\\{(1,1,0,0), (0,1,1,0)\\}$ and $W = \\text{span}\\{(0,1,0,1), (1,0,1,-1)\\}$.',
            difficulty: 'Exam-Level',
            hint: 'Row-reduce the $4 \\times 4$ matrix of all 4 generators and apply $\\dim(U+W) = \\dim U + \\dim W - \\dim(U \\cap W)$.',
            solution: 'Place the 4 vectors as rows of $M = \\begin{bmatrix} 1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & 1 & -1 \\end{bmatrix}$. Row reduction:\n$R_4 \\leftarrow R_4 - R_1 = (0, -1, 1, -1)$; $R_3 \\leftarrow R_3 - R_2 = (0, 0, -1, 1)$; $R_4 \\leftarrow R_4 + R_2 = (0, 0, 2, -1) \\to +2R_3 = (0, 0, 0, 1)$.\nAll 4 rows remain linearly independent! Thus $\\dim(U+W) = 4$ (basis: all 4 vectors / standard basis $e_1..e_4$), and $\\dim(U \\cap W) = 2 + 2 - 4 = 0$, so $U \\cap W = \\{\\mathbf{0}\\}$ (direct sum $\\mathbb{R}^4 = U \\oplus W$).',
          },
        ],
      },
      {
        id: 'mal206-eigenvalues',
        title: 'Eigenvalues',
        order: 2,
        estimatedTime: 50,
        examTags: ['sessional-1', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Eigenvectors and eigenvalues | Chapter 14, Essence of linear algebra',
            embedUrl: 'https://www.youtube.com/embed/PFDu9oVAE-g?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=PFDu9oVAE-g',
            duration: '17:16',
            instructor: '3Blue1Brown',
          },
          {
            platform: 'MIT OCW',
            title: '21. Eigenvalues and Eigenvectors',
            embedUrl: 'https://www.youtube.com/embed/cdZnhQjJu4I?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=cdZnhQjJu4I',
            duration: '51:23',
            instructor: 'MIT OpenCourseWare',
          },
        ],
        quickFormulas: `**Eigenvalues, Trace, Determinant & Spectral Theorem:**
- **Characteristic Equation**: $\\det(A - \\lambda I) = 0$.
- **Invariants**: $\\sum_{i=1}^n \\lambda_i = \\text{tr}(A)$ and $\\prod_{i=1}^n \\lambda_i = \\det(A)$.
- **Diagonalization**: $A = S \\Lambda S^{-1} \\implies A^k = S \\Lambda^k S^{-1}$ (exists iff $A$ has $n$ linearly independent eigenvectors: algebraic mult = geometric mult for all $\\lambda$).
- **Spectral Theorem (Real Symmetric $A = A^T$)**:
  1. All eigenvalues $\\lambda_i \\in \\mathbb{R}$.
  2. Eigenvectors for distinct $\\lambda_i$ are orthogonal.
  3. Always orthogonally diagonalizable: $A = Q \\Lambda Q^T$ ($Q^T Q = I$).
- **Positive Definite ($x^T A x > 0 \\; \\forall x \\neq 0$)**: All $\\lambda_i > 0 \\iff$ all leading principal minors $> 0$ (Sylvester's criterion).`,
        lectureNotes: `### Eigenvalues, Eigenvectors & Diagonalization

An **eigenvector** of a square matrix $A \\in \\mathbb{R}^{n \\times n}$ is a nonzero vector $v \\neq \\mathbf{0}$ whose direction is invariant under $A$:
$$A v = \\lambda v \\iff (A - \\lambda I) v = \\mathbf{0}$$
Thus $\\lambda$ is an **eigenvalue** iff $\\det(A - \\lambda I) = 0$ (the **characteristic polynomial** of degree $n$).

#### 1. Algebraic vs. Geometric Multiplicity & Diagonalization
- **Algebraic Multiplicity** ($\\text{AM}(\\lambda)$): multiplicity of $\\lambda$ as a root of $\\det(A - \\lambda I) = 0$.
- **Geometric Multiplicity** ($\\text{GM}(\\lambda)$): $\\dim N(A - \\lambda I) = n - \\text{rank}(A - \\lambda I)$. Always $1 \\le \\text{GM}(\\lambda) \\le \\text{AM}(\\lambda)$.
- Matrix $A$ is **diagonalizable** ($A = S \\Lambda S^{-1}$) iff $\\text{GM}(\\lambda) = \\text{AM}(\\lambda)$ for every eigenvalue (guaranteed if all $n$ eigenvalues are distinct). Diagonalization reduces $A^k$ and linear ODEs $u' = Au$ to $O(1)$ scalar powers $\\lambda_i^k$ and $e^{\\lambda_i t}$.

#### 2. Symmetric Matrices, Positive Definiteness & Cayley-Hamilton
By the **Spectral Theorem**, every real symmetric matrix ($A = A^T$) has *real* eigenvalues, *orthogonal* eigenspaces, and is *always* diagonalizable as $A = Q \\Lambda Q^T$ with orthogonal $Q$. A symmetric matrix is **positive definite (SPD)** iff $x^T A x > 0$ for all $x \\neq 0$ (equivalently all $\\lambda_i > 0$, all pivots $> 0$, or $A = R^T R$ for independent columns). Additionally, by the **Cayley-Hamilton Theorem**, every square matrix satisfies its own characteristic equation $p(A) = 0$, allowing higher powers $A^k$ or $A^{-1}$ to be expressed as polynomials in $A$ of degree at most $n - 1$. For non-diagonalizable (defective) matrices, the **Jordan Canonical Form** generalizes diagonalization with nilpotent superdiagonal $1$s.

\`\`\`python
import numpy as np

A = np.array([[4.0, 2.0], [2.0, 4.0]])
eigvals, Q = np.linalg.eigh(A)  # Optimized for symmetric/Hermitian matrices
# Verify spectral decomposition A == Q @ diag(eigvals) @ Q.T
assert np.allclose(A, Q @ np.diag(eigvals) @ Q.T)
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Find the **eigenvalues** and **eigenvectors** of $A = \\begin{bmatrix} 3 & 1 \\\\ 1 & 3 \\end{bmatrix}$.',
            difficulty: 'Easy',
            hint: 'Use $\\text{tr}(A) = 6$ and $\\det(A) = 8$.',
            solution: '$\\lambda^2 - 6\\lambda + 8 = 0 \\implies \\lambda_1 = 4, \\lambda_2 = 2$.\n- For $\\lambda_1=4$: $(A - 4I)v = 0 \\implies v_1 = (1, 1)^T$.\n- For $\\lambda_2=2$: $(A - 2I)v = 0 \\implies v_2 = (1, -1)^T$.',
          },
          {
            id: 2,
            text: 'If $A$ has eigenvalues $2, -3, 5$, what are the eigenvalues of $A^3$, $A^{-1}$, and $A + 4I$?',
            difficulty: 'Easy',
            hint: 'If $Av = \\lambda v$, compute $A^3 v$, $A^{-1} v$, and $(A + 4I)v$.',
            solution: '- $A^3$: $2^3=8,\\; (-3)^3=-27,\\; 5^3=125$.\n- $A^{-1}$: $1/2,\\; -1/3,\\; 1/5$.\n- $A + 4I$: $2+4=6,\\; -3+4=1,\\; 5+4=9$.',
          },
          {
            id: 3,
            text: 'Without computing the characteristic polynomial, find all eigenvalues of the rank-1 matrix $A = \\begin{bmatrix} 1 \\\\ 2 \\\\ 3 \\end{bmatrix} \\begin{bmatrix} 1 & 2 & 3 \\end{bmatrix}$.',
            difficulty: 'Easy',
            hint: 'Rank $1$ in $\\mathbb{R}^3$ means two eigenvalues are $0$, and the third equals $\\text{tr}(A)$!',
            solution: 'Since $\\text{rank}(A) = 1$, $\\dim N(A) = 2$, so $\\lambda = 0$ has multiplicity at least $2$. Since $\\text{tr}(A) = 1 + 4 + 9 = 14$, the eigenvalues are **$14, 0, 0$** (with eigenvector $(1,2,3)^T$ for $\\lambda=14$).',
          },
          {
            id: 4,
            text: 'State the **Cayley-Hamilton Theorem** and use it to express $A^2$ in terms of $A$ and $I$ for $A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}$.',
            difficulty: 'Easy',
            hint: 'Every square matrix satisfies its own characteristic equation $p(A) = 0$.',
            solution: 'Characteristic polynomial: $p(\\lambda) = \\lambda^2 - 4\\lambda + 3$. By Cayley-Hamilton, $A^2 - 4A + 3I = 0 \\implies A^2 = 4A - 3I$.',
          },
          {
            id: 5,
            text: 'When is a symmetric matrix $A = \\begin{bmatrix} a & b \\\\ b & c \\end{bmatrix}$ **positive definite**?',
            difficulty: 'Easy',
            hint: 'Check leading principal minors (Sylvester\'s criterion).',
            solution: 'Iff $a > 0$ AND $\\det(A) = ac - b^2 > 0$ (which guarantees both eigenvalues are strictly positive).',
          },
          {
            id: 6,
            text: 'Show that $A = \\begin{bmatrix} 5 & 1 \\\\ 0 & 5 \\end{bmatrix}$ is **NOT diagonalizable**.',
            difficulty: 'Medium',
            hint: 'Compare algebraic multiplicity and geometric multiplicity of $\\lambda = 5$.',
            solution: 'Upper-triangular matrix has $\\lambda = 5$ with $\\text{AM}(5) = 2$. However, $A - 5I = \\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix}$ has rank $1$, so $\\text{GM}(5) = 2 - 1 = 1 < 2$. Since there is only 1 linearly independent eigenvector, $A$ is defective (not diagonalizable).',
          },
          {
            id: 7,
            text: 'Use diagonalization to compute $A^{10}$ for $A = \\begin{bmatrix} 3 & 1 \\\\ 0 & 2 \\end{bmatrix}$ in closed form.',
            difficulty: 'Medium',
            hint: 'Find $S$ and $\\Lambda$ such that $A = S \\Lambda S^{-1}$.',
            solution: 'Eigenvalues: $\\lambda_1 = 3, \\lambda_2 = 2$. Eigenvectors: $v_1 = (1, 0)^T$, $v_2 = (1, -1)^T$.\n$S = \\begin{bmatrix} 1 & 1 \\\\ 0 & -1 \\end{bmatrix} = S^{-1}$.\nThus $A^{10} = S \\begin{bmatrix} 3^{10} & 0 \\\\ 0 & 2^{10} \\end{bmatrix} S^{-1} = \\begin{bmatrix} 3^{10} & 3^{10} - 2^{10} \\\\ 0 & 2^{10} \\end{bmatrix}$.',
          },
          {
            id: 8,
            text: 'Prove that eigenvectors corresponding to **distinct eigenvalues** $\\lambda_1 \\neq \\lambda_2$ of any matrix $A$ are **linearly independent**.',
            difficulty: 'Medium',
            hint: 'Assume $c_1 v_1 + c_2 v_2 = 0$ and apply $(A - \\lambda_2 I)$.',
            solution: 'Suppose $c_1 v_1 + c_2 v_2 = \\mathbf{0}$. Multiply by $A$: $c_1 \\lambda_1 v_1 + c_2 \\lambda_2 v_2 = \\mathbf{0}$. Subtract $\\lambda_2$ times the first equation: $c_1 (\\lambda_1 - \\lambda_2) v_1 = \\mathbf{0}$. Since $\\lambda_1 \\neq \\lambda_2$ and $v_1 \\neq \\mathbf{0}$, $c_1 = 0$, which forces $c_2 = 0$. (Generalizes by induction to $k$ distinct eigenvalues.)',
          },
          {
            id: 9,
            text: 'Prove that for a real symmetric matrix ($A = A^T$), eigenvectors for **distinct eigenvalues** are **orthogonal**.',
            difficulty: 'Medium',
            hint: 'Evaluate $v_1^T A v_2$ in two ways!',
            solution: 'Let $Av_1 = \\lambda_1 v_1$ and $Av_2 = \\lambda_2 v_2$ with $\\lambda_1 \\neq \\lambda_2$. Then $\\lambda_1 (v_1^T v_2) = (Av_1)^T v_2 = v_1^T A^T v_2 = v_1^T A v_2 = \\lambda_2 (v_1^T v_2)$. Thus $(\\lambda_1 - \\lambda_2)(v_1^T v_2) = 0 \\implies v_1^T v_2 = 0$.',
          },
          {
            id: 10,
            text: 'Find the steady-state distribution of the **Markov matrix** $P = \\begin{bmatrix} 0.8 & 0.3 \\\\ 0.2 & 0.7 \\end{bmatrix}$ using eigenvalues.',
            difficulty: 'Medium',
            hint: 'Every Markov (column-stochastic) matrix has $\\lambda_1 = 1$; find $P\\pi = \\pi$ with $\\sum \\pi_i = 1$.',
            solution: 'Since columns sum to $1$, $\\lambda_1 = 1$ is an eigenvalue (and $\\lambda_2 = \\text{tr}(P) - 1 = 0.5 < 1$, so $P^k$ converges!). Solve $(P - I)\\pi = 0 \\implies -0.2\\pi_1 + 0.3\\pi_2 = 0 \\implies \\pi_1 = 1.5 \\pi_2$. Normalizing $\\pi_1 + \\pi_2 = 1$ gives steady state $\\pi = (0.6, 0.4)^T$.',
          },
          {
            id: 11,
            text: 'Prove that all eigenvalues of a **real symmetric matrix** $A$ are **real** (even if we initially allow complex eigenvectors).',
            difficulty: 'Exam-Level',
            hint: 'Take the conjugate transpose $\\bar{v}^T A v$ and compare with its conjugate.',
            solution: 'Suppose $A v = \\lambda v$ with $v \\in \\mathbb{C}^n \\setminus \\{\\mathbf{0}\\}$. Take the complex conjugate of both sides (since $A$ is real, $\\bar{A} = A$): $A \\bar{v} = \\bar{\\lambda} \\bar{v}$. Now compute $\\bar{v}^T A v = \\lambda (\\bar{v}^T v) = \\lambda \\|v\\|^2$. On the other hand, since $A = A^T$, $\\bar{v}^T A v = (A \\bar{v})^T v = \\bar{\\lambda} (\\bar{v}^T v) = \\bar{\\lambda} \\|v\\|^2$. Since $\\|v\\|^2 > 0$, $\\lambda = \\bar{\\lambda} \\implies \\lambda \\in \\mathbb{R}$.',
          },
          {
            id: 12,
            text: 'Diagonalize the symmetric matrix $A = \\begin{bmatrix} 1 & 2 & 0 \\\\ 2 & 1 & 0 \\\\ 0 & 0 & 5 \\end{bmatrix}$ orthogonally as $Q \\Lambda Q^T$.',
            difficulty: 'Exam-Level',
            hint: 'Notice the block-diagonal structure: top-left $2\\times 2$ block and bottom-right $1\\times 1$ block!',
            solution: 'Top-left block $\\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$ has eigenvalues $3, -1$ with unit eigenvectors $\\frac{1}{\\sqrt{2}}(1,1,0)^T$ and $\\frac{1}{\\sqrt{2}}(1,-1,0)^T$. Bottom-right gives $\\lambda = 5$ with $(0,0,1)^T$.\nThus $\\Lambda = \\text{diag}(3, -1, 5)$ and $Q = \\begin{bmatrix} 1/\\sqrt{2} & 1/\\sqrt{2} & 0 \\\\ 1/\\sqrt{2} & -1/\\sqrt{2} & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$ satisfies $Q^T Q = I$ and $A = Q \\Lambda Q^T$.',
          },
          {
            id: 13,
            text: 'Solve the coupled linear differential system $\\frac{du}{dt} = A u$ with $A = \\begin{bmatrix} 0 & 1 \\\\ -2 & -3 \\end{bmatrix}$ and $u(0) = \\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix}$. Does $u(t) \\to \\mathbf{0}$ as $t \\to \\infty$?',
            difficulty: 'Exam-Level',
            hint: 'Compute $u(t) = c_1 e^{\\lambda_1 t} v_1 + c_2 e^{\\lambda_2 t} v_2$.',
            solution: 'Characteristic eq: $\\lambda^2 + 3\\lambda + 2 = 0 \\implies \\lambda_1 = -1, \\lambda_2 = -2$.\nEigenvectors: $v_1 = (1, -1)^T$, $v_2 = (1, -2)^T$.\nMatching $u(0) = c_1(1,-1)^T + c_2(1,-2)^T = (1,0)^T$ gives $c_1 + c_2 = 1, -c_1 - 2c_2 = 0 \\implies c_1 = 2, c_2 = -1$.\nThus $u(t) = 2e^{-t}\\begin{bmatrix}1\\\\-1\\end{bmatrix} - e^{-2t}\\begin{bmatrix}1\\\\-2\\end{bmatrix}$. Since both eigenvalues are negative, $u(t) \\to \\mathbf{0}$ exponentially.',
          },
          {
            id: 14,
            text: 'State the **Rayleigh Quotient** $R(x) = \\frac{x^T A x}{x^T x}$ for symmetric $A$ and prove that $\\lambda_{\\min} \\le R(x) \\le \\lambda_{\\max}$ for all $x \\neq 0$.',
            difficulty: 'Exam-Level',
            hint: 'Expand $x = \\sum_{i=1}^n c_i q_i$ in an orthonormal eigenbasis of $A$.',
            solution: 'By the Spectral Theorem, write $x = \\sum_{i=1}^n c_i q_i$ in orthonormal eigenvectors ($A q_i = \\lambda_i q_i$). Then $x^T x = \\sum c_i^2$ and $x^T A x = \\sum \\lambda_i c_i^2$. Since $\\lambda_{\\min} \\le \\lambda_i \\le \\lambda_{\\max}$ and $c_i^2 \\ge 0$, we obtain $\\lambda_{\\min} \\sum c_i^2 \\le \\sum \\lambda_i c_i^2 \\le \\lambda_{\\max} \\sum c_i^2$. Dividing by $\\sum c_i^2 > 0$ gives $\\lambda_{\\min} \\le R(x) \\le \\lambda_{\\max}$.',
          },
          {
            id: 15,
            text: 'Suppose $A$ and $B$ are $n \\times n$ matrices. Prove that $AB$ and $BA$ always have the **exact same characteristic polynomial** (and hence the same eigenvalues with identical algebraic multiplicities).',
            difficulty: 'Exam-Level',
            hint: 'First prove when $A$ is invertible using similarity $A^{-1}(AB)A = BA$, or use block determinant $\\begin{bmatrix} \\lambda I & A \\\\ B & I \\end{bmatrix}$.',
            solution: 'If $A$ is invertible, $BA = A^{-1}(AB)A$, so $AB$ and $BA$ are similar and share $\\det(\\lambda I - AB) = \\det(\\lambda I - BA)$. In general (even if $A$ is singular), consider the $2n \\times 2n$ Schur-complement identity:\n$$\\begin{bmatrix} I & -A \\\\ 0 & I \\end{bmatrix} \\begin{bmatrix} \\lambda I & A \\\\ B & I \\end{bmatrix} = \\begin{bmatrix} \\lambda I - AB & 0 \\\\ B & I \\end{bmatrix} \\implies \\det = \\det(\\lambda I - AB).$$\nSimilarly, $\\begin{bmatrix} I & 0 \\\\ -B & I \\end{bmatrix} \\begin{bmatrix} \\lambda I & A \\\\ B & I \\end{bmatrix} = \\begin{bmatrix} \\lambda I & A \\\\ 0 & \\lambda I - BA \\end{bmatrix}$ (wait: multiply on right by $\\begin{bmatrix} I & 0 \\\\ -B & I \\end{bmatrix}$ to zero top-right? Actually $\\begin{bmatrix} \\lambda I & A \\\\ B & I \\end{bmatrix}\\begin{bmatrix} I & 0 \\\\ -B & \\lambda I \\end{bmatrix}$? Cleaner: $\\begin{bmatrix} \\lambda I - AB & 0 \\\\ B & I \\end{bmatrix}$ vs $\\begin{bmatrix} I & A \\\\ 0 & I \\end{bmatrix}$: for $\\lambda \\neq 0$, $\\det(\\lambda I - AB) = \\lambda^n \\det(I - \\frac{1}{\\lambda}AB) = \\lambda^n \\det(I - \\frac{1}{\\lambda}BA) = \\det(\\lambda I - BA)$ via Sylvester\'s determinant identity $\\det(I_m + XY) = \\det(I_n + YX)$! Since two polynomials agreeing for all $\\lambda \\neq 0$ are identical, $\\det(\\lambda I - AB) \\equiv \\det(\\lambda I - BA)$ for all $\\lambda$.)',
          },
        ],
      },
      {
        id: 'mal206-decompositions',
        title: 'Matrix Decompositions',
        order: 3,
        estimatedTime: 55,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'MIT OCW',
            title: '6. Singular Value Decomposition (SVD)',
            embedUrl: 'https://www.youtube.com/embed/rYz83XPxiZo?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=rYz83XPxiZo',
            duration: '53:34',
            instructor: 'MIT OpenCourseWare',
          },
          {
            platform: 'MIT OCW',
            title: 'LU Decomposition',
            embedUrl: 'https://www.youtube.com/embed/-eA2D_rIcNA?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=-eA2D_rIcNA',
            duration: '9:35',
            instructor: 'MIT OpenCourseWare',
          },
        ],
        quickFormulas: `**Major Matrix Factorizations:**
- **$LU$ ($PA = LU$)**: Gaussian elimination without/with row pivoting; solves $Ax=b$ in $O(n^3)$ factor + $O(n^2)$ forward/back-substitution.
- **$QR$ ($A = QR$)**: $Q$ orthonormal ($Q^T Q = I$), $R$ upper-triangular; solves least squares cleanly via $R\\hat{x} = Q^T b$ (better conditioned than $A^T A$).
- **Cholesky ($A = L L^T$)**: Only for **SPD** matrices ($2\\times$ faster than $LU$, $\\approx \\frac{1}{3}n^3$ ops).
- **SVD ($A = U \\Sigma V^T$)**: Exists for **every** $m \\times n$ matrix!
  - $U \\in \\mathbb{R}^{m\\times m}, V \\in \\mathbb{R}^{n\\times n}$ orthogonal; $\\sigma_1 \\ge \\sigma_2 \\ge \\dots \\ge \\sigma_r > 0$.
  - $A^T A v_i = \\sigma_i^2 v_i$, $u_i = \\frac{1}{\\sigma_i} A v_i$.
  - **Eckart-Young**: Best rank-$k$ approximation in spectral/Frobenius norm is $A_k = \\sum_{i=1}^k \\sigma_i u_i v_i^T$.
  - **Pseudoinverse**: $A^+ = V \\Sigma^+ U^T$.`,
        lectureNotes: `### Matrix Decompositions: LU, QR, Cholesky & SVD

Matrix decompositions factor a complex matrix into products of structured matrices (triangular, diagonal, orthogonal) that make linear systems, least squares, and dimensionality reduction numerically stable and fast.

#### 1. LU & Cholesky Factorizations
Gaussian elimination writes $A = LU$ (lower-triangular $L$ storing multipliers, upper-triangular $U$ storing pivots), or $PA = LU$ with partial pivoting for stability. Solving $Ax = b$ becomes two $O(n^2)$ triangular solves: $Ly = Pb$ then $Ux = y$. For **symmetric positive definite (SPD)** matrices, **Cholesky** exploits symmetry to factor $A = L L^T$ in half the operations ($\\approx \\frac{1}{3}n^3$ flops) with zero pivoting needed.

#### 2. QR Factorization for Least Squares
Applying Gram-Schmidt (or Householder reflections) to linearly independent columns of $A \\in \\mathbb{R}^{m \\times n}$ produces $A = QR$ where $Q^T Q = I_n$ and $R$ is upper-triangular. Normal equations $A^T A \\hat{x} = A^T b$ square the condition number $\\kappa(A^T A) = \\kappa(A)^2$; using $QR$ avoids squaring $\\kappa$ by directly solving $R \\hat{x} = Q^T b$.

#### 3. Singular Value Decomposition (SVD)
Every matrix $A \\in \\mathbb{R}^{m \\times n}$ (even rectangular or singular) has an SVD:
$$A = U \\Sigma V^T = \\sum_{i=1}^r \\sigma_i u_i v_i^T$$
Here $V$ holds orthonormal eigenvectors of $A^T A$ (**right singular vectors**), $U$ holds orthonormal eigenvectors of $A A^T$ (**left singular vectors**), and $\\sigma_i = \\sqrt{\\lambda_i(A^T A)} > 0$. SVD reveals orthonormal bases for all four fundamental subspaces, computes the **Moore-Penrose pseudoinverse** $A^+ = V \\Sigma^+ U^T$, powers **PCA** and latent semantic indexing, and delivers optimal low-rank compression (Eckart-Young-Mirsky theorem). Geometrically, every linear map $A$ acts by rotating ($V^T$), stretching along orthogonal axes ($\Sigma$), and rotating again ($U$).

\`\`\`python
import numpy as np

A = np.array([[3.0, 2.0, 2.0], [2.0, 3.0, -2.0]])
U, s, Vt = np.linalg.svd(A, full_matrices=False)
# Optimal rank-1 approximation via Eckart-Young
A_rank1 = s[0] * np.outer(U[:, 0], Vt[0, :])
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Find the $LU$ factorization of $A = \\begin{bmatrix} 2 & 3 \\\\ 4 & 7 \\end{bmatrix}$ and use it to solve $Ax = \\begin{bmatrix} 5 \\\\ 11 \\end{bmatrix}$.',
            difficulty: 'Easy',
            hint: 'Multiplier $l_{21} = 4 / 2 = 2$.',
            solution: '$R_2 \\leftarrow R_2 - 2R_1$ gives $U = \\begin{bmatrix} 2 & 3 \\\\ 0 & 1 \\end{bmatrix}$ and $L = \\begin{bmatrix} 1 & 0 \\\\ 2 & 1 \\end{bmatrix}$.\nSolve $Ly = (5,11)^T \\implies y_1=5, y_2=1$.\nSolve $Ux = (5,1)^T \\implies x_2=1, 2x_1+3=5 \\implies x_1=1$. So $x = (1, 1)^T$.',
          },
          {
            id: 2,
            text: 'Why is **partial pivoting** ($PA = LU$) essential in floating-point Gaussian elimination?',
            difficulty: 'Easy',
            hint: 'What happens if a pivot entry is $0$ or $10^{-16}$?',
            solution: 'A zero pivot causes division by zero even for invertible matrices (like $\\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$), and a tiny pivot causes huge multipliers that amplify floating-point rounding errors. Swapping rows to place the largest-magnitude entry on the pivot keeps multipliers $|l_{ij}| \\le 1$.',
          },
          {
            id: 3,
            text: 'Which matrices admit a **Cholesky decomposition** $A = L L^T$, and why is it preferred over $LU$?',
            difficulty: 'Easy',
            hint: 'Requires symmetry and positive definiteness.',
            solution: 'Only **symmetric positive definite (SPD)** matrices admit $A = L L^T$ (with $L_{ii} > 0$). It is preferred because it requires half the time ($\\frac{1}{3}n^3$ vs $\\frac{2}{3}n^3$ flops), half the memory, and needs no row pivoting.',
          },
          {
            id: 4,
            text: 'What are the dimensions of $U, \\Sigma, V^T$ in the full SVD vs. thin/reduced SVD of a $100 \\times 10$ matrix $A$?',
            difficulty: 'Easy',
            hint: '$m = 100, n = 10$.',
            solution: '- **Full SVD**: $U$ is $100 \\times 100$, $\\Sigma$ is $100 \\times 10$, $V^T$ is $10 \\times 10$.\n- **Reduced (thin) SVD**: $U$ is $100 \\times 10$, $\\Sigma$ is $10 \\times 10$, $V^T$ is $10 \\times 10$.',
          },
          {
            id: 5,
            text: 'How are the **singular values** $\\sigma_i$ of $A$ related to the **eigenvalues** of $A^T A$?',
            difficulty: 'Easy',
            hint: '$A^T A = V \\Sigma^T \\Sigma V^T$.',
            solution: 'The nonzero singular values of $A$ are the positive square roots of the nonzero eigenvalues of $A^T A$ (and of $A A^T$): $\\sigma_i = \\sqrt{\\lambda_i(A^T A)}$.',
          },
          {
            id: 6,
            text: 'Compute the **Cholesky factor** $L$ ($A = L L^T$) of $A = \\begin{bmatrix} 4 & 6 & -2 \\\\ 6 & 13 & -1 \\\\ -2 & -1 & 6 \\end{bmatrix}$.',
            difficulty: 'Medium',
            hint: 'Match $L_{11}=\\sqrt{4}=2$, then column 1, then $L_{22}$, etc.',
            solution: '- Col 1: $L_{11}=2$, $L_{21}=6/2=3$, $L_{31}=-2/2=-1$.\n- Col 2: $L_{22}=\\sqrt{13-3^2}=2$, $L_{32}=(-1 - 3(-1))/2 = 1$.\n- Col 3: $L_{33}=\\sqrt{6 - (-1)^2 - 1^2} = 2$.\nThus $L = \\begin{bmatrix} 2 & 0 & 0 \\\\ 3 & 2 & 0 \\\\ -1 & 1 & 2 \\end{bmatrix}$.',
          },
          {
            id: 7,
            text: 'Compute the full **SVD** $A = U \\Sigma V^T$ of $A = \\begin{bmatrix} 3 & 2 & 2 \\\\ 2 & 3 & -2 \\end{bmatrix}$.',
            difficulty: 'Medium',
            hint: 'Easier to diagonalize $2 \\times 2$ $A A^T$ first to find $\\sigma_1, \\sigma_2$ and $U$, then compute $v_i = \\frac{1}{\\sigma_i} A^T u_i$!',
            solution: '$A A^T = \\begin{bmatrix} 17 & 8 \\\\ 8 & 17 \\end{bmatrix}$, which has eigenvalues $\\lambda_1 = 25, \\lambda_2 = 9 \\implies \\sigma_1 = 5, \\sigma_2 = 3$.\nUnit eigenvectors of $A A^T$: $u_1 = \\frac{1}{\\sqrt{2}}(1, 1)^T$, $u_2 = \\frac{1}{\\sqrt{2}}(1, -1)^T$.\nThen $v_1 = \\frac{1}{5} A^T u_1 = \\frac{1}{\\sqrt{2}}(1, 1, 0)^T$ and $v_2 = \\frac{1}{3} A^T u_2 = \\frac{1}{3\\sqrt{2}}(1, -1, 4)^T$. Complete $V$ with unit $v_3 \\perp v_1, v_2$: $v_3 = \\frac{1}{3}(2, -2, -1)^T$ (wait: check $(1,1,0)\\cdot(2,-2,-1)=0$ and $(1,-1,4)\\cdot(2,-2,-1)=2+2-4=0$, norm $\\sqrt{4+4+1}=3$ — exact!).',
          },
          {
            id: 8,
            text: 'Explain why solving linear least squares via **$QR$ factorization** ($R \\hat{x} = Q^T b$) is numerically superior to solving the normal equations ($A^T A \\hat{x} = A^T b$).',
            difficulty: 'Medium',
            hint: 'Compare condition numbers $\\kappa(A)$ vs. $\\kappa(A^T A)$.',
            solution: 'Forming $A^T A$ squares the condition number: $\\kappa(A^T A) = \\kappa(A)^2$. If $\\kappa(A) = 10^8$ in double precision ($\\epsilon \\approx 10^{-16}$), $A^T A$ has $\\kappa = 10^{16}$ and loses all significant digits! $QR$ preserves $\\kappa(R) = \\kappa(A)$ and uses orthogonal $Q$ ($\kappa(Q)=1$), keeping digits accurate.',
          },
          {
            id: 9,
            text: 'Given SVD $A = U \\Sigma V^T$ with singular values $10, 4, 0.1$, compute the **spectral norm** $\\|A\\|_2$, the **Frobenius norm** $\\|A\\|_F$, and the **condition number** $\\kappa_2(A)$ (for invertible $A$).',
            difficulty: 'Medium',
            hint: '$\\|A\\|_2 = \\sigma_1$, $\\|A\\|_F = \\sqrt{\\sum \\sigma_i^2}$, $\\kappa_2 = \\sigma_1 / \\sigma_n$.',
            solution: '$\\|A\\|_2 = \\sigma_1 = 10$. $\\|A\\|_F = \\sqrt{10^2 + 4^2 + 0.1^2} = \\sqrt{116.01} \\approx 10.77$. $\\kappa_2(A) = \\frac{\\sigma_1}{\\sigma_3} = \\frac{10}{0.1} = 100$.',
          },
          {
            id: 10,
            text: 'How do you store a $1000 \\times 1000$ image using a **rank-$k$ SVD approximation** ($k = 20$), and what is the compression ratio?',
            difficulty: 'Medium',
            hint: 'Store $k$ vectors $u_i \\in \\mathbb{R}^{1000}$, $k$ vectors $v_i \\in \\mathbb{R}^{1000}$, and $k$ scalars $\\sigma_i$.',
            solution: 'Original size: $1000 \\times 1000 = 10^6$ floats. Rank-$20$ SVD stores $k(m + n + 1) = 20(1000 + 1000 + 1) = 40{,}020$ floats — a **$25\\times$ compression ratio** while retaining the top $20$ singular modes (optimal in $\\|\\cdot\\|_2$ and $\\|\\cdot\\|_F$ by Eckart-Young).',
          },
          {
            id: 11,
            text: 'State the **Eckart-Young-Mirsky Theorem** and compute the exact approximation error $\\|A - A_k\\|_F$ and $\\|A - A_k\\|_2$ in terms of singular values.',
            difficulty: 'Exam-Level',
            hint: 'Look at the truncated singular values $\\sigma_{k+1}, \\dots, \\sigma_r$.',
            solution: 'For any matrix $B$ of rank $\\le k$, the truncated SVD $A_k = \\sum_{i=1}^k \\sigma_i u_i v_i^T$ minimizes both $\\|A - B\\|_2$ and $\\|A - B\\|_F$.\nThe exact errors are:\n$$\\|A - A_k\\|_2 = \\sigma_{k+1}, \\qquad \\|A - A_k\\|_F = \\sqrt{\\sum_{i=k+1}^r \\sigma_i^2}.$$',
          },
          {
            id: 12,
            text: 'Prove that the **Moore-Penrose Pseudoinverse** $A^+ = V \\Sigma^+ U^T$ gives the **minimum-norm least-squares solution** $\\hat{x} = A^+ b$ even when $A$ is rank-deficient or underdetermined.',
            difficulty: 'Exam-Level',
            hint: 'Write $x = V y$ and $b = U c$ in the SVD coordinates so $\\|Ax - b\\|_2^2 = \\|\\Sigma y - c\\|_2^2$.',
            solution: 'Since $U$ and $V$ are orthogonal (norm-preserving), $\\|Ax - b\\|_2^2 = \\|U(\\Sigma V^T x - U^T b)\\|_2^2 = \\sum_{i=1}^r (\\sigma_i y_i - c_i)^2 + \\sum_{i=r+1}^m c_i^2$ where $y = V^T x, c = U^T b$.\nTo minimize this residual, we must choose $y_i = c_i / \\sigma_i$ for $1 \\le i \\le r$; variables $y_{r+1}, \\dots, y_n$ do not affect the error at all. To minimize $\\|x\\|_2^2 = \\|y\\|_2^2$, we set $y_{r+1} = \\dots = y_n = 0$, which is precisely $y = \\Sigma^+ c \\implies x = V \\Sigma^+ U^T b = A^+ b$.',
          },
          {
            id: 13,
            text: 'Explain the exact mathematical equivalence between **Principal Component Analysis (PCA)** on a centered data matrix $X \\in \\mathbb{R}^{N \\times d}$ and the **SVD of $X$**.',
            difficulty: 'Exam-Level',
            hint: 'Write the sample covariance matrix $C = \\frac{1}{N-1} X^T X$ using $X = U \\Sigma V^T$.',
            solution: 'Let $X$ be mean-centered ($\\bar{x}=0$). The covariance matrix is $C = \\frac{1}{N-1} X^T X$. Substituting $X = U \\Sigma V^T$ gives $C = V \\left(\\frac{\\Sigma^T \\Sigma}{N-1}\\right) V^T$. Thus the principal directions (eigenvectors of $C$) are the **right singular vectors $v_i$**, the variance along principal component $i$ is $\\lambda_i = \\frac{\\sigma_i^2}{N-1}$, and the projected coordinates are $X V_k = U_k \\Sigma_k$—computed directly via SVD without explicitly squaring $X^T X$.',
          },
          {
            id: 14,
            text: 'Show how one **Householder reflection** $H = I - 2 \\frac{w w^T}{w^T w}$ zeroes out all subdiagonal entries of the first column of $A$, and explain why Householder $QR$ is preferred over Classical Gram-Schmidt.',
            difficulty: 'Exam-Level',
            hint: 'Reflect $x = a_1$ onto $\\pm \\|x\\|_2 e_1$ by choosing $w = x + \\text{sign}(x_1)\\|x\\|_2 e_1$.',
            solution: 'For column $x \\in \\mathbb{R}^m$, set $w = x + \\text{sign}(x_1)\\|x\\|_2 e_1$ (avoiding catastrophic cancellation). Since $w^T w = 2(\\|x\\|^2 + |x_1|\\|x\\|) = 2 w^T x$, $Hx = x - 2\\frac{w^T x}{w^T w} w = x - w = -\\text{sign}(x_1)\\|x\\|_2 e_1$, zeroing entries $2..m$. Unlike Classical Gram-Schmidt (which loses orthogonality in floating point when columns are nearly dependent), Householder matrices are orthogonal to machine precision ($\\|Q^T Q - I\\| \\approx O(\\epsilon)$) and $2\\times$ faster for dense $QR$.',
          },
          {
            id: 15,
            text: 'Prove that for any **orthogonal matrix** $Q$ ($Q^T Q = I$), every eigenvalue $\\lambda \\in \\mathbb{C}$ satisfies $|\\lambda| = 1$, and all singular values equal $1$.',
            difficulty: 'Exam-Level',
            hint: 'Compute $\\|Q v\\|_2^2 = \\bar{v}^T Q^T Q v$.',
            solution: 'If $Q v = \\lambda v$ with $v \\neq 0$, then $|\\lambda|^2 \\|v\\|_2^2 = \\|\\lambda v\\|_2^2 = \\|Q v\\|_2^2 = (Q v)^* (Q v) = v^* Q^T Q v = v^* I v = \\|v\\|_2^2 \\implies |\\lambda| = 1$. Furthermore, $Q^T Q = I$ has all eigenvalues equal to $1$, so $\\sigma_i(Q) = \\sqrt{1} = 1$ for all $i=1..n$.',
          },
        ],
      },
      {
        id: 'mal206-linear-transforms',
        title: 'Linear Transforms',
        order: 4,
        estimatedTime: 50,
        examTags: ['sessional-2', 'end-sem'],
        videos: [
          {
            platform: 'YouTube',
            title: 'Linear transformations and matrices | Chapter 3, Essence of linear algebra',
            embedUrl: 'https://www.youtube.com/embed/kYB8IZa5AuE?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=kYB8IZa5AuE',
            duration: '10:59',
            instructor: '3Blue1Brown',
          },
          {
            platform: 'YouTube',
            title: 'Change of basis | Chapter 13, Essence of linear algebra',
            embedUrl: 'https://www.youtube.com/embed/P2LTAUO1TdA?rel=0',
            fallbackUrl: 'https://www.youtube.com/watch?v=P2LTAUO1TdA',
            duration: '12:51',
            instructor: '3Blue1Brown',
          },
        ],
        quickFormulas: `**Linear Maps, Matrix Representation & Change of Basis:**
- **Linearity**: $T(\\alpha u + \\beta v) = \\alpha T(u) + \\beta T(v)$ (equivalently $T(u+v)=T(u)+T(v)$ and $T(cu)=cT(u)$).
- **Kernel & Image**: $\\ker(T) = \\{v \\in V \\mid T(v) = 0\\}$ (subspace of $V$), $\\text{Im}(T) = \\{T(v) \\mid v \\in V\\}$ (subspace of $W$).
- **Matrix $[T]_{\\mathcal{B}'}^{\\mathcal{B}}$**: $j$-th column is the coordinate vector $[T(b_j)]_{\\mathcal{B}'}$.
- **Change of Basis ($V \\to V$)**: $[T]_{\\mathcal{B}'} = P^{-1} [T]_{\\mathcal{B}} P$ where $P$ has $\\mathcal{B}'$-basis vectors written in $\\mathcal{B}$-coordinates (**similar matrices**).
- **Isomorphism**: $T$ is bijective $\\iff \\ker(T) = \\{0\\}$ and $\\text{Im}(T) = W$ (requires $\\dim V = \\dim W$).`,
        lectureNotes: `### Linear Transformations, Change of Basis & Similarity

A mapping $T : V \\to W$ between vector spaces is a **linear transformation** if it preserves vector addition and scalar multiplication:
$$T(\\alpha u + \\beta v) = \\alpha T(u) + \\beta T(v) \\quad \\forall u, v \\in V,\\; \\alpha, \\beta \\in \\mathbb{F}$$
Every finite-dimensional linear transformation is uniquely determined by its action on a basis $\\mathcal{B} = \\{b_1, \\dots, b_n\\}$ of $V$.

#### 1. Kernel, Range & Injectivity/Surjectivity
- **Kernel (Nullspace)** $\\ker(T) = \\{v \\in V : T(v) = \\mathbf{0}_W\\}$: $T$ is **injective (1-to-1)** iff $\\ker(T) = \\{\\mathbf{0}_V\\}$.
- **Image (Range)** $\\text{Im}(T) = \\{T(v) : v \\in V\\}$: $T$ is **surjective (onto)** iff $\\text{Im}(T) = W$.
- **Rank-Nullity for Linear Maps**: $\\dim(\\ker T) + \\dim(\\text{Im}\\; T) = \\dim V$. When $\\dim V = \\dim W < \\infty$, injectivity, surjectivity, and invertibility are all equivalent!

#### 2. Matrix Representation & Change of Basis
Fixing an input basis $\\mathcal{B} = \\{b_1, \\dots, b_n\\}$ of $V$ and output basis $\\mathcal{C} = \\{c_1, \\dots, c_m\\}$ of $W$, the $j$-th column of the matrix $[T]_{\\mathcal{C}}^{\\mathcal{B}}$ is the coordinate vector $[T(b_j)]_{\\mathcal{C}}$, satisfying $[T(v)]_{\\mathcal{C}} = [T]_{\\mathcal{C}}^{\\mathcal{B}} [v]_{\\mathcal{B}}$.

Changing bases on $T : V \\to V$ from $\\mathcal{B}$ to $\\mathcal{B}'$ conjugates the matrix via $A' = P^{-1} A P$, showing that **similar matrices represent the exact same linear operator in different bases**, sharing determinant, trace, rank, characteristic polynomial, and eigenvalues. Choosing an eigenbasis $\\mathcal{B}'$ makes $P^{-1} A P = \\Lambda$ diagonal, decoupling coupled linear transformations into independent scalar scalings along each eigenvector direction. Conversely, orthogonal matrices ($P^{-1} = P^T$) represent rigid rotations and reflections that preserve Euclidean lengths and angles.

\`\`\`python
import numpy as np

# 2D rotation by theta in standard basis, transformed into a skewed basis P
theta = np.pi / 4
R_std = np.array([[np.cos(theta), -np.sin(theta)],
                  [np.sin(theta),  np.cos(theta)]])
P = np.array([[1.0, 1.0], [0.0, 1.0]])  # columns = new basis vectors
R_new = np.linalg.inv(P) @ R_std @ P    # similar matrix: same trace & det!
\`\`\``,
        questions: [
          {
            id: 1,
            text: 'Check which of the following maps $T : \\mathbb{R}^2 \\to \\mathbb{R}^2$ are **linear**: (a) $T(x, y) = (2x - y, x + 3y)$, (b) $T(x, y) = (x + 1, y)$, (c) $T(x, y) = (xy, x)$.',
            difficulty: 'Easy',
            hint: 'A linear map MUST satisfy $T(0,0) = (0,0)$ and be homogeneous of degree 1.',
            solution: '(a) **Linear** (matrix $\\begin{bmatrix} 2 & -1 \\\\ 1 & 3 \\end{bmatrix}$). (b) **Not linear** since $T(0,0) = (1,0) \\neq (0,0)$ (affine translation). (c) **Not linear** since $T(2x, 2y) = (4xy, 2x) \\neq 2T(x,y)$.',
          },
          {
            id: 2,
            text: 'Find the $2 \\times 2$ standard matrix for (a) counter-clockwise rotation by $\\theta = 90^\\circ$ and (b) reflection across the line $y = x$.',
            difficulty: 'Easy',
            hint: 'Evaluate $T(e_1)$ and $T(e_2)$ and place them as columns!',
            solution: '(a) $T(1,0)=(0,1)$, $T(0,1)=(-1,0) \\implies \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix}$.\n(b) $T(1,0)=(0,1)$, $T(0,1)=(1,0) \\implies \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$.',
          },
          {
            id: 3,
            text: 'Explain why a linear transformation $T : \\mathbb{R}^5 \\to \\mathbb{R}^3$ **can NEVER be injective (one-to-one)**.',
            difficulty: 'Easy',
            hint: 'Use Rank-Nullity: $\\dim(\\ker T) = 5 - \\dim(\\text{Im}\\;T)$.',
            solution: 'Since $\\text{Im}(T) \\subseteq \\mathbb{R}^3$, $\\dim(\\text{Im}\\;T) \\le 3$. By Rank-Nullity, $\\dim(\\ker T) = 5 - \\dim(\\text{Im}\\;T) \\ge 5 - 3 = 2 > 0$. A nonzero kernel means $T$ cannot be injective.',
          },
          {
            id: 4,
            text: 'What is the matrix of the **differentiation operator** $D(p) = p\'(x)$ on $\\mathcal{P}_2$ with respect to the basis $\\mathcal{B} = \\{1, x, x^2\\}$?',
            difficulty: 'Easy',
            hint: 'Compute $D(1)=0$, $D(x)=1$, $D(x^2)=2x$ in $\\mathcal{B}$-coordinates.',
            solution: '$[D(1)]_{\\mathcal{B}} = (0,0,0)^T$, $[D(x)]_{\\mathcal{B}} = (1,0,0)^T$, $[D(x^2)]_{\\mathcal{B}} = (0,2,0)^T$.\nMatrix: $[D]_{\\mathcal{B}} = \\begin{bmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 2 \\\\ 0 & 0 & 0 \\end{bmatrix}$ (nilpotent: $D^3 = 0$).',
          },
          {
            id: 5,
            text: 'Define when two matrices $A$ and $B$ are **similar**, and list three properties they must share.',
            difficulty: 'Easy',
            hint: '$B = P^{-1} A P$.',
            solution: '$A$ and $B$ are similar if there exists an invertible matrix $P$ such that $B = P^{-1} A P$. Similar matrices always share **rank**, **determinant**, **trace**, and **characteristic polynomial / eigenvalues**.',
          },
          {
            id: 6,
            text: 'Let $T : \\mathcal{P}_2 \\to \\mathbb{R}^2$ be defined by $T(p) = \\begin{bmatrix} p(0) \\\\ p(1) \\end{bmatrix}$. Find bases for $\\ker(T)$ and $\\text{Im}(T)$.',
            difficulty: 'Medium',
            hint: 'Write $p(x) = a + bx + cx^2$, so $p(0)=a$ and $p(1)=a+b+c$.',
            solution: '$T(a+bx+cx^2) = (a, a+b+c)^T$. Setting to $(0,0)^T$ gives $a=0, b=-c$, so $p(x) = c(x^2 - x)$. Thus $\\ker(T) = \\text{span}\\{x^2 - x\\}$ ($\\dim = 1$). Since $T(1)=(1,1)^T$ and $T(x)=(0,1)^T$ span $\\mathbb{R}^2$, $\\text{Im}(T) = \\mathbb{R}^2$ ($\\dim = 2$). Check: $1 + 2 = 3 = \\dim(\\mathcal{P}_2)$.',
          },
          {
            id: 7,
            text: 'Find the matrix of $T(x, y) = (2x + y, x - 3y)$ with respect to the non-standard basis $\\mathcal{B} = \\{(1, 1)^T, (1, -1)^T\\}$.',
            difficulty: 'Medium',
            hint: 'Use $[T]_{\\mathcal{B}} = P^{-1} A P$ where $P = \\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\end{bmatrix}$.',
            solution: '$A = \\begin{bmatrix} 2 & 1 \\\\ 1 & -3 \\end{bmatrix}$, $P = \\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\end{bmatrix}$, $P^{-1} = \\frac{1}{2}\\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\end{bmatrix}$.\n$AP = \\begin{bmatrix} 3 & 1 \\\\ -2 & 4 \\end{bmatrix}$, so $[T]_{\\mathcal{B}} = \\frac{1}{2}\\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\end{bmatrix}\\begin{bmatrix} 3 & 1 \\\\ -2 & 4 \\end{bmatrix} = \\begin{bmatrix} 1/2 & 5/2 \\\\ 5/2 & -3/2 \\end{bmatrix}$.',
          },
          {
            id: 8,
            text: 'Find the $3 \\times 3$ transformation matrix for **3D rotation by $\\theta$ around the $z$-axis**, followed by **scaling by $2$ along $x$** (in that order).',
            difficulty: 'Medium',
            hint: 'First apply $R_z(\\theta)$, then multiply on the LEFT by $S = \\text{diag}(2, 1, 1)$.',
            solution: '$M = S R_z(\\theta) = \\begin{bmatrix} 2 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix} \\begin{bmatrix} \\cos\\theta & -\\sin\\theta & 0 \\\\ \\sin\\theta & \\cos\\theta & 0 \\\\ 0 & 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 2\\cos\\theta & -2\\sin\\theta & 0 \\\\ \\sin\\theta & \\cos\\theta & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$.',
          },
          {
            id: 9,
            text: 'Prove that a linear map $T : V \\to W$ is **injective** if and only if $\\ker(T) = \\{\\mathbf{0}_V\\}$.',
            difficulty: 'Medium',
            hint: 'Use $T(u) = T(v) \\iff T(u - v) = \\mathbf{0}$.',
            solution: '($\\Rightarrow$) If $T$ is injective and $v \\in \\ker(T)$, then $T(v) = \\mathbf{0} = T(\\mathbf{0}) \\implies v = \\mathbf{0}$. ($\\Leftarrow$) Assume $\\ker(T) = \\{\\mathbf{0}\\}$. If $T(u) = T(v)$, by linearity $T(u - v) = T(u) - T(v) = \\mathbf{0} \\implies u - v \\in \\ker(T) \\implies u - v = \\mathbf{0} \\implies u = v$.',
          },
          {
            id: 10,
            text: 'Show how **homogeneous coordinates** represent a 2D translation by $(t_x, t_y)$ as a $3 \\times 3$ linear matrix multiplication.',
            difficulty: 'Medium',
            hint: 'Embed $(x, y) \\mapsto (x, y, 1)^T$ in $\\mathbb{R}^3$.',
            solution: 'Represent point $(x, y)$ as $(x, y, 1)^T$. Then $\\begin{bmatrix} 1 & 0 & t_x \\\\ 0 & 1 & t_y \\\\ 0 & 0 & 1 \\end{bmatrix} \\begin{bmatrix} x \\\\ y \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} x + t_x \\\\ y + t_y \\\\ 1 \\end{bmatrix}$, allowing translations, rotations, and scalings to compose via a single matrix product in graphics pipelines.',
          },
          {
            id: 11,
            text: 'Let $T : \\mathbb{R}^{n \\times n} \\to \\mathbb{R}^{n \\times n}$ be the transpose map $T(A) = A^T$. Find its **eigenvalues**, **eigenspaces**, and the **dimension** of each eigenspace.',
            difficulty: 'Exam-Level',
            hint: 'Notice $T^2 = I$, so $(T - I)(T + I) = 0$. Every matrix splits uniquely into symmetric + skew-symmetric!',
            solution: 'Since $T^2(A) = A$, any eigenvalue satisfies $\\lambda^2 = 1 \\implies \\lambda \\in \\{1, -1\\}$.\n- For $\\lambda = 1$: $A^T = A$ (the subspace of **symmetric matrices**), $\\dim = \\frac{n(n+1)}{2}$.\n- For $\\lambda = -1$: $A^T = -A$ (the subspace of **skew-symmetric matrices**), $\\dim = \\frac{n(n-1)}{2}$.\nNotice $\\frac{n(n+1)}{2} + \\frac{n(n-1)}{2} = n^2 = \\dim(\\mathbb{R}^{n\\times n})$, so $T$ is diagonalizable!',
          },
          {
            id: 12,
            text: 'Let $T : V \\to V$ satisfy $T^2 = T$ (an **idempotent / projection** operator). Prove that $V = \\text{Im}(T) \\oplus \\ker(T)$.',
            difficulty: 'Exam-Level',
            hint: 'Write any $v \\in V$ as $v = T(v) + (v - T(v))$ and verify intersection is $\\{\\mathbf{0}\\}$.',
            solution: '1. **Span**: For any $v \\in V$, write $v = T(v) + (v - T(v))$. Clearly $T(v) \\in \\text{Im}(T)$. Also $T(v - T(v)) = T(v) - T^2(v) = T(v) - T(v) = \\mathbf{0}$, so $v - T(v) \\in \\ker(T)$.\n2. **Zero intersection**: Suppose $w \\in \\text{Im}(T) \\cap \\ker(T)$. Then $w = T(u)$ for some $u$ and $T(w) = \\mathbf{0}$. Hence $\\mathbf{0} = T(w) = T^2(u) = T(u) = w$. Therefore $V = \\text{Im}(T) \\oplus \\ker(T)$.',
          },
          {
            id: 13,
            text: 'Suppose $A$ and $B$ are $n \\times n$ matrices with $A$ having $n$ distinct eigenvalues. Prove that if $AB = BA$, then $B$ shares the same eigenvectors as $A$ (and is diagonalizable by the same matrix $S$).',
            difficulty: 'Exam-Level',
            hint: 'For an eigenvector $v$ of $A$ ($Av = \\lambda v$), compute $A(Bv)$.',
            solution: 'Let $v$ be an eigenvector of $A$ with eigenvalue $\\lambda$. Then $A(Bv) = (AB)v = (BA)v = B(Av) = B(\\lambda v) = \\lambda (Bv)$. Thus $Bv$ lies in the $\\lambda$-eigenspace of $A$. Because $A$ has $n$ distinct eigenvalues, every eigenspace is **1-dimensional** ($\\text{span}\\{v\\}$), forcing $Bv = \\mu v$ for some scalar $\\mu$. Hence every eigenvector of $A$ is also an eigenvector of $B$, so $S^{-1} A S$ and $S^{-1} B S$ are simultaneously diagonal!',
          },
          {
            id: 14,
            text: 'Find the matrix of the **orthogonal reflection** $R : \\mathbb{R}^3 \\to \\mathbb{R}^3$ across the plane $x + y + z = 0$ in the standard basis.',
            difficulty: 'Exam-Level',
            hint: 'Unit normal is $n = \\frac{1}{\\sqrt{3}}(1,1,1)^T$, and reflection is $R = I - 2 n n^T$.',
            solution: 'Any vector $v$ splits into $v_\\parallel = (n^T v)n$ along $n$ and $v_\\perp = v - v_\\parallel$ in the plane. Reflection flips $v_\\parallel$: $R(v) = v_\\perp - v_\\parallel = v - 2(n^T v)n = (I - 2nn^T)v$.\nWith $n n^T = \\frac{1}{3}\\begin{bmatrix} 1 & 1 & 1 \\\\ 1 & 1 & 1 \\\\ 1 & 1 & 1 \\end{bmatrix}$, we obtain $R = \\frac{1}{3}\\begin{bmatrix} 1 & -2 & -2 \\\\ -2 & 1 & -2 \\\\ -2 & -2 & 1 \\end{bmatrix}$.',
          },
          {
            id: 15,
            text: 'Prove the **Matrix Representation Composition Theorem**: for linear maps $S : U \\to V$ and $T : V \\to W$ with bases $\\mathcal{B}_U, \\mathcal{B}_V, \\mathcal{B}_W$, $[T \\circ S]_{\\mathcal{B}_W}^{\\mathcal{B}_U} = [T]_{\\mathcal{B}_W}^{\\mathcal{B}_V} [S]_{\\mathcal{B}_V}^{\\mathcal{B}_U}$.',
            difficulty: 'Exam-Level',
            hint: 'Evaluate $[(T \\circ S)(u)]_{\\mathcal{B}_W}$ using $[T(v)]_{\\mathcal{B}_W} = [T]_{\\mathcal{B}_W}^{\\mathcal{B}_V} [v]_{\\mathcal{B}_V}$.',
            solution: 'For any vector $u \\in U$, let $v = S(u) \\in V$. By definition of coordinate matrix representation, $[v]_{\\mathcal{B}_V} = [S(u)]_{\\mathcal{B}_V} = [S]_{\\mathcal{B}_V}^{\\mathcal{B}_U} [u]_{\\mathcal{B}_U}$, and $[(T \\circ S)(u)]_{\\mathcal{B}_W} = [T(v)]_{\\mathcal{B}_W} = [T]_{\\mathcal{B}_W}^{\\mathcal{B}_V} [v]_{\\mathcal{B}_V} = \\left([T]_{\\mathcal{B}_W}^{\\mathcal{B}_V} [S]_{\\mathcal{B}_V}^{\\mathcal{B}_U}\\right) [u]_{\\mathcal{B}_U}$. Since this holds for every basis vector $u_j \\in \\mathcal{B}_U$ (where $[u_j]_{\\mathcal{B}_U} = e_j$), the two matrices have identical columns and are equal.',
          },
        ],
      },
    ],
  },
];
