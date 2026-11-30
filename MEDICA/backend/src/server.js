import express from 'express'; import cors from 'cors'; import dotenv from 'dotenv'; import mongoose from 'mongoose';
import authRoutes from './routes/auth.js'; import doctorRoutes from './routes/doctors.js'; import appointmentRoutes from './routes/appointments.js';
dotenv.config();const app=express();app.use(cors({origin:true}));app.use(express.json());
app.get('/',(req,res)=>res.json({message:'MEDICA API is running'}));app.use('/api/auth',authRoutes);app.use('/api/doctors',doctorRoutes);app.use('/api/appointments',appointmentRoutes);
const port=process.env.PORT||5000;mongoose.connect(process.env.MONGO_URI).then(()=>app.listen(port,()=>console.log(`MEDICA API running on ${port}`))).catch(err=>{console.error('MongoDB connection failed:',err.message);process.exit(1);});
