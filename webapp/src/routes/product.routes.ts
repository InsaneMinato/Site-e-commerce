import express from "express";
import type {Product} from "../models/product.model.js";

export const productRouter = express.Router();
const SPRING_URL = "http://127.0.0.1:8080";

productRouter.route("/product")
    .get(async (req, res) => {
        try{
            const response = await fetch(SPRING_URL + "/products");
            if(!response.ok)
                throw new Error(response.status.toString())
            const products: Product[] = await response.json()
            res.render('product', { products })
        } catch (err){
            console.error("message", err);
            res.status(502);
            res.send("texte");
        }
    })