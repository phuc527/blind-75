# Day 62 · Jump Game

[#55 · Medium](https://leetcode.com/problems/jump-game/)

## Ý tưởng

Greedy: giữ reach là vị trí xa nhất có thể tới. Nếu đang ở i mà i > reach thì bị kẹt.

## Độ phức tạp

Time O(n) · Space O(1)

## Code

```js
function canJump(nums) {
  let reach = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > reach) return false;
    reach = Math.max(reach, i + nums[i]);
  }
  return true;
}
```
