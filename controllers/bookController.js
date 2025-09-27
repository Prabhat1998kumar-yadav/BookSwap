const Book=require("../model/Book")


const addBookController=async(req,res)=>{
   const books=await Book.create({...req.body,owner:req.user.id})
   res.json(books)
}
const allBookController=async(req,res)=>{
     const books = await Book.find().populate("owner", "name email");
     res.json(books);
}
const userBookController=async(req,res)=>{
     const books = await Book.find({ owner: req.user.id });
    res.json(books);
}

module.exports={
    addBookController,
    allBookController,
    userBookController
}