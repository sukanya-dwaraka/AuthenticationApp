const express=require('express')
const User=require("../models/userModels")
const bcrypt=require('bcrypt')
const jwt=require("jsonwebtoken")

require('dotenv').config();

const generateToken = (id)=>{
    return jwt.sign({ id }, process.env.JWT_SECRET,{
        expiresIn: "7d"
    });
};

// 👮 ROLE CHECK (admin/user)
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Access denied for role: ${req.user.role}`
      });
    }
    next();
  };
};

//register
 const signUp = async(req,res) => {
    const {name, email, password}=req.body;

    const exists = await User.findOne({email});
    if(exists){
        return res.status(400).json({message:"Use exists"})
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        name,
        email,
        password:hashedPassword
    });
    res.json({
        user,
        token: generateToken(user._id)
    });
};

//login
const signIn = async (req,res) => {
    const {email, password} = req.body;

    const user = await User.findOne({email});

    if(!user){
        res.status(401).send({message:" User not found"})
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch){
        res.status(401).send("Wrong password");
    }
    
    res.json({
    user,
    token: generateToken(user._id)
  });
}

module.exports={
    signUp,
    signIn,
    authorize
}
