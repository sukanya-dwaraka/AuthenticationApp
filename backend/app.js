const express=require('express')
const cors=require('cors')

const app=express();

app.use(express.json());

const userRoutes=require("./routes/userRoutes")
const taskRoutes=require("./routes/taskRoutes")
app.use('/api/v1/users',userRoutes);
app.use('/api/v1/tasks', taskRoutes);


module.exports=app;

