class BSTIterator{
  constructor(root){
    this.stack = [];
    this.pushStack(root)
  }
  pushStack(node){
      while(node!==null){
      this.stack.push(node)
      node=node.left;
    }
  }
  next(){
    let res = this.stack.pop()
    if(res.right){
      this.pushStack(res.right)
    }
    return res.val
  }
  hasNext(){
    return this.stack.length>0
  }
}