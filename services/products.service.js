import * as ProductModel from "../models/product.model.js";

export const getAllProducts=()=>{
    return ProductModel.getProducts();
};

export const getProductById=(id)=>{
    return ProductModel.getProduct(id);
};

export const createProduct=(data)=>{
    return ProductModel.createProduct(data);
};

export const deleteProduct=(id)=>{
    return ProductModel.deleteProduct(id);
};

export const updateProduct = (id, data) => {
    return ProductModel.updateProduct(id, data);
};