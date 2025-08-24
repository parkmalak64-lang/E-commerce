import { Router } from 'express';

import { verifyToken } from '../../middelware/verifyToken.js';

import { cancelOrder, createOrder, getOrderById, getUserOrders, updateOrderStatus } from './ordel.controller.js';
import { checkRole } from '../../middelware/admin.js';

export const orderRoutes = Router();

// User routes
orderRoutes.post('/', verifyToken, createOrder);
orderRoutes.get('/', verifyToken, getUserOrders);
orderRoutes.get('/:id', verifyToken, getOrderById);
orderRoutes.put('/:id/cancel', verifyToken, cancelOrder);

// Admin routes
orderRoutes.put('/:id/status', verifyToken, checkRole('admin'), updateOrderStatus);