const express = require('express');
const mongoose = require('mongoose');

const app= express();

mongoose.connect('mongodb://localhost:27017/library')
.then(()=> console.log('librarian MongoDB connected'))
.catch(err => console.log(err));

app.use(express.json());

const librarianSchema = new mongoose.Schema({
    name:String,
    employeeId:String,
    email:String,
});

const Book = mongoose.model('Book',librarianSchema);

app.get('/librarians', async(req,res)=>{
    try{
        const librarians = await Book.find();
        res.json(librarians);
    }catch(err){
        res.status(500).send(err);
    }
})

app.get('/librarian/:id', async(req,res)=>{
    try{
        const librarian = await Book.findById(req.params.id);
        res.json(librarian);
    }catch(err){
        res.status(500).send(err);
    }
})

app.post('/add/librarian', async(req,res)=>{
    try{
        const newLibrarian = new Book(req.body);
        const savedLibrarian = await newLibrarian.save();
        res.json(savedLibrarian);
    }
    catch(err){
        res.status(500).send(err);
    }
})

app.put('/update/librarian/:id', async(req,res)=>{
    try{
        const updatedLibrarian = await Book.findByIdAndUpdate(req.params.id, req.body, {new:true});
        res.json(updatedLibrarian);
    }
    catch(err){
        res.status(500).send(err);
    }
})

app.delete('/delete/librarian/:id', async(req,res)=>{
    try{
        const deletedLibrarian = await Book.findByIdAndDelete(req.params.id);
        res.json(deletedLibrarian);
    }
    catch(err){
        res.status(500).send(err);
    }
})

app.listen(3000,()=>{
    console.log('Server is running on port 3000');
})