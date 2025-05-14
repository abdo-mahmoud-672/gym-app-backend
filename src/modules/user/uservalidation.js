
import Joi from "joi";

export const signupSchema=Joi.object({
    name : Joi.string().min(3).max(40).required(),
    email : Joi.string().email().required(),
    password : Joi.string().pattern(/^.{6,30}$/).min(6).required(),
    confirmationpassword : Joi.string().equal(Joi.ref('password')).messages({'any.only': 'password does not match' }).required(),
    phonenumber: Joi.string().pattern(/^01\d{9}$/).required(),
    gender: Joi.string().valid('male', 'female', ''),
    age : Joi.string().pattern(/^([5-9]|[1-8][0-9])$/).required()

})

export const loginSchema=Joi.object({
    
    email : Joi.string().email().required(),
    password : Joi.string().pattern(/^.{6,30}$/).required()

})