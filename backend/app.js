import express from 'express';
const app = express();
import cookieParser from 'cookie-parser';

//middleware
app.use(express.json()) //It will parse all the incoming requests with json payload.
app.use(cookieParser());

// All routes
import productRoute from './routes/product.routes.js';
app.use('/api/v1',productRoute);
import userRoute from './routes/user.routes.js';
app.use('/api/v1',userRoute);
import orderRoute from './routes/order.routes.js';
app.use('/api/v1',orderRoute);

import errorHandleMiddleware from './middleware/error.js';
app.use(errorHandleMiddleware);

export default app;