const Image = require("../models/imageModel");
const fs = require("fs");

// Create Image
exports.createImage = async (req, res) => {
  try {

    const newImage = new Image({
      title: req.body.title,
      image: req.file.filename
    });

    const savedImage = await newImage.save();

    res.status(201).json(savedImage);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Images
exports.getAllImages = async (req, res) => {
  try {

    const images = await Image.find();

    res.json(images);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Image By ID
exports.getImageById = async (req, res) => {
  try {

    const image = await Image.findById(req.params.id);

    if (!image) {
      return res.status(404).json({ message: "Image not found" });
    }

    res.json(image);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Image
exports.updateImage = async (req, res) => {
  try {

    const image = await Image.findById(req.params.id);

    if (!image) {
      return res.status(404).json({ message: "Image not found" });
    }

    if (req.body.title) {
      image.title = req.body.title;
    }

    if (req.file) {
      image.image = req.file.filename;
    }

    const updatedImage = await image.save();

    res.json(updatedImage);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Image
exports.deleteImage = async (req, res) => {
  try {

    const image = await Image.findById(req.params.id);

    if (!image) {
      return res.status(404).json({ message: "Image not found" });
    }

    await Image.findByIdAndDelete(req.params.id);

    res.json({ message: "Image deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};