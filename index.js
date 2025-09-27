const express=require("express");
const dotenv=require("dotenv");
const cors=require("cors")

dotenv.config("./.env");

const authRouter=require("./router/auth");
const bookRouter=require("./router/books");
const requestRouter=require("./router/requests");

const dbConnect=require("./mongoDB")
const app=express();
app.use(express.json());
app.use(cors());

app.use("/auth",authRouter)
app.use("/book",bookRouter)
app.use("/request",requestRouter)

dbConnect();
app.get("/",(req,res)=>{
     res.status(200).send("ok From BookSwap")
})
const PORT=process.env.PORT||5000;
app.listen(PORT,()=>{
    console.log(`listening on PORT:${PORT}`)
})



