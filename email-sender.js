// email-sender.js
const nodemailer = require('nodemailer');

// إعداد المرسل
let transporter = nodemailer.createTransport({
  service: 'gmail', // أو خدمة البريد الإلكتروني التي تستخدمها
  auth: {
    user: 'your_email@gmail.com',
    pass: 'your_email_password' // استخدم App Password إذا كان Gmail
  }
});

// إعداد الإيميل
let mailOptions = {
  from: 'your_email@gmail.com',
  to: 'your_email@gmail.com',
  subject: 'Test Node Email',
  text: 'مرحبا من Node.js!'
};

// إرسال الإيميل
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log("خطأ:", error);
  } else {
    console.log('تم إرسال الإيميل:', info.response);
  }
});
