// Assigment 7 -ProblemSolving


// Write a function that takes a string and returns it reversed.


function reversedString(str) {
    let result = ''
    for (let i = str.length - 1; i >= 0; i--) {
        result += str[i]
    }
    return result
}


console.log('This is the text result of reversedString function')

console.log(reversedString('hello'))


// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.

function vowelsCount(str) {
    let count = 0

    for (let i = 0; i < str.length; i++) {
        if (str[i] === 'a' || str[i] === 'A' ||
            str[i] === 'e' || str[i] === 'E' ||
            str[i] === 'i' || str[i] === 'I' ||
            str[i] === 'o' || str[i] === 'O' ||
            str[i] === 'u' || str[i] === 'U') {
            count++
        }
    }

    return count
}

console.log('This is the test result of vowelsCount')
console.log(vowelsCount('programming'))





// Write a function that checks if a string is a palindrome (reads the same forward and backward).


function isPalindrome(str) {


    let index = 0

    for (let i = str.length - 1; i >= 0; i--) {


        if (str[index] !== str[i]) {
            return false
        }
        index++

    }
    return true

}

console.log('This is the text result of isPalindrome function')
console.log(isPalindrome('madam'))
console.log(isPalindrome('hello'))




// Write a function that takes an array of numbers and returns the largest number.

function largestNumber(arr) {
    let largest = arr[0]
    for (let i = 0; i < arr.length; i++) {
        arr[i] > largest ? largest = arr[i] : largest

    }

    return largest
}

console.log('This is the text result of largestNumber  function')
console.log(largestNumber([5, 1, 9, 3]))


// Write a function that removes all duplicate numbers from an array.

function removeDuplicate(arr) {


    let exist = {}
    let result = []
    for (let i = 0; i < arr.length; i++) {
        if (!exist[arr[i]]) {
            exist[arr[i]] = true
            result[result.length] = arr[i]
        }

    }
    return result
}
console.log('This is the text result of removeDuplicate function')
console.log(removeDuplicate([1, 2, 2, 3, 4, 4]))



// Write a function that returns the sum of all numbers in an array.

function totalSum(arr) {

    let result = 0
    for (let i = 0; i < arr.length; i++) {
        result += arr[i]
    }

    return result
}
console.log('This is the text result of totalSum  function')

console.log(totalSum([1, 2, 3, 4]))




// Write a function that returns all even numbers from a given array.

function evenNumber(arr) {
    let result = []
    for (let i = 0; i < arr.length; i++) {
        arr[i] % 2 == 0 ? result.push(arr[i]) : ''
    }

    return result
}
console.log('This is the text result of evenNumber function')
console.log(evenNumber([1, 2, 3, 4, 5, 6]))


// Write a function that capitalizes the first letter of each word in a string.

function capitalize(str) {
  let words = str.split(' ');
  for (let i = 0; i < words.length; i++) {
    if (words[i]) {
      words[i] = words[i][0].toUpperCase() + words[i].slice(1);
    }
  }
  return words.join(' ');
}

console.log('This is the text result of capitalize function')
console.log(capitalize("hello world")); 






// Write a function that calculates the factorial of a number using a loop.

function factorila(n) {
    if (n < 0) return undefined
    if (n == 0) return 1

    let result = 1
    for (let i = 1; i <= n; i++) {
        result *= i
    }
    return result
}
console.log('This is the text result of factorial function')
console.log(factorila(5))



// Write a function that prints numbers from 1 to 20.
// PingPong Challange

function pingPong() {

    for (let i = 1; i <= 20; i++) {
        i % 3 === 0 && i % 5 === 0
            ? console.log('PingPong')
            : i % 3 === 0
                ? console.log('Ping')
                : i % 5 === 0
                    ? console.log('Pong')
                    : console.log(i);
    }

}

console.log('This is the text result of pingPong function')
pingPong()