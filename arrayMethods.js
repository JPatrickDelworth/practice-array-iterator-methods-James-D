/*
Instructions
    Complete each of the following tasks by writing code to manipulate the provided arrays. 
    Your solution should only use the array methods covered in the lesson: .push(), .pop(), 
    .unshift(), .shift(), .includes(), .indexOf(), .lastIndexOf(), .concat(), .slice(), 
    .splice(), .sort(), and .reverse(). Submit the final version of the arrays as specified 
    after each task.

Tasks

Task 1: Adding and Removing Elements
    1. Start with the array: let fruits = ["apple", "banana", "cherry"];
    2. Add "orange" to the end of the array.
    3. Remove the first element.
    4. Add "grape" to the beginning of the array.
    5. Submit the final fruits array.

    Expected Output: ["grape", "banana", "cherry", "orange"]

Task 2: Query and Acess
    1. Start with the array: let colors = ["red", "blue", "green", "blue", "yellow"];
    2. Check if "blue" is in the array (using .includes()).
    3. Find the first index opf "blue" (using .indexOf()).
    4. Find the last index of "blue" (using .lastIndex()).

    Submit the results as an array in the following format: [includesResult, firstIndex, lastIndex]
    Expected Output: [true, 1, 3]

Task 3: Combining Arrays
    1. Start with these two arrays:
        let teamA = ["Alice", "Bob"];
        let teamB = ["Charlie", "Diana"];
    2. Combine the two arrays into a single array called allTeams.
    3. Add "Eve" to the end of the combined array.
    4. Submit the final allTeams array.

    Expected Output: ["Alice", "Bob", "Charlie", "Diana", "Eve"]

Task 4: Extracting and Splicing
    1. Start with the array: let numbers = [10, 20, 30, 40, 50];
    2. Use .slice() to create a new array called middleNumbers containing only the second and third elements.
    3. Use .splice() to remove the two last elements from the original array and add 60 and 70 in their place.
    4. Submit both the middleNumbers and modified numbers arrays.

    Expected Output:
        middleNumbers: [20, 30]
        numbers: [10, 20, 30, 60, 70]
Task 5: Sorting and Reversing
    1. Start with the array: let scores = [85, 70, 95, 60, 75];
    2. Sort the scores in ascending order.
    3. Reverse the sorted array.
    4. Submit the final scores array.

    Expected Output: [95, 85, 75, 70, 60]
*/


//Task 1

let fruits = ["apple", "banana", "cherry"];
fruits.push("orange");
fruits.shift();
fruits.unshift("grape");
console.log("\n",fruits);

//Task 2

let colors = ["red", "blue", "green", "blue", "yellow"];
let includesResult = colors.includes("blue");
let firstIndex = colors.indexOf("blue");
let lastIndex = colors.lastIndexOf("blue");

let task2Results = [includesResult, firstIndex, lastIndex];
console.log("\n", task2Results);

//Task 3

let teamA = ["Alice", "Bob"];
let teamB = ["Charlie", "Diana"];
let allTeams = teamA.concat(teamB);
allTeams.push("Eve");
console.log("\n",allTeams);

//Task 4

let numbers = [10, 20, 30, 40, 50];
let middleNumbers = numbers.slice(1, 3);
numbers.splice(3, 3, 60, 70 );
console.log("\n",middleNumbers);
console.log(numbers);

//Task 5

let scores = [85, 70, 95, 60, 75];
scores.sort((a, b) => a - b).reverse();
console.log("\n",scores);