

import { productModel } from "../products/product.model.js";
import { cartModel } from "../cart/cart.model.js";
import { orderModel } from "./ordel.model.js";

const createOrder = async (req, res) => {
  try {
    const userId = req.user._id;
    const { shippingAddress } = req.body;

    const cart = await cartModel.findOne({ user: userId }).populate('items.product');
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const totalPrice = cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    const newOrder = await orderModel.create({
      user: userId,
      items: cart.items.map(item => ({
        product: item.product._id,
        quantity: item.quantity
      })),
      totalPrice,
      shippingAddress
    });

    // Clear the user's cart after creating the order
    await cartModel.findOneAndUpdate({ user: userId }, { $set: { items: [] } });

    res.status(201).json({ message: "Order created successfully", order: newOrder });
  } catch (err) {
    res.status(500).json({ message: "Error creating order", err });
  }
};

const getUserOrders = async (req, res) => {
  try {
    const userId = req.user._id;
    const orders = await orderModel.find({ user: userId }).populate('items.product');
    res.status(200).json({ message: "User orders retrieved successfully", orders });
  } catch (err) {
    res.status(500).json({ message: "Error fetching orders", err });
  }
};

const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await orderModel.findById(id).populate('items.product');
    
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    
    // Ensure user can only view their own orders unless they are an admin
    if (req.user.role !== 'admin' && order.user.toString() !== req.user._id) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.status(200).json({ message: "Order found", order });
  } catch (err) {
    res.status(500).json({ message: "Error fetching order", err });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const updatedOrder = await orderModel.findByIdAndUpdate(id, { status }, { new: true });
    
    if (!updatedOrder) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json({ message: "Order status updated successfully", order: updatedOrder });
  } catch (err) {
    res.status(500).json({ message: "Error updating order status", err });
  }
};

const cancelOrder = async (req, res) => {
  try {
    const { id } = req.params;
    
    const order = await orderModel.findById(id);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // User can only cancel their own pending orders
    if (req.user.role !== 'admin' && (order.user.toString() !== req.user._id || order.status !== 'pending')) {
      return res.status(403).json({ message: "You can only cancel your own pending orders" });
    }

    order.status = 'cancelled';
    await order.save();
    
    res.status(200).json({ message: "Order cancelled successfully", order });
  } catch (err) {
    res.status(500).json({ message: "Error cancelling order", err });
  }
};

export {
  createOrder,
  getUserOrders,
  getOrderById,
  updateOrderStatus,
  cancelOrder
};