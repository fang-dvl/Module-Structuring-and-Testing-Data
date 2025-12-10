const penceString = "399p";

const penceStringWithoutTrailingP = penceString.substring(
  0,
  penceString.length - 1
);
// selects all characters except the last one (the "p")
const paddedPenceNumberString = penceStringWithoutTrailingP.padStart(3, "0"); 
// ensures at least 3 characters, adding leading zeros if necessary
const pounds = paddedPenceNumberString.substring(
  0,
  paddedPenceNumberString.length - 2
);
// select the first letter until the last 2 letters

const pence = paddedPenceNumberString
  .substring(paddedPenceNumberString.length - 2)
  .padEnd(2, "0");
// select the last 2 letters and ensure it has 2 characters by adding trailing zero if necessary
console.log(`£${pounds}.${pence}`);
// outputs the price in pounds format

// This program takes a string representing a price in pence
// The program then builds up a string representing the price in pounds

// You need to do a step-by-step breakdown of each line in this program
// Try and describe the purpose / rationale behind each step

// To begin, we can start with
// 1. const penceString = "399p": initialises a string variable with the value "399p"
