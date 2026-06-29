function sum(a, b) {
  return a + b
}

function someOtherFunction() {
  return 'Check check'
}

const p1 = new Promise((resolve, reject) => {
  setTimeout(() => resolve('first Promise!' + new Date() + 'time'), 8000)
})

const p2 = new Promise((resolve, reject) => {
  resolve('second promise!' + new Date() + 'time')
})

function check() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(
        'This is dependent on ' + 'content' + ' resolved at ' + new Date()
      )
    }, 4000)
  })
}

async function nonSyncFunction(params) {
  try {
    const firstPromise = await p1
    console.log(firstPromise, new Date())
    console.log('jelll')
    console.log('siuhcsiuhciushviusvh')
    const secondPromise = await p2
    console.log(secondPromise, new Date())
    const third = await check()
    console.log('After third promise', third)
  } catch (error) {
    console.log(error, 'error')
  }
}

// await nonSyncFunction()


module.exports = { sum, someOtherFunction }
