const express = require("express")
const addTransaction = require("../controllers/transaction/addTransaction");
const getTransaction = require("../controllers/transaction/getTransactions")
const getSummary = require("../controllers/transaction/getSummary")
const authMiddleware = require("../middleware/authMiddleware")
const router = express.Router()

router.post("/", authMiddleware, addTransaction);
router.get("/", authMiddleware, getTransaction)
router.get("/summary", authMiddleware,getSummary )

module.exports = router;