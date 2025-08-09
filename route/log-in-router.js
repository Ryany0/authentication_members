const loginRouter = require("express").Router();
const passport = require("passport");
const loginController = require("../controller/log-in-controller");

loginRouter.get("/", loginController.getLogInPage);
loginRouter.post("/", passport.authenticate("local", {successRedirect: "/", failureRedirect: "/log-in"}));


module.exports = loginRouter;