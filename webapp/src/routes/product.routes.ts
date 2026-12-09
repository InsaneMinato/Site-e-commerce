import express from "express";
import dotenv from "dotenv";
import type {Product} from "../models/product.model.js";

dotenv.config({ path: "../.env" });

export const productRouter = express.Router();
const SPRING_URL = "http://127.0.0.1:8080";
const username = process.env.API_SERVICE_USERNAME;
const password = process.env.API_SERVICE_PASSWORD;

if (!username || !password) {
    throw new Error("API_SERVICE_USERNAME and API_SERVICE_PASSWORD must be set");
}

const credentials = Buffer
    .from(`${username}:${password}`)
    .toString("base64");

productRouter.route("/products")
    .get(async (req, res) => {
        try{
            const response = await fetch(
                SPRING_URL + "/products",
                {
                    method: "GET",
                    headers: {
                        Authorization: `Basic ${credentials}`
                    }
                }
            );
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