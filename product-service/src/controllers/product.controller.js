/** @format */

const { uploadFile } = require("../services/imagekit.service.js");
const productModel = require("../models/product.model.js");

exports.createProduct = async (req, res) => {
  try {
    const { title, description, amount, currency = "INR" } = req.body;
    const seller = req.user.is;
    if (!title || !amount || !seller) {
      return res.status(400).json({
        message: "Title , amount and seller are required",
      });
    }
    const Files = Array.isArray(req.files) ? req.files : req.files.images || [];
    let images = [{ url: "xsdsdsd", thumbnail: "ssdsds", id: "1234rt" }];
    if (process.env.NODE_ENV !== "test") {
      images = await Promise.all(
        Files.map((file) => uploadFile(file.buffer, file.originalname))
      );
    }
    const newProduct = await productModel.create({
      title,
      description,
      price: { amount, currency },
      seller,
      images: images,
    });
    return res.status(201).json({
      messgae: "product created successfully",
      product: newProduct,
    });
  } catch (e) {
    return res.status(500).json({
      message: e,
    });
  }
};

exports.getProducts = async (req, res) => {
  const { q, min_price, max_price, skip = 0, limit = 10 } = req.query;
  const filter = {};
  if (q) {
    filter.$text = { $search: q };
  }
  if (min_price) {
    filter["price.amount"] = {
      ...filter["price.amount"],
      $gte: Number(min_price),
    };
  }
  if (max_price) {
    filter["price.amount"] = {
      ...filter["price.amount"],
      $lte: Number(max_price),
    };
  }
  const response = await productModel.find(filter).skip(skip).limit(limit);
  return res.send(200).json({
    message: "Produts fetched successfully",
    products: response,
  });
};
exports.getProductById = async (req, res) => {
  const { product_id } = req.params;
  const product = await productModel.findById({ _id: product_id });
  return res.status(200).json({
    message: "Product fetched by id successfully",
    product: product,
  });
};
