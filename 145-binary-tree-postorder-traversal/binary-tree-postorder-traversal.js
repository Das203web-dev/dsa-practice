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
var postorderTraversal = function (root) {
    let result = [];
    if (root === null) {
        return result
    }
    let left = postorderTraversal(root.left);
    let right = postorderTraversal(root.right);
    for (let i = 0; i < left.length; i++) {
        result.push(left[i])
    }
    for (let j = 0; j < right.length; j++) {
        result.push(right[j])
    }
    result.push(root.val)
    return result
};