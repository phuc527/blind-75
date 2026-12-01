/**
 * Day 1 · T3 01/12 · #217 Contains Duplicate [Easy]
 * https://leetcode.com/problems/contains-duplicate/
 *
 * Cho mảng nums. Trả về true nếu có phần tử xuất hiện ít nhất 2 lần, ngược lại false.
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

function containsDuplicate(nums) {
  // code của m ở đây
  const set = new Set();
  for (const num of nums) {
    if (set.has(num)) {
      return true;
    }
    set.add(num);
  }
  return false;
}

// ---- Tests ----
check("ex1", () => containsDuplicate([1, 2, 3, 1]), true);
check("ex2", () => containsDuplicate([1, 2, 3, 4]), false);
check("ex3", () => containsDuplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2]), true);
