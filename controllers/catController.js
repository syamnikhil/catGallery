const User = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const Cat = require("../models/catModel");

exports.addCat = async (req, res) => {
    try {
        console.log("BODY:", req.body);
        console.log("FILE:", req.file);
        const cat = await Cat.create({
            catId: req.body.catId,
            name: req.body.name,
            breed: req.body.breed,
            gender: req.body.gender,
            color: req.body.color,
            weight: req.body.weight,
            image: req.file.path
        });
        res.status(201).json({message: "Cat added successfully",cat,});
    } catch (err) {
        res.status(500).json({message: err.message,});
    }
};


exports.getAllCats = async (req, res) => {
    try {
        const cats = await Cat.find();
        res.status(200).json({message: "All Cats", cats});
    } catch (err) {
        res.status(500).json({message: err.message,});
    }
};


exports.getCatById = async (req, res) => {
    try {
        const cat = await Cat.findById(req.params.id);
        if (!cat) {
            return res.status(404).json({message: "Cat not found",});
        }
        
        res.status(200).json({message: "Cat details",cat,});
    
    } catch (err) {
        res.status(500).json({message: err.message,});
    }
};


exports.updateCat = async (req, res) => {
    try {
        const cat = await Cat.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!cat) {
            return res.status(404).json({message: "Cat not found",});
        }
        
        res.status(200).json({message: "Cat updated successfully",cat,});
    } catch (err) {
        res.status(500).json({message: err.message,});
    }
};


exports.deleteCat = async (req, res) => {
    try {
        const cat = await Cat.findByIdAndDelete(req.params.id);
        if (!cat) {
            return res.status(404).json({message: "Cat not found",});
        }
        
        res.status(200).json({message: "Cat deleted successfully",});
    } catch (err) {
        res.status(500).json({message: err.message,});
    }
};