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
// var preorderTraversal = function (root) {
//     let result = [];
//     if (root === null) {
//         return result
//     }
//     result.push(root.val);
//     let left = preorderTraversal(root.left);
//     for (let i = 0; i < left.length; i++) {
//         result.push(left[i])
//     }
//     let right = preorderTraversal(root.right);
//     for (let j = 0; j < right.length; j++) {
//         result.push(right[j])
//     }
//     return result
// };
var preorderTraversal = function (root) {
    let result = [];
    let stack = []
    if (root === null) {
        return result;
    }
    stack.push(root);
    while (stack.length > 0) {
        let currentNode = stack.pop();
        result.push(currentNode.val)
        if (currentNode.right) {
            stack.push(currentNode.right)
        }
        if (currentNode.left) {
            stack.push(currentNode.left)
        }
    }
    return result
};