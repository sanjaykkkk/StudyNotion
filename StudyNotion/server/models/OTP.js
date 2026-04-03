const mongoose = require('mongoose');
const mailSender = require('../utils/mailsender');
const otpTemplate = require('../mail/templates/emailVerificationTemplate');

const otpSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        trim: true
    },
    otp: {
        type: String,
        required: true,
        trim: true
    },
    createdAt: {
        type: Date,
        default: Date.now, 
        expires: 300 // OTP expires after 5 minutes
    }
});

// to send mail to user for otp verification
async function sendVerificationEmail(email, otp) {
    try {
        const mailResponse = await mailSender(email, "Verification Email from StudyNotion", otpTemplate(otp));
        console.log("Mail sent successfully:", mailResponse);
    }
    catch (error) {
        console.log("Error sending mail:", error);
        // Do not block OTP creation if email fails
        return null;
    }
}

otpSchema.pre('save', async function () {
    await sendVerificationEmail(this.email, this.otp);
});

module.exports = mongoose.model('OTP', otpSchema);
