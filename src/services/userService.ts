import { User } from "../models/User";

const users: User[] = [];

export const addUser = (user: User): void => {
  users.push(user);
};

export const getUsers = (): User[] => {
  return users;
};
