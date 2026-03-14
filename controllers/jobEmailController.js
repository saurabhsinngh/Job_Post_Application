const nodemailer = require("nodemailer");
require("dotenv").config();

class JobEmailController {
    async emailSend(req, res) {
        try {

            let { name, mobile, email, message } = req.body;
            let resume = req.file;
            
            let transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.MAIL_USER,
                pass: process.env.MAIL_PASS
            },
            tls: {
                rejectUnauthorized: false
            }
            });

            let mailOptions = {
                from: `"Job Application" <${process.env.MAIL_USER}>`,
                replyTo: email,
                to: process.env.MAIL_USER,
                subject: `New Job Application - ${name}`,
                // html: `
                //     <h2>New Job Application</h2>

                //     <p><b>Name:</b> ${name}</p>
                //     <p><b>Mobile:</b> ${mobile}</p>
                //     <p><b>Email:</b> ${email}</p>
                //     <p><b>Message:</b> ${message}</p>
                // `,

                html: ` <div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:30px;">
                            <table width="600" align="center" style="background:#ffffff; border-radius:8px; padding:25px; box-shadow:0 2px 8px rgba(0,0,0,0.08);">

                                <tr>
                                <td style="text-align:center; padding-bottom:20px;">
                                    <h2 style="color:#2c3e50; margin:0;">New Job Application</h2>
                                    <p style="color:#7f8c8d; margin:5px 0 0;">A candidate has submitted a job application</p>
                                </td>
                                </tr>

                                <tr>
                                <td>
                                    <table width="100%" style="border-collapse:collapse;">

                                    <tr>
                                        <td style="padding:12px; font-weight:bold; background:#f8f9fa;">Candidate Name</td>
                                        <td style="padding:12px;">${name}</td>
                                    </tr>

                                    <tr>
                                        <td style="padding:12px; font-weight:bold; background:#f8f9fa;">Mobile Number</td>
                                        <td style="padding:12px;">${mobile}</td>
                                    </tr>

                                    <tr>
                                        <td style="padding:12px; font-weight:bold; background:#f8f9fa;">Email Address</td>
                                        <td style="padding:12px;">
                                        <a href="mailto:${email}" style="color:#1a73e8;">${email}</a>
                                        </td>
                                    </tr>

                                    <tr>
                                        <td style="padding:12px; font-weight:bold; background:#f8f9fa;">Message</td>
                                        <td style="padding:12px;">${message}</td>
                                    </tr>

                                    </table>
                                </td>
                                </tr>

                                <tr>
                                <td style="padding-top:25px; text-align:center; font-size:12px; color:#999;">
                                    This email was generated automatically from the Careers page.
                                </td>
                                </tr>

                            </table>
                        </div>`,

                attachments: resume ? [{ filename: resume.originalname, content: resume.buffer }] : []
            };

            await transporter.sendMail(mailOptions);
            return res.status(200).json({ success: true, message: "Application sent successfully" });
        } catch (error) {
            console.error("Email Error:", error);
            return res.status(500).json({ success: false, message: "Failed to send application."});
        }
    }
}

module.exports = new JobEmailController();