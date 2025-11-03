import express from "express";
const router = express.Router();

import {
  createProducts,
  createReviewForProduct,
  deleteProduct,
  deleteReview,
  getAdminProducts,
  getAllProduct,
  getProductReviews,
  getSingleProduct,
  updateProduct,
} from "../controller/product.controllers.js";
import { roleBasedAccess, verifyUserAuth } from "../middleware/userAuth.js";

router
  .route("/products")
  .get(getAllProduct);

router
  .route('/review')
  .put(verifyUserAuth, createReviewForProduct)
  .delete(verifyUserAuth, deleteReview);

router
  .route('/reviews')
  .get(getProductReviews);

router
  .route("/admin/products")
  .get(verifyUserAuth, roleBasedAccess("admin"), getAdminProducts)
  .post(verifyUserAuth, roleBasedAccess("admin"), createProducts);

router
  .route("/admin/product/:id")
  .put(verifyUserAuth, roleBasedAccess("admin"), updateProduct)
  .delete(verifyUserAuth, roleBasedAccess("admin"), deleteProduct);

router.route("/product/:id").get(getSingleProduct);

export default router;
