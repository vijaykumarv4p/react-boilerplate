import { httpClient } from "@/services/http/client";
import type { User } from "@/types/user";

export const usersApi = {
  getUsers: async () => {
    const response = await httpClient.get<User[]>("/users");
    return response.data;
  },
};
