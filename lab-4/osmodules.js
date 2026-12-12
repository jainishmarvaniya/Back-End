const os= require('os');

//prog 1: Write a program that prints: (A) 
// • Operating system name 
// • Release version 
// • Platform 
// • Architecture 

// console.log("System Name: ",os.type());
// console.log("System Version: ",os.release());
// console.log("Platform: ",os.platform());
// console.log("System Architecture: ",os.arch());

//prog 2:  Write a program that prints the total memory and free memory in GB 

// function convertBytesTogb(bytes){
//     return bytes/(1024*1024*1024); //first 1024 kb na,second mb na ,third gb na
// }

// console.log("Total Memory(GB): ",convertBytesTogb(os.totalmem()).toFixed(2));
// console.log("Free Memory(GB): ",convertBytesTogb(os.freemem()).toFixed(2));

//prog 3: Write a Node.js program that prints details about the currently logged-in user in operating system.

// console.log("User Info: ",os.userInfo());

//prog 4: Write a program that prints how long the system has been running (uptime) in seconds and in hours.

// console.log("System uptime(in seconds): ",os.uptime());
// console.log("System uptime(in hours): ",(os.uptime()/3600).toFixed(2));

//prog 5: Write a Node.js program that prints: (B) 
// • Number of CPU cores 
// • Model name of each core 
// • Network interface details 

const cpus= os.cpus();
console.log("CPU Information: ",cpus);
console.log("Number of CPU cores: ",cpus.length);

cpus.forEach((core,index)=>{
     console.log(`core ${index+1}: `,core.model);
})

const network= os.networkInterfaces();
console.log("Network Information: ",network);


