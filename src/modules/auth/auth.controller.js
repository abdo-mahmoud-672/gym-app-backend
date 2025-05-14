
import { Router } from 'express'
// import { signup } from './service/registration.service.js';
import * as registrationService from './service/registration.service.js';
import * as loginService from './service/login.service.js';
import{validation} from '../../middleware/validation.js';
import {loginSchema,signupSchema }from '../../modules/user/uservalidation.js'
const router = Router();


router.post("/signup", validation(signupSchema),registrationService.signup)
// router.patch("/confirm-email",registrationService.confirmEmail)
router.post("/login", validation(loginSchema) ,loginService.login)

export default router