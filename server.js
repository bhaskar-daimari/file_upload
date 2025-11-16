const express = require("express");
const mysql = require("mysql2");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const app = express();
const DB="experiment8_upload";
const root=mysql.createConnection({host:"localhost",user:"root",password:""});
root.query(`CREATE DATABASE IF NOT EXISTS ${DB}`,err=>{
  const pool = mysql.createPool({host:"localhost",user:"root",password:"",database:DB}).promise();
  pool.query(`CREATE TABLE IF NOT EXISTS users (id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(100),image VARCHAR(255))`).then(()=>{pool.query("SELECT COUNT(*) c FROM users").then(([r])=>{if(r[0].c===0) pool.query("INSERT INTO users (name) VALUES (?)",["Sabit"])})});
  if(!fs.existsSync(path.join(__dirname,"uploads"))) fs.mkdirSync(path.join(__dirname,"uploads"));
  const storage=multer.diskStorage({destination:(req,file,cb)=>cb(null,"uploads/"),filename:(req,file,cb)=>cb(null,Date.now()+path.extname(file.originalname))});
  const upload=multer({storage:storage,limits:{fileSize:2*1024*1024},fileFilter:(req,file,cb)=>{const t=/jpg|jpeg|png/.test(path.extname(file.originalname).toLowerCase());cb(null,t)}});
  app.use(express.static(__dirname));
  app.get("/",(req,res)=>res.sendFile(path.join(__dirname,"upload.html")));
  app.post("/upload",upload.single("file"),async(req,res)=>{if(!req.file)return res.send("Invalid");const id=req.body.id;const fp="uploads/"+req.file.filename;await pool.query("UPDATE users SET image = ? WHERE id = ?",[fp,id]);res.send("Uploaded")});
  app.listen(3008,()=>{});
});
