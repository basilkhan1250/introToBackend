const express = require("express");
const router = express.Router();

const { getHello } = require("../controllers/userControllers");

// GET route
router.get("/hello", getHello);

module.exports = router;
