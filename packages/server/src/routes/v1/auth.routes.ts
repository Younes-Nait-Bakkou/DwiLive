import { Router } from "express";
import { validate } from "../../middlewares/validateResource.js";
import { LoginSchema, RegisterSchema } from "@dwilive/shared/domains"; // Import Auth domain
import { register, login } from "../../controllers/auth.controller.js";
import rateLimit from "express-rate-limit";

const router: Router = Router();

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // limit each IP to 5 requests per windowMs
    message: "Too many login attempts, please try again later",
});

router.post("/register", validate(RegisterSchema), register);
router.post("/login", loginLimiter, validate(LoginSchema), login);

export default router;
