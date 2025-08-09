const db = require("../db/db-queries");

function getLogInPage(req,res) {
    res.render("log-in", {title: "Log In"});
}

module.exports = {
    getLogInPage
}