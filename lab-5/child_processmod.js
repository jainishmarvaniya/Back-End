//prog 1: Write a Node.js program using child_process.exec() to run the shell command to check the 
// current version of node.

// const child_process = require('child_process');

// const {exec}= child_process;

// child_process.exec('node -v', (error, stdout) =>{
//     if (error) {
//         console.error(`exec error: ${error.message}`);
//     }
//     else{
//         console.log(`Node.js version: ${stdout}`);
//     }
// }) 

//prog 2: Write a program that uses child_process.spawn() to run the command to print files and 
// folders of current directory. 

const cmd= child_process.spawn('cmd',["/c","dir"]);
cmd.stdout.on('data', (data) =>{
    console.log(`Output: ${data}`);
});
cmd.stderr.on('data', (data) =>{
    console.error(`Error: ${data}`);
});

// prog 3: Write a program to print current working directory using nodes. 

console.log("current working directory:", process.cwd());
