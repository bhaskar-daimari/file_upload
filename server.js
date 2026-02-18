const express = require("express");
const fileUpload = require("express-fileupload");
const path = require("path");
const fs = require("fs");

const app = express();

// Enable fast uploads using streaming
app.use(fileUpload({
    useTempFiles: true,
    tempFileDir: '/tmp/',
    limits: { fileSize: 50 * 1024 * 1024 * 1024 } // 50GB
}));

// Serve frontend pages
app.use(express.static("public"));

// Upload endpoint
app.post("/upload", (req, res) => {
    if (!req.files || !req.files.file) return res.status(400).send("No file uploaded");

    const file = req.files.file;
    const uploadPath = path.join(__dirname, "uploads", file.name);

    file.mv(uploadPath, err => {
        if (err) return res.status(500).send("Upload failed: " + err);
        res.send("Uploaded!");
    });
});

// File list for downloads
app.get("/files", (req, res) => {
    const dir = path.join(__dirname, "uploads");

    fs.readdir(dir, (err, files) => {
        if (err) return res.status(500).send("Error reading files");
        res.json(files);
    });
});

// Download file
app.get("/download/:name", (req, res) => {
    const filePath = path.join(__dirname, "uploads", req.params.name);
    res.download(filePath);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
