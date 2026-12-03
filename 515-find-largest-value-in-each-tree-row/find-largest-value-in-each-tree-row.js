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
 * @return {number[]}
 */
var largestValues = function (root) {
    let queue = [];
    let result = [];
    let pointer = 0;
    if (root === null) {
        return result
    } else {
        queue.push(root)
    }
    while (pointer < queue.length) {
        let queueSize = queue.length - pointer;
        let maxVal = queue[pointer].val;
        for (let i = 0; i < queueSize; i++) {
            let currentNode = queue[pointer];
            if (currentNode.left) {
                queue.push(currentNode.left)
            }
            if (currentNode.right) {
                queue.push(currentNode.right)
            }
            if (maxVal < currentNode.val) {
                maxVal = currentNode.val
            }
            pointer++
        }
        result.push(maxVal)
    }
    return result
};