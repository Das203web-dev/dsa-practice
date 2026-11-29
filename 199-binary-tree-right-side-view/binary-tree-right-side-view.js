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
var rightSideView = function (root) {
    let queue = []
    let result = []
    let queuePointer = 0;
    if (root === null) {
        return result
    } else {
        queue.push(root)
    }
    while (queuePointer < queue.length) {
        let queueSize = queue.length - queuePointer;
        for (let i = 0; i < queueSize; i++) {
            let currentNode = queue[queuePointer];
            if (currentNode.left) {
                queue.push(currentNode.left)
            }
            if (currentNode.right) {
                queue.push(currentNode.right)
            }
            if (i === queueSize-1) {
                result.push(currentNode.val)
            }
            queuePointer++
        }
    }
    return result;
};