const { validationResult, body, matchedData } = require("express-validator");
const db = require("../db/db-queries");
const moment = require("moment");

const validateMessage = [
    body("message").trim()
    .escape(),
    body("title").trim().escape()
]

postMessage = [
    validateMessage,
    async (req,res) => {
        const error = validationResult(req);
        if(!req.user) {
            return res.status(401).redirect("/login");
        }

        if(!error.isEmpty()) {
            return res.status(400).render("/", {
                errors: errors.array(),
            });
        }
        const data = matchedData(req);
        await db.addMessage(req.user.id, data, moment().format());
        res.redirect("/");
    }
];

async function deleteMessage(req,res) {
    await db.deleteMessage(req.body.id);
    res.redirect("/");
}

module.exports = {
    postMessage,
    deleteMessage
}