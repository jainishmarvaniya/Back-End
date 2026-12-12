const express=require('express')
const bookmodel=require('../models/bookmodel')
const bcrypt=require('bcrypt')
const router=express.Router();

router.get('/',async(req,res)=>{
    try{
        const books=await bookmodel.find()
        res.json({message:'books fetched',allbooks:books})
    }
    catch(err){
        res.json({err})
    }
})

router.get('/:id',async(req,res)=>{
    try{
        const book=await bookmodel.findById(req.params.id)
        if(!book){
          return res.json({message:'book not found'})
        }
        res.json({message:'book fetched',books:book})
    }
    catch(err){
        res.json({err})
    }
})

router.post('/',async(req,res)=>{
    try{
        const{Bname,Bprice,BAuthor_name,BQuantity}=req.body;
        const newbook=await bookmodel.create({Bname,Bprice,BAuthor_name,BQuantity})
        res.json({message:'book Registred',newbooks:newbook})
    }
    catch(err){
        res.json({err})
    }
})

router.patch('/:id',async(req,res)=>{
    try{
        const book=await bookmodel.findByIdAndUpdate(req.params.id,{$set:req.body},{new:true})
        if(!book){
           return res.status(404).json({message:'Book not found'})
        }
        res.json({message:'Book updated',UpdateBook:book})
    }
    catch(err){
        res.json({err})
    }
})

router.delete('/:id',async(req,res)=>{
    try{
        const book=await bookmodel.findByIdAndDelete(req.params.id)
        if(!book){
          return res.status(404).json({message:'book not found'})
        }
        res.json({message:'book deleted',Deletebook:book})
    }
    catch(err){
        res.json({err})
    }
})
 
module.exports=router
