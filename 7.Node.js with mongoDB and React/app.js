import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const app = express();

app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/employee");

const employeeSchema = mongoose.Schema({
    empname : String,
    empdepartment : String,
    empsalary : Number
});

const employee = mongoose.model("employee" , employeeSchema);

app.get("/" , (req,res)=>{
    res.json({
        message : "Home page",
        employee : data
    })
})

app.listen(3000);