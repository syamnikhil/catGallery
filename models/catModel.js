const mongoose = require("mongoose");
const { type } = require("node:os");
const passport = require("passport");

const catSchema = new mongoose.Schema({
    catId: {
        type: String,
        required: true,
    },
    name: {
        type: String,
    },
    breed: {
        type: String,
        required: true
    },
    gender: {
        type: String,
        required: true
    },
    color: {
        type: String,
        required: true
    },
    weight: {
        type: Number,
        required: true
    },
    image: {
      type: String,
      required: true,
    },
});

module.exports = new mongoose.model("Cat", catSchema);