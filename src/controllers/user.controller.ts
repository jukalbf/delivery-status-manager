import type { Request, Response } from "express";
import type UserService from "../services/user.service.ts";

class UserController {
  private userService: UserService;

  constructor(userService: UserService) {
    this.userService = userService;
  }

  getAllUsers(req: Request, res: Response): Response {
    try {
      const allUsers = this.userService.getAllUsers();

      return res.status(200).json(allUsers);
    } catch (err) {
      return res
        .status(500)
        .json({ message: "server error.", error: (err as Error).message });
    }
  }

  registerUser(req: Request, res: Response): Response {
    try {
      const { name, email } = req.body;

      if (!name || !email) throw new Error("Name or email not provided.");

      const newUser = this.userService.registerUser({ name, email });

      return res
        .status(201)
        .json({ message: "User successfully registered.", newUser });
    } catch (err) {
      return res
        .status(500)
        .json({ message: "server error.", error: (err as Error).message });
    }
  }
}

export default UserController;
