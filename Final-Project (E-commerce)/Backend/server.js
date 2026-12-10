import express from "express";
import mongoose from "mongoose";
import env from "dotenv";
import bcrypt from "bcryptjs";
import cors from "cors";

env.config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

mongoose.connect(process.env.MONGODB_URI).then(() => {
    console.log("DB connected");

}).catch(() => {
    console.log("DB error");
});

// Category :
const categorySchema = mongoose.Schema({
    categoryname: {
        require: true,
        type: String,
        unique: true
    },
    img: {
        require: true,
        type: String
    },
    description: {
        require: true,
        type: String
    },
});

const category = mongoose.model("category", categorySchema);


// Product :
const ProductSchema = mongoose.Schema({
    title: {
        require: true,
        type: String,
        unique: true
    },
    image: {
        unique: true,
        require: true,
        type: String
    },
    stock : {
        require: true,
        type: String
    },
    price: {
        require: true,
        type: String
    },
    category : {
        type :mongoose.Schema.Types.ObjectId,
        ref : "category"
    }
},{timestamps : true});

const Product = mongoose.model("product", ProductSchema);

// 1.Add category

app.get("/add/category", async (req, res) => {

    await category.create({
        categoryname: "SPORT AND FITNESS",
        img: "https://cdn.zivame.com/media/zcmsimages/configimages/ZC40KM-Moon%20Light/1_medium.jpg?t=1788948235",
        description: "SPORT AND FITNESS"
    });

    res.status(200).json({
        msg: "category created successfully",
        category: category
    })

});

// 2.All Categories

app.get("/all/category" , async(req,res)=>{
    const allCategories = await category.find();

    res.status(200).json({
        msg: "All category",
        category: allCategories
    })
    
});


// Add Product

app.post("/add-product",async(req,res)=>{
    const productData = await Product.create(req.body);
    res.status(200).json({
        msg : "Product added successfully",
        product : productData
    });
    console.log(productData);
});

// Get all Product

app.get("/all-products" , async(req,res)=>{
    const allProduct = await Product.find().populate("category");

    res.json({
        msg : "All Products",
        Product : allProduct
    })

});

app.listen(process.env.PORT, () => {
    console.log("server running");
})
