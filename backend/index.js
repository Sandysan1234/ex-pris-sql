import express from "express";
import dotenv from "dotenv";
import { prisma } from "./lib/prisma.js";

const app = express();

dotenv.config();
const port = process.env.port;

app.use(express.json());
app.get("/", (req, res) => {
  res.send("Hello World!");
});
import productController from './product/product.controller.js'
app.use("/products", productController)

app.listen(port, () => {
  console.log(`Example app listening http://localhost:${port}`);
});