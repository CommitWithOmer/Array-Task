// Question 1
// Add 40 at the end Remove the first element

let arr1 = [10, 20, 30];
arr1.push(40);
arr1.shift();
console.log(arr1);

// Question 2
// Replace 15 with 99

let arr2 = [5, 10, 15, 20]
arr2[2] = 99;
console.log(arr2);

// Question 3
// Print all numbers using loop
// Print only even numbers

let nums = [1, 2, 3, 4, 5];
for(let n of nums)
{
    console.log(n);
}
for(let n of nums)
{
    if(n % 2 === 0){
        console.log(n);
    }
}

// Question 4
// Find total sum using loop (no reduce)
let nums1 = [10, 20, 30];

let sum = 0;
for(let n of nums1)
{
    sum += n;
}
console.log(sum);

// Question 5
// Create a new array multiply each by 2
let nums2 = [2, 4, 6];
let result2 = nums2.map(n => n*2)
console.log(result2);

// Question 6
// Get Number Greater than 25
let nums3 = [11, 22, 33, 44];
let result3 = nums3.filter(n => n > 25);
console.log(result3);

// Question 7
// Check if 30 exists (true/false)
let arr3 = [10, 20, 30, 40];
console.log(arr3.includes(30));

// Question 8
// Count How many Numbers are divisible by 7
let arr4 = [7, 14, 21, 28];
let count = 0;
for(let i = 0; i < arr4.length; i++)
{
    if(arr4[i] % 7 === 0)
    {
        count++;
    }
}
console.log(count);

// Question 9
// Create new array with Value doubled(use loop.not map)
let arr = [1, 2, 3];
let result = [];

for(let i = 0; i < arr.length; i++)
{
    result.push(arr[i]*2);
}
console.log(result);

// Question 10
// Get numbers > 20
// Multiply by 2
// Return New Array
let array = [10, 25, 30, 45, 50];

let newarray = array
               .filter(n=> n > 20)
               .map(n=>n*2);
console.log(newarray);
