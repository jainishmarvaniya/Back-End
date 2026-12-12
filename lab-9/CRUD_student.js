//  Create a Database using MongoDBCompass for student. 

//  Create a Database using MongoDBCompass for faculty.
const express= require('express')
const mongoose= require('mongoose')
const port= 3000
const app= express()

const db_url= 'mongodb://localhost:27017/student'

//middleware
app.use(express.json())

//mongoose setup
mongoose.connect(db_url)
     .then(()=>{ console.log('student Mongodb connected..')})
     .catch(err=> console.error("Connection Error",error))

//student schema and model
const studentSchema = new mongoose.Schema({
     name:String,
     department:String,
     age:Number,
     EnrollmentNumber:Number,
     hiredate:{type:Date, default:Date.now}
});

const Student = mongoose.model('Student', studentSchema);

//crud routes(Restful api)

//1) c:create(post/api/student)
app.post('/api/student', async (req,res)=>{
      try{
            const newstudent= new Student(req.body)
            const savestudent= await newstudent.save()
            res.status(201).send(savestudent)
      }
      catch(err){
            res.status(400).send({err:err.message})
      }
})

//2) r:read all(get/api/student)
app.get('/api/student', async (req,res)=>{
      try{
          const students= await Student.find()
          res.json(students)
      }
      catch(err){
            res.status(500).send({err:err.message})
      }
})

//3) r:read by id(get/api/student/:id)
app.get('/api/student/:id', async (req,res)=>{
       try{
             const student= await Student.findById(req.params.id)

             if(!student){
                    return res.status(404).send({err:"Student not found"})  
             }
             res.json(student)
         }
        catch(err){
            res.status(500).send({err:err.message})
        }
})

//4) u:update by id(put/api/student/:id)
app.put('/api/student/:id', async (req,res)=>{
      try{
            const updatedStudent= await Student.findByIdAndUpdate(
                  req.params.id,
                  req.body,
                  {new:true}
            )
            if(!updatedStudent){
                  return res.status(404).send({err:"Student not found"})
            }
            res.json(updatedStudent)
      }
      catch(err){
            res.status(400).send({err:err.message})
      }
})

//5) d:dlete by id(delete/api/student/:id)
app.delete('/api/student/:id', async (req,res)=>{
      try{
            const deletedStudent= await Student.findByIdAndDelete(req.params.id)
            if(!deletedStudent){
                  res.status(404).send({err:"Student not found"})
            }
            res.json({message:"Student deleted successfully"})
      }
      catch(err){
            res.status(500).send({err:err.message})
      }
})

app.listen(port,()=>{
        console.log(`Student server running on port ${port}`)
})