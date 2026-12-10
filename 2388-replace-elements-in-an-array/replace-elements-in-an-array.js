/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function (nums, operations) {
    for (let i = 0; i < operations.length; i++) {
        for (let j = 0; j < nums.length; j++) {
            if (nums[j] === operations[i][0]) {
                nums[j] = operations[i][1]
                break
            }
        }
    }
    return nums
};