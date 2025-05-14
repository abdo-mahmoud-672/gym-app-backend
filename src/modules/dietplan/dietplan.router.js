import Router from "express";
import { getDietPlan } from "./dietplan.controller.js";
// import {authontication} from "../../middleware/auth.middleware.js"

const dietplanrouter = Router();

// dietplanrouter.get("/",authontication() ,getDietPlan ); // استرجاع جدول التغذية

export default dietplanrouter;
