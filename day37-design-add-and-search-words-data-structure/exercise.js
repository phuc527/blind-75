/**
 * Day 37 · T7 02/01 · #211 Design Add and Search Words [Medium]
 * https://leetcode.com/problems/design-add-and-search-words-data-structure/
 *
 * addWord(word) và search(word), trong đó '.' khớp với bất kỳ ký tự nào.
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

class WordDictionary {
  constructor() {}

  addWord(word) {}

  search(word) {}
}

// ---- Tests ----
check(
  "ex1",
  () => {
    const d = new WordDictionary();
    ["bad", "dad", "mad"].forEach((w) => d.addWord(w));
    return [d.search("pad"), d.search("bad"), d.search(".ad"), d.search("b..")];
  },
  [false, true, true, true],
);
