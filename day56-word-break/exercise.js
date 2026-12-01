/**
 * Day 56 · T2 18/01 · #139 Word Break [Medium]
 * https://leetcode.com/problems/word-break/
 *
 * s có tách được thành các từ trong wordDict không (mỗi từ dùng nhiều lần cũng được)?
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

function wordBreak(s, wordDict) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => wordBreak("leetcode", ["leet", "code"]), true);
check("ex2", () => wordBreak("applepenapple", ["apple", "pen"]), true);
check(
  "ex3",
  () => wordBreak("catsandog", ["cats", "dog", "sand", "and", "cat"]),
  false,
);
