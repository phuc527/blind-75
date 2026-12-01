# Day 5 · Top K Frequent Elements

[#347 · Medium](https://leetcode.com/problems/top-k-frequent-elements/)

## Ý tưởng

Bucket sort: đếm tần suất, rồi đặt số vào buckets[tần suất]. Duyệt từ bucket cao nhất xuống, lấy đủ k phần tử.

## Độ phức tạp

Time O(n) · Space O(n)

## Code

```js
function topKFrequent(nums, k) {
  const freq = new Map();
  for (const n of nums) freq.set(n, (freq.get(n) || 0) + 1);
  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [n, f] of freq) buckets[f].push(n);
  const res = [];
  for (let f = buckets.length - 1; f > 0 && res.length < k; f--)
    res.push(...buckets[f]);
  return res.slice(0, k);
}
```
