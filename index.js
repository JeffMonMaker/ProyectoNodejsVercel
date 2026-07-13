import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";

import productRoutes from "./routes/products.routes.js";
import authRoutes from "./routes/auth.routes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use("/api/products", productRoutes);
app.use("/auth", authRoutes);

app.use((req,res)=>{
    res.status(404).json({
        error:"Ruta no encontrada"
    });
});

//const PORT=process.env.PORT || 3000;

//app.listen(PORT,()=>{
//    console.log(`Servidor ejecutándose en puerto ${PORT}`);
//});
export default app;