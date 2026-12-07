var inorderTraversal = function (root) {
    let result = [];
    let stack = [];
    if (root === null) {
        return result
    }
    let currentNode = root;
    stack.push(root);
    while (stack.length > 0) {
        if (currentNode.left) {
            stack.push(currentNode.left);
            currentNode = currentNode.left
        }
        if (!currentNode.left) {

            let poppedElement = stack.pop();
            if (poppedElement.right) {
                stack.push(poppedElement.right);
                currentNode = poppedElement.right
            }
            result.push(poppedElement.val)
        }

    }
    return result;
};