import userModel from "../../../DB/model/User.model.js";

import { userRoles } from "../../../middleware/auth.middleware.js";
import { asyncHandler } from "../../../utils/error/error.js";
import { successResponse } from "../../../utils/response/success.response.js";
import { compareHash } from "../../../utils/security/hash.js";
import { generateToken } from "../../../utils/security/token.js";
import { inbodymodel } from "../../../DB/model/inbody.model.js";

export const login = asyncHandler(
    async(req, res, next) => {
    const{email,password}=req.body;

const user=await userModel.findOne({email})

if (!user) {
    return next(new Error("invalid-login data",{cause:404}))
    
}


// if (!user.confirmEmail) {
//     return next(new Error("please confirm your email first",{cause:400}))

    
// }

const match=compareHash({plaintext:password,hashValue:user.password})

if (!compareHash({plaintext:password,hashValue:user.password})) {
    return next(new Error("invalid-login data",{cause:400}))

}

const token=generateToken({
    payload:{id:user._id,isLoggedIn:true}
    ,signature: user.role==userRoles.admin?process.env.SIGNATURE_TOKEN_ADMIN:process.env.SIGNATURE_TOKEN
    ,options:{expiresIn:60*60}
})

const inbodyData = await inbodymodel.findOne({ userId: user._id });

// return res.status(200).json({ message: "Signin"  , token })
return successResponse({res, message:"Signin",data:{token},inbodyData})
}
)
