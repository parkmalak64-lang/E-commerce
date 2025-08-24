import express from 'express'
import { dbconnection } from './db/db.conection.js';
import { userRoutes } from './src/modules/user/user.routes.js';
import { productRoutes } from './src/modules/products/product.routs.js';
import { orderRoutes } from './src/modules/order/order.routs.js';
import { cartRoutes } from './src/modules/cart/cart.routs.js';

//creat server 

const app = express()

app.use(express.json())

dbconnection
app.use(userRoutes)
app.use(productRoutes)
app.use(orderRoutes)
app.use(cartRoutes)


app.listen(3000,()=>{
    console.log("server runing");
})