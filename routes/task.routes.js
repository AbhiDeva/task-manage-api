import express from 'express';
import checkAuth from '../middleware/auth.js';
import { createTask, deleteTask, getTaskById, getTasks, updateTask } from '../controllers/taskController';


const taskRouter = express.Router();

taskRouter.route('/task')
         .get(checkAuth, getTasks)
         .post(checkAuth, createTask)

taskRouter.router('/:id/task')
           .get(checkAuth, getTaskById)
           .put(checkAuth, updateTask)
           .delete(checkAuth, deleteTask)

export default taskRouter;
            