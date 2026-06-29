// require('./seasonone/blocking.js')

// function majorityElement(nums) {
//   const data = nums.reduce((prevobj, curr) => {
//     if (prevobj?.[curr]) {
//       return (prevobj = { ...prevobj, [curr]: prevobj?.[curr] + 1 })
//     } else {
//       return (prevobj = { ...prevobj, [curr]: 1 })
//     }
//   }, {})
//   console.log(data)
// }

// majorityElement([2, 2, 1, 1, 1, 2, 2])
// majorityElement([3, 2, 3])

const readline = require('readline')

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
})

console.log(rl.input)

rl.question('', (age) => {
  console.log('Age is ' + age)
})

rl.on('line', (age, second) => {
  console.log(`Age received by the user: ${age}`)
  console.log(second, 'Second')
})

rl.write('Delete this!')
// Simulate Ctrl+U to delete the line written previously
rl.write(null, { ctrl: true, name: 'u' })
