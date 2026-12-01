/**
 * Day 7 · CN 06/12 · #271 Encode and Decode Strings [Medium]
 * https://leetcode.com/problems/encode-and-decode-strings/
 * Premium. Bản miễn phí: https://www.lintcode.com/problem/659/
 *
 * Viết encode(strs) biến mảng chuỗi thành 1 chuỗi, decode(s) khôi phục lại. Chuỗi có thể chứa ký tự bất kỳ.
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

function encode(strs) {
  // code của m ở đây
}

function decode(s) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => decode(encode(["lint", "code", "love", "you"])), [
  "lint",
  "code",
  "love",
  "you",
]);
check("ex2", () => decode(encode([""])), [""]);
check("ex3", () => decode(encode(["a#b", "3#x", ""])), ["a#b", "3#x", ""]);
