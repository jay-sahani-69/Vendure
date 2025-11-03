import Product from "../models/product.model.js";
import HandleError from "../utils/handleError.js";
import handleAsyncError from "../utils/handleAsyncError.js";
import APIFunctionality from "../utils/apiFunctionality.js";

// 1️⃣Creating products
export const createProducts = handleAsyncError(async (req, res, next) => {
  req.body.user = req.user.id;
  const product = await Product.create(req.body);
  res.status(201).json({
    success: true,
    product,
  });
  
  // ---- TO INSERT MANY PRODUCTS AT A TIME -----

  // const products = req.body.map(product => ({
  //   ...product,
  //   user: req.user.id
  // }));

  // await Product.insertMany(products);

  // res.status(201).json({
  //   success: true,
  //   message: `${products.length} products inserted successfully.`
  // });
});

// 2️⃣ Get all products
export const getAllProduct = handleAsyncError(async (req, res, next) => {
  const apiFunctionality = new APIFunctionality(Product.find(), req.query)
    .search()
    .filter();

  const resultsPerPage = 3;
  const productCount = await apiFunctionality.query.clone().countDocuments();
  const totalPages = Math.ceil(productCount / resultsPerPage);
  const page = Number(req.query.page) || 1;
  if (page > totalPages && productCount > 0)
    return next(new HandleError(404, "This page doesn't exists."));
  apiFunctionality.pagination(resultsPerPage);

  const products = await apiFunctionality.query;
  if (!products || products.length === 0)
    return next(new HandleError(404, "No products found."));
  res.status(200).json({
    success: true,
    products,
    productCount,
    resultsPerPage,
    totalPages,
    currentPage: page,
  });
});

// 3️⃣ Update a product
export const updateProduct = handleAsyncError(async (req, res, next) => {
  let product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true, // by this the api will return the newly updated document otherwise it will return the old document before updation.
    runValidators: true,
  });

  if (!product) return next(new HandleError(404, "Product not found."));

  res.status(200).json({
    success: true,
    product,
  });
});

// 4️⃣ Update a product
export const deleteProduct = handleAsyncError(async (req, res, next) => {
  let product = await Product.findByIdAndDelete(req.params.id);

  if (!product) return next(new HandleError(404, "Product not found."));

  res.status(200).json({
    success: true,
    product,
    message: "Product deleted succesfully.",
  });
});

// 5️⃣ Get single product
export const getSingleProduct = handleAsyncError(async (req, res, next) => {
  let product = await Product.findById(req.params.id);
  if (!product) return next(new HandleError(404, "Product not found."));
  return res.status(200).json({
    success: true,
    product,
  });
});

// 6️⃣ADMIN -- GET ALL PRODUCTS
export const getAdminProducts = handleAsyncError(async (req, res, next) => {
  const products = await Product.find();
  res.status(200).json({
    success: true,
    products,
  });
});

// ------ PRODUCT REVIEW ---------

// CREATE / UPDATE REVIEW
export const createReviewForProduct = handleAsyncError(
  async (req, res, next) => {
    const { rating, comment, productId } = req.body;
    const product = await Product.findById(productId);
    if (!product) return next(new HandleError(404, "Product does not exists."));
    const existingReview = product.reviews.find(
      (review) => review.user.toString() === req.user.id
    );
    if (existingReview) {
      existingReview.rating = rating;
      existingReview.comment = comment;
    } else {
      const newReview = {
        user: req.user._id,
        name: req.user.name,
        rating: Number(rating),
        comment,
      };
      product.reviews.push(newReview);
    }
    let sum = 0;
    for(let review of product.reviews) sum += review.rating;
    product.rating = product.reviews.length ? sum/product.reviews.length : 0;
    product.numOfReview = product.reviews.length;
    await product.save({runValidators: false});
    res.status(200).json({
      success: true,
      product,
    });
  }
);

// GET PRODUCT REVIEWS
export const getProductReviews = handleAsyncError( async(req,res,next) => {
  const product = await Product.findById(req.query.id);
  if(!product) return next(404, "No product found.");
  res.status(200).json({
    success: true,
    reviews: product.reviews
  })
})

// DELETE REVIEW
export const deleteReview = handleAsyncError( async(req,res,next) => {
  const {productId, reviewId} = req.query;
  let product = await Product.findById(productId);
  product.reviews = product.reviews.filter(review => review._id.toString() !== reviewId.toString());
  product.numOfReview = product.reviews.length;
  const sum = product.reviews.reduce( (sum, review) => (sum+review.rating), 0);
  product.rating = product.numOfReview ? sum/product.numOfReview : 0;
  await product.save();
  res.status(200).json({
    success: true,
    message: "Review deleted sucessfully.",
    product
  })
})