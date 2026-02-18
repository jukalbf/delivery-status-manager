import type { Request, Response } from "express";
import type UserService from "../services/user.service.ts";
import { initSocket } from "../server.ts";

class UserController {
  private userService: UserService;

  constructor(userService: UserService) {
    this.userService = userService;
  }

  getAllUsers(req: Request, res: Response): Response {
    try {
      const allUsers = this.userService.getAllUsers();

      initSocket();

      return res.status(200).json(allUsers);
    } catch (err) {
      return res
        .status(500)
        .json({ message: "server error.", error: (err as Error).message });
    }
  }

  registerUser(req: Request, res: Response): Response {
    try {
      const { user_name, user_email } = req.body;

      if (!user_email || !user_name)
        return res.status(400).json({ message: "Fields missing." });

      const newUser = this.userService.registerUser({ user_email, user_name });

      return res
        .status(201)
        .json({ message: "User successfully created.", newUser });
    } catch (err) {
      return res
        .status(500)
        .json({ message: "server error.", error: (err as Error).message });
    }
  }

  deleteUser(req: Request, res: Response): Response {
    try {
      const { user_id } = req.params;

      if (!user_id) return res.status(400).json({ message: "Fields missing." });

      const deleteResponse = this.userService.deleteUser(user_id as string);

      return res.status(201).json({ message: deleteResponse });
    } catch (err) {
      return res
        .status(500)
        .json({ message: "server error.", error: (err as Error).message });
    }
  }
}

export default UserController;
