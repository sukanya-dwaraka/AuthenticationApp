const mongoose=require('mongoose')

const taskSchema=mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:String,
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    }
},{ timestamps:true});

module.exports = mongoose.model("Task",taskSchema);