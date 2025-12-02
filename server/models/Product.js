//Product data in database create product-Model

import { mongoose } from "mongoose";

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: Array, required: true},
    price: { type: Number, required: true },
    offerPrice: { type: Number, require: true },
    image: { type: Array, required: true },
    category: { type: String, required: true },
    inStock: { type: Boolean, default: true },

}, { timestamps : true}) //to create empty object data

const Product = mongoose.models.product || mongoose.model('product', ProductSchema)

export default Product;
    
