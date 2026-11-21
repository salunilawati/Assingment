// Task 2:
// Write a JavaScript function to find the largest number in an array given as the parameter. (Use arrow function).


const findLargest = (arr) => {
    let largest = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > largest) {
            largest = arr[i];
        }
    }

    return largest;
};

let numbers = [10, 25, 5, 40, 15];

console.log("Largest number:", findLargest(numbers));
  