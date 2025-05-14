    // process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

import path from 'node:path'
import * as dotenv from 'dotenv'
dotenv.config({ path: path.join("./src/config/.env.prod") })

import bootstrap from './src/app.controller.js'
import express from 'express'
// import { sendEmail } from './src/utils/email/send.email.js';
const app = express()
const port = process.env.PORT || 8000








// await sendEmail({ to: "abdomahmoudelsoana672@gmail.com", html: "<h1>welcom Email node.js</h1>" })






bootstrap(app, express)
app.listen(port, () => console.log(`Example app listening on port ${port}!`))