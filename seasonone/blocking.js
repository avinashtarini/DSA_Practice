const crypto = require('crypto')
console.log('started')
let a = 100000000
let b = 1000000
// This is known as blocking
// Even though libuv handles these operations js engine will not continue to next line of code
// This is sync operation so this will block main thread
crypto.pbkdf2Sync('Some Password', 'salt', 50000000, 40, 'sha512')
console.log('after this')

// This is an async operation this will not block main thread
crypto.pbkdf2('Some Password', 'salt', 50000000, 40, 'sha512', (val) => {
  console.log('Key is generated')
})

setTimeout(() => {
  console.log('Printed after 5 seconds')
}, [5000])

function product() {
  return a * b
}

const c = product()

console.log('Multiplication :' + c)
