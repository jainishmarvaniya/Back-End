//Create and consume Restfull API using MongoDB, Express, ReactJS and NodeJS (MERN stack) 
// for library management system.
const express = require('express');
const mongoose = require('mongoose');

const app= express();

mongoose.connect('mongodb://localhost:27017/library')
.then(()=> console.log('book MongoDB connected'))
.catch(err => console.log(err));

app.use(express.json());

const bookSchema = new mongoose.Schema({
    title:String,
    author:String,
    description:String,
});

const Book = mongoose.model('Book', bookSchema);

app.get('/books', async(req,res)=>{
    try{
        const books = await Book.find();
        res.json(books);
    }catch(err){
        res.status(500).send(err);
    }
})

app.get('/book/:id', async(req,res)=>{
    try{
        const book = await Book.findById(req.params.id);
        res.json(book);
    }catch(err){
        res.status(500).send(err);
    }
})

app.post('/add/book', async(req,res)=>{
    try{
        const newBook = new Book(req.body);
        const savedBook = await newBook.save();
        res.json(savedBook);
    }
    catch(err){
        res.status(500).send(err);
    }
})

app.put('/update/book/:id', async(req,res)=>{
    try{
        const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, {new:true});
        res.json(updatedBook);
    }
    catch(err){
        res.status(500).send(err);
    }
})

app.delete('/delete/book/:id', async(req,res)=>{
    try{
        const deletedBook = await Book.findByIdAndDelete(req.params.id);
        res.json(deletedBook);
    }
    catch(err){
        res.status(500).send(err);
    }
})

app.listen(3000,()=>{
    console.log('Server is running on port 3000');
})