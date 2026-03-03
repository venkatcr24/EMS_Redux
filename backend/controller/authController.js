const AdminModel = require('../model/authModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const signUp = async(req,res)=>{
  try {
    const {name,email,password} = req.body;
    const userExists = await AdminModel.findOne({email});

    if(userExists){
        return res.status(400).json({
        message:"User alredy exists",
        success:false
        })
    }

    const hashedpassword = await bcrypt.hash(password,10);
    const user = new AdminModel({
        name,email,password:hashedpassword   
    });
    
    await user.save();
    
    return res.status(200).json({
        message:"Signup Successful",
        success:true,
        user
    });
  } catch (err) {
        console.log(err);
        return res.status(500).json({
            message:"Internal Server Error",
            success:false,
            err
        });
  }  
}

const login = async(req,res)=>{
  try {
    const {email,password} = req.body;
    const user = await AdminModel.findOne({email});
    const errorMsg = "Invalid Credential. Email Id or Password is wrong";

    if(!user){
        return res.status(400).json({
           message:errorMsg,
           success:false  
        });
    }

    const isPassEqual = await bcrypt.compare(password,user.password);

    if(!isPassEqual){
       return res.status(400).json({
          message:errorMsg,
          success:false  
       });
    }

    const jwtToken = jwt.sign(
      {id:user._id,name:user.name},
      process.env.JWT_SECRET,
      {expiresIn:"24h"}
    )

    res.status(200).json({
      message:"Login Sucessful",
      success:true,
      jwtToken,
      email,
      name:user.name
    })
  }catch(err) {
    console.log(err);
      return res.status(500).json({
        message:"Internal Server Error",
        success:false
    });
  }
}

module.exports = {signUp,login};