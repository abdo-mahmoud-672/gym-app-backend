import jwt from "jsonwebtoken"
import userModel from "../../../DB/model/User.model.js"
import { asyncHandler } from "../../../utils/error/error.js"
import { successResponse } from "../../../utils/response/success.response.js"
import { generateDecription } from "../../../utils/security/encryption.js"

export const profile=asyncHandler(
    async(req,res,next)=>{
        req.user.phonenumber=generateDecription({cipherText:req.user.phonenumber})
        return successResponse({res, message:"User profile",data:{user:req.user}})

   
}


)
