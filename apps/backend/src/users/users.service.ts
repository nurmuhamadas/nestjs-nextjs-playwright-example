import { Injectable } from "@nestjs/common";

import { CreateUserDto } from "./dto/create-user.dto";
import { User } from "./user.interface";

@Injectable()
export class UsersService {
  private users: User[] = [];
  private idCounter = 1;

  findAll() {
    return this.users;
  }

  createUser(user: CreateUserDto) {
    const newUser = {
      id: this.idCounter++,
      username: user.username,
      email: user.email,
    };

    this.users.push(newUser);
    return newUser;
  }
}
