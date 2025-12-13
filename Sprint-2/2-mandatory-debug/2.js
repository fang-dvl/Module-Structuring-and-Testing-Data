// Predict and explain first...The function wants to convert the number num into a string and return the last character.

// Predict the output of the following code:
// =============> Write your prediction here:It will return an error because you can't pass the arguments to the function since it has no parameter.

// const num = 103;

// function getLastDigit() {
//   return num.toString().slice(-1);
// }

// console.log(`The last digit of 42 is ${getLastDigit(42)}`);
// console.log(`The last digit of 105 is ${getLastDigit(105)}`);
// console.log(`The last digit of 806 is ${getLastDigit(806)}`);

// Now run the code and compare the output to your prediction
// =============> write the output here:The last digit of 42 is 3; The last digit of 105 is 3; The last digit of 806 is 3
// Explain why the output is the way it is
// =============> write your explanation here: the output of the function is always 3 because the function getLastDigit does not take any parameters and always converts the constant num (which is 103) to a string and returns the last character.
// Finally, correct the code to fix the problem
// =============> write your new code here

function getLastDigit(num) {
  return num.toString().slice(-1);
}

console.log(`The last digit of 42 is ${getLastDigit(42)}`);
console.log(`The last digit of 105 is ${getLastDigit(105)}`);
console.log(`The last digit of 806 is ${getLastDigit(806)}`);

// This program should tell the user the last digit of each number.
// Explain why getLastDigit is not working properly - correct the problem
  //  Because it declared num as a constant outside the function.