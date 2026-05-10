const Razorpay = require('razorpay');

const razorpayKey = (process.env.RAZORPAY_KEY || "").trim();
const razorpaySecret = (process.env.RAZORPAY_SECRET || "").trim();

exports.instance = new Razorpay({
    key_id: razorpayKey,
    key_secret: razorpaySecret,
});