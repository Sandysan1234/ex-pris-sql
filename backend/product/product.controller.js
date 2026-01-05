import e from "express";
import {
  createProduct,
  deleteProductById,
  getAllProducts,
  getProductById,
  editProductById,
} from "./product.service.js";

const router = e.Router();

router.get("/", async (req, res) => {
  const products = await getAllProducts();
  res.send(products);
});

router.get("/:id", async (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    const product = await getProductById(productId);

    res.send(product);
  } catch (error) {
    res.status(400).send(error.message);
  }
});

router.post("/", async (req, res) => {
  try {
    const newProductData = req.body;
    const {nama,price,imagee} = req.body;
    const product = await createProduct(newProductData);

    res.status(201).send({
      data: product,
      message: "Create Product Success",
    });
  } catch (error) {
    res.status(400).send(error.message);
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const productId = req.params.id;
    await deleteProductById(parseInt(productId));

    res.send("Product deleted");
  } catch (error) {
    res.status(400).send(error.message);
  }
});

router.put("/:id", async (req, res) => {
  const productId = parseInt(req.params.id);
  const productData = req.body;

  if (
    !(
      productData.name &&
      productData.price &&
      productData.description &&
      productData.image
    )
  ) {
    return res.status(400).send("Some Fields are Missing");
  }
  const product = await editProductById(productId, productData);
  res.send({
    data: product,
    message: "product updated",
  });
});

router.patch("/:id", async (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    const productData = req.body;

    const product = await editProductById(productId, productData);
    res.send({
      data: product,
      message: "product updated",
    });
  } catch (error) {
    res.status(400).send(error.message);
  }
});

export default router;
