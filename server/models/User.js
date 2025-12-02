//User model using that we can store user data in database

import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true},
    cartItems: {type: Object, default: {} },

}, {minimize: false}) //to create empty object data

const User = mongoose.models.user || mongoose.model('User',UserSchema) 

export default User;

