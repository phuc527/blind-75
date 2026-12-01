# Day 10 · 3Sum

[#15 · Medium](https://leetcode.com/problems/3sum/)

## Ý tưởng

Sort mảng. Cố định i, phần còn lại là Two Sum trên mảng đã sort, giải bằng two pointers l, r. Bỏ qua giá trị trùng của i và l để không bị lặp đáp án.

## Độ phức tạp

Time O(n²) · Space O(1) (không tính sort)

## Code

```js
function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const res = [];
  for (let i = 0; i < nums.length - 2; i++) {
    if (nums[i] > 0) break;
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    let l = i + 1;
    let r = nums.length - 1;
    while (l < r) {
      const sum = nums[i] + nums[l] + nums[r];
      if (sum < 0) l++;
      else if (sum > 0) r--;
      else {
        res.push([nums[i], nums[l], nums[r]]);
        l++;
        r--;
        while (l < r && nums[l] === nums[l - 1]) l++;
      }
    }
  }
  return res;
}
```
