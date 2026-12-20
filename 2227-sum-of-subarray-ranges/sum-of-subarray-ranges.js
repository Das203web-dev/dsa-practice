/**
 * @param {number[]} nums
 * @return {number}
 */
var subArrayRanges = function (nums) {
    let total = 0;
    for (let i = 0; i < nums.length; i++) {
        let minVal = nums[i];
        let maxVal = nums[i];
        for (let j = i; j < nums.length; j++) {
            if (nums[j] < minVal) minVal = nums[j];
            if (nums[j] > maxVal) maxVal = nums[j];
            total += maxVal - minVal;
        }
    }
    return total;
};