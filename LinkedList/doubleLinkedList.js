class Node {
  constructor(value) {
    this.value = value
    this.prev = null
    this.next = null
  }
}

class DoubleLinkedList {
  constructor() {
    this.head = null
    this.tail = null
    this.length = 0
  }

  print() {
    let current = this.head
    let result = ''

    while (current !== null) {
      result += current.value + ' <-> '
      current = current.next
    }

    console.log('Double Lined List :- ' + result + null)
  }

  push(value) {
    let newNode = new Node(value)
    if (!this.head) {
      this.head = newNode
      this.tail = newNode
    } else {
      this.tail.next = newNode
      newNode.prev = this.tail
      this.tail = newNode
    }

    this.length++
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
      this.head.prev = null
      this.length--
      if (this.length === 0) this.tail = null
      return
    }

    let current = this.head

    while (current.next && current.next.value !== value) {
      current = current.next
    }

    if (current.next) {
      let prev = current.pre
      current.next = current.next.next
      current.prev = prev
      this.length--
      if (!current.next) this.tail = current
    }
  }

  hasLoop() {
    let slow = this.head
    let fast = this.head

    while (fast && fast.next) {
      slow = slow.next
      fast = fast.next.next

      if (slow === fast) {
        return true
      }
    }

    return false
  }

  makeLoop() {
    this.head.prev = this.tail
    this.tail.next = this.head
  }
}

const list = new DoubleLinkedList()

list.print()

list.push(10)

list.print()

list.push(20)

list.print()

list.push(30)

list.print()

list.addAtFirst(22)

list.print()

list.delete(10)

list.print()

console.log(list.hasLoop())

list.makeLoop()

console.log(list.hasLoop())
