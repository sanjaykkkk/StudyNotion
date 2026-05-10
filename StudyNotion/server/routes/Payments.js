const express = require("express");
const router = express.Router();

const { auth, isStudent } = require("../middleware/auth");
const {
	capturePayment,
	verifyPayment,
	sendPaymentSuccessEmail,
} = require("../controllers/Payments");

router.get("/health", (_req, res) => {
	return res.status(200).json({ success: true, message: "Payments route ok" });
});

router.post("/capturePayment", auth, isStudent, capturePayment);
router.post("/verifySignature", auth, isStudent, verifyPayment);
router.post("/sendPaymentSuccessEmail", auth, isStudent, sendPaymentSuccessEmail);

module.exports = router;
