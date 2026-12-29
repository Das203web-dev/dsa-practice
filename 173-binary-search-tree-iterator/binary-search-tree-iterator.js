class BSTIterator{
  constructor(root){
    this.stack = [];

    let current=root;
      while(current!==null){
      this.stack.push(current)
      current=current.left;
    }

  }
  next(){
    let res = this.stack.pop()
    if(res.right){
      let current=res.right
      while(current!==null){
      this.stack.push(current)
      current=current.left;
    }
    }
    return res.val
  }
  hasNext(){
    return this.stack.length>0
  }
}