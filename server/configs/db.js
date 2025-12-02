//Connect Project With Database
import mongoose from "mongoose";

const connectDB = async () =>{
    try {
        mongoose.connection.on('connected',()=> console.log("database connected")
    );
    await mongoose.connect(`${process.env.MONGODB_URI}/Grocerry-App`)

    } catch (error) {
        console.error(error.message);
    }
}

export default connectDB;
