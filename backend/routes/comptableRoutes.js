const express = require("express");
const router = express.Router();
const controller = require("../controllers/comptableController");

router.get("/accounts", controller.getAllUsers);

module.exports = router;
