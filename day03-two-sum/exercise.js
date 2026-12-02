/**
 * Day 3 · T5 03/12 · #1 Two Sum [Easy]
 * https://leetcode.com/problems/two-sum/
 *
 * Cho mảng nums và target. Trả về chỉ số của 2 phần tử có tổng bằng target (luôn có đúng 1 đáp án).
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

function twoSum(nums, target) {
  const numMap = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (numMap.has(complement)) return [numMap.get(complement), i];
    numMap.set(nums[i], i);
  }
}

// ---- Tests ----
check("ex1", () => twoSum([2, 7, 11, 15], 9), [0, 1]);
check("ex2", () => twoSum([3, 2, 4], 6), [1, 2]);
check("ex3", () => twoSum([3, 3], 6), [0, 1]);
