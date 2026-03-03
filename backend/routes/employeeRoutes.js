const express = require("express");
const { getAllEmployees,addEmployee,getEmployee,updateEmployee,deleteEmployee } = require("../controller/employeeController");
const employeeValidation =  require("../validation/employeeValidation");
const checkAuthentication = require("../middleware/auth");
const multer = require("multer");
const router = express.Router();
const path = require("path");

// Multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, "../uploads"));
  },
  filename: function (req, file, cb) {
    cb(null,  Date.now() + "-" + file.originalname);
  }
})

const upload = multer({storage});

router.get('/',checkAuthentication,getAllEmployees);
router.post('/',checkAuthentication,upload.single("image"),employeeValidation,addEmployee);
router.get('/:id',checkAuthentication,getEmployee);
router.put('/:id',checkAuthentication,upload.single("image"),employeeValidation,updateEmployee);
router.delete('/:id',checkAuthentication,deleteEmployee);

module.exports = router;