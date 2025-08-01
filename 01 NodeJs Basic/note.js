// Log a message to the console indicating that the file is loaded
console.log("New File loaded");

// Declare an array with some initial values
let myarr = [1, 2, 3, 4];

// Define a function that takes two arguments and returns their sum
const addNumber = function (a, b) {
  return a + b;
};

// Export the array and the function so they can be used in other files
module.exports = {
  myarr,
  addNumber,
};
