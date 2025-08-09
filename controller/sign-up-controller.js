const { validationResult, body, matchedData } = require("express-validator");
const db = require("../db/db-queries");
const bcrypt = require("bcrypt");

const saltRounds = 10;

const emailExist = async (value) => {
    const existingUser = await db.getEmail(value);
    if (existingUser[0]) {
        throw new  Error("Email is in use.");
    }
};

const passwordMatchs = (value, { req }) => {
    return value === req.body.password;
}

const validateSignUpData = [
    body("email").trim()
    .notEmpty().escape()
    .isEmail().withMessage("Please enter a vailid email address.")
    .normalizeEmail({all_lowercase: true})
    .custom(emailExist),

    body("first-name").trim()
    .notEmpty().escape()
    .isLength({max: 40}),

    body("last-name").trim()
    .notEmpty().escape()
    .isLength({max:40}),

    body("password").notEmpty().escape()
    .isLength({min: 1}).withMessage("Password must be a minimum leghth of 1"),

    body("password-confirmation").custom(passwordMatchs).withMessage("passwords must match"),

];

function getSignUpForm(req, res) {
    res.render("sign-up-form");
}

postSignUpForm = [
    validateSignUpData,

    async (req, res) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).render("sign-up-form", {
                errors: errors.array(),
            });
        }
        
        // All data is valid

        const data = matchedData(req);

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(data.password, salt);

        await db.addUser(data, hashedPassword, salt);

        res.redirect("/");
        
    }
];

module.exports = {
    getSignUpForm,
    postSignUpForm
}