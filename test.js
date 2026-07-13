import { db } from "./config/firebase.js";

import {
    collection,
    getDocs
} from "firebase/firestore";

const snapshot = await getDocs(collection(db, "products"));

snapshot.forEach(doc => {
    console.log(doc.id, doc.data());
});