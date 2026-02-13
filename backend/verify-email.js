const nodemailer = require('nodemailer');
require('dotenv').config();

async function testEmail() {
    console.log('--- Email Configuration Test ---');
    console.log(`Using email: ${process.env.EMAIL_USER}`);

    if (process.env.EMAIL_USER === 'yourname@gmail.com' || process.env.EMAIL_PASS === 'abcd efgh ijkl mnop') {
        console.error('\x1b[31m%s\x1b[0m', '❌ ERROR: You are still using the placeholder email/password in .env!');
        console.log('Please edit your .env file with your real Gmail and App Password.');
        return;
    }

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    try {
        console.log('Verifying connection to Gmail...');
        await transporter.verify();
        console.log('\x1b[32m%s\x1b[0m', '✅ SUCCESS: Connection to Gmail is configured correctly!');

        console.log('Sending a test email to yourself...');
        const info = await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,
            subject: 'Quiz App - Configuration Test',
            text: 'If you are reading this, your email configuration is working perfectly!'
        });
        console.log('\x1b[32m%s\x1b[0m', '✅ SUCCESS: Test email sent! Message ID: ' + info.messageId);
    } catch (error) {
        console.error('\x1b[31m%s\x1b[0m', '❌ ERROR: Email sending failed.');
        console.error(error.message);
        if (error.message.includes('Invalid login')) {
            console.log('\x1b[33m%s\x1b[0m', 'Tip: This usually means your App Password is wrong or your Email User is incorrect.');
        }
    }
}

testEmail();
