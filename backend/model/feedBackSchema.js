const mongoose=require("mongoose");

const feedBackSchema=new mongoose.Schema({
    userId:{type:mongoose.Schema.ObjectId,required:true},
    name:{type:String,required:true},
    email:{type:String,required:true},
    message:{type:String,required:true}
})

module.exports=mongoose.model("feedBack",feedBackSchema);