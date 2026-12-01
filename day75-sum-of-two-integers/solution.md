# Day 75 · Sum of Two Integers

[#371 · Medium](https://leetcode.com/problems/sum-of-two-integers/)

## Ý tưởng

a ^ b là tổng khi chưa tính nhớ, (a & b) << 1 là phần nhớ. Lặp lại cho tới khi hết nhớ. Phép bit trong JS chạy trên int32 nên số âm cũng đúng.

## Độ phức tạp

Time O(32) · Space O(1)

## Code

```js
function getSum(a, b) {
  while (b !== 0) {
    const carry = (a & b) << 1;
    a ^= b;
    b = carry;
  }
  return a;
}
```
