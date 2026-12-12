//Demonstrate the use of middleware in Express.
//middelware:- middleware is a function runs between the request and response.
//req->middleware->route->res

// built-in middleware
// app.use(express.json()); // Parse JSON request bodies

const express= require('express');
const app= express();

// Simple middleware
const simplemiddleware= (req,res,next)=>{
    console.log('Middleware executed');
    console.log('Request URL:', req.url);
    next();   // Call next() to pass control to the next middleware or route handler
}

// app.use(simplemiddleware); if you want to apply middleware all routes write app.use() 

app.get('/',simplemiddleware,(req,res)=>{
    res.send('Home Page');
})

app.get('/about',(req,res,next)=>{
    res.send('About Page');
    next();
})
app.listen(3000,()=>{
    console.log('Server is running on port 3000');
})

// Route-level middleware
function routrelevelmiddleware(req,res,next){
   if(req.query.name==='true'){
         next();
   }
   else{
        res.send('Access Denied');
   }
}

app.get('/admin',(req,res,next)=>{
    // if(req.query.name==='true'){
    //     res.send('Welcome Admin');
    // }
    // else{
    //     res.send('Access Denied');
    // }
    routrelevelmiddleware(req,res,next);
    res.send('Welcome Admin');
}) 