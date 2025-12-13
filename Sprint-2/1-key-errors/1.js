// Predict and explain first... It will return an error because the variable decimalNumber is declared twice in the same scope.

// Why will an error occur when this program runs?
// =============> Syntax error: Identifier 'decimalNumber' has already been declared.
// Try playing computer with the example to work out what is going on

// function convertToPercentage(decimalNumber) {
//   const decimalNumber = 0.5;
//   const percentage = `${decimalNumber * 100}%`;

//   return percentage;
// }

// console.log(decimalNumber);

// =============> Because the variable decimalNumber is declared twice in the same scope.
// Finally, correct the code to fix the problem
// =============> 
function convertToPercentage(decimalNumber) {

  const percentage = `${decimalNumber * 100}%`;

  return percentage;
}

console.log(convertToPercentage(0.5)); // expected output: "50%"