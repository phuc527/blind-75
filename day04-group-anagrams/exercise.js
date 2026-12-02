/**
 * Day 4 · T6 04/12 · #49 Group Anagrams [Medium]
 * https://leetcode.com/problems/group-anagrams/
 *
 * Cho mảng chuỗi strs. Gom các anagram vào cùng nhóm, trả về các nhóm theo thứ tự bất kỳ.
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

function groupAnagrams(strs) {
  const map = new Map();
  for (const s of strs) {
    const key = s.split("").sort().join("");
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(s);
  }
  return [...map.values()];
}

// ---- Tests ----
check(
  "ex1",
  () => sortGroups(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])),
  sortGroups([["bat"], ["nat", "tan"], ["ate", "eat", "tea"]]),
);
check("ex2", () => sortGroups(groupAnagrams([""])), sortGroups([[""]]));
check("ex3", () => sortGroups(groupAnagrams(["a"])), sortGroups([["a"]]));
