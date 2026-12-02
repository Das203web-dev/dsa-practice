/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number}
 */
var maxLevelSum = function (root) {
    let queue = [];
    let pointer = 0;
    let sumOfLevel = [];
    let level = 1;
    let resultLevel = 1;
    let maxSum = -Infinity;

    if (root === null) {
        return
    } else {
        queue.push(root)
    }
    while (pointer < queue.length) {
        let queueSize = queue.length - pointer;
        let sum = 0;

        for (let i = 0; i < queueSize; i++) {
            let currentNode = queue[pointer];
            if (currentNode.left) {
                queue.push(currentNode.left)
            }
            if (currentNode.right) {
                queue.push(currentNode.right)
            }
            sum += currentNode.val;
            pointer++
        }
        if (maxSum < sum) {
            maxSum = sum;
            resultLevel = level
        }
        sumOfLevel.push({ sum, level });
        sum = 0;
        level++;
    }

    return resultLevel;
};