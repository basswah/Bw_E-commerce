import type { LoginState } from "../types/Types";

export const LoginUser = async ({ email, password }: LoginState) => {
  if (email === "test@test.com" && password === "As@123456") {
    return {
      email,
      token: "fake-jwt-token-123",
    };
  }
  throw new Error("Invalid credentials");
};
