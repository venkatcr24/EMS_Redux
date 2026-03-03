const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const EmployeeSchema = new Schema({
  name:{
    type:String,
    required:true,
    trim:true
  }, 
  email:{
    type:String,
    required:true,
    trim:true,
    lowercase:true,
    unique:true
  },
  phone:{
    type:String,
    required:true
  },
  image:{
    type:String
  }
},{
  timestamps:true  
});

module.exports = mongoose.model('employee',EmployeeSchema);