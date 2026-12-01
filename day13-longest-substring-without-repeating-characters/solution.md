# Day 13 · Longest Substring Without Repeating Characters

[#3 · Medium](https://leetcode.com/problems/longest-substring-without-repeating-characters/)

## Ý tưởng

Sliding window [l..r], Map lưu vị trí cuối của từng ký tự. Gặp ký tự đã nằm trong window thì nhảy l tới ngay sau vị trí cũ của nó.

## Độ phức tạp

Time O(n) · Space O(min(n, charset))

## Code

```js
function lengthOfLongestSubstring(s) {
  const last = new Map();
  let l = 0;
  let best = 0;
  for (let r = 0; r < s.length; r++) {
    if (last.has(s[r]) && last.get(s[r]) >= l) l = last.get(s[r]) + 1;
    last.set(s[r], r);
    best = Math.max(best, r - l + 1);
  }
  return best;
}
```
