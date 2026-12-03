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
 * @return {number[][]}
 */

var zigzagLevelOrder = function (root) {
    let result = [];
    let queue = [];
    let pointer = 0;
    if (root === null) {
        return result;
    } else {
        queue.push(root)
    }
    let level = 1;
    while (queue.length > pointer) {
        let queueSize = queue.length - pointer;
        let subArray = [];
        for (let i = 0; i < queueSize; i++) {
            let currentNode = queue[pointer]
            if (currentNode.left) {
                queue.push(currentNode.left)
            }
            if (currentNode.right) {
                queue.push(currentNode.right)
            }
            subArray.push(currentNode.val);
            console.log(subArray, "thios is subarray")
            pointer++
        }
        if (level % 2 === 1) {
            result.push(subArray)
        } else {
            result.push(subArray.reverse())
        }
        level++;
    }
    return result
};