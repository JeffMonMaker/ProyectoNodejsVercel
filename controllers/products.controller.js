import * as ProductService from "../services/products.service.js";

export const getProducts=async(req,res)=>{

    try{

        const snapshot=await ProductService.getAllProducts();
       /* console.log("Cantidad:", snapshot.size);*/

        const products=[];

        snapshot.forEach(doc=>{
            products.push({
                id:doc.id,
                ...doc.data()
            });
        });

        res.json(products);

    }catch(error){

        res.status(500).json(error);

    }

};

export const getProduct=async(req,res)=>{

    try{

        const product=await ProductService.getProductById(req.params.id);

        if(!product.exists()){

            return res.status(404).json({
                message:"Producto no encontrado"
            });

        }

        res.json({
        id: product.id,
         ...product.data()
                 });

    }catch(error){

        res.status(500).json(error);

    }

};

export const createProduct=async(req,res)=>{

    try{

        const result=await ProductService.createProduct(req.body);

        res.status(201).json({
            id:result.id
        });

    }catch(error){

        res.status(500).json(error);

    }

};

export const deleteProduct=async(req,res)=>{

    try{

        await ProductService.deleteProduct(req.params.id);

        res.json({
            message:"Producto eliminado"
        });

    }catch(error){

        res.status(500).json(error);

    }

};

export const updateProduct = async (req, res) => {

    try {

        const product = await ProductService.getProductById(req.params.id);

        if (!product.exists()) {
            return res.status(404).json({
                message: "Producto no encontrado"
            });
        }

        await ProductService.updateProduct(req.params.id, req.body);

        res.json({
            message: "Producto actualizado correctamente"
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};