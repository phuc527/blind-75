// Shared helpers for exercises: data structures + test runner.

class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

class GraphNode {
  constructor(val = 0, neighbors = []) {
    this.val = val;
    this.neighbors = neighbors;
  }
}

// [1,2,3] -> 1->2->3
function toList(arr) {
  const dummy = new ListNode();
  let cur = dummy;
  for (const v of arr) cur = cur.next = new ListNode(v);
  return dummy.next;
}

// 1->2->3 -> [1,2,3]
function fromList(head) {
  const res = [];
  while (head) {
    res.push(head.val);
    head = head.next;
  }
  return res;
}

// LeetCode level-order array -> tree: [3,9,20,null,null,15,7]
function toTree(arr) {
  if (!arr.length || arr[0] === null) return null;
  const root = new TreeNode(arr[0]);
  const queue = [root];
  let i = 1;
  while (i < arr.length) {
    const node = queue.shift();
    if (i < arr.length && arr[i] !== null)
      queue.push((node.left = new TreeNode(arr[i])));
    i++;
    if (i < arr.length && arr[i] !== null)
      queue.push((node.right = new TreeNode(arr[i])));
    i++;
  }
  return root;
}

// tree -> LeetCode level-order array
function fromTree(root) {
  const res = [];
  const queue = [root];
  while (queue.length) {
    const node = queue.shift();
    if (node) {
      res.push(node.val);
      queue.push(node.left, node.right);
    } else res.push(null);
  }
  while (res.length && res[res.length - 1] === null) res.pop();
  return res;
}

function findNode(root, val) {
  if (!root || root.val === val) return root;
  return findNode(root.left, val) || findNode(root.right, val);
}

// adjacency list (1-indexed, like LeetCode) -> first node
function toGraph(adj) {
  if (!adj.length) return null;
  const nodes = adj.map((_, i) => new GraphNode(i + 1));
  adj.forEach((ns, i) => (nodes[i].neighbors = ns.map((v) => nodes[v - 1])));
  return nodes[0];
}

function fromGraph(node) {
  if (!node) return [];
  const seen = new Map([[node.val, node]]);
  const queue = [node];
  while (queue.length) {
    for (const nb of queue.shift().neighbors) {
      if (!seen.has(nb.val)) {
        seen.set(nb.val, nb);
        queue.push(nb);
      }
    }
  }
  const res = [];
  for (const [val, n] of seen) res[val - 1] = n.neighbors.map((x) => x.val);
  return res;
}

// order-insensitive compare for list of groups, e.g. [["eat","tea"],["bat"]]
const sortGroups = (groups) =>
  groups.map((g) => JSON.stringify([...g].sort())).sort();
// order-insensitive compare for list of rows, keeping each row as is
const sortRows = (rows) => rows.map((r) => JSON.stringify(r)).sort();

function check(name, fn, expected) {
  try {
    const actual = fn();
    const ok = JSON.stringify(actual) === JSON.stringify(expected);
    console.log(
      ok
        ? "✅ " + name
        : "❌ " +
            name +
            " → got " +
            JSON.stringify(actual) +
            ", expected " +
            JSON.stringify(expected),
    );
  } catch (e) {
    console.log("💥 " + name + " → " + e.message);
  }
}

module.exports = {
  ListNode,
  TreeNode,
  GraphNode,
  toList,
  fromList,
  toTree,
  fromTree,
  findNode,
  toGraph,
  fromGraph,
  sortGroups,
  sortRows,
  check,
};
