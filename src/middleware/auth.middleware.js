import jwt from "jsonwebtoken"
import userModel from "../DB/model/User.model.js";
import { asyncHandler } from "../utils/error/error.js";
import { verifyToken } from "../utils/security/token.js";


export const userRoles={
    user:"User",
    admin:"Admin"
}

export const authontication = ()=>{
    
    return asyncHandler(
        async (req, res, next) => {
            const { authorization } = req.headers;
            const [bearer, token] = authorization?.split(" ")||[];
           

            if(!bearer||!token){
            
                return next(new Error("In-valid token parts",{cause:401}))   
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
    
            if (!decoded?.id) {
                return next(new Error("In-valid token payload",{cause:400}))   

            }
            const user = await userModel.findById(decoded.id)
            if (!user) {
                return next(new Error("not aregister acount",{cause:404}))   

            }
          



            req.user = user;
            return next();

    
    }
    )
}
export const authorization = (accessRoles=[])=>{
    return asyncHandler(
        async (req, res, next) => {
        
            
          if (!accessRoles.includes(  req.user.role)) {
            return next(new Error("un authorized acount",{cause:403}))    

          }

            return next();
    }
    )
}