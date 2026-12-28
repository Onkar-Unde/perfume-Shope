
import mongoose from "mongoose";
import Product from "./models/Product.js";
import products from "./data/products.js";
import dotenv from "dotenv";

dotenv.config();

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Product.deleteMany({});

    await Product.insertMany(products);

    console.log(`${products.length} products inserted successfully!`);

    await mongoose.disconnect();
  } catch (error) {
    console.log(error);
    await mongoose.disconnect();
  }
};

seedProducts();
