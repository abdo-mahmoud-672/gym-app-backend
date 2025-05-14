import connectDB from './DB/connection.js'
import authController from './modules/auth/auth.controller.js'
import userController from './modules/user/user.controller.js'
import { globalErrorHandling } from './utils/error/error.js'
import inbodyrouter from '../src/modules/inbody/inbodyrouter.js'
import dietplanrouter from './modules/dietplan/dietplan.router.js'
import cors from 'cors'
const bootstrap = (app, express) => {
    app.use(express.json())
    app.use(cors())

    app.get("/", (req, res, next) => {
        return res.status(200).json({ message: "Welcome in node.js project powered by express and ES6" })
    })
    app.use("/auth", authController)
    app.use("/user", userController)
    app.use("/inbodydata", inbodyrouter)



    //----------------------------------
    app.use("/api/dietplan", dietplanrouter)



    app.all("*", (req, res, next) => {
        return res.status(404).json({ message: "In-valid routing" })
    })
    app.use(globalErrorHandling)

    connectDB()
}

export default bootstrap