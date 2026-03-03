const Joi = require("joi");

let signupValidation = (req,res,next)=>{
   const schema = Joi.object({
      name:Joi.string().min(3).max(100).required(),
      email:Joi.string().email().required(),
      password:Joi.string().min(3).max(100).required()
   });

   let {error} = schema.validate(req.body);

   if(error){
     const errors = error.details.map(err => err.message);
     return res.status(400).json({
      message:"Bad Request",
      errors
     })
   }
   next();
}

let loginValidation = (req,res,next)=>{
   const schema = Joi.object({
      email:Joi.string().email().required(),
      password:Joi.string().min(3).max(100).required()
   });

   const {error} = schema.validate(req.body);

   if(error){
     const errors = error.details.map(err => err.message); 
     return res.status(400).json({
      message:"Bad Request",
      errors
     })
   }
   next();
}

module.exports = {signupValidation,loginValidation};