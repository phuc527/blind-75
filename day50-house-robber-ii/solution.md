# Day 50 · House Robber II

[#213 · Medium](https://leetcode.com/problems/house-robber-ii/)

## Ý tưởng

Nhà đầu và nhà cuối không thể cùng bị cướp, nên chạy House Robber 2 lần: bỏ nhà đầu và bỏ nhà cuối, lấy kết quả lớn hơn.

## Độ phức tạp

Time O(n) · Space O(1)

## Code

```js
function rob(nums) {
  if (nums.length === 1) return nums[0];
  const robLine = (arr) => {
    let prev = 0;
    let cur = 0;
    for (const x of arr) [prev, cur] = [cur, Math.max(cur, prev + x)];
    return cur;
  };
  return Math.max(robLine(nums.slice(1)), robLine(nums.slice(0, -1)));
}
```
