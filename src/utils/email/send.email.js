// import nodemailer from "nodemailer"

// export const sendEmail=async({to="",cc="",bcc="",subject="gym app",text="",html="",attachments=[]}={})=>{
//     const transporter = nodemailer.createTransport({
//         service:'gmail',
//           auth: {
//             user: process.env.EMAIL,
//             pass: process.env.EMAIL_PASSWORD,
//           },
//         });
        
//         // async..await is not allowed in global scope, must use a wrapper
//           // send mail with defined transport object
//           const info = await transporter.sendMail({
//             from: `"gym app 👻" <${process.env.EMAIL_PASSWORD}>`, // sender address
//             to, // list of receivers
//             cc,
//             subject,
//             bcc, // Subject line
//             text, // plain text body
//             html, // html body
//             attachments
//           });
        
//          return info
// }