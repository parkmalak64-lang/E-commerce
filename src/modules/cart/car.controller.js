
import { productModel } from "../products/product.model.js";
import { cartModel } from "./cart.model.js";

const getCart = async (req, res) => {
  try {
    const userId = req.user._id;
    const cart = await cartModel.findOne({ user: userId }).populate('items.product');
    
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }
    
    res.status(200).json({ message: "Cart retrieved successfully", cart });
  } catch (err) {
    res.status(500).json({ message: "Error fetching cart", err });
  }
};

const addProductToCart = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId, quantity } = req.body;
    
    const product = await productModel.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    let cart = await cartModel.findOne({ user: userId });
    
    if (!cart) {
      cart = await cartModel.create({ user: userId, items: [] });
    }

    const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);

    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity;
    } else {
      cart.items.push({ product: productId, quantity });
    }
    
    await cart.save();
    await cart.populate('items.product');
    
    res.status(200).json({ message: "Product added to cart", cart });
  } catch (err) {
    res.status(500).json({ message: "Error adding product to cart", err });
  }
};

const updateCartItem = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId, quantity } = req.body;
    
    const cart = await cartModel.findOne({ user: userId });
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);
    if (itemIndex > -1) {
      cart.items[itemIndex].quantity = quantity;
      await cart.save();
      await cart.populate('items.product');
      res.status(200).json({ message: "Cart item updated", cart });
    } else {
      res.status(404).json({ message: "Product not in cart" });
    }
  } catch (err) {
    res.status(500).json({ message: "Error updating cart item", err });
  }
};

const removeProductFromCart = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId } = req.params;
    
    const cart = await cartModel.findOne({ user: userId });
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    cart.items = cart.items.filter(item => item.product.toString() !== productId);
    
    await cart.save();
    await cart.populate('items.product');
    
    res.status(200).json({ message: "Product removed from cart", cart });
  } catch (err) {
    res.status(500).json({ message: "Error removing product from cart", err });
  }
};

export {
  getCart,
  addProductToCart,
  updateCartItem,
  removeProductFromCart
};