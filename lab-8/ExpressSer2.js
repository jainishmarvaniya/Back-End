// Create a webapp with 5 pages like about, contact etc.. using ExpressJS.

const express= require('express')

const app= express();

app.get('/',(req,res)=>{
    res.setHeader("content-type", "text/html");
    res.send('<table border="1"><tr><td>1</td><td>This is the Home Page</td></tr></table>');
})

app.get('/about',(req,res)=>{
    res.send('This is the About Page')
})

app.get('/contact',(req,res)=>{
    res.send('This is the Contact Page')
})

app.get('/services',(req,res)=>{
    res.send('This is the Services Page')
})

app.get('/products',(req,res)=>{
    res.send('This is the Products Page')
})

app.listen(3000,()=>{
    console.log('Server is running on 3000')
})
