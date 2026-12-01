# Day 3 · Two Sum

[#1 · Easy](https://leetcode.com/problems/two-sum/)

## Ý tưởng

Duyệt 1 lượt, dùng Map lưu value → index. Tại mỗi phần tử, kiểm tra target - nums[i] đã gặp chưa.

## Độ phức tạp

Time O(n) · Space O(n)

## Code

```js
function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
}
```
