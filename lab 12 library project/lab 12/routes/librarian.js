const express=require('express')
const librarianmodel=require('../models/librarianmodel')
const bcrypt=require('bcrypt');
const router=express.Router();


router.get('/',async(req,res)=>{
    try{
        const librarians=await librarianmodel.find()
        res.json({message:'Librarians fetched',allLibrarian:librarians})
    }
    catch(err){
        res.json({err})
    }
})

router.get('/:id',async(req,res)=>{
    try{
        const librarian=await librarianmodel.findById(req.params.id)
        if(!librarian){
          return res.json({message:'Librarian not found'})
        }
        res.json({message:'Librarian fetched',Librarians:librarian})
    }
    catch(err){
        res.json({err})
    }
})

router.post('/',async(req,res)=>{
    try{
        const{Lname,Lemail,Lpassword,Lphone}=req.body;
        const Hashpass=await bcrypt.hash(Lpassword,10)
        const newLibrarian=await librarianmodel.create(
            {Lname,Lemail,Lpassword:Hashpass,Lphone}
        )
        res.json({message:'Librarian Registred',newLibrarians:newLibrarian})
    }
    catch(err){
        res.json({err})
    }
})

router.put('/:id',async(req,res)=>{
    try{
        const librarian=await librarianmodel.findByIdAndUpdate(req.params.id,{$set:req.body},{new:true})
        if(!librarian){
           return res.status(404).json({message:'librarian not found'})
        }
        res.json({message:'librarian updated',UpdateLibrarian:librarian})
    }
    catch(err){
        res.json({err})
    }
})

router.delete('/:id',async(req,res)=>{
    try{
        const librarian=await librarianmodel.findByIdAndDelete(req.params.id)
        if(!librarian){
          return res.status(404).json({message:'librarian not found'})
        }
        res.json({message:'librarian deleted',DeleteLibrarian:librarian})
    }
    catch(err){
        res.json({err})
    }
})
 
module.exports=router
