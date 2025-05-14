import { Router } from "express";
import { addinbody,updateinbody,getinbody } from "./inbody.controller.js";
import {authontication} from "../../middleware/auth.middleware.js"
const inbodyrouter=Router()
inbodyrouter.post('/addinbody',authontication(),addinbody)
inbodyrouter.put('/updateinbody',authontication(),updateinbody)
inbodyrouter.get('/getinbody',authontication(),getinbody)
export default inbodyrouter