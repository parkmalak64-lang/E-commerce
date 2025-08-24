import { Router } from 'express';

import { verifyToken } from '../../middelware/verifyToken.js';
import { addProductToCart, getCart, removeProductFromCart, updateCartItem } from './car.controller.js';

export const cartRoutes = Router();

cartRoutes.use(verifyToken);

cartRoutes.get('/', getCart);
cartRoutes.post('/', addProductToCart);
cartRoutes.put('/', updateCartItem);
cartRoutes.delete('/:productId', removeProductFromCart);