// Predict and explain first...
//  =============> It returns an error because the variable str is declared twice in the function scope.

// call the function capitalise with a string input
// interpret the error message and figure out why an error is occurring
      // the error occurred in line 8 and it is a SyntaxError: Identifier 'str' has already been declared.
// function capitalise(str) {
  // let str = `${str[0].toUpperCase()}${str.slice(1)}`;
  // return str;
// }

// =============> a function parameter is itself also a variable declaration.
// =============> 
function capitalise(str) {
  str = `${str[0].toUpperCase()}${str.slice(1)}`;
  return str;
}
console.log(capitalise("hello")); // expected output: "Hello"