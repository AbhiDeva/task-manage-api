import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import userRouter from './routes/user.routes.js';
import taskRouter from './routes/task.routes.js';

dotenv.config();

const app = express();


//Middleware

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended : true}));


connectDB();

// Health Check 
app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Task is running'
    })
});

app.use('/api/auth', userRouter);
app.use('/api/tasks', taskRouter);
const PORT = process.env.PORT || 5000;

// Vercel need to exports the app handler instead of listen()

if(process.env.NODE_ENV !== 'production'){
app.listen(PORT, () =>  {
    console.log(`Server running on ${PORT}`)
});
}

export default app;