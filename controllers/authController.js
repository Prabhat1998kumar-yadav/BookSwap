const bcrypt=require("bcrypt");
const User = require("../model/User");
const jwt=require("jsonwebtoken");

const signupController=async(req,res)=>{
    const{name,email,password}=req.body;
  
    if(!name || !email || !password){           
            return res.status(400).json({message:"All field are required"})
        }

    const oldUser= await User.findOne({email});
    if(oldUser) return res.status(400).json({message:"User already registerd"})

    const hassedPassword= await bcrypt.hash(password,10);

    const user=await User.create({
        name,
        email,
        password:hassedPassword
    });
    const secretKey=process.env.SECRET_KEY
    const token=jwt.sign({id:user._id},secretKey)

    res.status(200).json({token})
}

const loginController=async(req,res)=>{
    const {email,password}=req.body;
    if(!email || !password){
        return res.status(400).json({message:"All field are required"})
    }
    const user=await User.findOne({email});
    if(!user)return res.status(400).json({message:"User not Found"})
    
    const match=await bcrypt.compare(password,user.password);
    if (!match) return res.status(400).json({ message: "Wrong password" });
    const secretKey=process.env.SECRET_KEY
    const token=jwt.sign({id:user._id},secretKey);
    res.status(200).json({token})

}
module.exports={
    signupController,
    loginController
}
