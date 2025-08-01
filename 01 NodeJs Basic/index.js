// Import the required modules
const { log } = require("console"); // Import the log function from the console module
const fs = require("fs"); // Import the file system module to handle file operations
const os = require("os"); // Import the OS module to get system-related information

// Retrieve the current user's information
let user = os.userInfo(); // Get user information using the os module
console.log(user); // Log the entire user object to the console
console.log(user.username); // Log only the username property of the user object

// Append a message to a file named "New.js"
fs.appendFile(
  "index2.js",
  "console.log(" + user.username + ")\n",
  () => console.log("File Created") // Log a message to the console once the file operation is complete
);



// Import the required module from the local file 'note.js'
const AddFile = require("./note.js"); 

// Call the 'addNumber' function from the imported module with arguments 2 and 10
let newAddNum = AddFile.addNumber(2, 10);

// Log the result of the 'addNumber' function to the console
console.log(newAddNum);


