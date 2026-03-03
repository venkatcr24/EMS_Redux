const Joi = require("joi");

let employeeValidation = (req,res,next)=>{
   
   const schema = Joi.object({
      name:Joi.string().min(3).max(100).required(),
      email:Joi.string().email().required(),
      phone:Joi.string().pattern(/^[0-9]{10}$/).required().messages({
      "string.pattern.base": "Phone must be exactly 10 digits (or) Enter valid phone number",
      "string.empty": "Phone is required"
      })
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

module.exports = employeeValidation;