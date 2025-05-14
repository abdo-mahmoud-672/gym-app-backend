import jwt from "jsonwebtoken"


export const generateToken = ({ payload = {}, signature = process.env.SIGNATURE_TOKEN, options = {} } = {}) => {
    const token = jwt.sign(payload, signature, options);
    return token;
};

export const verifyToken=({token="",signature=process.env.ENCRYPTION_SIGNATURE}={})=>{
const decoded=jwt.verify(token,signature)
    return decoded
}
 