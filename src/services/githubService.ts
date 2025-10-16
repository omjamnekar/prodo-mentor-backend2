import { Repository } from "../models/Repository";

const repositories: Repository[] = [];

export const addRepository = (repo: Repository): void => {
  repositories.push(repo);
};

export const getRepositories = (): Repository[] => {
  return repositories;
};
