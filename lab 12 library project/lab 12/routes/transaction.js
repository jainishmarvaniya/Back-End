const express=require("express")
const transactionRouter=express.Router()

const transactionmodel=require("../models/transactionmodel")

const bookmodel=require("../models/bookmodel")

transactionRouter.post("/issue",async(req,res)=>{
    try{
        const{userId,bookId,Quantity}=req.body
        if(Quantity<=0){
            return res.status(400).json({message:"Quantity nust be greter than 0"})
        }
        const book = await bookmodel.findById(bookId);
        if(!book){
            return res.status(404).json({message:"Book not found"})
        }
        if(book.BQuantity< Quantity){
            return res.status(400).json({message:"not enough book"})
        }
        const transaction=await transactionmodel.create({userId,bookId,Quantity})

        bookmodel.BQuantity-=Quantity
        await book.save()

        return res.status(201).json({message:"book issued successfully",transaction})

    }catch (error) {
    res.status(500).json({ error: error.message });
  }
})

transactionRouter.post("/return",async(req,res)=>{
    try{
        const{transactionId}=req.body
        const transaction=await transactionmodel.findById(transactionId)
        if(!transaction || transaction.status==="RETURNED"){
            return res.status(400).json({message:"Invalid Transaction"})
        }
        transaction.status="RETURNED"
        transaction.returnDate=new Date()
        await bookmodel.save()
        await bookmodel.findByIdAndUpdate(transaction.bookId,{
            $inc:{BQuantity:transaction.Quantity}
        })
        
        res.json({message:"book Returned successfully"})

    }catch (error) {
    res.status(500).json({ error: error.message });
  }
})

module.exports=transactionRouter