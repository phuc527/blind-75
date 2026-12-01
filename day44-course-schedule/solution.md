# Day 44 · Course Schedule

[#207 · Medium](https://leetcode.com/problems/course-schedule/)

## Ý tưởng

Bài toán phát hiện chu trình trên đồ thị có hướng. Dùng topological sort (Kahn): lấy dần các môn có indegree = 0. Lấy được đủ numCourses môn thì không có chu trình.

## Độ phức tạp

Time O(V + E) · Space O(V + E)

## Code

```js
function canFinish(numCourses, prerequisites) {
  const indeg = new Array(numCourses).fill(0);
  const adj = Array.from({ length: numCourses }, () => []);
  for (const [a, b] of prerequisites) {
    adj[b].push(a);
    indeg[a]++;
  }
  const queue = [];
  for (let i = 0; i < numCourses; i++) if (indeg[i] === 0) queue.push(i);
  let done = 0;
  while (queue.length) {
    const c = queue.pop();
    done++;
    for (const next of adj[c]) if (--indeg[next] === 0) queue.push(next);
  }
  return done === numCourses;
}
```
