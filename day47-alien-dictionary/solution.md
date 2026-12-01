# Day 47 · Alien Dictionary

[#269 · Hard](https://leetcode.com/problems/alien-dictionary/)

## Ý tưởng

So sánh từng cặp từ liền kề: ký tự khác nhau đầu tiên cho 1 cạnh a → b. Sau đó topological sort (Kahn). Bẫy: "abc" đứng trước "ab" là không hợp lệ, và còn sót ký tự sau khi sort thì có chu trình.

## Độ phức tạp

Time O(tổng số ký tự) · Space O(1) (tối đa 26 chữ cái)

## Code

```js
function alienOrder(words) {
  const adj = new Map();
  const indeg = new Map();
  for (const w of words) {
    for (const c of w) {
      if (!adj.has(c)) {
        adj.set(c, new Set());
        indeg.set(c, 0);
      }
    }
  }
  for (let i = 0; i < words.length - 1; i++) {
    const a = words[i];
    const b = words[i + 1];
    if (a.length > b.length && a.startsWith(b)) return "";
    for (let j = 0; j < Math.min(a.length, b.length); j++) {
      if (a[j] !== b[j]) {
        if (!adj.get(a[j]).has(b[j])) {
          adj.get(a[j]).add(b[j]);
          indeg.set(b[j], indeg.get(b[j]) + 1);
        }
        break;
      }
    }
  }
  const queue = [...indeg].filter(([, d]) => d === 0).map(([c]) => c);
  let res = "";
  while (queue.length) {
    const c = queue.shift();
    res += c;
    for (const next of adj.get(c)) {
      indeg.set(next, indeg.get(next) - 1);
      if (indeg.get(next) === 0) queue.push(next);
    }
  }
  return res.length === adj.size ? res : "";
}
```
