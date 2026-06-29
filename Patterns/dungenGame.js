function findMinHealth(dungeon) {
  let rows = dungeon.length
  let cols = dungeon[0].length

  let healthTable = Array.from({ length: rows + 1 }, () =>
    Array(cols + 1).fill(Infinity)
  )
  healthTable[rows - 1][cols] = 1
  healthTable[rows][cols - 1] = 1

  for (let i = rows - 1; i >= 0; i--) {
    for (let j = cols - 1; j >= 0; j--) {
      const minHealth = Math.min(healthTable[i + 1][j], healthTable[i][j + 1])
      healthTable[i][j] = Math.max(1, minHealth - dungeon[i][j])
    }
  }
  console.log(healthTable[0][0])
}

findMinHealth([
  [-2, -3, 3],
  [-5, -10, 1],
  [10, 30, -5],
])

function cherryPickup(grid) {}
