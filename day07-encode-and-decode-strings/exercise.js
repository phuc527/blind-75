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
  // mỗi chuỗi -> "độ dài#nội dung"
  return strs.map((str) => str.length + "#" + str).join("");
}

function decode(s) {
  const res = [];
  let i = 0;
  while (i < s.length) {
    const j = s.indexOf("#", i); // dấu # đầu tiên sau i = hết phần độ dài
    const len = Number(s.slice(i, j));
    res.push(s.slice(j + 1, j + 1 + len)); // cắt đúng len ký tự
    i = j + 1 + len; // nhảy tới chuỗi kế tiếp
  }
  return res;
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
