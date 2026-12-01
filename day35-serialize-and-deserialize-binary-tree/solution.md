# Day 35 · Serialize and Deserialize Binary Tree

[#297 · Hard](https://leetcode.com/problems/serialize-and-deserialize-binary-tree/)

## Ý tưởng

Duyệt preorder và ghi '#' cho node null: "1,2,#,#,3,4,#,#,5,#,#". Khi deserialize, đọc tuần tự theo đúng thứ tự preorder bằng đệ quy.

## Độ phức tạp

Time O(n) · Space O(n)

## Code

```js
function serialize(root) {
  const out = [];
  const dfs = (n) => {
    if (!n) return out.push("#");
    out.push(n.val);
    dfs(n.left);
    dfs(n.right);
  };
  dfs(root);
  return out.join(",");
}

function deserialize(data) {
  const vals = data.split(",");
  let i = 0;
  const build = () => {
    const v = vals[i++];
    if (v === "#") return null;
    const node = new TreeNode(Number(v));
    node.left = build();
    node.right = build();
    return node;
  };
  return build();
}
```
