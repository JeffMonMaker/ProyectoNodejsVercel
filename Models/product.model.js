import { db } from "../config/firebase.js";

import {
collection,
getDocs,
getDoc,
addDoc,
deleteDoc,
updateDoc,
doc
} from "firebase/firestore";

const products=collection(db,"products");

export const getProducts=()=>getDocs(products);

export const getProduct=(id)=>getDoc(doc(db,"products",id));

export const createProduct=(data)=>addDoc(products,data);

export const deleteProduct=(id)=>deleteDoc(doc(db,"products",id));

export const updateProduct = (id, data) =>updateDoc(doc(db, "products", id), data);