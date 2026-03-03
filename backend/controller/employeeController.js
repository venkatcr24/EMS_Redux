const EmployeeModel = require("../model/employeeModel");
const mongoose = require("mongoose");
const addEmployee = async(req,res)=>{
   try {
       const {name,email,phone} = req.body;
       let image = req.file ? req.file.filename:null;
       const employee = new EmployeeModel({
           name,email,phone,image
       });
       
       await employee.save();
       
       return res.status(200).json({
           message:"Employee Added Successfully",
           success:true,
           employee
       });
     }catch(err) {
           console.log(err);
           return res.status(500).json({
               message:"Internal Server Error",
               success:false,
               err
           });
     }
};

const getAllEmployees = async (req, res) => {
   try {
      let { page = 1, limit = 5 } = req.query;

      page = parseInt(page);
      limit = parseInt(limit);

      const skip = (page - 1) * limit;

      const totalEmployees = await EmployeeModel.countDocuments();

      const employees = await EmployeeModel.find()
         .skip(skip)
         .limit(limit)
         .sort({ createdAt: -1 });

      return res.status(200).json({
         success: true,
         message: "Employees fetched successfully",
         currentPage: page,
         totalPages: Math.ceil(totalEmployees / limit),
         totalEmployees,
         employees
      });

   } catch (error) {
      return res.status(500).json({
         message: error.message,
         success: false
      });
   }
};

const getEmployee = async (req, res) => {
   try {
      const { id } = req.params;

      const employee = await EmployeeModel.findById(id);

      if (!employee) {
         return res.status(404).json({
            message: "Employee not found",
            success: false
         });
      }

      return res.status(200).json({
         message: "Employee fetched successfully",
         success: true,
         employee
      });

   } catch (err) {
      return res.status(500).json({
         message: err.message,
         success: false
      });
   }
};

const updateEmployee = async(req,res)=>{
   try {
      
      const {id} = req.params;
      const {name,email,phone} = req.body;
      const updateData = {
         name,email,phone
      }
   
      //If new image is uploaded
      if(req.file){
        updateData.image = req.file.filename;
      }
   
      const updatedEmployee = await EmployeeModel.findByIdAndUpdate(id,updateData);

      if(!updatedEmployee){
         return res.status(404).json({
            message: "Employee not found",
            success: false
         });
      }

      return res.status(200).json({
         message:"Employee Updated Successfully",
         success:true
      });
   }catch(err){
      return res.status(500).json({
         message:"Internal Server Error",
         success:false,
         err
      });
   }

};

const deleteEmployee = async(req,res)=>{
   try {
      const {id} = req.params;

      if (!mongoose.Types.ObjectId.isValid(id)) {
         return res.status(400).json({
            message: "Invalid Employee ID"
         });
      }

      const employee = await EmployeeModel.findByIdAndDelete(id);
      if(!employee){
         return res.status(404).json({
            message:"Employee Not Found"
         })
      }
      return res.status(200).json({
         message:"Employee Deleted Successfully"
      });
   }catch(err){
      return res.status(500).json({
         message:"Internal Server Error",
         success:false,
         err:err.message
      });
   }
};

module.exports = {addEmployee,getAllEmployees,getEmployee,updateEmployee,deleteEmployee};