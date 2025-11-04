import { expect, test } from "@playwright/test";

test.describe("Post API Endpoint Tests", () => {
  test("GET /posts should return an array of posts", async ({ request }) => {
    const response = await request.get("/posts");
    expect(response.ok()).toBeTruthy();

    const posts = await response.json();
    expect(posts).toBeInstanceOf(Array);
  });

  test("POST /post should create a new post", async ({ request }) => {
    const payload = {
      title: "John Doe",
      content: "Hello World",
    };
    const response = await request.post("/posts", {
      data: payload,
    });
    console.log(response);
    expect(response.ok()).toBeTruthy();

    const post = await response.json();
    expect(post).toHaveProperty("title", payload.title);
    expect(post).toHaveProperty("content", payload.content);
  });
});
