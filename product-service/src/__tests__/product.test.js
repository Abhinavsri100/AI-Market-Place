/** @format */
const request = require("supertest");
const jwt = require("jsonwebtoken");
const app = require("../app");
const productModel = require("../models/product.model");
const { default: mongoose } = require("mongoose");

describe("Product Service API Tests (Standalone)", () => {
  let sellerToken;
  let userToken;

  beforeEach(async () => {
    await productModel.deleteMany({});
    const fakeSellerId = new mongoose.Types.ObjectId().toString();
    sellerToken = jwt.sign(
      { is: fakeSellerId, role: "seller" },
      process.env.JWT_SECRET
    );
    const fakeCustomerId = new mongoose.Types.ObjectId().toString();
    userToken = jwt.sign(
      { is: fakeCustomerId, role: "user" },
      process.env.JWT_SECRET
    );
  });

  it("should create a product successfully", async () => {
    const res = await request(app)
      .post("/api/v1/product/create")
      .set("Cookie", `token=${sellerToken}`)
      .field("title", "Premium Tea Cup")
      .field("description", "Handcrafted ceramic cup")
      .field("amount", "299")
      .attach("image1", Buffer.from("fakeimagecontent"), "cup.png");

    expect(res.statusCode).toBe(201);
    expect(res.body.product.title).toBe("Premium Tea Cup");

    const saved = await productModel.findOne({ title: "Premium Tea Cup" });
    expect(saved).not.toBeNull();
  });

  it("should return 400 when required fields missing", async () => {
    const res = await request(app)
      .post("/api/v1/product/create")
      .set("Cookie", `token=${sellerToken}`)
      .field("description", "missing data");

    expect(res.statusCode).toBe(400);
  });

  it("should return 401 when no auth token provided", async () => {
    const res = await request(app)
      .post("/api/v1/product/create")
      .field("title", "No Auth")
      .field("amount", "299");

    expect(res.statusCode).toBe(401);
  });

  it("should return 401 when user role is not seller/admin", async () => {
    const res = await request(app)
      .post("/api/v1/product/create")
      .set("Cookie", `token=${userToken}`) // role=user
      .field("title", "Unauthorized Product")
      .field("amount", "299");

    expect(res.statusCode).toBe(401);
  });
});
