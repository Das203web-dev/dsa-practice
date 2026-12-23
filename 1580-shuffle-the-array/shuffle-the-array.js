/**
 * @param {number[]} nums
 * @param {number} n
 * @return {number[]}
 */
var shuffle = function (nums, n) {
    let arr = new Array(nums.length);
    for (let i = 0; i < n; i++) {
        let xIndex = 2 * i;
        let yIndex = 2 * i + 1
        arr[xIndex] = nums[i]
        arr[yIndex] = nums[n + i]
    }
    return arr
};