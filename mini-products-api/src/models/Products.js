import mongoose from 'mongoose'

const { Schema } =mongoose;

const productSchema=new Schema(
     {
    name: { type:String, required:true, trim:true,minlength:3},
    price: {type:Number,required:true,},
    category: {type:String, required:true,minlength:5}
  },
  {timestamps:true}
);

 const Product = mongoose.model("Product",productSchema)

 export default Product