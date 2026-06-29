const fs = require('node:fs')
const http = require('http')
console.log('started')
let a = 100000000
let b = 1000000

fs.readFile('./text.text', 'utf8', () => {
  console.log('read file')
})

setTimeout(() => {
  console.log('Printed after 5 seconds')
}, [5000])

function product() {
  return a * b
}

const c = product()

console.log('Multiplication :' + c)
