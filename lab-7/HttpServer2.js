//Create a webapp with 5 pages like about, contact etc.. using “http” core module in NodeJS. \

const http= require('http')

const server= http.createServer((req,res)=>{
    // res.write('Hello World....')
    // res.end()
    if(req.url=='/favicon.ico'){
        res.end()
        return;
    }
    if(req.url=='/home'){
        res.end('This is Home page...')
    }
    else if(req.url=='/about'){
        res.end("This is About page...")
    }
    else if(req.url=='/contact'){
        res.end("This is Contact page...")
    }
    else if(req.url=='/payment'){
        res.end("This is payment page...")
    }
    else{
        res.end("This is Login page...")
    }
    console.log("Refresh",req.url)
})

server.listen(3001,()=>{
    console.log('server started at @3001')
})