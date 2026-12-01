/**
 * Day 5 · T7 05/12 · #347 Top K Frequent Elements [Medium]
 * https://leetcode.com/problems/top-k-frequent-elements/
 *
 * Cho nums và k. Trả về k phần tử xuất hiện nhiều nhất (thứ tự bất kỳ). Yêu cầu tốt hơn O(n log n).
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

function topKFrequent(nums, k) {
  // code của m ở đây
}

// ---- Tests ----
check(
  "ex1",
  () => topKFrequent([1, 1, 1, 2, 2, 3], 2).sort((a, b) => a - b),
  [1, 2],
);
check("ex2", () => topKFrequent([1], 1), [1]);
check("ex3", () => topKFrequent([4, 4, 5, 5, 5, 6], 1), [5]);
