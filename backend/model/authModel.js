const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const AdminSchema = new Schema({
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
  password:{
    type:String,
    required:true
  }
},{
  timestamps:true
});

module.exports = mongoose.model('admin',AdminSchema);;