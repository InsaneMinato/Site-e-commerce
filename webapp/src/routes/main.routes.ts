import express from "express";

export const mainRouter = express.Router();

mainRouter.get("/", (req, res) => {
    res.render("index", { title: "Home", messages: [
        "Welcome to our website!",
    ], username: req.session.user?.username || null });
});
