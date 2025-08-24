
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { sendMail } from "../../utilities/Email/sendMail.js";

import { cartModel } from '../cart/cart.model.js';
import { userModel } from './user.model.js';

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashedPassword = bcrypt.hashSync(password, 8);
    const addedUser = await userModel.create({ name, email, password: hashedPassword });
    
    await cartModel.create({ user: addedUser._id, items: [] });
    
    sendMail(email, 'confirm');
    
    addedUser.password = undefined;
    res.status(201).json({ message: "Registered successfully. Please check your email to confirm your account.", user: addedUser });
  } catch (err) {
    res.status(500).json({ message: "Error registering user", err });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found, please register" });
    }

    const matched = bcrypt.compareSync(password, user.password);
    if (!matched) {
      return res.status(401).json({ message: "Email or password invalid" });
    }

    if (!user.isConfirmed) {
      return res.status(403).json({ message: "Please confirm your email before logging in" });
    }

    const token = jwt.sign({ _id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.status(200).json({ message: `Welcome ${user.name}`, token });
  } catch (err) {
    res.status(500).json({ message: "Error logging in", err });
  }
};

const verifyAccount = async (req, res) => {
  try {
    const { token } = req.params;
    const decoded = jwt.verify(token, process.env.EMAIL_SECRET);
    const user = await userModel.findOneAndUpdate({ email: decoded.email }, { isConfirmed: true }, { new: true });
    
    if (!user) {
      return res.status(404).json({ message: "User not found or already confirmed" });
    }
    
    res.status(200).json({ message: "Account confirmed successfully" });
  } catch (err) {
    res.status(400).json({ message: "Invalid or expired verification link", err });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedUser = await userModel.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    // Also delete the user's cart
    await cartModel.deleteOne({ user: id });

    res.status(200).json({ message: "User and associated cart deleted successfully", deletedUser });
  } catch (err) {
    res.status(500).json({ message: "Error deleting user", err });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedUser = await userModel.findByIdAndUpdate(id, req.body, { new: true });
    
    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    
    res.status(200).json({ message: "User updated successfully", updatedUser });
  } catch (err) {
    res.status(500).json({ message: "Error updating user", err });
  }
};

export {
  register,
  login,
  verifyAccount,
  deleteUser,
  updateUser
};