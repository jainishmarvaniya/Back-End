const path= require('path');

//prog 1: Write a Node.js program that prints the directory name, file name, file extension, and full 
// path of the code file.

// console.log("Directory Name: ",__dirname);
// console.log("File Name: ",__filename);
// console.log("Base Name",path.basename(__filename));
// console.log("File Extension",path.extname(__filename));

//prog 2: Create a program that joins "users", "arjun", "documents", "project" into a single path using 
// path.join(). 

// console.log("Joined path: ",path.join("users","arjun","document","project"))

//prog 3:Write a program to fix the path="//folder//subfolder////file.txt" using path.normalize() and 
// display the clean normalised path. 

// const wrongpath= "//folder//subfolder////file.txt"
// const writepath= path.normalize(wrongpath);
// console.log("Write path is: ",writepath);

//prog 4:Write a program that checks whether the given path is absolute or relative paths.

// const check="users\arjun\documents\project"
// if(check.isAbsolute){
//     console.log("Absolute path");
// }
// else{
//     console.log("Relative path");
// }

//prog 5: Write a Node.js program that uses path.resolve() to convert "folder", "subfolder", "app.js" 
// into an absolute path. Print the final resolved path. 

const res1= path.resolve("folder","subfolder","app.js");
console.log("Resolve path is: ",res1);