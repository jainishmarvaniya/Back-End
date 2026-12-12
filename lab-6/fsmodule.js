const fs=require('fs')

//prog 1):Write a Node.js program that uses fs.readFile() to read a file named data.txt asynchronously 
// and print its content on the console.

// fs.readFile('data.txt','utf8',(err,data)=>{
//     if(err){
//         console.log('Error reading file:',err);
//     }
//     else{
//         console.log('File content:',data);
//     }
// })

// prog 2):Use fs.readFileSync() to read info.txt and print the content, Compare execution with the 
// asynchronous version.

// const data=fs.readFileSync('data.txt','utf8');
// console.log('File content(sync):',data);
// try{
//     const data=fs.readFileSync('data.txt','utf8');
//     console.log('File content(sync):',data);
// }
// catch(err){
//     console.log('Error reading file(sync):',err);
// }

// console.log('File content(sync):',data);

// prog 3): Create a program that writes the text into a file named output.txt.

// fs.writeFile('output.txt','This is some sample text written to the file.',(err)=>{
//     if(err){
//         console.log('Error writing to file:',err); 
//     }
//     else{
//         console.log('File written successfully.');
//     }
// });

//prog 4): Create a program that appends the text into a file named output.txt.

// fs.appendFile('output.txt','\nThis is apppended text.',(err)=>{
//     if(err){
//         console.log('Error appending to file:',err);
//     }
//     else{
//         console.log('Text appended successfully.');
//     }
// })

//prog 5): Write a program to delete a file named temp.txt using fs.unlink() and display success or error.

// fs.unlink('temp.txt',(err)=>{
//     if(err){
//         console.log("Error to deleting File:",err)
//     }
// })

// prog 6):Write a program that creates a folder named my-data using fs.mkdir(). If the folder already 
// exists, show an appropriate message.

// fs.mkdir('my-data',(err)=>{
//     if(err){
//         if(err.code==='EEXIST'){
//             console.log('Folder already exists.');
//         }
//         else{
//             console.log('Error creating folder:',err);
//         }
//     }
//     else{
//         console.log('Folder created successfully.');
//     }
// })

// prog 7): Write a program to list all files in a folder called documents/ using fs.readdir() and print the 
// file names one by one.

// fs.readdir('my-data',(err,files)=>{
//     if(err){
//         console.log('Error reading directory:',err);
//     }
//     else{
//         files.forEach(file=>{
//             console.log('File:',file);
//         });
//     } 
// })

// prog 8):Write a program that copies a file named source.txt to a new file named backup.txt using 
// fs.copyFile().
            //exist file  copyfile
// fs.copyFile('demo.txt','data.txt',(err)=>{
//     if(err){
//         console.log('Error copying file:',err);
//     }
//     else{
//         console.log('File copied successfully.');
//     }
// })

// prog 9):Write a program that checks if the file config.json exists in the current directory using 
// fs.existsSync() and prints the result.

// if(fs.existsSync('config.json')){
//     console.log('config.json exists.');
// }
// else{
//     console.log('config.json does not exist.');
// }

// prog 10): Write a program using fs.watch() to monitor changes in watchme.txt. Whenever file content 
// changes, print: “File Changed”.

fs.watch('demo.txt',(evenType)=>{
    if(evenType==='change'){
        console.log('File Changed');
    }
    else{
        console.log('Some other event:',evenType);
    }

})
console.log("file watch started");