const mongoose=require("mongoose");

const book=mongoose.Schema({
    title:String,
    author:String,
    condition:String,
    image:String,
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
})

module.exports=mongoose.model("Book",book);