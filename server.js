const express = require("express");
const multer = require("multer");
const fs = require("fs");
const path = require("path");

const app = express();

const uploadFolder = "uploads";

if(!fs.existsSync(uploadFolder)){
fs.mkdirSync(uploadFolder);
}

app.use(express.static(__dirname));
app.use("/uploads", express.static(uploadFolder));

const storage = multer.diskStorage({
destination: function(req,file,cb){
cb(null, uploadFolder);
},
filename: function(req,file,cb){
cb(null, file.originalname);
}
});

const upload = multer({storage: storage});

app.post("/upload", upload.single("file"), (req,res)=>{
res.send("File uploaded");
});

app.get("/files",(req,res)=>{
fs.readdir(uploadFolder,(err,files)=>{
if(err) return res.json([]);
res.json(files);
});
});

const PORT = process.env.PORT ||3000;
app.listen(PORT, ()=>{
console.log("Server running ");
});