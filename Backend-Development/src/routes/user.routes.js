import { Router } from "express"
import { loginUser,logoutUser,registerUser,refreshAccessToken } from "../controllers/user.controller.js"
import {upload} from "../middlewares/multer.middlewares.js"
import { verifyJWT } from "../middlewares/auth.middlewares.js";
const router = Router()

/**
 * Endpoint: POST /api/v1/users/register
 * Description: Registers a new user with uploaded avatar and cover images.
 * Middlewares applied: Multer (upload.fields) -> registerUser Controller
 */

    // Express Middleware Pipeline Step 1: Intercept binary file uploads
router.route("/register").post(
    upload.fields([
        { name: "avatar", maxCount: 1 },
        { name: "coverImage", maxCount: 1 }
    ]),
    registerUser
);

router.route("/login").post(loginUser)

router.route("/logout").post(verifyJWT,logoutUser)
router.route("/refresh-token").post(refreshAccessToken)

export default router