const express = require("express");
const router = express.Router();
const controller = require("../controllers/formateurController");

router.post("/register", controller.register);
router.post("/login", controller.login);
router.put("/updateBank/:cin", controller.updateBank);
router.get("/profile/:cin", controller.getProfile);

module.exports = router;
