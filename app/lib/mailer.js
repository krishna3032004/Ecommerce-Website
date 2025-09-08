import nodemailer from 'nodemailer';

export const sendEmail = async ({ email, otp }) => {
    try {
        var transport = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 587,
            secure: false,
            auth: {
                user: process.env.EMAIL_SERVER_USER,
                pass: process.env.EMAIL_SERVER_PASSWORD
            }
        });

        const mailOptions = {
            from: 'your-email@gmail.com',
            to: email,
            subject: "Verify your email for Opulenza",
            html: `<p>Your One-Time Password (OTP) is: <b>${otp}</b>. It is valid for 10 minutes.</p>`
        };

        const mailresponse = await transport.sendMail(mailOptions);
        return mailresponse;

    } catch (error) {
        throw new Error(error.message);
    }
}