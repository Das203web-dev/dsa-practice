var inorderTraversal = function (root) {
    let result = [];
    let stack = [];
    let currentNode = root;

    while (currentNode !== null || stack.length > 0) {
        while (currentNode !== null) {
            stack.push(currentNode);
            currentNode = currentNode.left
        }
        currentNode = stack.pop();
        result.push(currentNode.val);
        currentNode = currentNode.right

    }
    return result;
};