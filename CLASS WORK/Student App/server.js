const express=require("express");
const mongoose=require("mongoose");
const app=express();
//read html file
app.use(express.urlencoded({extended:true}));
//connect to mongodb
mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(()=>console.log("mongodb connection successful"))
.catch((err)=>console.log(err));
//create schema
const studentSchema=new mongoose.Schema({
    name:String,
    email:String,
    rollno:Number,
    branch:String
});
//create model for student form
const Student=mongoose.model("Student",studentSchema);
//display html form
const path=require("path");
app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"index.html"));
});
//store student data
app.post("/addStudent",async(req,res)=>{
    const student=new Student({
        name:req.body.name,
        email:req.body.email,
        rollno:req.body.rollno,
        branch:req.body.branch
    });
    await student.save();
    res.send("Student data saved successfully");
});
//display all student data
app.get("/students",async(req,res)=>{
    const students=await Student.find();
    res.json(students);
});

app.listen(3000,()=>{
    console.log("Server running on http://localhost:3000");
});