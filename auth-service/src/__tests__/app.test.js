/** @format */
const request = require("supertest");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const app = require("../app");
const userModel = require("../models/user.model");

describe("Auth Controller Integration Tests (In-memory DB)", () => {
  beforeEach(async () => {
    await userModel.deleteMany({});
  });

  describe("POST /api/v1/auth/register", () => {
    it("should register a new user successfully", async () => {
      const res = await request(app)
        .post("/api/v1/auth/register")
        .send({
          username: "testuser",
          email: "test@example.com",
          password: "password123",
          fullName: { firstName: "Test", lastName: "User" },
          role: "user",
          address: [{ street: "123 Main St" }],
        });

      expect(res.statusCode).toBe(201);
      expect(res.body).toHaveProperty(
        "message",
        "User registered successfully"
      );
      expect(res.body.user.email).toBe("test@example.com");

      const userInDB = await userModel.findOne({ email: "test@example.com" });
      expect(userInDB).not.toBeNull();
      expect(userInDB.username).toBe("testuser");
    });

    it("should return 409 if user already exists", async () => {
      await userModel.create({
        username: "existing",
        email: "exist@example.com",
        password: "hashed",
        fullName: {
          firstName: "shreya",
          lastName: "srivastava",
        },
      });

      const res = await request(app)
        .post("/api/v1/auth/register")
        .send({
          username: "existing",
          email: "exist@example.com",
          password: "password123",
          fullName: {
            firstName: "shreya",
            lastName: "srivastava",
          },
        });

      expect(res.statusCode).toBe(409);
      expect(res.body.message).toBe("User Already Exists");
    });
  });

  // 🔹 Login Tests
  describe("POST /api/v1/auth/login", () => {
    beforeEach(async () => {
      const hash = await bcrypt.hash("shreya@123", 10);
      await userModel.create({
        username: "shreya",
        email: "shreya@gmail.com",
        password: hash,
        fullName: {
          firstName: "Shreya",
          lastName: "Srivastav",
        },
      });
    });

    it("should login successfully", async () => {
      const res = await request(app).post("/api/v1/auth/login").send({
        username: "shreya",
        email: "shreya@gmail.com",
        password: "shreya@123",
      });

      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty("message", "User logged in Successfully");
    });

    it("should return 401 if user not found", async () => {
      const res = await request(app).post("/api/v1/auth/login").send({
        email: "notfound@gmail.com",
        password: "wrongpass",
      });

      expect(res.statusCode).toBe(401);
      expect(res.body.message).toBe("Invalid login credentials");
    });

    it("should return 401 if password incorrect", async () => {
      const res = await request(app).post("/api/v1/auth/login").send({
        email: "shreya@gmail.com",
        password: "wrongpassword",
      });

      expect(res.statusCode).toBe(401);
      expect(res.body.message).toBe("Please enter correct passowrd");
    });

    it("should return 400 if neither username nor email is provided", async () => {
      const res = await request(app).post("/api/v1/auth/login").send({
        password: "somepassword",
      });

      expect(res.statusCode).toBe(400);
      expect(res.body.message).toBe("Either username or email must be present");
    });
  });
});

describe("GET /api/v1/auth/logout", () => {
  let cookie;

  beforeEach(async () => {
    // Register and login to get a valid cookie
    await request(app)
      .post("/api/v1/auth/register")
      .send({
        username: "logoutuser",
        email: "logoutuser@example.com",
        password: "logoutpass",
        fullName: { firstName: "Log", lastName: "Out" },
        role: "user",
        address: [],
      });

    const loginRes = await request(app).post("/api/v1/auth/login").send({
      email: "logoutuser@example.com",
      password: "logoutpass",
    });

    cookie = loginRes.headers["set-cookie"];
    expect(cookie).toBeDefined();
  });

  it("should clear the token cookie and return success message", async () => {
    const res = await request(app)
      .get("/api/v1/auth/logout")
      .set("Cookie", cookie);

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("message", "Logged Out successfully");
    expect(res.headers["set-cookie"]).toEqual(
      expect.arrayContaining([expect.stringContaining("token=;")])
    );
  });

  it("should succeed even if no token cookie is present", async () => {
    const res = await request(app).get("/api/v1/auth/logout");
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("message", "Logged Out successfully");
  });
});
