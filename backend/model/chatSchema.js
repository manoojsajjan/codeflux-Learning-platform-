const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema({

  userId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  },

  date:{
    type:Date,
    default:Date.now
  },

  messages:[
    {
      role:String, // user or ai
      content:String,
      time:{
        type:Date,
        default:Date.now
      }
    }
  ]

})

module.exports = mongoose.model("ChatSession",chatSchema)