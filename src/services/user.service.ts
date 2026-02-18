import { randomUUID } from "node:crypto";

interface IUser {
  user_id?: string;
  user_name: string;
  user_email: string;
}

class UserService {
  private static users: IUser[] = [];

  getAllUsers(): IUser[] {
    return UserService.users;
  }

  registerUser(newUserInfos: IUser): IUser {
    const { user_email, user_name } = newUserInfos;

    const newUser: IUser = {
      user_email,
      user_name,
      user_id: randomUUID(),
    };

    UserService.users.push(newUser);

    return newUser;
  }

  deleteUser(user_id: string): string {
    const userTarger = UserService.users.find(
      (user) => user.user_id === user_id
    );

    if (!userTarger) throw new Error("User not found.");

    UserService.users.splice(1, UserService.users.indexOf(userTarger));

    return "User successfully deleted.";
  }
}

export default UserService;
