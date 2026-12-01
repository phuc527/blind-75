/**
 * Day 11 · T5 10/12 · #11 Container With Most Water [Medium]
 * https://leetcode.com/problems/container-with-most-water/
 *
 * height[i] là chiều cao cột i. Chọn 2 cột tạo thành bể chứa nhiều nước nhất, trả về lượng nước.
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

function maxArea(height) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]), 49);
check("ex2", () => maxArea([1, 1]), 1);
