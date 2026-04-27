import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { dbConnect } from "./database/dbconnect.js";
import { errorMiddleware } from './error/error.js';
import cookieParser from 'cookie-parser';
import userRoute from './routes/userRoute.js';
const app = express();
dotenv.config({path:"./config/config.env"});
app.use(cors({
    origin:process.env.FRONTEND_URL,
    methods:["GET","POST","PUT","DELETE"], 
    credentials:true,
}));
app.use(express.json());
app.use(express.urlencoded({extended:true})); 
dbConnect();
app.use(errorMiddleware);
export default app;