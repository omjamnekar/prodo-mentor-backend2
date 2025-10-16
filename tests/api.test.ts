import request from "supertest";
import app from "../src/index";
import { describe } from "node:test";

describe("API Tests", () => {
  it("should return 200 for the default route", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toEqual(200);
    expect(res.text).toContain("Backend2 is running!");
  });

  it("should return 404 for an unknown route", async () => {
    const res = await request(app).get("/unknown");
    expect(res.statusCode).toEqual(404);
    expect(res.body.message).toContain("Not Found");
  });
});
