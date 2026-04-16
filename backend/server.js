const app=require('./app')
const connectDB=require('./config/db')

connectDB();

let PORT=3200;
app.listen(3200,()=>{
    console.log(`Server running on ${PORT}`)
});