const express=require('express')
const mongoose=require('mongoose')
const dotenv=require('dotenv')
const cors=require('cors')
dotenv.config();
const app=express()
app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MongoURL).then(()=>{
    console.log("libarary DB connected")
}).catch((err)=>{
    console.log(err)
})

const userRoutes=require('./routes/user')
const librarianRoutes=require('./routes/librarian')
const bookRoutes=require('./routes/book')
const transactionRoutes=require('./routes/transaction')

app.use('/api/user',userRoutes)
app.use('/api/librarian',librarianRoutes)
app.use('/api/book',bookRoutes)
app.use('/',transactionRoutes)

app.listen(process.env.PORT,()=>{
    console.log(`Server started at @${process.env.PORT}`)
})