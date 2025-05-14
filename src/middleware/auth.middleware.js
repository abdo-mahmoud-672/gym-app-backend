import jwt from "jsonwebtoken"
import userModel from "../DB/model/User.model.js";
import { asyncHandler } from "../utils/error/error.js";
import { verifyToken } from "../utils/security/token.js";


export const userRoles={
    user:"User",
    admin:"Admin"
}
console.log(Object.values(userRoles));

export const authontication = ()=>{
    
    return asyncHandler(
        async (req, res, next) => {
            const { authorization } = req.headers;
            const [bearer, token] = authorization?.split(" ")||[];
            console.log([bearer,token]);
            if(!bearer||!token){
                // return res.status(400).json({message:"In-valid token components"})
                return next(new Error("In-valid token parts",{cause:401}))   //sbeha kda 
            }
    
            let signature=undefined
            switch (bearer) {
                case 'admin':
                    signature=process.env.SIGNATURE_TOKEN_ADMIN
                    break;
                case 'Bearer':
                    signature=process.env.SIGNATURE_TOKEN
                    break;
    
    
                default:
                    break;
            }
    
    
            const decoded = verifyToken({token, signature})
            console.log(decoded);
    
            if (!decoded?.id) {
                return next(new Error("In-valid token payload",{cause:400}))   //sbeha kda 

            }
            const user = await userModel.findById(decoded.id)
            console.log(user);
            if (!user) {
                return next(new Error("not aregister acount",{cause:404}))   //sbeha kda 

            }
          



            req.user = user;
            return next();

    
    }
    )
}
export const authorization = (accessRoles=[])=>{
    return asyncHandler(
        async (req, res, next) => {
        
            console.log({accessRoles,user:   req.user.role});
          console.log(accessRoles.includes(  req.user.role));
          if (!accessRoles.includes(  req.user.role)) {
            return next(new Error("un authorized acount",{cause:403}))   //sbeha kda 

          }

            return next();
    }
    )
}