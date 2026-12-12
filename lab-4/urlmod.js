const url= require('url');


const http= require('http');

const server= http.createServer((req,res)=>{
    const path= "http://darshan.com/abc.js?name=jainish&pass=marvaniya";
    const req1= url.parse(path,true);

     res.setHeader('Content-Type','text/html');
    //  res.write("helllo world<br/>");
    //  res.write("jainish here");

    // if(req.url==='/aboutus'){
    //     res.write("<h1>This is about us page</h1>");
    // }
    // else if(req.url==='/contactus'){
    //     res.write("<h1>This is contact us page</h1>");
    // }
    // else{
    //     res.write("<h1>This is home page</h1>");
    // }
    
    if(req1.query.name==='jainish' && req1.query.pass==='marvaniya'){
        res.write("<h1>Welcome jainish</h1>");
    }
    else{
        res.write("<h1>Invalid user</h1>");
    }
     res.end();
})

server.listen(3000,()=>{
    console.log("Server is running on port 3000");
})
