const mongoose=require("mongoose")

const transactionSchema=new mongoose.Schema(
    {
        userId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"users",
            required:true,
        },
        bookId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"books",
            required:true,
        },
        Quantity:{
            type:Number,
            required:true,
            min:1,
        },
        issueDate:{
            type:Date,
            default:Date.now,
        },
        returnDate:{
            type:Date,
            default:null,
        },
        status:{
            type:String,
            enum:["ISSUED","RETURNED"],
            default:"ISSUED",
        },
    },
    {timestamps:true},
        { collection: 'transaction' })
 module.exports=mongoose.model("Transaction",transactionSchema)
