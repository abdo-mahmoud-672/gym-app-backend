import mongoose, { model, Schema } from "mongoose";
import { userRoles } from "../../middleware/auth.middleware.js";

const userSchema=new Schema({
    name:{
        type: String,
        minlength:3,
        maxlength:40,
        trim:true,
        required:true
    },
    email:{
        type:String,
        unique:true,
        required:true,
    },
    password:{
        type:String,
        required:true,
    },
    phonenumber:{
        type:String,
        required:true
    },gender:{
        type:String,
        enum:['male','female'],
        default:'male'
    },
    age:{
        type:Number,
        min:5,
        required:true
    },
    confirmEmail:{
        type:Boolean,
        default:false,

    },
    role:{
 type:String,
 default:userRoles.user,
 enum:Object.values(userRoles)     
    }
},{timestamps:true})
const userModel=mongoose.models.User|| model("User",userSchema)
export default userModel