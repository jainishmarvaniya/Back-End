//Create a webapp in NodeJS which reads ƒiles like about.txt, contact.txt and display it using http core module.
const fs= require('fs');
const http= require('http')

http.createServer((req,res)=>{
    if(req.url==='/about'){
        res.write(fs.readFileSync("about.txt","utf8"))
    }
    else if(req.url==='/contact'){
        res.write(fs.readFileSync("contact.txt","utf8"))
    }
    else{
        res.write("This is Home page...")
    }
    res.end()
      
})
.listen(3001,()=>{
    console.log("Server started @3001")
})
