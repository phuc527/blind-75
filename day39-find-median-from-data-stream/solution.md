# Day 39 · Find Median from Data Stream

[#295 · Hard](https://leetcode.com/problems/find-median-from-data-stream/)

## Ý tưởng

Dùng 2 heap: lo là max-heap chứa nửa nhỏ, hi là min-heap chứa nửa lớn, giữ size(lo) bằng size(hi) hoặc lớn hơn 1. Trung vị nằm ở đỉnh heap. JS không có sẵn heap nên phải tự viết.

## Độ phức tạp

addNum O(log n) · findMedian O(1) · Space O(n)

## Code

```js
class Heap {
  constructor(cmp) {
    this.a = [];
    this.cmp = cmp;
  }
  size() {
    return this.a.length;
  }
  peek() {
    return this.a[0];
  }
  push(v) {
    const a = this.a;
    a.push(v);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.cmp(a[i], a[p]) >= 0) break;
      [a[i], a[p]] = [a[p], a[i]];
      i = p;
    }
  }
  pop() {
    const a = this.a;
    const top = a[0];
    const last = a.pop();
    if (a.length) {
      a[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1;
        const r = l + 1;
        let s = i;
        if (l < a.length && this.cmp(a[l], a[s]) < 0) s = l;
        if (r < a.length && this.cmp(a[r], a[s]) < 0) s = r;
        if (s === i) break;
        [a[i], a[s]] = [a[s], a[i]];
        i = s;
      }
    }
    return top;
  }
}

class MedianFinder {
  constructor() {
    this.lo = new Heap((a, b) => b - a); // max-heap
    this.hi = new Heap((a, b) => a - b); // min-heap
  }

  addNum(num) {
    this.lo.push(num);
    this.hi.push(this.lo.pop());
    if (this.hi.size() > this.lo.size()) this.lo.push(this.hi.pop());
  }

  findMedian() {
    return this.lo.size() > this.hi.size()
      ? this.lo.peek()
      : (this.lo.peek() + this.hi.peek()) / 2;
  }
}
```
