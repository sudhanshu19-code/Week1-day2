// 1. Create the function that takes a number as a parameter
function isOddOrEven(number) {
    // 2. Check if the number is divisible by 2 using the modulus operator (%)
    if (number % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}

// 3. Declare and initialize a variable
let inputNumber = 7;

// 4. Call the function and print the result
let result = isOddOrEven(inputNumber);
console.log(inputNumber + " is " + result);