const signUpRouter = require("express").Router();
const signUpController = require("../controller/sign-up-controller");

signUpRouter.get("/", signUpController.getSignUpForm);
signUpRouter.post("/", signUpController.postSignUpForm);

module.exports = signUpRouter;