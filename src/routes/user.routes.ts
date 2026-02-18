import express, { type Request, type Response, type Router } from "express";
import UserService from "../services/user.service.ts";
import UserController from "../controllers/user.controller.ts";

const router: Router = express.Router();
const userService = new UserService();
const userController = new UserController(userService);

router.get("/", (req: Request, res: Response) =>
  userController.getAllUsers(req, res)
);
router.post("/", (req: Request, res: Response) =>
  userController.registerUser(req, res)
);

export default router;
