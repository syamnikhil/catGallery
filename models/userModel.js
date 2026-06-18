const mongoose = require("mongoose");
const { type } = require("node:os");
const passport = require("passport");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },

    email: {
        type: String,
        required: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
    }
});

module.exports = new mongoose.model("User", userSchema);