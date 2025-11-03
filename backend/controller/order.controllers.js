import handleAsyncError from "../utils/handleAsyncError.js";
import HandleError from "../utils/handleError.js";
import Order from "../models/order.model.js";
import Product from "../models/product.model.js";
import User from "../models/user.model.js";

// CREATE ORDER
export const createNewOrder = handleAsyncError(async (req, res, next) => {
  const {
    shipingInfo,
    orderItems,
    paymentInfo,
    itemPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
  } = req.body;

  const order = await Order.create({
    shipingInfo,
    orderItems,
    paymentInfo,
    itemPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
    paidAt: Date.now(),
    user: req.user._id,
  });

  res.status(201).json({
    success: true,
    order,
  });
});

// GET SINGLE ORDER
export const getSingleOrder = handleAsyncError(async (req, res, next) => {
  const order = await Order.findById(req.params.id);
  if (!order) return next(new HandleError(404, "No order found"));
  res.status(200).json({
    success: true,
    order,
  });
});

// GET ALL ORDERS
export const getAllOrders = handleAsyncError(async (req, res, next) => {
  const orders = await Order.find();
  let totalAmount = 0;
  orders.forEach((order) => (totalAmount += order.totalPrice));
  res.status(200).json({
    success: true,
    orders,
    totalAmount,
  });
});

// UPDATE ORDER STATUS
export const updateOrderStatus = handleAsyncError(async (req, res, next) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    return next(new HandleError(404, "No order found."));
  }
  if (order.orderStatus === "Delivered") {
    return next(new HandleError(404, "This order is already been delivered."));
  }
  console.log(req.body);
  await Promise.all(
    order.orderItems.map((item) =>
      updateQuantity(item.product, item.quantity, next)
    )
  );

  order.orderStatus = req.body.status;
  if (order.orderStatus === "Delivered") {
    order.deliveredAt = Date.now();
  }
  await order.save({ validateBeforeSave: false });
  res.status(200).json({
    success: true,
  });
});

// DELETE ORDER
export const deleteOrder = handleAsyncError(async(req,res,next) => {
  const order = await Order.findById(req.params.id);
  if(!order) return next(new HandleError(404, 'No order found'));
  if(order.orderStatus !== 'Delivered'){
    return next(new HandleError(400, "This order is under processing and can not be deleted."));
  }
  await Order.deleteOne({_id : req.params.id});
  res.status(200).json({
    success: true,
    message: "Order deleted succesfuly."
  })
})

// ALL ORDERS OF A USER
export const getAllMyOrders = handleAsyncError(async (req, res, next) => {
  const orders = await Order.find({ user: req.user._id });
  if (!orders) return next(new HandleError(404, "No order found"));
  res.status(200).json({
    success: true,
    orders,
  });
});

async function updateQuantity(id, quantity, next) {
  const product = await Product.findById(id);
  if (!product) next(new HandleError(404, "No product Found."));
  product.stock -= quantity;
  await product.save({ validateBeforeSave: false });
}
