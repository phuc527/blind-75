# Day 14 · Longest Repeating Character Replacement

[#424 · Medium](https://leetcode.com/problems/longest-repeating-character-replacement/)

## Ý tưởng

Window hợp lệ khi (độ dài - số lần của ký tự nhiều nhất) ≤ k. Mở rộng r; nếu không hợp lệ thì dịch l. maxFreq không cần giảm khi thu window, vì đáp án chỉ tăng khi maxFreq tăng.

## Độ phức tạp

Time O(n) · Space O(1)

## Code

```js
function characterReplacement(s, k) {
  const cnt = new Array(26).fill(0);
  let l = 0;
  let maxFreq = 0;
  let best = 0;
  for (let r = 0; r < s.length; r++) {
    maxFreq = Math.max(maxFreq, ++cnt[s.charCodeAt(r) - 65]);
    while (r - l + 1 - maxFreq > k) {
      cnt[s.charCodeAt(l) - 65]--;
      l++;
    }
    best = Math.max(best, r - l + 1);
  }
  return best;
}
```
