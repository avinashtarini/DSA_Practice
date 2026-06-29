const { sum, someOtherFunction } = require('./javascript')

test('Adds 2 numbers', () => {
  expect(sum(1, 2)).toBe(3)
})

// test('Anotther ', () => {
//   expect(someOtherFunction()).toBe('Check check')
// })
