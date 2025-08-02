const express = require( 'express');
const connectDB = require('./config/db');
const dotenv = require( 'dotenv');
dotenv. config();
connectB()


const app = express();
app.use(express.json())

app.use('/api', userRouter)
const PORT = process.env. PORT || 5000;
app. listen (PORT,()=> console. log('Server is running on port ${PORT}'))