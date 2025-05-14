import { userRoles } from "../../middleware/auth.middleware.js";
import { profile } from "./services/user.services.js";

export const endpoint={
    profile:[userRoles.user]
}