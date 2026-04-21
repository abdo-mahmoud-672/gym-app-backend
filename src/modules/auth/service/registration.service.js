import userModel from "../../../DB/model/User.model.js";
import bcrypt, { hash } from 'bcrypt'
import CryptoJS from "crypto-js";
import jwt from 'jsonwebtoken'
import { userRoles } from "../../../middleware/auth.middleware.js";
import { asyncHandler } from "../../../utils/error/error.js";

import { successResponse } from "../../../utils/response/success.response.js";
import { compareHash, generateHash } from "../../../utils/security/hash.js";
import { generateEncryption } from "../../../utils/security/encryption.js";
import { verify } from "node:crypto";
import { generateToken, verifyToken } from "../../../utils/security/token.js";
export const signup =asyncHandler(
    async(req, res, next) => {
        const{name,email,password,phonenumber,gender,age,confirmationpassword}=req.body;
    if (password!==confirmationpassword) {
return next( new Error("password!==cpassword",{cause:400})
)}    
if (await userModel.findOne({email})) {
  return next(new Error("Email exist",{cause:409}))
    }
const hashpasword=generateHash({plaintext:password,salt:10})
const encryptPhone=generateEncryption({plaintext:phonenumber})
    const user=await userModel.create({name,email,password:hashpasword,phonenumber:encryptPhone,gender,age})


    return successResponse({res, message:"signup",data:{user},status:201})
   
}

) 

