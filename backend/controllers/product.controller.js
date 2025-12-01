// const { subscribe } = require("../routes/user.routes")
const product = require("../models/product.model");

// const Product = require('../models/Product'); // import your Product model

const addProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      subCategory,
      sizes,
      bestseller
    } = req.body;

    // If using multer for image upload
    const image = req.file.path;
    // console.log(image)

    // Validate required fields
    if (!name || !description || !price || !category) {
      return res
        .status(400)
        .json({ message: "Please fill all required fields" });
    }

    // Create product object
    const newProduct =await product.create({
      name,
      description,
      price,
      category,
      subCategory,
      sizes,
      bestseller,
      image,
      date:Date.now()
    });

    res
      .status(201)
      .json({ message: "Product added successfully",Product:newProduct });
  } catch (error) {
    console.error("Error adding product:", error);
    res.status(500).json({ message: "Server Error", error });
  }
};
const removeProduct=async(req,res)=>{
    try{
    const{id}=req.params;
    const products=await product.findByIdAndDelete(id);
     res.status(201).json({
        success:true,
        message:"Product removed"
    })
    }catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        })

    }
}
const allProductList=async(req,res)=>{
    const allProduct=await product.find({});
    res.status(201).json({
        message:true,
        allProduct
    })
}
const singleProduct=async(req,res)=>{
    try{
    const{id}=req.params;
    const findProduct=await product.findById(id);
    res.json({success:true,findProduct});
    }catch(err){
        res.json({success:false,message:err.message});
    }
}
module.exports = { addProduct,removeProduct ,allProductList,singleProduct};

