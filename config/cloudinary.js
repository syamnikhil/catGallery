const cloudinary = require("cloudinary").v2;

const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => ({
    folder: "cat-gallery",
    resource_type: "image"
  })
});

module.exports = { cloudinary, storage };