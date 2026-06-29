class Node {
  constructor(value) {
    this.value = value
    this.next = null
  }
}

class LinkedList {
  constructor() {
    this.head = null
    this.tail = null
    this.length = 0
  }

  add(value) {
    const newNode = new Node(value)

    if (this.head === null) {
      this.head = newNode
      return
    }

    let currentPosition = this.head

    while (currentPosition.next !== null) {
      currentPosition = currentPosition.next
    }

    currentPosition.next = newNode
  }

  print() {
    let current = this.head
    let result = ''

    while (current !== null) {
      result += ' - ' + `${JSON.stringify(current)}`
      current = current.next
    }

    console.log('Linked List :- ' + result)
  }

  push(value) {
    let newNode = new Node(value)

    if (!this.head) {
      this.head = newNode
      this.tail = newNode
    } else {
      this.tail.next = newNode
      this.tail = newNode
    }
  }

  addAtFirst(value) {
    let newNode = new Node(value)
    if (!this.head) {
      this.head = newNode
      this.tail = newNode
    } else {
      newNode.next = this.head
      this.head = newNode
    }
  }

  delete(value) {
    if (!this.head) return null

    if (this.head.value === value) {
      this.head = this.head.next
      this.length--
      if (this.length === 0) this.tail = null
      return
    }

    let current = this.head

    while (current.next && current.next.value !== value) {
      current = current.next
    }
    console.log(current, 'value')
    if (current.next) {
      current.next = current.next.next
      this.length--
      if (!current.next) this.tail = current
    }
  }

  search(value) {
    let current = this.head
    let index = 0

    while (current) {
      if (current.value === value) return index
      current = current.next
      index++
    }

    return -1
  }

  reverse() {
    let prev = null
    let current = this.head
    this.tail = this.head

    while (current) {
      let next = current.next
      current.next = prev
      prev = current
      current = next
    }

    this.head = prev
  }

  convertArrayToLinkList(arr) {
    for (let i = 0; i < arr.length; i++) {
      this.push(arr[i])
    }
  }

  convertToArray() {
    let arr = []
    let current = this.head

    while (current) {
      arr.push(current.value)
      current = current.next
    }
    return arr
  }

  isPalindrome() {
    let current = this.head
    let slow = this.head
    let fast = this.head
    while (fast && fast.next) {
      slow = slow.next
      fast = fast.next.next
    }

    console.log(JSON.stringify(slow), 'SLOW')
    console.log(JSON.stringify(fast), 'FAST')
  }
}

const list = new LinkedList()
// list.convertArrayToLinkList([1, 2, 3, 5])
list.print()
list.push(20)
list.print()
list.push(25)

// list.addAtFirst(10)

list.print()

list.isPalindrome()

// // list.delete(25)

// list.print()

// console.log(list.search(25))

// list.reverse()

// list.print()

// console.log(list.convertToArray())
