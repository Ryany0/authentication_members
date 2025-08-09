const passport = require("passport");
const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require("bcrypt");
const db = require("../db/db-queries");

const options = {
    usernameField: 'email'
}
require("dotenv").config();
passport.use(
    new LocalStrategy(options, async (email, password, done) => {
        try {
            const user = await db.getUserByEmail(email);
            if (!user) {
                return done(null, false, { message: "Incorrect email"});
            }
            const isPasswordValid = await bcrypt.compare(password, user.password);
            if (!isPasswordValid) {
                return done(null, false, { message: "Incorrect password"})
            }
            return done(null, user);
        } catch(err) {
            return done(err);
        }
    })
);

passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
    try {
        const user = await db.getAllUserDataById(id);
        if (!user) throw new Error("User not Found");
        done(null, user);
    } catch(err) {
        done(err);
    }
});

module.exports = passport;