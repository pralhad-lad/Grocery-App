import cookieParser from 'cookie-parser';
import express from 'express';
import cors from 'cors';
import connectDB from './configs/db.js';
import 'dotenv/config'; 
import userRouter from './routes/userRoute.js';
import sellerRouter from './routes/sellerRoute.js';
import connectCloudinary from './configs/cloudinary.js';
import productRouter from './routes/productROute.js';
import cartRouter from './routes/cartRoute.js';
import addressRouter from './routes/addressRoute.js';
import orderRouter from './routes/orderRoute.js';

const app = express();
const port = process.env.PORT || 4000;
//if PORT is avaiable in environment variable then will use here else start the project in 4000 port number

await connectDB();
await connectCloudinary();

//Allow multiple origins 
const allowedOrigins = ['http://localhost:5173']; //frontend project running path to allow access our backend

//Middleware Configuration
app.use(express.json());
app.use(cookieParser());
app.use(cors({origin: allowedOrigins, credentials: true}));



app.get('/',(req,res)=> res.send("API is Working"));
app.use('/api/user', userRouter) //Work in postman with POST method and link api/user/register
app.use('/api/seller', sellerRouter) //work in postman API end point for seller
app.use('/api/product', productRouter);
app.use('/api/cart', cartRouter);
app.use('/api/address', addressRouter);
app.use('/api/order', orderRouter);


app.listen(port,()=>{
    console.log(`server is running on http://localhost:${port}`)
});