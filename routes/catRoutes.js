const express = require("express");
const router = express.Router();

const upload = require("../middleware/multer");
const catController = require("../controllers/catController");

router.post("/add", upload.single("image"), catController.addCat);
router.get("/", catController.getAllCats);
router.get("/:id", catController.getCatById);
router.put("/:id", catController.updateCat);
router.delete("/:id", catController.deleteCat);

module.exports = router;