# Day 4 · Group Anagrams

[#49 · Medium](https://leetcode.com/problems/group-anagrams/)

## Ý tưởng

Các anagram có chung một "chữ ký". Dùng chuỗi đã sort làm key cho Map: key → danh sách từ. Nhanh hơn thì dùng key là chuỗi đếm 26 ký tự, được O(n·k).

## Độ phức tạp

Time O(n · k log k) · Space O(n · k)

## Code

```js
function groupAnagrams(strs) {
  const map = new Map();
  for (const s of strs) {
    const key = s.split("").sort().join("");
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(s);
  }
  return [...map.values()];
}
```
