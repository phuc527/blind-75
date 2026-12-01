# Day 55 · Maximum Product Subarray

[#152 · Medium](https://leetcode.com/problems/maximum-product-subarray/)

## Ý tưởng

Nhân với số âm thì max và min đổi vai trò cho nhau, nên phải giữ cả max và min của các mảng con kết thúc tại i.

## Độ phức tạp

Time O(n) · Space O(1)

## Code

```js
function maxProduct(nums) {
  let best = nums[0];
  let max = nums[0];
  let min = nums[0];
  for (let i = 1; i < nums.length; i++) {
    const x = nums[i];
    const cands = [x, max * x, min * x];
    max = Math.max(...cands);
    min = Math.min(...cands);
    best = Math.max(best, max);
  }
  return best;
}
```
