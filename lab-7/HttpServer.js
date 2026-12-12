// Create a hello world webapp using “http” core module in NodeJS. 

const http= require('http')

const server= http.createServer((req,res)=>{
    // res.write('Hello World....')
    // res.end()
    if(req.url==='/favicon.ico'){
        res.end()
        return;
    }
    console.log("Refresh",req.url)
     res.end('hiii..')
})

server.listen(3001,()=>{
    console.log('server started at @3001')
})