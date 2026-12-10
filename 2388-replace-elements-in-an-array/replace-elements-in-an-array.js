/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
// var arrayChange = function (nums, operations) {
//     for (let i = 0; i < operations.length; i++) {
//         for (let j = 0; j < nums.length; j++) {
//             if (nums[j] === operations[i][0]) {
//                 nums[j] = operations[i][1]
//                 break
//             }
//         }
//     }
//     return nums
// };

var arrayChange = function (nums, operations) {
    let map = new Map()
    for (let j = 0; j < nums.length; j++) {
        map.set(nums[j], j)
    }
    for (let i = 0; i < operations.length; i++) {
        if (map.has(operations[i][0])) {
            let index = map.get(operations[i][0]);
            map.set(operations[i][1], index)
            nums[index] = operations[i][1]
        }
    }
    return nums
};