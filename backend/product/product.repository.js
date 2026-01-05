import { prisma } from "../lib/prisma.js";

export const findProduct = async () => {
  const products = await prisma.product.findMany();

  return products;
};

export const findProductById = async (id) => {
  const product = await prisma.product.findUnique({
    where: {
      id,
    },
  });

  // =====++++atau kalau mau mennggunakan raw query(sintax sql)+++====

  // const product = await prisma.$executeRaw`SELECT * FROM product`

  return product;
};

export const insertProduct = async (ProductData) => {
  const product = await prisma.product.create({
    data: {
      name: ProductData.name,
      price: ProductData.price,
      description: ProductData.description,
      image: ProductData.image,
    },
  });
  return product;
};

export const deleteProduct = async (id) => {
  await prisma.product.delete({
    where: {
      id,
    },
  });
  // DELETE FROM product where id = {productId}
};

export const editProduct = async (id, productData) => {
  const product = await prisma.product.update({
    where: {
      id,
    },
    data: {
      name: productData.name,
      price: productData.price,
      description: productData.description,
      image: productData.image,
    },
  });
  return product;
};
