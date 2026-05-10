const mailSender = require("../utils/mailsender");
const contactFormRes = require("../mail/templates/contactFormRes");

exports.contactUs = async (req, res) => {
  try {
    const { firstname, lastname, email, message, phonenumber, countrycode } = req.body;

    if (!firstname || !email || !message || !phonenumber || !countrycode) {
      return res.status(400).json({
        success: false,
        message: "All required fields must be provided",
      });
    }

    const fullName = `${firstname} ${lastname || ""}`.trim();
    const phone = `${countrycode} ${phonenumber}`.trim();

    const adminEmail = process.env.MAIL_USER || process.env.EMAIL_USER;
    if (adminEmail) {
      await mailSender(
        adminEmail,
        "New Contact Form Submission",
        contactFormRes(fullName, email, message, phone, true)
      );
    }

    await mailSender(
      email,
      "We received your message",
      contactFormRes(fullName, email, message, phone, false)
    );

    return res.status(200).json({
      success: true,
      message: "Message sent successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to send message",
      error: error.message,
    });
  }
};
