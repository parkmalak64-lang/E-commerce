import { Router } from 'express';

;

import { checkRole } from '../../middelware/admin.js';
import { checkEmail } from '../../middelware/checkEmail.js';
import { deleteUser, login, register, updateUser, verifyAccount } from './user.controller.js';
import { verifyToken } from '../../middelware/verifyToken.js';


export const userRoutes = Router();

userRoutes.post('/register', checkEmail, register);
userRoutes.post('/login', login);
userRoutes.get('/verify/:token', verifyAccount);
userRoutes.delete('/:id', verifyToken, checkRole('admin'), deleteUser);
userRoutes.put('/:id', verifyToken, checkRole('admin'), updateUser);