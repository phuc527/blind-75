# Day 36 · Implement Trie (Prefix Tree)

[#208 · Medium](https://leetcode.com/problems/implement-trie-prefix-tree/)

## Ý tưởng

Mỗi node là một object { ký tự: node con }, cờ end đánh dấu kết thúc một từ. insert thì tạo node dọc đường đi. search cần tới node cuối có end, startsWith chỉ cần đi tới được node cuối.

## Độ phức tạp

Time O(L) mỗi thao tác · Space O(tổng số ký tự)

## Code

```js
class Trie {
  constructor() {
    this.root = {};
  }

  insert(word) {
    let node = this.root;
    for (const c of word) node = node[c] || (node[c] = {});
    node.end = true;
  }

  _find(s) {
    let node = this.root;
    for (const c of s) {
      node = node[c];
      if (!node) return null;
    }
    return node;
  }

  search(word) {
    const node = this._find(word);
    return !!(node && node.end);
  }

  startsWith(prefix) {
    return this._find(prefix) !== null;
  }
}
```
