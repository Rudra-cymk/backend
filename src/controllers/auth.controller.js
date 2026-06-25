 const userModel = require("../models/user.model");
  const jwt = require("jsonwebtoken");

 async function registerUser(req, res){
    const { username , email } = req.body;
   
    const user = await userModel.create({
        username,email 
    })
    const token = jwt.sign({
        id: user._id
    }, process.env.JWT_SECRET)
    console.log("TOKEN =", token);

    res.cookie("mama",token)
     console.log("COOKIE SET");
    res.status(201).json({
        message:"user register successfully",
        user,
        token
    })
   
 }

  module.exports = {registerUser}