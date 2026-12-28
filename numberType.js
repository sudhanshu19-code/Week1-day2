// 1. Create a function that takes a number as a parameter
function checkNumberType(number) {
    // 2. Use if / else if / else to check positive, negative, or zero
    if (number > 0) {
        return "Positive";
    } else if (number < 0) {
        return "Negative";
    } else {
        return "Neutral";
    }
}

// 3. Declare and initialize a variable
let inputNumber = -5;

// 4. Call the function and print the result
let result = checkNumberType(inputNumber);
console.log(inputNumber + " is " + result);