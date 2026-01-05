import { prisma } from "../lib/prisma.js";
import {
  deleteProduct,
  editProduct,
  findProduct,
  findProductById,
  insertProduct,
} from "./product.repository.js";

const getAllProducts = async () => {
  const products = await findProduct();

  return products;
};

const getProductById = async (id) => {
  if (typeof id !== "number") {
    throw new Error("ID is not a number");
  }
  const product = await findProductById();

  if (!product) {
    throw new Error("Product not found");
  }
  return product;
};

const createProduct = async (newProductData) => {
  const product = await insertProduct(newProductData);
  
  return product;
};

const deleteProductById = async (id) => {
  await getProductById(id);

  await deleteProduct(id);
};

const editProductById = async (id, productData) => {
  await getProductById(id);
  const product = await editProduct(id, productData);

  return product;
};

export {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProductById,
  editProductById,
};
