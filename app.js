const path = require("node:path");
const express = require("express");
const app = express();
const session = require("express-session");
const passport = require("passport");
const db = require("./db/db-queries");
require("dotenv").config();
require("./model/local-stratrgy");

const signUpRouter = require("./route/sign-up-route");
const membershipRouter = require("./route/membership-router");
const loginRouter = require("./route/log-in-router");
const messageRouter = require("./route/message-router");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({extended: true}));
app.use(
    session({
        secret: process.env.SECRET,
        resave: false,
        saveUninitialized: false
    })
);

app.use(passport.session());
app.use((req,res,next) => {
    res.locals.currentUser = req.user;
    next();
});

app.get("/", async(req,res) => {
    const messages = await getMessages();
    res.render("home", {title: "Home", messages: messages})
});
app.use("/sign-up", signUpRouter);
app.use("/membership", membershipRouter);
app.use("/message", messageRouter);

app.use("/log-in", loginRouter);
app.get("/log-out", (req,res,next) => {
    req.logOut((err) => {
        if(err) {
            return next(err);
        }
        res.redirect("/");
    });
});


const getMessages = async (req,res) => {
    const messages = await db.getMessages();
    return messages;
}


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`app listening on port ${PORT}`);
});