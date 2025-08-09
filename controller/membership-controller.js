const { validationResult, body, matchedData } = require("express-validator");
const db = require("../db/db-queries");
require("dotenv").config();

const validatePassword = [
    body("password")
    .notEmpty().escape()
]


function getMembershipPage(req,res) {
    res.render("membership", {title: "Membership"});
}

joinPremiumMembership = [
    validatePassword,
    async (req,res) => {

        if(!req.user) {
            return res.status(401).redirect("/log-in");
        }

        const errors = validationResult(req);
        const data = matchedData(req);
        if(!errors.isEmpty() || data.password !== "member") {
            return res.status(400).render("membership", {errors: ["Wrong password."]});
        }
        await db.updateUserToPremium(req.user.id);
        res.redirect("/");
    }
];

function getAdminPage(req,res) {
    res.render("admin", {title: "Admin"});
}

joinAdmin = [
    validatePassword,
    async (req,res) => {
        
        if (!req.user) {
            return res.status(401).redirect("/log-in");
        }

        const errors = validationResult(req);
        const data = matchedData(req);
        if (!errors.isEmpty() || data.password !== "imadmin") {
            return res.status(400).render("admin", {title: "admin" ,errors: ["Wrong password."]});
        }
        await db.updateUserToAdmin(req.user.id);
        res.redirect("/");
    }
];

module.exports = {
    getMembershipPage,
    joinPremiumMembership,
    joinAdmin,
    getAdminPage
}