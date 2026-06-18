const User = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const Cat = require("../models/catModel");
const cloudinary = require("cloudinary").v2;

exports.register = async(req,res) => {
    try{
        const {name, email, password} = req.body;
        const extistinguser = await User.findOne({email});
        if(extistinguser){
            return res.status(400).json({message:"user already registered"})
        }
        const hashedPassword = await  bcrypt.hash(req.body.password,10);
        const user = await User.create({
            name: req.body.name,
            email:req.body.email,
            password:hashedPassword
        });
        
        res.status(201).json({message: "Registered Successfully",user});
    }catch(err){
        console.error(err);
        res.status(500).json({
            message: "Server Error",
            error: err.message,
        });
    }
}


exports.login = async (req, res) => {
    try{
        const {email, password} = req.body;
        const user = await User.findOne({email});

        if(!user){
            return res.status(400).json({message:"user not found "});
        }
        
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({message:"invalid password"});
        }
        
        const token = jwt.sign({id:user._id},"mykeypswrd",{expiresIn: "7d"});
        res.json({message: "login successful",token});
    }catch(err){
        console.error(err);
        
        res.status(500).json({
            message: "Server Error",
            error: err.message,
        });
    }
};
