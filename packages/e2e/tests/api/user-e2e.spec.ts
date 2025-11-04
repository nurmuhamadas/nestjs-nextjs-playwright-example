import { expect, test } from "@playwright/test";

test.describe("Users API Endpoint Tests", () => {
  test("GET /users should return an array of users", async ({ request }) => {
    const response = await request.get("/users");
    expect(response.ok()).toBeTruthy();

    const users = await response.json();
    expect(users).toBeInstanceOf(Array);
  });

  test("POST /users should create a new user", async ({ request }) => {
    const payload = {
      name: "John Doe",
      email: "gI2lV@example.com",
    };
    const response = await request.post("/users", {
      data: payload,
    });
    expect(response.ok()).toBeTruthy();

    const user = await response.json();
    expect(user).toHaveProperty("name", payload.name);
    expect(user).toHaveProperty("email", payload.email);
  });
});
