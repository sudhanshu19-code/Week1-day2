// 1. Global variable
let genderType = "male";

// 2. Function
function printGender() {
    // 3. Function-scoped variable using 'let'
    let color = "brown";

    // 4. If-condition checking if genderType starts with "female"
    if (genderType.startsWith("female")) {
        // 5. 'var' is function-scoped, 'let' is block-scoped
        var age = 30;
        let color = "pink";
        console.log("Inside if-block color:", color);
    }

    // 6. Outside the if-block (still inside the function)
    console.log("Outside if-block age:", age);
    console.log("Outside if-block color:", color);
}

// 7. Call the function and print global variable
printGender();
console.log("Global genderType:", genderType);