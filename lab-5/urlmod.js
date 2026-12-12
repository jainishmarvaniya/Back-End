const url= require('url');

//prog 1:  Write a program that parses the given URL, Print protocol, hostname, pathname, and query 
// parameters separately.

const path="https://demo.com:3000/users/jainish?id='101'&name='jainish'"

const parsed= url.parse(path,true);

// console.log("Protocol is:",parsed.protocol);
// console.log("Host Name is:",parsed.hostname);
// console.log("Path Name is",parsed.pathname);
// console.log("Query parameter is:",parsed.query);
// console.log("Query parameter id:",parsed.query.id);
// console.log("Query parameter Name:",parsed.query.name);
// console.log("Port Number is:",parsed.port);

// prog 2: Create a new URL object with base, then append pathname and query, also print the final url.

const myurl = new URL("https://demo.com:3000");
myurl.pathname="/users/jainish";

myurl.searchParams.append("id",101);
myurl.searchParams.append("color","red");

console.log("Final path is:",myurl.toString());
