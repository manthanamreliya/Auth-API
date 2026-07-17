import express from "express";
import UserRouter from "./routes/user.routes.js"
import adminRouter from "./routes/admin.routes.js"
// import db from "./db/index.js";
// import { usersTable, userSessions } from "./db/schema.js";
// import {eq} from "drizzle-orm";
import {authenticationMiddleware} from "./middleware/auth.middleware.js";

import jwt from "JsonWebToken";

const app = express();
const PORT = process.env.PORT ?? 8000;

app.use(express.json());
app.use(authenticationMiddleware);

app.get('/', (req, res)=>{
    return res.json({ stauts : 'server  is up and running'});
});

app.use('/user', UserRouter);
app.use('/admin', adminRouter);

app.listen(PORT, ()=> console.log(`server is running on PORT: ${PORT}`));