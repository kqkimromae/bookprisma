// const express = require('express'); 
// const cors = require('cors'); 
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
// require('dotenv').config(); 
 

 
const app = express(); 
app.use(cors()); 
app.use(express.json()); 
 
// import bookRoutes from require("./routes/bookRoutes.js");

import bookRoutes from "./routes/bookRoutes.js"; // กําหนดการเรียกโมดูล bookRoutes 
app.use('/api/books', bookRoutes);   // กําหนดการเรียกใช้งาน API ของ books 
 
const PORT = process.env.PORT || 3000; 
app.listen(PORT, () => { 
  console.log(`Server is running on port ${PORT}`); 
}); 