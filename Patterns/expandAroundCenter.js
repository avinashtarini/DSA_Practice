function expandFromCenter(s, left, right) {
  while (left > 0 && right < s.length && s[left] === s[right]) {
    left--
    right++
  }
  // Built in method that return string from start to end
  return s.substring(left + 1, right)
}

function longestSubString(s) {
  let longest = ''

  for (let i = 0; i < s.length; i++) {
    let odd = expandFromCenter(s, i, i)
    let even = expandFromCenter(s, i, i + 1)
    console.log(odd, '=> ODD', i)
    console.log(even, '=> EVEN', i)
    if (odd.length > longest.length) longest = odd
    if (even.length > longest.length) longest = even
  }

  console.log(longest, 'ans')
}

longestSubString('aabbbababbakjcakjcakjbcakjcbakjbvababbbaaa')
