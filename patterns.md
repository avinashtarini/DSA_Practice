# Patterns in DSA

## Sliding Window

- Think of: A window on a train that you move left or right to see different views.

- When to use: When the problem says `find the longest/shortest/sum/average of something in a list or array`, and everything is next to each other.

- Example Problem: `Find the max sum of 3 numbers in a row in a list`.
- Why use it: Instead of adding 3 numbers again and again, you can just slide the window and update your answer faster.

- When not to use: When numbers are not next to each other or you need to jump around.

## Two Pointers

- Think of: Two fingers moving on a paper – one from the start and one from the end.

- When to use: When the array is sorted and you’re asked to find pairs (like two numbers adding to 10).

- Why use it: It’s faster than checking every pair (saves time!).

- When not to use: When the list isn’t sorted or you need all pairs (not just one).

## Fast and Slow Pointers

- Think of: One friend walking and one running in a circle. If there’s a loop, the runner will catch the walker!

- When to use: To find loops in things like linked lists or to find the middle of a list.

- When not to use: When the list isn't circular or looped – it won’t be helpful.

## Prefix Sum

- Think of: Counting candies in a line so you don’t have to count them all again every time.

- When to use: When the problem wants the sum between two positions many times.

- Why use it: You can get the answer super fast instead of counting again and again.

- When not to use: If the list changes a lot or you only need to do it once.

## Hashing / Hash Map

- Think of: A magical notebook where you write names, and you can find out if you already wrote it or how many times.

- When to use: To quickly look up if you’ve seen something before or count things.

- Why use it: Looking up things in a hash map is super fast!

- When not to use: If you need to keep things in order – hash maps don’t do that well.

## Recursion + Backtracking

- Think of: Trying every path in a maze, and if you hit a wall, you go back and try a new one.

- When to use: When you need to try all ways to do something – like solving a puzzle.

- Why use it: It helps explore all options when the answer is hidden deep.

- When not to use: If the problem has a faster way or it gets too slow with too many paths.

## Binary Search

- Think of: Guessing a number between 1 and 100 – you check the middle and go left or right.

- When to use: When the list is sorted and you need to search quickly.

- Why use it: It cuts the problem in half again and again – super fast!

- When not to use: If the list isn’t sorted – it won’t work!

## Greedy

- Think of: Always picking the biggest candy first without thinking of the future.

- When to use: When you can make the best choice now and it leads to the best answer.

- Why use it: Simple and fast!

- When not to use: If picking now ruins your chances later (you might need dynamic programming).

## Dynamic Programming

- Think of: Remembering answers to small problems so you don’t solve them again.

- When to use: When a problem has overlapping subproblems and needs optimal choices (like climbing stairs with the fewest steps).

- Why use it: It avoids solving the same thing again and again.

- When not to use: If the problem doesn’t repeat or can be solved easily with another pattern.

## Graph/Tree Traversals (DFS, BFS)

- Think of: Exploring a haunted house (DFS = deep first, BFS = room by room).

- When to use: When working with family trees, maps, or connections.

- Why use it: You can visit all the places in a smart way.

- When not to use: If it’s just a straight list or array – no need for fancy traversal.
