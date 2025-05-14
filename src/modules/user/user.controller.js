import { Router } from "express";
import { profile } from "./services/user.services.js";
import { authontication, authorization, userRoles } from "../../middleware/auth.middleware.js";
import { endpoint } from "./user.endpoint.js";
const router = Router()
router.get("/profile", authontication(), authorization(endpoint.profile), profile)

export default router