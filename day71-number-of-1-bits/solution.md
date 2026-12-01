# Day 71 · Number of 1 Bits

[#191 · Easy](https://leetcode.com/problems/number-of-1-bits/)

## Ý tưởng

Mẹo n & (n - 1) xóa bit 1 thấp nhất của n. Đếm xem làm được bao nhiêu lần cho tới khi n = 0.

## Độ phức tạp

Time O(số bit 1) · Space O(1)

## Code

```js
function hammingWeight(n) {
  let count = 0;
  while (n !== 0) {
    n &= n - 1;
    count++;
  }
  return count;
}
```
