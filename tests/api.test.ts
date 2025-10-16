import request from "supertest";
import app from "../src/index";
import { describe, it, expect } from "@jest/globals";

describe("API Tests", () => {
  it("should return 200 for the default route", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toEqual(200);
    expect(res.text).toContain("Welcome to Prodo Backend");
  });

  it("should return 404 for an unknown route", async () => {
    const res = await request(app).get("/unknown");
    expect(res.statusCode).toEqual(404);
    expect(res.body.message).toContain("Not Found");
  });

  // Auth routes
  it("should handle login", async () => {
    const res = await request(app).post("/auth/login").send({});
    expect(res.statusCode).toEqual(200);
    expect(res.body.message).toEqual("Login successful");
  });

  it("should handle registration", async () => {
    const res = await request(app).post("/auth/register").send({});
    expect(res.statusCode).toEqual(200);
    expect(res.body.message).toEqual("Registration successful");
  });

  // Chat routes
  it("should fetch chats", async () => {
    const res = await request(app).get("/chat");
    expect(res.statusCode).toEqual(200);
    expect(res.body.message).toEqual("Chats fetched successfully");
  });

  it("should create a chat", async () => {
    const res = await request(app).post("/chat").send({});
    expect(res.statusCode).toEqual(200);
    expect(res.body.message).toEqual("Chat created successfully");
  });

  // GitHub routes
  it("should handle GitHub webhook", async () => {
    const res = await request(app).post("/github/webhook").send({});
    expect(res.statusCode).toEqual(200);
    expect(res.body.message).toEqual("GitHub webhook handled successfully");
  });

  // RAG routes
  it("should fetch RAG data", async () => {
    const res = await request(app).get("/rag");
    expect(res.statusCode).toEqual(200);
    expect(res.body.message).toEqual("RAG data fetched successfully");
  });

  // Repositories routes
  it("should fetch repositories", async () => {
    const res = await request(app).get("/repositories");
    expect(res.statusCode).toEqual(200);
    expect(res.body.message).toEqual("Repositories fetched successfully");
  });

  it("should create a repository", async () => {
    const res = await request(app).post("/repositories").send({});
    expect(res.statusCode).toEqual(200);
    expect(res.body.message).toEqual("Repository created successfully");
  });

  // User routes
  it("should fetch user info", async () => {
    const res = await request(app).get("/user");
    expect(res.statusCode).toEqual(200);
    expect(res.body.message).toEqual("User info fetched successfully");
  });

  it("should update user info", async () => {
    const res = await request(app).put("/user").send({});
    expect(res.statusCode).toEqual(200);
    expect(res.body.message).toEqual("User info updated successfully");
  });
});
