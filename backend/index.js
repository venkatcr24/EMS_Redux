const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const mongoose = require("mongoose");
const app = express();
const cors = require("cors");
const port = process.env.PORT || 8080;
const Authroutes = require("./routes/authRoutes");
const Employeeroutes = require("./routes/employeeRoutes");
const path = require("path");


app.use(express.json());
app.use(cors());
app.use('/uploads',express.static(path.join(__dirname,"uploads")));
app.use('/auth',Authroutes);
app.use('/employees',Employeeroutes);

mongoose.connect(process.env.DB_URL).then(()=>{
  console.log("Connected to MongoDB");
  app.listen(port,()=>{
    console.log(`Server is running on PORT: ${port}`);
  });
}).catch((err)=>{
  console.log(err);
})