# Day 11 · Container With Most Water

[#11 · Medium](https://leetcode.com/problems/container-with-most-water/)

## Ý tưởng

Two pointers ở 2 đầu. Luôn dịch con trỏ ở cột thấp hơn, vì giữ cột thấp thì chiều rộng giảm mà chiều cao không thể tăng.

## Độ phức tạp

Time O(n) · Space O(1)

## Code

```js
function maxArea(height) {
  let l = 0;
  let r = height.length - 1;
  let best = 0;
  while (l < r) {
    best = Math.max(best, Math.min(height[l], height[r]) * (r - l));
    if (height[l] < height[r]) l++;
    else r--;
  }
  return best;
}
```
