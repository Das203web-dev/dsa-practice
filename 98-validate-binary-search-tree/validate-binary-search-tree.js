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
 * @return {boolean}
 */
var isValidBST = function (root) {
    function inOrder(node) {
        let values = []
        if (node === null) {
            return values
        }
        let left = inOrder(node.left);
        let right = inOrder(node.right);
        values = [...left, node.val, ...right];
        return values
    }
    let value = inOrder(root)
    return check(value)
};
function check(array) {
    for (let i = 0; i < array.length - 1; i++) {
        console.log(array[i])
        if (array[i] >= array[i + 1]) {
            return false
        }
    }
    return true
}