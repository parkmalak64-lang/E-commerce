import { Router } from 'express';
import { verifyToken } from '../../middelware/verifyToken.js';
import { createProduct, deleteProduct, getAllProducts, getProductById, updateProduct } from './product.controller.js';
import { checkRole } from '../../middelware/admin.js';

export const productRoutes = Router();

productRoutes.get('/', getAllProducts);
productRoutes.get('/:id', getProductById);
productRoutes.post('/', verifyToken, checkRole('admin'), createProduct);
productRoutes.put('/:id', verifyToken, checkRole('admin'), updateProduct);
productRoutes.delete('/:id', verifyToken, checkRole('admin'), deleteProduct);