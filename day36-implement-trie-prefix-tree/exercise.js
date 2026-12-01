/**
 * Day 36 · T6 01/01 · #208 Implement Trie (Prefix Tree) [Medium]
 * https://leetcode.com/problems/implement-trie-prefix-tree/
 *
 * Cài đặt Trie với insert(word), search(word), startsWith(prefix).
 *
 * Chạy: node exercise.js
 * Bí quá? Xem solution.md
 */
const {
  check,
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
} = require("../_helpers");

class Trie {
  constructor() {}

  insert(word) {}

  search(word) {}

  startsWith(prefix) {}
}

// ---- Tests ----
check(
  "ex1",
  () => {
    const t = new Trie();
    t.insert("apple");
    const res = [t.search("apple"), t.search("app"), t.startsWith("app")];
    t.insert("app");
    res.push(t.search("app"));
    return res;
  },
  [true, false, true, true],
);
