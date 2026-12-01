import express from "express";

const app = express();
app.use(express.json());
app.use(express.urlencoded({extended : true}));


app.get("/",(req,res)=>{
    res.json({
        msg : "home page"
    })
});

// Body
app.post("/register" , (req,res)=>{
    res.json({
        msg : "registration successfully!",
        data : req.body
    })
});

// params

app.get("/profile/:name" , (req,res)=>{
    console.log(req.params);
    
    res.json({
        msg : "profile page",
        data : req.params
    })
});

app.listen(3000 , ()=>{
    console.log("server running");
});