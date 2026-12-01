# Day 37 · Design Add and Search Words

[#211 · Medium](https://leetcode.com/problems/design-add-and-search-words-data-structure/)

## Ý tưởng

Dùng Trie như bài hôm qua. Khi search gặp '.', DFS thử mọi node con.

## Độ phức tạp

addWord O(L) · search O(26^dots · L) worst · Space O(tổng số ký tự)

## Code

```js
class WordDictionary {
  constructor() {
    this.root = {};
  }

  addWord(word) {
    let node = this.root;
    for (const c of word) node = node[c] || (node[c] = {});
    node.end = true;
  }

  search(word) {
    const dfs = (node, i) => {
      if (i === word.length) return !!node.end;
      const c = word[i];
      if (c === ".") {
        for (const k in node)
          if (k !== "end" && dfs(node[k], i + 1)) return true;
        return false;
      }
      return !!node[c] && dfs(node[c], i + 1);
    };
    return dfs(this.root, 0);
  }
}
```
