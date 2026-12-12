// Create a webapp in NodeJS which reads ƒles like about.txt, contact.txt and display it using expressJS.

const express= require('express')
const fs= require('fs');
const app= express();

app.get('/',(req,res)=>{
    fs.readFile('home.txt','utf8',(err,data)=>{
        if(err){
            res.status(404).send(err)
        }
        else{
            res.send(data)
        }
    })
})

app.get('/about',(req,res)=>{
    fs.readFile('about.txt','utf8',(err,data)=>{
        if(err){
            res.status(404).send(err)
        }
        else{
            res.send(data)
        }
    })
})

app.get('/contact',(req,res)=>{
    fs.readFile('contact.txt','utf8',(err,data)=>{
        if(err){
            res.status(404).send(err)
        }
        else{
             res.send(data)
        }
    })
})

app.listen(3000,()=>{
    console.log('Server is running on 3000')
})

