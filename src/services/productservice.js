import axios from "axios";

const URL="http://localhost:3000/recipes";
export const getProducts=()=>axios.get(URL);
export const getProductById=(id)=>axios.get(`${URL}/${id}`);
export const deleteProduct=(id)=>axios.delete(`${URL}/${id}`);
export const addProduct=(product)=>axios.post(URL,product);
export const updateProduct=(id,product)=>axios.put(`${URL}/${id}`,product);