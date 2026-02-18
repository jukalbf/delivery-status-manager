import express, { type Router, type Request, type Response } from "express";
import UserController from "../controllers/user.controller.ts";
import UserService from "../services/user.service.ts";

const router: Router = express.Router();
const userService = new UserService();
const userController = new UserController(userService);

router.get("/", (req: Request, res: Response) =>
  userController.getAllUsers(req, res)
);
router.post("/", (req: Request, res: Response) =>
  userController.registerUser(req, res)
);
router.delete("/:user_id", (req: Request, res: Response) =>
  userController.deleteUser(req, res)
);

export default router;
