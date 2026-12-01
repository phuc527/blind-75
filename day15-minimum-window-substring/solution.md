# Day 15 · Minimum Window Substring

[#76 · Hard](https://leetcode.com/problems/minimum-window-substring/)

## Ý tưởng

Map need đếm số ký tự còn thiếu, biến missing = tổng số còn thiếu. Mở rộng r cho tới khi missing = 0, sau đó co l hết mức có thể để tìm window nhỏ nhất.

## Độ phức tạp

Time O(|s| + |t|) · Space O(charset)

## Code

```js
function minWindow(s, t) {
  const need = new Map();
  for (const c of t) need.set(c, (need.get(c) || 0) + 1);
  let missing = t.length;
  let l = 0;
  let start = 0;
  let minLen = Infinity;
  for (let r = 0; r < s.length; r++) {
    const c = s[r];
    if (need.has(c)) {
      if (need.get(c) > 0) missing--;
      need.set(c, need.get(c) - 1);
    }
    while (missing === 0) {
      if (r - l + 1 < minLen) {
        minLen = r - l + 1;
        start = l;
      }
      const d = s[l];
      if (need.has(d)) {
        need.set(d, need.get(d) + 1);
        if (need.get(d) > 0) missing++;
      }
      l++;
    }
  }
  return minLen === Infinity ? "" : s.slice(start, start + minLen);
}
```
