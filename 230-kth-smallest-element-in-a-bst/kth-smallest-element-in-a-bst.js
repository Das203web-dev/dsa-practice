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
 * @param {number} k
 * @return {number}
 */
var kthSmallest = function (root, k) {
    let nodes = [];
    let stack = [];
    if (root === null) {
        return nodes
    }
    let currentNode = root;
    while (stack.length > 0 || currentNode !== null) {
        while (currentNode !== null) {
            stack.push(currentNode);
            currentNode = currentNode.left
        }
        let poppedElement = stack.pop()
        nodes.push(poppedElement.val)
        currentNode = poppedElement.right
    }
    return nodes[k - 1]
};