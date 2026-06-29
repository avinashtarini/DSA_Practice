class Node {
  constructor(value) {
    this.value = value
    this.left = null
    this.right = null
  }
}

class BinaryTree {
  constructor() {
    this.root = null
  }

  insert(value) {
    let newNode = new Node(value)

    if (!this.root) {
      this.root = newNode
      return
    }

    this._insertNode(this.root, newNode)
  }

  _insertNode(currentNode, newNode) {
    if (newNode.value < currentNode.value) {
      if (!currentNode.left) currentNode.left = newNode
      else this._insertNode(currentNode.left, newNode)
    } else {
      if (!currentNode.right) currentNode.right = newNode
      else this._insertNode(currentNode.right, newNode)
    }
  }

  search(value) {
    return this._searchValue(this.root, value)
  }

  _searchValue(node, value) {
    if (!node) return false
    if (value === node.value) return true
    else if (value < node.value) return this._searchValue(node.left, value)
    else return this._searchValue(node.right, value)
  }

  delete(value) {
    this.root = this._removeValue(this.root, value)
  }

  _removeValue(node, value) {
    if (!node) return null

    if (value < node.value) {
      node.left = this._removeValue(node.left, value)
      return node
    } else if (value > node.value) {
      node.right = this._removeValue(node.right, value)
      return node
    } else {
      if (!node.left && !node.right) return null
      if (!node.left) return node.right
      if (!node.right) return node.left

      let minNode = this._minNode(node.right)
      node.value = minNode.value
      node.right = this._removeValue(node.right, minNode.value)
      return node
    }
  }

  _minNode(node) {
    while (node.left) node = node.left
    return node
  }
}

const tree = new BinaryTree()
tree.insert(8)
tree.insert(3)
tree.insert(10)
tree.insert(1)
tree.insert(6)
tree.insert(4)
tree.insert(7)
tree.insert(14)
tree.insert(13)

console.log('------DEPTH FIRST SEARCH APPROACH------')
console.log('----IN ORDER (LEFT,ROOT,RIGHT)---')

function inOrder(node) {
  if (!node) return
  inOrder(node.left)
  console.log(node.value)
  inOrder(node.right)
}

inOrder(tree.root)

console.log('----PRE ORDER (ROOT,LEFT,RIGHT)-----')
function preOrder(node) {
  if (!node) return
  console.log(node.value)
  preOrder(node.left)
  preOrder(node.right)
}

preOrder(tree.root)

console.log('-------POST ORDER (LEFT,RIGHT,ROOT)------')
function postOrder(node) {
  if (!node) return
  preOrder(node.left)
  preOrder(node.right)
  console.log(node.value)
}

postOrder(tree.root)

console.log('------BREATH FIRST APPROACH------------')

function bfs(root) {
  if (!root) return
  let queue = [root]

  while (queue.length > 0) {
    let node = queue.shift()
    console.log(node.value)
    if (node.left) queue.push(node.left)
    if (node.right) queue.push(node.right)
  }
}

bfs(tree.root)
