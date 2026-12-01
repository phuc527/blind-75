/**
 * Day 6 · CN 06/12 · #238 Product of Array Except Self [Medium]
 * https://leetcode.com/problems/product-of-array-except-self/
 *
 * Trả về mảng answer với answer[i] = tích tất cả phần tử trừ nums[i]. Không dùng phép chia, O(n).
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

function productExceptSelf(nums) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => productExceptSelf([1, 2, 3, 4]), [24, 12, 8, 6]);
check("ex2", () => productExceptSelf([-1, 1, 0, -3, 3]), [0, 0, 9, 0, 0]);
