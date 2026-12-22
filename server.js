const express = require("express");
const mysql = require("mysql2");
const app = express();

app.use(express.json());
app.use(express.static(__dirname));

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "your_password",
    database: "portfolio"
});

db.connect(err => {
    if (err) throw err;
    console.log("Database Connected");
});

app.post("/contact", (req, res) => {
    const {name, email, message} = req.body;

    const sql = "INSERT INTO contacts VALUES (NULL,?,?,?)";

    db.query(sql, [name, email, message], err => {
        if (err) {
            return res.status(500).json({
                message: "Database error"
            });
        }

        res.json({message: "Message sent successfully!"});
    });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});