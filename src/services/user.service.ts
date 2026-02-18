import { randomUUID } from "node:crypto";

interface IUser {
  user_id?: string;
  name: string;
  email: string;
}

class UserService {
  private static users: IUser[] = [];

  getAllUsers(): IUser[] {
    return UserService.users;
  }

  registerUser(newUserInfos: IUser): IUser {
    const { name, email } = newUserInfos;

    const newUser: IUser = {
      name,
      email,
      user_id: randomUUID(),
    };

    UserService.users.push(newUser);

    return newUser;
  }
}

export default UserService;
