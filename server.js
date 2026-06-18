require("dotenv").config();

const express = require("express");
const dbConnection = require("./config/db");
const app = express();
app.use(express.json());

const mongoose = require("mongoose");
const session = require("express-session");

const authRoutes = require("./routes/authRoutes");
const catRoutes = require("./routes/catRoutes");

app.use("/auth", authRoutes);
app.use("/cats", catRoutes);

dbConnection();
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});


app.use((err, req, res, next) => {
    console.error("GLOBAL ERROR:");
    console.error(err);

    res.status(500).json({
        message: err.message,
        error: err
    });
});