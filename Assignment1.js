// CISC 3130 – Homework 1
// Abdullah Radoncic

function findMax(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) max = arr[i];
  }
  return max;
}
//Time: O(n)
//For findMax, the loop checks the element once each iteration does constant work,
//so the total grows linearly with 'n'.

function hasDuplicates(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) return true;
    }
  }
  return false;
}
//Time: O(n^2)
//For hasDuplicates, the nested loops each iterate n times in the worst case.
//Thus the total work grows quadratically with n.

function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}
//Time: O(log n)
//for binarySearch, each iteration halves the search space,
//so the total number of iterations grows logarithmically with n.

function threeSum(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      for (let k = j + 1; k < arr.length; k++) {
        if (arr[i] + arr[j] + arr[k] === target) {
          return [i, j, k];
        }
      }
    }
  }
  return null;
}
//Time: O(n^3)
//For threeSum, the three nested loops each iterate n times in the worst case.
//Thus the total work grows cubically with n.

function fib(n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}
//Time: O(2^n)
//for function fib, each call to the function generates two more calls,
//leading to an exponential growth in the number of calls with n.

function sumAndDouble(arr) {
  let sum = 0;
  for (let x of arr) sum += x; // O(n)

  let doubled = [];
  for (let x of arr) doubled.push(x * 2); // O(n)

  return { sum, doubled };
}
//Time: O(n)
//for sumAndDouble, each loop iterates n times doing constant work,
//so the total work grows linearly with n.


//Now for 2 functions with specificied time complexities:
//the first one is O(1) and the second one is O(n^2)

function getLast(arr) {
  return arr[arr.length - 1];
}
//Time: O(1)
//Accessing an array element by index takes constant time,
//regardless of the size of the array.

function countEqualPairs(arr) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) count++;
    }
  }
  return count;
}
//Time: O(n^2)
//The nested loops each iterate n times in the worst case.
//Thus the total work grows quadratically with n.