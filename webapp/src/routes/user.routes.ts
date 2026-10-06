import express from "express";
import { User } from "../models/user.model.js";
import bcrypt from "bcrypt";
import { App } from "../app.js";

export const userRouter = express.Router();

userRouter.route("/login")
  .get((req, res) => {
    if(req.session.user)
      return res.redirect("/");
    res.render("login", { error: null });
  })
  .post(async (req, res) => {
    const ret = async (mess: string) => (console.log(mess), res.render("login", { error: mess }));

    console.log(req.body)
    if (!req.body.username)
      return ret("Username is required.");
    if (!req.body.password)
      return ret("Password is required.");

    const user = await User.findOne({
      username: req.body.username, 
    });

    if(user === null){
      return res.redirect(`/signup?username=${encodeURIComponent(req.body.username)}`);
    }
    if(!bcrypt.compareSync(req.body.password + App.SECRET, user.password))
      return ret("wrong password");
    req.session.user = user;
    res.redirect("/");
  });

userRouter.all("/logout", (req, res) => {
  req.session.user = undefined;
  res.redirect("/");
});

userRouter.route("/signup")
  .get((req, res) => {
    if(req.session.user)
      return res.redirect("/");
    res.render("signup", { error: null });
  })
  .post(async (req, res) => {
    const ret = async (mess: string) => res.render("signup", { error: mess });

    if (!req.body.username)
      return ret("Username is required.");
    if (!req.body.password)
      return ret("Password is required.");

    let user = await User.findOne({
      username: req.body.username
    });

    if(user !== null){
      return ret("Already have an account.");
    }

    user = await User.create({
      username: req.body.username,
      password: bcrypt.hashSync(req.body.password + App.SECRET, 10),
    });

    res.redirect("/login");
  });
  userRouter.get("/account", (req, res) => {
    res.render("account");
});