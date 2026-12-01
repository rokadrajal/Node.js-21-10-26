import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import router from "./routes/useRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended : true}));

mongoose.connect("mongodb://127.0.0.1:27017/jwt").then(()=>{
    console.log("DB connected");
    
}).catch(()=>{
    console.log("DB Error");
})

app.use("/" , router );

app.listen(3000 , ()=>{
    console.log("server running");  
});

