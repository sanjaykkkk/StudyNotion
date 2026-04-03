const nodemailer = require('nodemailer');

const mailSender = async (email, title, body) => {
    try {
        const user = process.env.MAIL_USER || process.env.EMAIL_USER;
        const pass = process.env.MAIL_PASS || process.env.EMAIL_PASS;
        const host = process.env.MAIL_HOST || process.env.EMAIL_HOST;

        const transporter = nodemailer.createTransport({
            host,
            port: process.env.MAIL_PORT ? Number(process.env.MAIL_PORT) : 587,
            secure: false,
            auth: { user, pass }
        });

        const info = await transporter.sendMail({
            from: user ? `StudyNotion <${user}>` : 'StudyNotion',
            to: `${email}`,
            subject: `${title}`,
            html: body
        });
        console.log(info);
        return info;
    } catch (error) {
        console.log(error.message);
    }
};

module.exports = mailSender;